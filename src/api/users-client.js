import { get, authGet } from '../utils/http-helper.js';
import { checkUserList, checkUserById } from '../utils/checks.js';

export function getUsers(baseUrl, page = 1) {
  const res = get(`${baseUrl}/api/users?page=${page}`, {
    tags: { endpoint: 'get-users', page: String(page) },
  });
  checkUserList(res);
  return res;
}

export function getUserById(baseUrl, userId, token = null) {
  const res = token
    ? authGet(`${baseUrl}/api/users/${userId}`, token, { tags: { endpoint: 'get-user-by-id' } })
    : get(`${baseUrl}/api/users/${userId}`, { tags: { endpoint: 'get-user-by-id' } });
  checkUserById(res);
  return res;
}
