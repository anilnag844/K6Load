import { sleep } from 'k6';
import { getEnv } from '../../../config/environments.js';
import { soakStages } from '../../../config/stages.js';
import { apiThresholds } from '../../../config/thresholds.js';
import { login } from '../../../src/api/auth-client.js';
import { getUsers, getUserById } from '../../../src/api/users-client.js';
import { authFlowDuration } from '../../../src/utils/custom-metrics.js';
import { buildSummaryHandler } from '../../../src/utils/reporter.js';

const env = getEnv();

export const options = {
  stages: soakStages,
  thresholds: apiThresholds,
  tags: { test_type: 'soak' },
};

export default function () {
  const start = Date.now();

  const token = login(env.apiBaseUrl);
  if (!token) {
    sleep(1);
    return;
  }

  getUsers(env.apiBaseUrl, 1);
  getUserById(env.apiBaseUrl, 1, token);

  authFlowDuration.add(Date.now() - start);
  sleep(2);
}

export const handleSummary = buildSummaryHandler('user-flow-soak');
