import { post } from '../utils/http-helper.js';
import { checkRegisterResponse } from '../utils/checks.js';

// reqres.in only accepts a fixed set of known emails for registration.
// Supported emails are listed in data/users.json.
export function register(baseUrl, email, password = 'pistol') {
  const res = post(`${baseUrl}/api/register`, { email, password });
  checkRegisterResponse(res);
  return res;
}
