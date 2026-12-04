import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BANK_DETAILS,
  CAUSE_CONFIGS,
  buildCausale,
  buildCopyAllText,
  calculateImpact,
  formatEuro,
  parseAmountInput,
} from './donation';

test('formatEuro formats Italian currency deterministically', () => {
  assert.equal(formatEuro(1.25), '1,25 €');
  assert.equal(formatEuro(10), '10,00 €');
  assert.equal(formatEuro(60), '60,00 €');
  assert.equal(formatEuro(1250.5), '1.250,50 €');
});

test('parseAmountInput parses valid comma and dot decimals and rejects invalid values', () => {
  assert.equal(parseAmountInput('25', 1.25), 25);
  assert.equal(parseAmountInput('12,50', 1.25), 12.5);
  assert.equal(parseAmountInput('15.75 €', 1.25), 15.75);
  assert.equal(parseAmountInput('0', 1.25), null);
  assert.equal(parseAmountInput('0.50', 1.25), null);
  assert.equal(parseAmountInput('-10', 1.25), null);
  assert.equal(parseAmountInput('abc', 1.25), null);
  assert.equal(parseAmountInput('999999', 1.25), null);
});

test('calculateImpact for food progresses smoothly through all 7 visual tiers without 0 pasti', () => {
  assert.equal(CAUSE_CONFIGS.food.tiers.length, 7);

  assert.equal(calculateImpact('food', 1.25).tierIndex, 0);
  assert.equal(calculateImpact('food', 1.25).primaryMetric, '1 pasto');

  assert.equal(calculateImpact('food', 5).tierIndex, 1);
  assert.equal(calculateImpact('food', 10).tierIndex, 2);
  assert.equal(calculateImpact('food', 20).tierIndex, 3);
  assert.equal(calculateImpact('food', 25).tierIndex, 4);
  assert.equal(calculateImpact('food', 30).tierIndex, 5);

  const large = calculateImpact('food', 60);
  assert.equal(large.tierIndex, 6);
  assert.equal(large.primaryMetric, '48 pasti');
  assert.ok(large.breakdown.length >= 2);
});

test('calculateImpact for cold progresses through all 4 visual tiers accurately', () => {
  assert.equal(CAUSE_CONFIGS.cold.tiers.length, 4);

  const t0 = calculateImpact('cold', 5);
  assert.equal(t0.tierIndex, 0);
  assert.match(t0.primaryMetric, /kit lana/i);

  const t1 = calculateImpact('cold', 15);
  assert.equal(t1.tierIndex, 1);
  assert.match(t1.primaryMetric, /coperta termica/i);

  const t2 = calculateImpact('cold', 25);
  assert.equal(t2.tierIndex, 2);

  const t3 = calculateImpact('cold', 60);
  assert.equal(t3.tierIndex, 3);
  assert.match(t3.primaryMetric, /2 sacchi a pelo/i);
});

test('buildCausale personalizes by cause and optional dua safely', () => {
  assert.equal(buildCausale('food', false, '', false), BANK_DETAILS.baseCausale);
  assert.equal(buildCausale('food', false, '', true), 'Donazione Team Sadaqa - Pasti');
  assert.equal(
    buildCausale('cold', true, '', true),
    'Donazione Team Sadaqa - Emergenza Freddo (con Dua)'
  );
  assert.equal(
    buildCausale('cold', true, 'Per mia madre', true),
    'Donazione Team Sadaqa - Emergenza Freddo (Dua: Per mia madre)'
  );
});

test('buildCopyAllText contains all real Team Sadaqa bank fields', () => {
  const text = buildCopyAllText(25, 'Donazione Team Sadaqa - Pasti');
  assert.match(text, /IT85E0623001653000044757053/);
  assert.match(text, /Team Sadaqa/);
  assert.match(text, /25,00 €/);
  assert.match(text, /Donazione Team Sadaqa - Pasti/);
});
