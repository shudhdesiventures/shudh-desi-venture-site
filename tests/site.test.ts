import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getCampaign } from '../src/data/site.ts';

// Month is zero-based. Local time, matching how the site reads the visitor's date.
const campaignOn = (year: number, month: number, day: number, hour = 12) =>
  getCampaign(new Date(year, month, day, hour)).id;

test('a campaign covers its first and last day', () => {
  assert.equal(campaignOn(2026, 11, 1, 0), 'christmas');
  assert.equal(campaignOn(2026, 11, 27, 23), 'christmas');
});

test('the everyday theme shows outside campaign windows', () => {
  assert.equal(campaignOn(2026, 10, 30, 23), 'everyday');
  assert.equal(campaignOn(2026, 11, 28, 0), 'everyday');
});

test('a preview id overrides the date, and unknown ids fall back to everyday', () => {
  const inChristmas = new Date(2026, 11, 10);
  assert.equal(getCampaign(inChristmas, 'diwali').id, 'diwali');
  assert.equal(getCampaign(inChristmas, 'unknown').id, 'everyday');
});
