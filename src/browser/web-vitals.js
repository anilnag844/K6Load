import { Trend, Rate } from 'k6/metrics';

export const ttfbTrend = new Trend('custom_ttfb_ms', true);
export const lcpPassRate = new Rate('lcp_good_rate');

// K6 Browser auto-collects browser_web_vital_* via CDP.
// This function adds a custom TTFB trend from the Navigation Timing API.
export async function collectVitals(page) {
  const ttfb = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    return nav ? nav.responseStart - nav.requestStart : -1;
  });

  if (ttfb >= 0) {
    ttfbTrend.add(ttfb);
    lcpPassRate.add(ttfb < 800);
  }
}
