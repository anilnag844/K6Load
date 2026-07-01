import http from 'k6/http';

// reqres.in requires a free x-api-key on every endpoint (app.reqres.in/api-keys).
// Pass it via `-e REQRES_API_KEY=...`; omitted header if not set.
const defaultHeaders = {
  'Content-Type': 'application/json',
  ...(__ENV.REQRES_API_KEY ? { 'x-api-key': __ENV.REQRES_API_KEY } : {}),
};

export function get(url, params = {}) {
  return http.get(url, { headers: defaultHeaders, ...params });
}

export function post(url, payload, params = {}) {
  return http.post(url, JSON.stringify(payload), { headers: defaultHeaders, ...params });
}

export function authGet(url, token, params = {}) {
  return http.get(url, {
    headers: { ...defaultHeaders, Authorization: `Bearer ${token}` },
    ...params,
  });
}
