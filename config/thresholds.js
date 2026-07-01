export const apiThresholds = {
  http_req_duration: ['p(95)<500', 'p(99)<1000'],
  http_req_failed:   ['rate<0.01'],
  checks:            ['rate>0.99'],
};

export const stressThresholds = {
  http_req_duration: ['p(95)<2000'],
  http_req_failed:   ['rate<0.05'],
};

export const spikeThresholds = {
  http_req_duration: ['p(95)<3000'],
  http_req_failed:   ['rate<0.10'],
};

export const webVitalsThresholds = {
  browser_web_vital_lcp:  ['p(75)<2500'],
  browser_web_vital_fcp:  ['p(75)<1800'],
  browser_web_vital_cls:  ['p(75)<0.1'],
  browser_web_vital_ttfb: ['p(75)<800'],
};
