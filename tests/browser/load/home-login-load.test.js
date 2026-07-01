import { browser } from 'k6/browser';
import { check, sleep } from 'k6';
import { getEnv } from '../../../config/environments.js';
import { apiThresholds } from '../../../config/thresholds.js';
import { getUsers } from '../../../src/api/users-client.js';
import { HomePage } from '../../../src/browser/pages/home-page.js';
import { LoginPage } from '../../../src/browser/pages/login-page.js';
import { buildSummaryHandler } from '../../../src/utils/reporter.js';

const env = getEnv();

// Backend is stressed with real concurrent load while a handful of real
// browsers exercise the UI in parallel, so page-load behavior reflects
// realistic degraded-server conditions rather than a happy-path solo run.
export const options = {
  scenarios: {
    backendStress: {
      executor: 'constant-vus',
      vus: 10,
      duration: '1m',
      exec: 'backendStress',
    },
    browserFlow: {
      executor: 'shared-iterations',
      vus: 2,
      iterations: 4,
      maxDuration: '1m',
      exec: 'browserFlow',
      options: {
        browser: { type: 'chromium' },
      },
    },
  },
  thresholds: apiThresholds,
  tags: { test_type: 'browser_load' },
};

export function backendStress() {
  getUsers(env.apiBaseUrl, 1);
  sleep(0.5);
}

export async function browserFlow() {
  const page = await browser.newPage();
  try {
    const home = new HomePage(page);
    await home.navigate(env.browserBaseUrl);
    await home.clickLogin();

    const login = new LoginPage(page);
    await login.login();

    const welcomeText = await login.getWelcomeText();
    check(welcomeText, {
      'welcome message shown under backend load': (text) => text.length > 0,
    });
  } finally {
    await page.close();
  }
}

export const handleSummary = buildSummaryHandler('home-login-load');
