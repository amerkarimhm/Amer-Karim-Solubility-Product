// Amer Karim Solubility Product - Ksp, molar solubility, the common ion effect and precipitation (no DOM)
(function (root) {
  'use strict';

  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function positive(v, name) {
    var n = real(v, name);
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }
  function ions(v, name) {
    var n = real(v, name);
    if (n !== Math.round(n) || n < 1) throw new Error(name + ' لازم يكون عدد صحيح من 1 وطالع');
    return n;
  }
  // Keep ten significant figures whatever the size of the number, so a solubility of 1e-5 and a Ksp of
  // 1e-12 both keep their digits instead of being rounded away.
  function tidy(x) {
    if (x === 0 || !isFinite(x)) return x;
    var factor = Math.pow(10, 9 - Math.floor(Math.log10(Math.abs(x))));
    return Math.round(x * factor) / factor;
  }

  // Ksp = (a s)^a (b s)^b for a salt that gives a cations and b anions from one formula unit.
  function kspFromSolubility(solubility, cationCount, anionCount) {
    var s = positive(solubility, 'الذوبانية');
    var a = ions(cationCount, 'عدد الكاتيونات');
    var b = ions(anionCount, 'عدد الأنيونات');
    return tidy(Math.pow(a * s, a) * Math.pow(b * s, b));
  }

  // The other way round: the molar solubility from Ksp.
  function solubilityFromKsp(ksp, cationCount, anionCount) {
    var k = positive(ksp, 'حاصل الإذابة');
    var a = ions(cationCount, 'عدد الكاتيونات');
    var b = ions(anionCount, 'عدد الأنيونات');
    return tidy(Math.pow(k / (Math.pow(a, a) * Math.pow(b, b)), 1 / (a + b)));
  }

  // The same solubility in grams per litre.
  function solubilityInGrams(solubility, molarMass) {
    return tidy(positive(solubility, 'الذوبانية') * positive(molarMass, 'الكتلة المولية'));
  }

  // The common ion effect: with the ion already in solution at a known concentration the solubility drops.
  // The ion that is already there is treated as fixed, which is what makes the salt less soluble.
  function commonIonSolubility(ksp, cationCount, anionCount, commonIonConcentration, commonIsCation) {
    var k = positive(ksp, 'حاصل الإذابة');
    var a = ions(cationCount, 'عدد الكاتيونات');
    var b = ions(anionCount, 'عدد الأنيونات');
    var c = positive(commonIonConcentration, 'تركيز الأيون المشترك');
    if (commonIsCation) return tidy(Math.pow(k / (Math.pow(c, a) * Math.pow(b, b)), 1 / b));
    return tidy(Math.pow(k / (Math.pow(a, a) * Math.pow(c, b)), 1 / a));
  }

  // The reaction quotient for the two ion concentrations, to compare against Ksp.
  function reactionQuotient(cationConcentration, anionConcentration, cationCount, anionCount) {
    var c = positive(cationConcentration, 'تركيز الكاتيون');
    var d = positive(anionConcentration, 'تركيز الأنيون');
    var a = ions(cationCount, 'عدد الكاتيونات');
    var b = ions(anionCount, 'عدد الأنيونات');
    return tidy(Math.pow(c, a) * Math.pow(d, b));
  }

  // Whether a precipitate forms: only when the quotient is bigger than Ksp.
  function willPrecipitate(quotient, ksp) {
    return real(quotient, 'حاصل التفاعل') > positive(ksp, 'حاصل الإذابة');
  }

  // A sentence for the page, so the answer is not just a bare yes or no.
  function describe(quotient, ksp) {
    var q = real(quotient, 'حاصل التفاعل');
    var k = positive(ksp, 'حاصل الإذابة');
    if (q > k) return 'حاصل التفاعل أكبر من Ksp، فالملح بيترسب';
    if (q < k) return 'حاصل التفاعل أصغر من Ksp، فمفيش ترسيب والمحلول لسه مشبعش';
    return 'حاصل التفاعل يساوي Ksp بالظبط، والمحلول مشبع';
  }

  var api = {
    kspFromSolubility: kspFromSolubility,
    solubilityFromKsp: solubilityFromKsp,
    solubilityInGrams: solubilityInGrams,
    commonIonSolubility: commonIonSolubility,
    reactionQuotient: reactionQuotient,
    willPrecipitate: willPrecipitate,
    describe: describe
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.SolubilityProduct = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);