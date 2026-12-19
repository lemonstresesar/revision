export interface DichotomyStep {
  n: number;
  a: number;
  b: number;
  c: number;
  fa: number;
  fc: number;
  sign: '+' | '-' | '0';
  width: number;
}

export function evalExamCubic(x: number): number {
  return x * x * x - 4 * x + 1;
}

export function evalSquareMinusTwo(x: number): number {
  return x * x - 2;
}

export function evalCosMinusX(x: number): number {
  return Math.cos(x) - x;
}

export function runDichotomy(
  fn: (x: number) => number,
  aStart: number,
  bStart: number,
  iterations: number
): DichotomyStep[] {
  const steps: DichotomyStep[] = [];
  let a = aStart;
  let b = bStart;
  const maxIter = Math.max(1, Math.min(iterations, 15));

  for (let n = 0; n < maxIter; n++) {
    const c = (a + b) / 2;
    const fa = fn(a);
    const fc = fn(c);
    const sign: '+' | '-' | '0' = fc === 0 ? '0' : fc > 0 ? '+' : '-';

    steps.push({
      n,
      a,
      b,
      c,
      fa,
      fc,
      sign,
      width: Math.abs(b - a),
    });

    if (fc === 0) break;
    if (fa * fc < 0) {
      b = c;
    } else {
      a = c;
    }
  }
  return steps;
}

export interface IEEE754Result {
  input: number;
  signBit: '0' | '1';
  exponentBits: string;
  mantissaBits: string;
  unbiasedExponent: number | null;
  biasedExponent: number | null;
  fullBinary: string;
  hex: string;
  scientificBinary: string;
  isSpecial: boolean;
}

