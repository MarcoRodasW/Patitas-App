import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { distanceKm, nearest } from '../src/utils/vets.ts';

const vets = JSON.parse(readFileSync(new URL('../src/data/vets.json', import.meta.url), 'utf8'));
const tegucigalpa = { lat: 14.08, lon: -87.21 };
const sanPedroSula = { lat: 15.5, lon: -88.03 };

test('distance between Tegucigalpa and San Pedro Sula', () => {
  assert.equal(distanceKm(tegucigalpa, tegucigalpa), 0);
  assert.ok(Math.abs(distanceKm(tegucigalpa, sanPedroSula) - 181) < 2);
});

test('sorts the nearest vets first without changing the data', () => {
  const before = JSON.stringify(vets);
  for (const city of [tegucigalpa, sanPedroSula]) {
    const distances = nearest(vets, city).map(vet => distanceKm(city, vet));
    assert.deepEqual(distances, [...distances].sort((a, b) => a - b));
    assert.ok(distances[0] < 5);
  }
  assert.equal(JSON.stringify(vets), before);
});

test('data is valid', () => {
  assert.equal(new Set(vets.map(vet => vet.id)).size, vets.length);
  for (const vet of vets) {
    assert.ok(vet.name);
    assert.ok(vet.lat > 12.9 && vet.lat < 16.6 && vet.lon > -89.4 && vet.lon < -83.1);
    assert.ok(vet.phone === null || /^\+\d{8,15}$/.test(vet.phone));
  }
});
