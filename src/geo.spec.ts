import { expect, test } from 'bun:test';
import { deg2rad, EARTH_RADIUS_IN_METERS, haversin } from './geo';

test('deg2rad', () => {
  expect(deg2rad(180)).toBeCloseTo(Math.PI);
  expect(deg2rad(-45)).toBeCloseTo(-Math.PI / 4);
});

test('haversin', () => {
  expect(haversin(0)).toBe(0);
  expect(haversin(Math.PI / 2)).toBeCloseTo(0.5);
});

test('gives the Paris-London distance', () => {
  const [parisLat, parisLon] = [48.8566, 2.3522].map(deg2rad);
  const [londonLat, londonLon] = [51.5074, -0.1278].map(deg2rad);
  const h =
    haversin(londonLat - parisLat) +
    Math.cos(parisLat) * Math.cos(londonLat) * haversin(londonLon - parisLon);
  const km = (2 * EARTH_RADIUS_IN_METERS * Math.asin(Math.sqrt(h))) / 1000;

  expect(Math.round(km)).toBe(344);
});