export function convertToIEEE754(value: number): IEEE754Result {
  const buf = new ArrayBuffer(4);
  const view = new DataView(buf);
  view.setFloat32(0, value, false);
  const uint = view.getUint32(0, false);
  const bits = uint.toString(2).padStart(32, '0');
  const signBit = bits[0] as '0' | '1';
  const exponentBits = bits.slice(1, 9);
  const mantissaBits = bits.slice(9);
  const hex = '0x' + uint.toString(16).toUpperCase().padStart(8, '0');

  const rawExp = parseInt(exponentBits, 2);
  const isSpecial = rawExp === 0 || rawExp === 255;

  if (isSpecial) {
    return {
      input: value,
      signBit,
      exponentBits,
      mantissaBits,
      unbiasedExponent: rawExp === 0 ? null : null,
      biasedExponent: rawExp,
      fullBinary: `${signBit} ${exponentBits} ${mantissaBits}`,
      hex,
      scientificBinary: rawExp === 0 ? '0' : Number.isNaN(value) ? 'NaN' : 'Inf',
      isSpecial: true,
    };
  }

  const unbiasedExponent = rawExp - 127;
  const trimmedMantissa = mantissaBits.replace(/0+$/, '') || '0';
  const scientificBinary = `${signBit === '1' ? '-' : ''}1.${trimmedMantissa} × 2^${unbiasedExponent}`;

  return {
    input: value,
    signBit,
    exponentBits,
    mantissaBits,
    unbiasedExponent,
    biasedExponent: rawExp,
    fullBinary: `${signBit} ${exponentBits} ${mantissaBits}`,
    hex,
    scientificBinary,
    isSpecial: false,
  };
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.floor(a));
  let y = Math.abs(Math.floor(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function lcm(a: number, b: number): number {
  return Math.abs(a * b) / gcd(a, b);
}

export interface InclusionExclusionResult {
  total: number;
  countA: number;
  countB: number;
  countC: number;
  countAB: number;
  countAC: number;
  countBC: number;
  countABC: number;
  union: number;
  none: number;
  onlyA: number;
  onlyB: number;
  onlyC: number;
  onlyAB: number;
  onlyAC: number;
  onlyBC: number;
}

export function computeDivisibilityInclusionExclusion(
  total: number,
  d1: number,
  d2: number,
  d3: number
): InclusionExclusionResult {
  const n = Math.max(1, Math.floor(total));
  const a = Math.max(1, Math.floor(d1));
  const b = Math.max(1, Math.floor(d2));
  const c = Math.max(1, Math.floor(d3));

  const countA = Math.floor(n / a);
  const countB = Math.floor(n / b);
  const countC = Math.floor(n / c);
  const ab = lcm(a, b);
  const ac = lcm(a, c);
  const bc = lcm(b, c);
  const abc = lcm(ab, c);
  const countAB = Math.floor(n / ab);
  const countAC = Math.floor(n / ac);
  const countBC = Math.floor(n / bc);
  const countABC = Math.floor(n / abc);

  const union = countA + countB + countC - countAB - countAC - countBC + countABC;
  const none = n - union;

  return {
    total: n,
    countA,
    countB,
    countC,
    countAB,
    countAC,
    countBC,
    countABC,
    union,
    none,
    onlyAB: countAB - countABC,
    onlyAC: countAC - countABC,
    onlyBC: countBC - countABC,
    onlyA: countA - countAB - countAC + countABC,
    onlyB: countB - countAB - countBC + countABC,
    onlyC: countC - countAC - countBC + countABC,
  };
}

export interface StatClass {
  min: number;
  max: number;
  count: number;
}

export interface GroupedStatsResult {
  n: number;
  sumNiXi: number;
  sumNiXi2: number;
  mean: number;
  variance: number;
  stdDev: number;
  q1: number;
  median: number;
  q3: number;
  iqr: number;
  rows: Array<{
    min: number;
    max: number;
    center: number;
    count: number;
    freq: number;
    cumCount: number;
    cumFreq: number;
    niXi: number;
    niXi2: number;
  }>;
}

function interpolateQuantile(classes: StatClass[], total: number, rank: number): number {
  let cum = 0;
  for (const cls of classes) {
    if (cum + cls.count >= rank && cls.count > 0) {
      return cls.min + ((rank - cum) / cls.count) * (cls.max - cls.min);
    }
    cum += cls.count;
  }
  return classes[classes.length - 1]?.max ?? 0;
}

export function computeGroupedStats(classes: StatClass[]): GroupedStatsResult {
  const valid = classes.filter((c) => c.max > c.min && c.count >= 0);
  const n = valid.reduce((acc, c) => acc + c.count, 0);
  let cum = 0;
  let sumNiXi = 0;
  let sumNiXi2 = 0;

  const rows = valid.map((cls) => {
    const center = (cls.min + cls.max) / 2;
    const niXi = cls.count * center;
    const niXi2 = cls.count * center * center;
    cum += cls.count;
    sumNiXi += niXi;
    sumNiXi2 += niXi2;
    return {
      min: cls.min,
      max: cls.max,
      center,
      count: cls.count,
      freq: n > 0 ? cls.count / n : 0,
      cumCount: cum,
      cumFreq: n > 0 ? cum / n : 0,
      niXi,
      niXi2,
    };
  });

  const mean = n > 0 ? sumNiXi / n : 0;
  const variance = n > 0 ? Math.max(0, sumNiXi2 / n - mean * mean) : 0;
  const stdDev = Math.sqrt(variance);
  const q1 = n > 0 ? interpolateQuantile(valid, n, n * 0.25) : 0;
  const median = n > 0 ? interpolateQuantile(valid, n, n * 0.5) : 0;
  const q3 = n > 0 ? interpolateQuantile(valid, n, n * 0.75) : 0;

  return {
    n,
    sumNiXi,
    sumNiXi2,
    mean,
    variance,
    stdDev,
    q1,
    median,
    q3,
    iqr: q3 - q1,
    rows,
  };
}

export interface IPv4SubnetInfo {
  valid: boolean;
  ip: string;
  prefix: number;
  mask: string;
  ipClass: 'A' | 'B' | 'C' | 'D' | 'E';
  network: string;
  broadcast: string;
  firstHost: string;
  lastHost: string;
  usableHosts: number;
  isPrivate: boolean;
}

function intToIp(val: number): string {
  return [
    (val >>> 24) & 255,
    (val >>> 16) & 255,
    (val >>> 8) & 255,
    val & 255,
  ].join('.');
}

export function analyzeIPv4Subnet(ipStr: string, prefix: number): IPv4SubnetInfo {
  const parts = ipStr.trim().split('.');
  const nums = parts.map((p) => Number(p));
  const invalidBase: IPv4SubnetInfo = {
    valid: false,
    ip: ipStr,
    prefix,
    mask: '—',
    ipClass: 'C',
    network: '—',
    broadcast: '—',
    firstHost: '—',
    lastHost: '—',
    usableHosts: 0,
    isPrivate: false,
  };

  if (
    parts.length !== 4 ||
    parts.some((p) => p === '' || !/^\d+$/.test(p)) ||
    nums.some((n) => n < 0 || n > 255) ||
    !Number.isInteger(prefix) ||
    prefix < 0 ||
    prefix > 32
  ) {
    return invalidBase;
  }

  const ipInt =
    (((nums[0] << 24) >>> 0) + (nums[1] << 16) + (nums[2] << 8) + nums[3]) >>> 0;
  const maskInt = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const networkInt = (ipInt & maskInt) >>> 0;
  const broadcastInt = (networkInt | (~maskInt >>> 0)) >>> 0;

  const firstOctet = nums[0];
  let ipClass: 'A' | 'B' | 'C' | 'D' | 'E' = 'A';
  if (firstOctet <= 127) ipClass = 'A';
  else if (firstOctet <= 191) ipClass = 'B';
  else if (firstOctet <= 223) ipClass = 'C';
  else if (firstOctet <= 239) ipClass = 'D';
  else ipClass = 'E';

  const isPrivate =
    firstOctet === 10 ||
    (firstOctet === 172 && nums[1] >= 16 && nums[1] <= 31) ||
    (firstOctet === 192 && nums[1] === 168);

  const usableHosts = prefix >= 31 ? (prefix === 32 ? 1 : 0) : Math.pow(2, 32 - prefix) - 2;

  return {
    valid: true,
    ip: nums.join('.'),
    prefix,
    mask: intToIp(maskInt),
    ipClass,
    network: intToIp(networkInt),
    broadcast: intToIp(broadcastInt),
    firstHost: prefix >= 31 ? intToIp(networkInt) : intToIp((networkInt + 1) >>> 0),
    lastHost: prefix >= 31 ? intToIp(broadcastInt) : intToIp((broadcastInt - 1) >>> 0),
    usableHosts,
    isPrivate,
  };
}

export interface BalanceSummary {
  totalActif: number;
  totalPassifSansResultat: number;
  resultat: number;
  situationNetteActifNet: number;
  situationNetteCapitaux: number;
  isBalanced: boolean;
}

export function computeOhadaBalance(
  actifItems: number[],
  capitauxItems: number[],
  dettesItems: number[]
): BalanceSummary {
  const totalActif = actifItems.reduce((a, b) => a + (Number.isFinite(b) ? b : 0), 0);
  const capitaux = capitauxItems.reduce((a, b) => a + (Number.isFinite(b) ? b : 0), 0);
  const dettes = dettesItems.reduce((a, b) => a + (Number.isFinite(b) ? b : 0), 0);
  const totalPassifSansResultat = capitaux + dettes;
  const resultat = totalActif - totalPassifSansResultat;
  const situationNetteActifNet = totalActif - dettes;
  const situationNetteCapitaux = capitaux + resultat;

  return {
    totalActif,
    totalPassifSansResultat,
    resultat,
    situationNetteActifNet,
    situationNetteCapitaux,
    isBalanced: Math.abs(situationNetteActifNet - situationNetteCapitaux) < 0.01,
  };
}

export interface FarmerLPResult {
  optimalX: number;
  optimalY: number;
  optimalZ: number;
  vertices: Array<{ x: number; y: number; z: number }>;
  bindingConstraints: string[];
}

export function solveFarmerLP(
  profitX: number,
  profitY: number,
  limitA: number,
  limitB: number,
  limitP: number
): FarmerLPResult {
  // Constraints: 2x + y <= limitA, x + 2y <= limitB, y <= limitP, x >= 0, y >= 0
  const candidates: Array<[number, number]> = [
    [0, 0],
    [limitA / 2, 0],
    [limitB, 0],
    [0, limitA],
    [0, limitB / 2],
    [0, limitP],
    // intersections
    [(2 * limitA - limitB) / 3, (2 * limitB - limitA) / 3],
    [(limitA - limitP) / 2, limitP],
    [limitB - 2 * limitP, limitP],
  ];

  const eps = 1e-9;
  const vertices: Array<{ x: number; y: number; z: number }> = [];

  for (const [rawX, rawY] of candidates) {
    if (!Number.isFinite(rawX) || !Number.isFinite(rawY)) continue;
    const x = Math.abs(rawX) < eps ? 0 : rawX;
    const y = Math.abs(rawY) < eps ? 0 : rawY;
    if (x < -eps || y < -eps) continue;
    if (2 * x + y > limitA + eps) continue;
    if (x + 2 * y > limitB + eps) continue;
    if (y > limitP + eps) continue;

    const dup = vertices.some((v) => Math.abs(v.x - x) < 1e-6 && Math.abs(v.y - y) < 1e-6);
    if (!dup) {
      vertices.push({ x, y, z: profitX * x + profitY * y });
    }
  }

  let best = vertices[0] ?? { x: 0, y: 0, z: 0 };
  for (const v of vertices) {
    if (v.z > best.z + eps) {
      best = v;
    }
  }

  const bindingConstraints: string[] = [];
  if (Math.abs(2 * best.x + best.y - limitA) < 1e-5) bindingConstraints.push('Fertilisant A');
  if (Math.abs(best.x + 2 * best.y - limitB) < 1e-5) bindingConstraints.push('Fertilisant B');
  if (Math.abs(best.y - limitP) < 1e-5) bindingConstraints.push('Anti-parasite');

  return {
    optimalX: best.x,
    optimalY: best.y,
    optimalZ: best.z,
    vertices,
    bindingConstraints,
  };
}
