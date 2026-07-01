import { sleep } from 'k6';
import { getEnv } from '../../../config/environments.js';
import { loadStages } from '../../../config/stages.js';
import { apiThresholds } from '../../../config/thresholds.js';
import { getUsers } from '../../../src/api/users-client.js';
import { buildSummaryHandler } from '../../../src/utils/reporter.js';

const env = getEnv();

export const options = {
  stages: loadStages,
  thresholds: apiThresholds,
  tags: { test_type: 'load', env: env.tag },
};

export default function () {
  const page = Math.random() > 0.5 ? 1 : 2;
  getUsers(env.apiBaseUrl, page);
  sleep(1);
}

export const handleSummary = buildSummaryHandler('user-list-load');
