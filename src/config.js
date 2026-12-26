const path = require('path');

const isVisibleFlag = process.argv.includes('--visible');

const config = {
  baseUrl: process.env.BASE_URL || 'https://the-internet.herokuapp.com/login',
  headless: isVisibleFlag ? false : process.env.HEADLESS !== 'false',
  timeoutMs: Number(process.env.TIMEOUT_MS) || 15000,
  captureSuccessScreenshot: process.env.CAPTURE_SUCCESS_SCREENSHOT === 'true',
  reportsDir: path.resolve(__dirname, '..', 'reports'),
  screenshotsDir: path.resolve(__dirname, '..', 'reports', 'screenshots'),
};

module.exports = config;
