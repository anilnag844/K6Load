import { browser } from 'k6/browser';
import { check } from 'k6';
import { getEnv } from '../../../config/environments.js';
import { webVitalsThresholds } from '../../../config/thresholds.js';
import { HomePage } from '../../../src/browser/pages/home-page.js';
import { LoginPage } from '../../../src/browser/pages/login-page.js';
import { collectVitals } from '../../../src/browser/web-vitals.js';
import { buildSummaryHandler } from '../../../src/utils/reporter.js';

const env = getEnv();

export const options = {
  scenarios: {
    web_vitals: {
      executor: 'shared-iterations',
      vus: 1,
      iterations: 1,
      options: { browser: { type: 'chromium' } },
    },
  },
  thresholds: webVitalsThresholds,
  tags: { test_type: 'web_vitals' },
};

export default async function () {
  const page = await browser.newPage();
  try {
    const home = new HomePage(page);
    await home.navigate(env.browserBaseUrl);
    await collectVitals(page);

    await home.clickLogin();

    const login = new LoginPage(page);
    await login.login();
    await collectVitals(page);

    const welcomeText = await login.getWelcomeText();
    check(welcomeText, {
      'welcome message shown after login': (text) => text.length > 0,
    });
  } finally {
    await page.close();
  }
}

export const handleSummary = buildSummaryHandler('home-login-vitals');
