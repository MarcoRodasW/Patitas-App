import assert from 'node:assert/strict';
import test from 'node:test';
import { carePeriod } from '../src/utils/carePeriod.ts';

const cases = [
  ['daily', '2026-01-01', '2026-01-31', '2026-01-31', '2026-02-01'],
  ['weekly', '2025-12-31', '2026-01-06', '2025-12-31', '2026-01-07'],
  ['weekly', '2025-12-31', '2026-01-07', '2026-01-07', '2026-01-14'],
  ['monthly', '2026-01-31', '2026-02-27', '2026-01-31', '2026-02-28'],
  ['monthly', '2026-01-31', '2026-02-28', '2026-02-28', '2026-03-31'],
  ['monthly', '2026-01-31', '2026-03-30', '2026-02-28', '2026-03-31'],
  ['monthly', '2024-01-31', '2024-02-29', '2024-02-29', '2024-03-31'],
  ['monthly', '2025-12-15', '2026-01-01', '2025-12-15', '2026-01-15'],
];

for (const [frequency, anchor, today, start, next] of cases) {
  test(`${frequency} from ${anchor} on ${today}`, () => {
    assert.deepEqual(carePeriod(anchor, frequency, today), { start, next });
  });
}
