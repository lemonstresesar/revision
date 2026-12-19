import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evalExamCubic,
  runDichotomy,
  convertToIEEE754,
  computeDivisibilityInclusionExclusion,
  computeGroupedStats,
  analyzeIPv4Subnet,
  computeOhadaBalance,
  solveFarmerLP,
} from './mathLabs';

test('GI 322 RAT: dichotomy on x^3 - 4x + 1 over [0, 1] matches exact values', () => {
  const steps = runDichotomy(evalExamCubic, 0, 1, 4);
  assert.equal(steps.length, 4);
  assert.equal(steps[0].c, 0.5);
  assert.ok(Math.abs(steps[0].fc - -0.875) < 1e-9);
  assert.equal(steps[1].c, 0.25);
  assert.ok(Math.abs(steps[1].fc - 0.015625) < 1e-9);
  assert.equal(steps[2].c, 0.375);
  assert.ok(Math.abs(steps[2].fc - -0.447265625) < 1e-9);
  assert.equal(steps[3].c, 0.3125);
  assert.ok(Math.abs(steps[3].fc - -0.219482421875) < 1e-9);
});

test('GI 322 SN: IEEE 754 representation of 85.125 matches choice B', () => {
  const res = convertToIEEE754(85.125);
  assert.equal(res.signBit, '0');
  assert.equal(res.exponentBits, '10000101');
  assert.equal(res.mantissaBits, '01010100100000000000000');
  assert.equal(res.unbiasedExponent, 6);
});

test('GI 321 SN Q5: inclusion-exclusion gives 41 students choosing none', () => {
  const res = computeDivisibilityInclusionExclusion(120, 2, 5, 7);
  assert.equal(res.countA, 60);
  assert.equal(res.countB, 24);
  assert.equal(res.countC, 17);
  assert.equal(res.countAB, 12);
  assert.equal(res.countAC, 8);
  assert.equal(res.countBC, 3);
  assert.equal(res.countABC, 1);
  assert.equal(res.union, 79);
  assert.equal(res.none, 41);
});

test('GI 323 SN & RAT: grouped statistics match verified exact math', () => {
  const sn = computeGroupedStats([
    { min: 100, max: 150, count: 1 },
    { min: 150, max: 170, count: 2 },
    { min: 170, max: 180, count: 3 },
    { min: 180, max: 200, count: 5 },
    { min: 200, max: 230, count: 6 },
  ]);
  assert.equal(sn.n, 17);
  assert.ok(Math.abs(sn.mean - 188.8235) < 0.01);
  assert.ok(Math.abs(sn.variance - 613.32) < 0.05);
  assert.ok(Math.abs(sn.median - 190) < 0.01);

  const rat = computeGroupedStats([
    { min: 150, max: 155, count: 3 },
    { min: 155, max: 160, count: 5 },
    { min: 160, max: 165, count: 8 },
    { min: 165, max: 170, count: 10 },
    { min: 170, max: 175, count: 7 },
    { min: 175, max: 180, count: 5 },
    { min: 180, max: 185, count: 2 },
  ]);
  assert.equal(rat.n, 40);
  assert.equal(rat.mean, 167);
  assert.ok(Math.abs(rat.variance - 62.25) < 0.01);
  assert.ok(Math.abs(rat.stdDev - 7.89) < 0.01);
});

test('GI 314 SN: IPv4 subnet analysis matches exam cases', () => {
  const classC = analyzeIPv4Subnet('198.198.12.37', 24);
  assert.equal(classC.valid, true);
  assert.equal(classC.ipClass, 'C');
  assert.equal(classC.network, '198.198.12.0');
  assert.equal(classC.broadcast, '198.198.12.255');
  assert.equal(classC.usableHosts, 254);

  const host2 = analyzeIPv4Subnet('128.96.34.139', 25);
  assert.equal(host2.network, '128.96.34.128');
  assert.equal(host2.broadcast, '128.96.34.255');
  assert.equal(host2.mask, '255.255.255.128');
});

test('GI 332 SN Ex2 & Ex3: OHADA balance sheet equations hold', () => {
  const ex2 = computeOhadaBalance(
    [1200000, 2000000, 6000000, 7600000, 5600000, 1400000, 350000, 3500000, 5600000, 1200000, 3000000, 265000, 870000],
    [29635000, 750000],
    [3500000, 2800000, 1700000, 200000]
  );
  assert.equal(ex2.totalActif, 38585000);
  assert.equal(ex2.resultat, 0);
  assert.equal(ex2.isBalanced, true);

  const ex3 = computeOhadaBalance(
    [8500000, 1450000, 2300000, 730000, 165000],
    [6800000],
    [4200000, 500000]
  );
  assert.equal(ex3.totalActif, 13145000);
  assert.equal(ex3.resultat, 1645000);
  assert.equal(ex3.situationNetteActifNet, 8445000);
  assert.equal(ex3.situationNetteCapitaux, 8445000);
  assert.equal(ex3.isBalanced, true);
});

test('GI 324 SN: farmer linear program finds exact optimum (3, 2) => 22', () => {
  const res = solveFarmerLP(4, 5, 8, 7, 3);
  assert.ok(Math.abs(res.optimalX - 3) < 1e-6);
  assert.ok(Math.abs(res.optimalY - 2) < 1e-6);
  assert.ok(Math.abs(res.optimalZ - 22) < 1e-6);
});
