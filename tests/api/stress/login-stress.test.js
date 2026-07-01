import { sleep } from 'k6';
import { getEnv } from '../../../config/environments.js';
import { stressStages } from '../../../config/stages.js';
import { stressThresholds } from '../../../config/thresholds.js';
import { login } from '../../../src/api/auth-client.js';
import { buildSummaryHandler } from '../../../src/utils/reporter.js';

const env = getEnv();

export const options = {
  stages: stressStages,
  thresholds: stressThresholds,
  tags: { test_type: 'stress', endpoint: 'login' },
};

export default function () {
  login(env.apiBaseUrl);
  sleep(0.5);
}

export const handleSummary = buildSummaryHandler('login-stress');
