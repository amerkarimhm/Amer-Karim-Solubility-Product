import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const S = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("the molar solubility from Ksp, one ion of each", () => {
  close(S.solubilityFromKsp(1.8e-10, 1, 1), 1.3416407865e-5, 1e-14, "silver chloride");
  close(S.solubilityFromKsp(1.1e-10, 1, 1), 1.0488088482e-5, 1e-14, "barium sulfate");
  assert.throws(() => S.solubilityFromKsp(0, 1, 1), /أكبر من صفر/);
  assert.throws(() => S.solubilityFromKsp(1e-10, 0, 1), /من 1 وطالع/);
});

test("the molar solubility when the formula unit gives several ions", () => {
  close(S.solubilityFromKsp(1.1e-12, 2, 1), 6.50296e-5, 1e-9, "silver chromate, two silver to one chromate");
  close(S.solubilityFromKsp(2.5e-14, 1, 2), 1.84201e-5, 1e-9, "calcium fluoride the other way round");
  assert.throws(() => S.solubilityFromKsp(1e-12, 2.5, 1), /عدد صحيح/);
});

test("Ksp from a measured solubility, and the answer fed back", () => {
  close(S.kspFromSolubility(1.3416407865e-5, 1, 1), 1.8e-10, 1e-20, "silver chloride");
  const chromate = S.solubilityFromKsp(1.1e-12, 2, 1);
  close(S.kspFromSolubility(chromate, 2, 1), 1.1e-12, 1e-16, "silver chromate out and back in");
  const s = S.solubilityFromKsp(4e-11, 1, 1);
  close(S.kspFromSolubility(s, 1, 1), 4e-11, 1e-20, "solubility out and back in");
  assert.throws(() => S.kspFromSolubility(0, 1, 1), /أكبر من صفر/);
});

test("the solubility in grams per litre", () => {
  close(S.solubilityInGrams(1.0488088482e-5, 233), 2.4437246e-3, 1e-10, "barium sulfate in grams");
  close(S.solubilityInGrams(1e-5, 100), 1e-3, 1e-15, "a simple case");
  assert.throws(() => S.solubilityInGrams(1e-5, 0), /أكبر من صفر/);
});

test("the common ion effect", () => {
  const withChloride = S.commonIonSolubility(1.8e-10, 1, 1, 0.1, false);
  close(withChloride, 1.8e-9, 1e-18, "silver chloride in a tenth molar chloride solution");
  const plain = S.solubilityFromKsp(1.8e-10, 1, 1);
  assert.ok(withChloride < plain, "the common ion makes it less soluble");
  const withSilver = S.commonIonSolubility(1.8e-10, 1, 1, 0.1, true);
  close(withSilver, 1.8e-9, 1e-18, "the same with silver already there");
  const chromate = S.commonIonSolubility(1.1e-12, 2, 1, 0.1, true);
  close(chromate, 1.1e-10, 1e-16, "silver chromate in a tenth molar silver solution");
});

test("whether a precipitate forms", () => {
  assert.equal(S.reactionQuotient(1e-4, 1e-4, 1, 1), 1e-8);
  assert.equal(S.reactionQuotient(0.1, 0.1, 2, 1), 1e-3);
  assert.equal(S.willPrecipitate(1e-8, 1.8e-10), true, "the quotient is past Ksp");
  assert.equal(S.willPrecipitate(1e-12, 1.8e-10), false, "and below it nothing forms");
  assert.equal(S.willPrecipitate(1.8e-10, 1.8e-10), false, "exactly at Ksp is saturated, not a precipitate");
  assert.match(S.describe(1e-8, 1.8e-10), /بيترسب/);
  assert.match(S.describe(1e-12, 1.8e-10), /مفيش ترسيب/);
  assert.match(S.describe(1.8e-10, 1.8e-10), /مشبع/);
  assert.throws(() => S.willPrecipitate(1e-8, 0), /أكبر من صفر/);
});