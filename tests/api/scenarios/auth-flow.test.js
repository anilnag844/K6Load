import { sleep } from 'k6';
import { getEnv } from '../../../config/environments.js';
import { login } from '../../../src/api/auth-client.js';
import { register } from '../../../src/api/register-client.js';
import { getUsers } from '../../../src/api/users-client.js';
import { buildSummaryHandler } from '../../../src/utils/reporter.js';

const env = getEnv();

export const options = {
  scenarios: {
    register_journey: {
      executor: 'constant-vus',
      vus: 5,
      duration: '2m',
      exec: 'registerFlow',
      tags: { scenario: 'register_journey' },
    },
    authenticated_journey: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '30s', target: 10 },
        { duration: '1m',  target: 10 },
        { duration: '30s', target: 0 },
      ],
      exec: 'authFlow',
      tags: { scenario: 'authenticated_journey' },
    },
  },
  thresholds: {
    'http_req_duration{scenario:register_journey}':      ['p(95)<600'],
    'http_req_duration{scenario:authenticated_journey}': ['p(95)<800'],
    http_req_failed: ['rate<0.02'],
  },
  tags: { test_type: 'scenarios' },
};

export function registerFlow() {
  register(env.apiBaseUrl, 'eve.holt@reqres.in');
  sleep(1);
}

export function authFlow() {
  const token = login(env.apiBaseUrl);
  if (token) {
    getUsers(env.apiBaseUrl, 1);
  }
  sleep(1);
}

export const handleSummary = buildSummaryHandler('auth-flow-scenarios');
