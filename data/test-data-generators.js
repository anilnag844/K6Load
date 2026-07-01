export function randomEmail() {
  return `user_${Math.random().toString(36).slice(2, 9)}@example.com`;
}

export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
