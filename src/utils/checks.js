import { check } from 'k6';

export function checkStatus(res, expectedStatus = 200, label = '') {
  return check(res, {
    [`${label} status is ${expectedStatus}`]: (r) => r.status === expectedStatus,
  });
}

export function checkLoginResponse(res) {
  return check(res, {
    'login: status 200':      (r) => r.status === 200,
    'login: token present':   (r) => r.json('token') !== undefined,
    'login: token non-empty': (r) => r.json('token').length > 0,
  });
}

export function checkRegisterResponse(res) {
  return check(res, {
    'register: status 200': (r) => r.status === 200,
    'register: has id':     (r) => r.json('id') !== undefined,
    'register: has token':  (r) => r.json('token') !== undefined,
  });
}

export function checkUserList(res) {
  return check(res, {
    'userList: status 200':     (r) => r.status === 200,
    'userList: data is array':  (r) => Array.isArray(r.json('data')),
    'userList: data non-empty': (r) => r.json('data').length > 0,
    'userList: page present':   (r) => r.json('page') !== undefined,
  });
}

export function checkUserById(res) {
  return check(res, {
    'getUser: status 200':   (r) => r.status === 200,
    'getUser: data present': (r) => r.json('data') !== undefined,
    'getUser: has id':       (r) => r.json('data.id') !== undefined,
  });
}
