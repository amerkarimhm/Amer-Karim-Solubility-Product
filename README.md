# Amer Karim - Solubility Product

The solubility chapter of the Thanawiya chemistry course as a working page: the molar solubility from
Ksp and back, the solubility in grams per litre, what a common ion already in the solution does to it,
and whether a salt precipitates from given ion concentrations.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **The solubility from Ksp**: `Ksp = (a s)^a (b s)^b` solved for `s`, which handles a salt that gives
  one ion of each (silver chloride), two cations to one anion (silver chromate) or one cation to two
  anions (calcium fluoride), and gives the same figure in grams per litre through the molar mass.
- **Ksp from a measured solubility**: the same expression the other way round, so a solubility can be
  taken out and fed back in to the same Ksp.
- **The common ion effect**: with one of the ions already in the solution at a known concentration, the
  solubility falls, and the page says by how many times. Silver chloride in a tenth molar chloride
  solution is a hundred thousand times less soluble than in pure water.
- **Whether a precipitate forms**: the reaction quotient against Ksp, with a sentence under the answer:
  above Ksp it precipitates, below it nothing forms, and exactly at Ksp the solution is saturated.
- **Digits kept whatever the size**: numbers are rounded to ten significant figures rather than to a
  fixed number of decimal places, so a Ksp of 1.1e-12 keeps its digits instead of rounding to 1e-12.
- Refusals: a Ksp, solubility, concentration or molar mass of zero or less, and a count of ions that is
  not a whole number from one up.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - every calculation, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/solubility-product.test.mjs` - the suite.

## License

MIT, Amer Karim.