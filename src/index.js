const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const config = require('./config');
const scenarios = require('./scenarios');
const { saveReports } = require('./reporter');

async function runScenario(browser, scenario) {
  const startTime = Date.now();
  const page = await browser.newPage();
  page.setDefaultTimeout(config.timeoutMs);
  await page.setViewport({ width: 1280, height: 800 });

  let status = 'PASS';
  let message = '';
  let screenshot = null;

  try {
    await page.goto(config.baseUrl, { waitUntil: 'networkidle2' });

    await page.waitForSelector('#username');
    await page.type('#username', scenario.username);
    await page.type('#password', scenario.password);

    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle2' }),
      page.click('button[type="submit"]'),
    ]);

    const currentUrl = page.url();
    const flashText = await page.$eval('#flash', (el) => el.textContent.replace(/\s+/g, ' ').trim());

    if (!currentUrl.includes(scenario.expectedUrlPart)) {
      throw new Error(`URL inesperada. Esperava conter "${scenario.expectedUrlPart}", recebeu "${currentUrl}".`);
    }

    if (!flashText.includes(scenario.expectedMessage)) {
      throw new Error(`Mensagem inesperada. Esperava conter "${scenario.expectedMessage}", recebeu "${flashText}".`);
    }

    message = `Validado com sucesso: "${scenario.expectedMessage}"`;

    if (config.captureSuccessScreenshot) {
      fs.mkdirSync(config.screenshotsDir, { recursive: true });
      screenshot = path.join(config.screenshotsDir, `${scenario.id}_PASS.png`);
      await page.screenshot({ path: screenshot, fullPage: true });
    }
  } catch (error) {
    status = 'FAIL';
    message = error.message;

    fs.mkdirSync(config.screenshotsDir, { recursive: true });
    screenshot = path.join(config.screenshotsDir, `${scenario.id}_FAIL.png`);
    try {
      await page.screenshot({ path: screenshot, fullPage: true });
    } catch (_) {
      screenshot = null;
    }
  } finally {
    await page.close();
  }

  return {
    id: scenario.id,
    title: scenario.title,
    status,
    durationMs: Date.now() - startTime,
    message,
    screenshot,
  };
}

async function main() {
  const suiteStart = Date.now();
  const browser = await puppeteer.launch({
    headless: config.headless,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const results = [];

  try {
    console.log(`\nIniciando execução de ${scenarios.length} cenário(s) em ${config.baseUrl}...\n`);

    for (const scenario of scenarios) {
      const result = await runScenario(browser, scenario);
      results.push(result);
      const icon = result.status === 'PASS' ? '[PASS]' : '[FAIL]';
      console.log(`${icon} ${result.id} — ${result.title} (${result.durationMs} ms)`);
      if (result.status === 'FAIL') {
        console.log(`       Erro: ${result.message}`);
      }
    }
  } finally {
    await browser.close();
  }

  const passed = results.filter((r) => r.status === 'PASS').length;
  const failed = results.length - passed;
  const successRate = results.length > 0 ? Math.round((passed / results.length) * 100) : 0;

  const summary = {
    executedAt: new Date().toISOString(),
    baseUrl: config.baseUrl,
    totalDurationMs: Date.now() - suiteStart,
    total: results.length,
    passed,
    failed,
    successRate,
    results,
  };

  const { jsonPath, htmlPath } = saveReports(summary, config.reportsDir);

  console.log('\nResumo da execução:');
  console.log(`- Total: ${summary.total} | Aprovados: ${passed} | Falhas: ${failed} | Taxa: ${successRate}%`);
  console.log(`- Relatório JSON: ${jsonPath}`);
  console.log(`- Relatório HTML: ${htmlPath}\n`);

  if (failed > 0) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error('Erro inesperado ao executar a automação:', error);
  process.exitCode = 1;
});
