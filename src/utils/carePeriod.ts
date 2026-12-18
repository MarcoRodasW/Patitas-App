// Calendar dates are local YYYY-MM-DD strings. UTC arithmetic avoids DST offsets.
export function carePeriod(anchor: string, frequency: 'daily' | 'weekly' | 'monthly', today: string) {
  const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10);
  const current = today < anchor ? anchor : today;
  if (frequency === 'monthly') {
    const [year, month] = current.split('-').map(Number);
    const target = Number(anchor.slice(-2));
    const boundary = (index: number) => {
      const last = new Date(Date.UTC(year, index + 1, 0)).getUTCDate();
      return iso(Date.UTC(year, index, Math.min(target, last)));
    };
    const index = current < boundary(month - 1) ? month - 2 : month - 1;
    return { start: boundary(index), next: boundary(index + 1) };
  }
  const interval = (frequency === 'weekly' ? 7 : 1) * 86400000;
  const now = Date.parse(current);
  const start = now - (now - Date.parse(anchor)) % interval;
  return { start: iso(start), next: iso(start + interval) };
}
