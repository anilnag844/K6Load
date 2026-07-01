import { sleep } from 'k6';
import { getEnv } from '../../../config/environments.js';
import { spikeStages } from '../../../config/stages.js';
import { spikeThresholds } from '../../../config/thresholds.js';
import { register } from '../../../src/api/register-client.js';
import { buildSummaryHandler } from '../../../src/utils/reporter.js';

const env = getEnv();

export const options = {
  stages: spikeStages,
  thresholds: spikeThresholds,
  tags: { test_type: 'spike' },
};

export default function () {
  register(env.apiBaseUrl, 'eve.holt@reqres.in');
  sleep(1);
}

export const handleSummary = buildSummaryHandler('register-spike');
