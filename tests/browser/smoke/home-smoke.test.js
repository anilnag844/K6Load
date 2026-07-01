import { browser } from 'k6/browser';
import { check } from 'k6';
import { getEnv } from '../../../config/environments.js';
import { buildSummaryHandler } from '../../../src/utils/reporter.js';

const env = getEnv();

export const options = {
  scenarios: {
    smoke: {
      executor: 'shared-iterations',
      vus: 1,
      iterations: 1,
      options: { browser: { type: 'chromium' } },
    },
  },
  tags: { test_type: 'smoke' },
};

export default async function () {
  const page = await browser.newPage();
  try {
    await page.goto(env.browserBaseUrl);
    check(page, {
      'smoke: page loaded':    () => page.url().includes('k6.io'),
      'smoke: title non-empty': () => page.title().length > 0,
    });
  } finally {
    await page.close();
  }
}

export const handleSummary = buildSummaryHandler('home-smoke');
