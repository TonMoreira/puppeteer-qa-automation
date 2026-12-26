const fs = require('fs');
const path = require('path');

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function saveReports(summary, reportsDir) {
  fs.mkdirSync(reportsDir, { recursive: true });

  const jsonPath = path.join(reportsDir, 'report.json');
  fs.writeFileSync(jsonPath, JSON.stringify(summary, null, 2), 'utf-8');

  const rows = summary.results
    .map((item) => {
      const badgeClass = item.status === 'PASS' ? 'pass' : 'fail';
      const screenshotCell = item.screenshot
        ? `<a href="./screenshots/${escapeHtml(path.basename(item.screenshot))}" target="_blank">Ver evidência</a>`
        : '—';

      return `
        <tr>
          <td><strong>${escapeHtml(item.id)}</strong></td>
          <td>${escapeHtml(item.title)}</td>
          <td><span class="badge ${badgeClass}">${escapeHtml(item.status)}</span></td>
          <td>${escapeHtml(item.durationMs)} ms</td>
          <td>${escapeHtml(item.message || '—')}</td>
          <td>${screenshotCell}</td>
        </tr>`;
    })
    .join('\n');

  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Relatório de Execução — Puppeteer</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #f5f7fa; color: #1f2937; margin: 0; padding: 32px; }
    .container { max-width: 1000px; margin: 0 auto; background: #ffffff; border-radius: 12px; padding: 28px; box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06); }
    h1 { margin: 0 0 8px; font-size: 24px; }
    .meta { color: #6b7280; font-size: 14px; margin-bottom: 24px; }
    .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; margin-bottom: 24px; }
    .card { background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 14px; }
    .card .label { font-size: 12px; color: #6b7280; text-transform: uppercase; letter-spacing: 0.04em; }
    .card .value { font-size: 24px; font-weight: 700; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; font-size: 14px; }
    th, td { text-align: left; padding: 12px 10px; border-bottom: 1px solid #e5e7eb; vertical-align: top; }
    th { background: #f9fafb; color: #374151; font-weight: 600; }
    .badge { display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 12px; font-weight: 700; }
    .badge.pass { background: #d1fae5; color: #065f46; }
    .badge.fail { background: #fee2e2; color: #991b1b; }
    a { color: #2563eb; text-decoration: none; }
    a:hover { text-decoration: underline; }
  </style>
</head>
<body>
  <div class="container">
    <h1>Relatório de Automação — Puppeteer</h1>
    <div class="meta">
      Executado em: <strong>${escapeHtml(summary.executedAt)}</strong> •
      URL alvo: <strong>${escapeHtml(summary.baseUrl)}</strong> •
      Duração total: <strong>${escapeHtml(summary.totalDurationMs)} ms</strong>
    </div>

    <div class="cards">
      <div class="card"><div class="label">Total</div><div class="value">${escapeHtml(summary.total)}</div></div>
      <div class="card"><div class="label">Aprovados</div><div class="value" style="color:#065f46">${escapeHtml(summary.passed)}</div></div>
      <div class="card"><div class="label">Falhas</div><div class="value" style="color:#991b1b">${escapeHtml(summary.failed)}</div></div>
      <div class="card"><div class="label">Taxa de sucesso</div><div class="value">${escapeHtml(summary.successRate)}%</div></div>
    </div>

    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Cenário</th>
          <th>Status</th>
          <th>Tempo</th>
          <th>Detalhes</th>
          <th>Evidência</th>
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>
    </table>
  </div>
</body>
</html>`;

  const htmlPath = path.join(reportsDir, 'report.html');
  fs.writeFileSync(htmlPath, html, 'utf-8');

  return { jsonPath, htmlPath };
}

module.exports = { saveReports };
