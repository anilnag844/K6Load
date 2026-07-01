import { textSummary } from 'https://jslib.k6.io/k6-summary/0.0.2/index.js';

export function buildSummaryHandler(testName) {
  return function handleSummary(data) {
    return {
      stdout: textSummary(data, { indent: ' ', enableColors: true }),
      [`results/${testName}-summary.json`]: JSON.stringify(data, null, 2),
    };
  };
}
