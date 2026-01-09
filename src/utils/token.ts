export function randomToken(prefix: string) {
  const rand = Math.random().toString(16).slice(2);
  return `${prefix}_${Date.now()}_${rand}`;
}

export function minutesFromNow(minutes: number) {
  return Date.now() + minutes * 60_000;
}

export function daysFromNow(days: number) {
  return Date.now() + days * 24 * 60 * 60_000;
}
