import { post } from '../utils/http-helper.js';
import { checkLoginResponse } from '../utils/checks.js';
import { loginSuccessCount, tokenExtractionRate } from '../utils/custom-metrics.js';

export function login(baseUrl, email = 'eve.holt@reqres.in', password = 'cityslicka') {
  const res = post(`${baseUrl}/api/login`, { email, password });
  const passed = checkLoginResponse(res);

  if (passed && res.status === 200) {
    loginSuccessCount.add(1);
    tokenExtractionRate.add(true);
    return res.json('token');
  }

  tokenExtractionRate.add(false);
  return null;
}
