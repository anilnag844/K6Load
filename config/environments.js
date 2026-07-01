// test.k6.io's root now redirects to the new QuickPizza app; the classic
// demo site used by the page objects below is preserved at this legacy path.
const envMap = {
  dev: {
    apiBaseUrl:     'https://reqres.in',
    browserBaseUrl: 'https://test.k6.io/test.k6.io/',
    tag:            'env:dev',
  },
  staging: {
    apiBaseUrl:     'https://reqres.in',
    browserBaseUrl: 'https://test.k6.io/test.k6.io/',
    tag:            'env:staging',
  },
};

export function getEnv() {
  const key = __ENV.ENVIRONMENT || 'dev';
  const env = envMap[key];
  if (!env) throw new Error(`Unknown ENVIRONMENT: ${key}`);
  return env;
}
