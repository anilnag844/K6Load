export const loadStages = [
  { duration: '1m', target: 10 },
  { duration: '3m', target: 10 },
  { duration: '1m', target: 0 },
];

export const stressStages = [
  { duration: '2m', target: 20 },
  { duration: '5m', target: 20 },
  { duration: '2m', target: 60 },
  { duration: '5m', target: 60 },
  { duration: '2m', target: 100 },
  { duration: '5m', target: 100 },
  { duration: '5m', target: 0 },
];

export const spikeStages = [
  { duration: '30s', target: 5 },
  { duration: '10s', target: 200 },
  { duration: '3m',  target: 200 },
  { duration: '10s', target: 5 },
  { duration: '3m',  target: 5 },
];

export const soakStages = [
  { duration: '2m',  target: 10 },
  { duration: '10m', target: 10 },
  { duration: '2m',  target: 0 },
];
