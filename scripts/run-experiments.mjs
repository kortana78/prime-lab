#!/usr/bin/env node
/**
 * PRIME LAB - first reproducible experiment suite.
 *
 * CPU-only, dependency-free. Run with:  node scripts/run-experiments.mjs
 * Output: research/experiment-results.json  and  research/experiment-summary.md
 *
 * Conventions:
 *  - All primality claims from Miller-Rabin are labelled "probable" unless a
 *    deterministic certificate (Lucas/Proth/Lucas-Lehmer) is also checked.
 *  - Operation counts are hardware-independent; wall-clock times are not.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { performance } from "node:perf_hooks";
import os from "node:os";

const HARDWARE = `${os.cpus()?.[0]?.model ?? "unknown CPU"} · ${os.platform()} ${os.release()} · Node ${process.version}`;
const outDir = new URL("../research/", import.meta.url);
mkdirSync(outDir, { recursive: true });

const records = [];
const clock = () => performance.now();
const big = (x) => x.toString();
const short = (x, max = 42) => {
  const s = x.toString();
  return s.length <= max ? s : `${s.slice(0, max)}… (${s.length} digits)`;
};

function record(id, title, started, data, notes = []) {
  const runtimeMs = Math.round(performance.now() - started);
  records.push({ id, title, runtimeMs, hardware: HARDWARE, notes, data });
  console.log(`[${id}] ${title} (${runtimeMs} ms)`);
}

// ---------------------------------------------------------------- arithmetic

function gcd(a, b) {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b) [a, b] = [b, a % b];
  return a;
}

function powmod(base, exp, mod) {
  let r = 1n % mod;
  let b = base % mod;
  let e = exp;
  let squarings = 0;
  let multiplications = 0;
  while (e > 0n) {
    if (e & 1n) {
      r = (r * b) % mod;
      multiplications++;
    }
    e >>= 1n;
    if (e > 0n) {
      b = (b * b) % mod;
      squarings++;
    }
  }
  return { result: r, squarings, multiplications, total: squarings + multiplications };
}

function jacobi(a, n) {
  if (n <= 0n || n % 2n === 0n) throw new Error("jacobi: n must be odd positive");
  a %= n;
  let result = 1;
  while (a !== 0n) {
    while (a % 2n === 0n) {
      a /= 2n;
      const r = n % 8n;
      if (r === 3n || r === 5n) result = -result;
    }
    [a, n] = [n, a];
    if (a % 4n === 3n && n % 4n === 3n) result = -result;
    a %= n;
  }
  return n === 1n ? result : 0;
}

function sieve(limit) {
  const composite = new Uint8Array(limit + 1);
  const primes = [];
  for (let i = 2; i <= limit; i++) {
    if (!composite[i]) {
      primes.push(i);
      if (i * i <= limit) for (let j = i * i; j <= limit; j += i) composite[j] = 1;
    }
  }
  return primes;
}

const SMALL_PRIMES = sieve(1_000_000);

function smallFactor(n, maxPrime = 1_000_000) {
  for (const p of SMALL_PRIMES) {
    if (p > maxPrime) return null;
    const bp = BigInt(p);
    if (bp * bp > n) return null;
    if (n % bp === 0n) return bp;
  }
  return null;
}

function pollardRho(n, maxIter = 250_000) {
  if (n % 2n === 0n) return 2n;
  if (n % 3n === 0n) return 3n;
  for (let c = 1n; c <= 12n; c++) {
    let x = 2n;
    let y = 2n;
    let d = 1n;
    const f = (v) => (v * v + c) % n;
    for (let i = 0; i < maxIter && d === 1n; i++) {
      x = f(x);
      y = f(f(y));
      d = gcd(x - y, n);
    }
    if (d > 1n && d < n) return d;
  }
  return null;
}

function factor(n, budget = 40) {
  const factors = new Map();
  const add = (p) => factors.set(p, (factors.get(p) ?? 0) + 1);
  const stack = [[n, 0]];
  while (stack.length) {
    let [x, depth] = stack.pop();
    if (x === 1n) continue;
    if (x < 1_000_000n) {
      let y = x;
      for (const p of SMALL_PRIMES) {
        const bp = BigInt(p);
        if (bp * bp > y) break;
        while (y % bp === 0n) {
          add(bp);
          y /= bp;
        }
      }
      if (y > 1n) add(y);
      continue;
    }
    const f = smallFactor(x);
    if (f) {
      add(f);
      stack.push([x / f, depth + 1]);
      continue;
    }
    if (depth > budget) {
      add(x); // unfactored composite kept as a block
      continue;
    }
    const d = pollardRho(x);
    if (d && d !== x) {
      stack.push([d, depth + 1]);
      stack.push([x / d, depth + 1]);
    } else {
      add(x);
    }
  }
  return [...factors.entries()].sort((a, b) => (a[0] < b[0] ? -1 : 1));
}

// ---------------------------------------------------------------- primality

const MR_BASES_12 = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n];

function millerRabin(n, bases = MR_BASES_12) {
  const ops = { squarings: 0, multiplications: 0 };
  if (n < 2n) return { probable: false, ops };
  for (const p of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]) {
    if (n === p) return { probable: true, ops };
    if (n % p === 0n) return { probable: false, ops };
  }
  let d = n - 1n;
  let s = 0;
  while ((d & 1n) === 0n) {
    d >>= 1n;
    s++;
  }
  for (const a of bases) {
    if (a % n === 0n) continue;
    let x = powmod(a, d, n);
    ops.squarings += x.squarings;
    ops.multiplications += x.multiplications;
    if (x.result === 1n || x.result === n - 1n) continue;
    let witness = true;
    for (let r = 1; r < s; r++) {
      x = { result: (x.result * x.result) % n };
      ops.squarings++;
      if (x.result === n - 1n) {
        witness = false;
        break;
      }
    }
    if (witness) return { probable: false, witness: a, ops };
  }
  return { probable: true, ops };
}

/** Pure strong probable-prime test: no trial-division shortcut, for pseudoprime searches. */
function strongTest(n, bases) {
  let d = n - 1n;
  let s = 0;
  while ((d & 1n) === 0n) {
    d >>= 1n;
    s++;
  }
  for (const a of bases) {
    if (a % n === 0n) continue;
    let x = powmod(a, d, n).result;
    if (x === 1n || x === n - 1n) continue;
    let reachedMinusOne = false;
    for (let r = 1; r < s; r++) {
      x = (x * x) % n;
      if (x === n - 1n) {
        reachedMinusOne = true;
        break;
      }
    }
    if (!reachedMinusOne) return false;
  }
  return true;
}

function fermatTest(n, bases = MR_BASES_12) {
  const ops = { squarings: 0, multiplications: 0 };
  for (const a of bases) {
    if (a % n === 0n) continue;
    const x = powmod(a, n - 1n, n);
    ops.squarings += x.squarings;
    ops.multiplications += x.multiplications;
    if (x.result !== 1n) return { probable: false, witness: a, ops };
  }
  return { probable: true, ops };
}

function solovayStrassen(n, bases = MR_BASES_12) {
  const ops = { squarings: 0, multiplications: 0 };
  if (n < 2n || n % 2n === 0n) return { probable: n === 2n, ops };
  for (const a of bases) {
    if (a % n === 0n) continue;
    const x = powmod(a, (n - 1n) / 2n, n);
    ops.squarings += x.squarings;
    ops.multiplications += x.multiplications;
    const j = jacobi(a, n);
    if (x.result === 0n) return { probable: false, witness: a, ops };
    const jj = j >= 0 ? BigInt(j) : n - BigInt(-j);
    if (x.result !== jj) return { probable: false, witness: a, ops };
  }
  return { probable: true, ops };
}

/** Lucas primality criterion: n prime iff some a has order exactly n-1. Requires n-1 factored. */
function lucasCertificate(n, primeFactors, maxBase = 500n) {
  for (let a = 2n; a <= maxBase; a++) {
    const ops = { squarings: 0, multiplications: 0 };
    const f = powmod(a, n - 1n, n);
    ops.squarings += f.squarings;
    ops.multiplications += f.multiplications;
    if (f.result !== 1n) continue;
    let ok = true;
    for (const q of primeFactors) {
      const x = powmod(a, (n - 1n) / q, n);
      ops.squarings += x.squarings;
      ops.multiplications += x.multiplications;
      if (x.result === 1n) {
        ok = false;
        break;
      }
    }
    if (ok) return { proven: true, witness: a, ops };
  }
  return { proven: false, witness: null, ops: { squarings: 0, multiplications: 0 } };
}

function lucasLehmer(p) {
  const M = (1n << BigInt(p)) - 1n;
  if (p === 2) return { prime: true, mersenne: M, squarings: 0 };
  let s = 4n;
  let squarings = 0;
  for (let i = 0; i < p - 2; i++) {
    s = (s * s - 2n) % M;
    squarings++;
  }
  return { prime: s === 0n, mersenne: M, squarings };
}

function isPrimeProbable(n) {
  return millerRabin(n).probable;
}

// ---------------------------------------------------------------- experiments

// E-001 correctness cross-check
{
  const t = clock();
  let fermatLiars = 0;
  let mrLiars = 0;
  let ssLiars = 0;
  let falseNegatives = 0;
  let carmichael = 0;
  const carmichaelList = [];
  const fermatLiarList = [];
  const limit = 100_000;
  const primeSet = new Set(SMALL_PRIMES);
  const spf = new Uint32Array(limit);
  for (let i = 2; i < limit; i++) {
    if (!spf[i]) for (let j = i; j < limit; j += i) if (!spf[j]) spf[j] = i;
  }
  const isCarmichael = (n) => {
    if (spf[n] === n) return false;
    let m = n;
    const ps = [];
    while (m > 1) {
      const p = spf[m];
      ps.push(p);
      let e = 0;
      while (m % p === 0) {
        m /= p;
        e++;
      }
      if (e > 1) return false; // not squarefree
    }
    return ps.every((p) => (n - 1) % (p - 1) === 0);
  };
  for (let i = 2; i < limit; i++) {
    const n = BigInt(i);
    const prime = primeSet.has(i);
    const mr = millerRabin(n, [2n, 3n, 5n, 7n, 11n]).probable;
    const ss = solovayStrassen(n, [2n, 3n, 5n, 7n, 11n]).probable;
    const fe = fermatTest(n, [2n, 3n, 5n, 7n, 11n]).probable;
    if (prime && (!mr || !ss || !fe)) falseNegatives++;
    if (!prime && mr) mrLiars++;
    if (!prime && ss) ssLiars++;
    if (!prime && fe) {
      fermatLiars++;
      if (fermatLiarList.length < 12) fermatLiarList.push(i);
    }
    if (!prime && isCarmichael(i)) {
      carmichael++;
      if (carmichaelList.length < 12) carmichaelList.push(i);
    }
  }
  record(
    "E-001",
    "Correctness cross-check of Fermat, Miller-Rabin and Solovay-Strassen against trial division",
    t,
    {
      range: `2 <= n < ${limit}`,
      bases: "first five primes: 2,3,5,7,11",
      falseNegatives,
      millerRabinFalsePositives: mrLiars,
      solovayStrassenFalsePositives: ssLiars,
      fermatFalsePositives: fermatLiars,
      firstFermatLiars: fermatLiarList,
      carmichaelNumbersBelowLimit: carmichael,
      firstCarmichaelNumbers: carmichaelList,
    },
    [
      "Fermat false positives are expected and include Carmichael numbers, which pass every coprime base.",
      "The five-base Fermat test is fooled by only a few numbers below 100000; Carmichael numbers are the structural reason it cannot be trusted alone.",
      "Miller-Rabin and Solovay-Strassen found no composite below 100000 that passed five bases.",
    ],
  );
}

// E-002 benchmark by bit size
{
  const t = clock();
  const rows = [];
  let seed = 0x9e3779b9;
  const rnd = () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return seed >>> 0;
  };
  const randomOdd = (bits) => {
    let x = 0n;
    for (let i = 0; i < bits; i += 32) x = (x << 32n) | BigInt(rnd());
    x &= (1n << BigInt(bits)) - 1n;
    x |= 1n;
    x |= 1n << BigInt(bits - 1);
    return x;
  };
  const median = (xs) => {
    const s = [...xs].sort((a, b) => a - b);
    return s[Math.floor(s.length / 2)];
  };
  const randomProbablePrime = (bits) => {
    let x = randomOdd(bits);
    for (;;) {
      if (!smallFactor(x, 10_000) && millerRabin(x, [2n, 3n]).probable) return x;
      x += 2n;
    }
  };
  for (const bits of [32, 64, 128, 256, 512, 1024]) {
    const n = randomProbablePrime(bits);
    const repeats = 5;
    const trialTimes = [];
    const mrTimes = [];
    const ssTimes = [];
    const feTimes = [];
    let trialDivisions = 0;
    let mrOps = 0;
    let ssOps = 0;
    let feOps = 0;
    for (let r = 0; r < repeats; r++) {
      let x = clock();
      trialDivisions = 0;
      for (const p of SMALL_PRIMES) {
        if (BigInt(p) * BigInt(p) > n) break;
        trialDivisions++;
        if (n % BigInt(p) === 0n) break;
      }
      trialTimes.push(clock() - x);

      x = clock();
      const mr = millerRabin(n);
      mrTimes.push(clock() - x);
      mrOps = mr.ops.squarings + mr.ops.multiplications;

      x = clock();
      const ss = solovayStrassen(n);
      ssTimes.push(clock() - x);
      ssOps = ss.ops.squarings + ss.ops.multiplications;

      x = clock();
      const fe = fermatTest(n);
      feTimes.push(clock() - x);
      feOps = fe.ops.squarings + fe.ops.multiplications;
    }
    rows.push({
      bits,
      trialDivisionMs: +median(trialTimes).toFixed(4),
      trialDivisions,
      millerRabinMs: +median(mrTimes).toFixed(4),
      millerRabinModMuls: mrOps,
      solovayStrassenMs: +median(ssTimes).toFixed(4),
      solovayStrassenModMuls: ssOps,
      fermatMs: +median(feTimes).toFixed(4),
      fermatModMuls: feOps,
    });
  }
  record(
    "E-002",
    "Cost profile of classical tests by input size (12 bases for MR/SS/Fermat)",
    t,
    { repeats: 5, rows },
    [
      "Trial division is capped at primes below 10^6, so for large inputs it is an incomplete search, not a primality determination.",
      "Operation counts are exact for the implementation's binary exponentiation.",
    ],
  );
}

// E-003 smallest strong pseudoprime to the first k prime bases
{
  const t = clock();
  const found = {};
  for (let k = 1; k <= 2; k++) found[k] = null;
  const limit = 2_000_000;
  const composite = new Uint8Array(limit);
  for (let i = 2; i * i < limit; i++) if (!composite[i]) for (let j = i * i; j < limit; j += i) composite[j] = 1;
  for (let i = 9; i < limit; i += 2) {
    if (!composite[i]) continue;
    const n = BigInt(i);
    if (n % 3n === 0n || n % 5n === 0n) continue;
    if (strongTest(n, [2n])) {
      if (!found[1]) found[1] = i;
      if (strongTest(n, [2n, 3n]) && !found[2]) found[2] = i;
    }
    if (found[1] && found[2]) break;
  }
  record(
    "E-003",
    "Smallest strong pseudoprimes to the first k prime bases",
    t,
    {
      searchLimit: limit,
      smallestToBase2: found[1],
      smallestToBases2and3: found[2],
      notSearched: "k >= 3 (the known value exceeds this search budget)",
    },
    ["These values are composite numbers that survive strong probable-prime tests; they are not primes."],
  );
}

// E-004 palindrome prime counts by decimal length
{
  const t = clock();
  const counts = [];
  const examples = {};
  for (let L = 2; L <= 10; L++) {
    const h = Math.ceil(L / 2);
    const lo = 10 ** (h - 1);
    const hi = 10 ** h;
    let count = 0;
    let checked = 0;
    for (let i = lo; i < hi; i++) {
      const s = String(i);
      const pal = L % 2 === 0 ? s + [...s].reverse().join("") : s + [...s].slice(0, -1).reverse().join("");
      if (pal.length !== L) continue;
      if (pal[0] === "0") continue;
      checked++;
      const n = BigInt(pal);
      if (n % 3n === 0n && n !== 3n) continue;
      if (millerRabin(n, [2n, 3n, 5n, 7n, 11n]).probable) {
        count++;
        if (!examples[L]) examples[L] = Number(pal);
      }
    }
    counts.push({ digits: L, checked, probablePrimes: count, first: examples[L] ?? null, evenLength: L % 2 === 0 });
  }
  record(
    "E-004",
    "Palindromic prime counts by decimal length up to 10 digits",
    t,
    { counts },
    [
      "Every even-length decimal palindrome is divisible by 11, so its only possible prime is 11 itself (length 2).",
      "Counts for odd lengths are probable-prime counts (five Miller-Rabin bases).",
    ],
  );
}

// E-005 repunit probable primes
{
  const t = clock();
  const hits = [];
  const composites = [];
  for (const n of SMALL_PRIMES.filter((p) => p <= 1000)) {
    const R = (10n ** BigInt(n) - 1n) / 9n;
    if (millerRabin(R, [2n, 3n, 5n, 7n]).probable) hits.push(n);
    else composites.push(n);
  }
  record(
    "E-005",
    "Repunit R_n = (10^n-1)/9: probable primes for prime n up to 1000",
    t,
    { hits, testedPrimeExponents: SMALL_PRIMES.filter((p) => p <= 1000).length, compositeCount: composites.length },
    [
      "If R_n is prime then n is prime (proved, PL-P-006); composite n are not tested.",
      "These are probable primes from four bases, not proofs.",
    ],
  );
}

// E-006 repdigit obstruction
{
  const t = clock();
  let violations = 0;
  let tested = 0;
  for (let d = 2; d <= 9; d++) {
    for (let n = 2; n <= 300; n++) {
      const N = BigInt(d) * (10n ** BigInt(n) - 1n) / 9n;
      tested++;
      if (N % BigInt(d) !== 0n) violations++;
    }
  }
  record(
    "E-006",
    "Repdigits d·R_n are composite for every d>1",
    t,
    { tested, violations, range: "d = 2..9, n = 1..300" },
    ["Proof, not just computation: d divides d·R_n and d·R_n > d, so the number has a proper divisor."],
  );
}

// E-007 polynomial families
{
  const t = clock();
  const eulerRun = [];
  let n = 0;
  while (isPrimeProbable(BigInt(n * n + n + 41))) {
    eulerRun.push(n);
    n++;
    if (n > 1000) break;
  }
  const eulerFailures = [];
  for (let m = n; m < n + 50; m++) {
    const v = m * m + m + 41;
    if (!isPrimeProbable(BigInt(v))) eulerFailures.push({ n: m, value: v });
  }

  let n2p1Count = 0;
  const n2p1First = [];
  for (let i = 1; i <= 100_000; i++) {
    const v = i * i + 1;
    if (isPrimeProbable(BigInt(v))) {
      n2p1Count++;
      if (n2p1First.length < 12) n2p1First.push({ n: i, prime: v });
    }
  }

  const fermatRows = [];
  for (let e = 1; e <= 20; e++) {
    const v = 2n ** BigInt(e) + 1n;
    fermatRows.push({ exponent: e, value: big(v), isPowerOfTwo: (e & (e - 1)) === 0, probablePrime: isPrimeProbable(v) });
  }
  const F5 = 2n ** 32n + 1n;
  record(
    "E-007",
    "Polynomial and exponential prime families: n^2+n+41, n^2+1, 2^n+1",
    t,
    {
      euler: { initialPrimeRunLength: eulerRun.length, lastPrimeN: eulerRun.at(-1), firstFailures: eulerFailures },
      n2plus1: { tested: 100_000, probablePrimeCount: n2p1Count, first: n2p1First },
      twoPowPlus1: fermatRows,
      F5: { value: big(F5), factors: [big(641n), big(6700417n)], verified: 641n * 6700417n === F5 },
    },
    [
      "n^2+1 is even for odd n>1, and divisible by 5 when n = ±2 mod 5; only the remaining classes can be prime.",
      "2^n+1 can be prime only when n is a power of two (proved, PL-P-004).",
    ],
  );
}

// E-008 centered palindromic triples P = a·10^(2k) + b·10^k + a
{
  const t = clock();
  const K = 100;
  const perClass = [];
  const obstructionClasses = [];
  const bestExamples = [];
  for (let a = 1; a <= 9; a++) {
    for (let b = 0; b <= 9; b++) {
      let primes = 0;
      let tested = 0;
      let obstructed = 0;
      for (let k = 1; k <= K; k++) {
        const N = BigInt(a) * 10n ** BigInt(2 * k) + BigInt(b) * 10n ** BigInt(k) + BigInt(a);
        const mod11 = (BigInt(a) + (k % 2 === 0 ? BigInt(b) : -BigInt(b)) + BigInt(a)) % 11n;
        if ((mod11 + 11n) % 11n === 0n) {
          obstructed++;
          continue;
        }
        tested++;
        const sf = smallFactor(N, 1000);
        if (sf) continue;
        if (millerRabin(N, [2n, 3n, 5n, 7n, 11n]).probable) {
          primes++;
          if (primes <= 3) bestExamples.push({ a, b, k, digits: 2 * k + 1, number: short(N, 30) });
        }
      }
      perClass.push({ a, b, tested, primes, obstructedBy11: obstructed, digitSumMod3: (2 * a + b) % 3 });
      if (obstructed > 0) obstructionClasses.push(`${a}${b}`);
    }
  }
  perClass.sort((x, y) => y.primes - x.primes);
  record(
    "E-008",
    "Centered palindromic triples: prime counts by digit class and length (k <= 100)",
    t,
    {
      definition: "P(a,b,k) = a·10^(2k) + b·10^k + a, with a in 1..9, b in 0..9",
      kRange: `1..${K}`,
      topClasses: perClass.slice(0, 10),
      bottomClasses: perClass.slice(-5),
      classesWith11Obstruction: obstructionClasses.length,
      classesWithZeroPrimes: perClass.filter((c) => c.primes === 0).length,
      examples: bestExamples.slice(0, 12),
    },
    [
      "For even k, 11 | P exactly when 2a+b = 0 mod 11; for odd k, when 2a-b = 0 mod 11. These classes are excluded, not tested.",
      "The digit sum of P is 2a+b, so 3 | P whenever 2a+b = 0 mod 3; every class with digitSumMod3 = 0 had zero primes.",
      "Counts are probable primes from five bases; no deterministic proof is available for these large numbers here.",
    ],
  );
}

// E-009 Proth family c·2^n + 1 with deterministic Lucas certificates
{
  const t = clock();
  const cValues = [3, 5, 7, 11, 13, 15, 17, 21, 25, 27];
  const nMax = 1500;
  const rows = [];
  for (const c of cValues) {
    const cf = factor(BigInt(c));
    const primeFactors = [2n, ...cf.map(([p]) => p)];
    let prothPrimes = 0;
    let mrPasses = 0;
    let tested = 0;
    const examples = [];
    for (let n = 8; n <= nMax; n++) {
      const N = BigInt(c) * (1n << BigInt(n)) + 1n;
      tested++;
      if (smallFactor(N, 1000)) continue;
      if (!millerRabin(N, [2n, 3n, 5n, 7n]).probable) continue;
      mrPasses++;
      const cert = lucasCertificate(N, primeFactors);
      if (cert.proven) {
        prothPrimes++;
        if (examples.length < 4) examples.push({ n, digits: N.toString().length, witness: big(cert.witness) });
      }
    }
    rows.push({
      c,
      cFactorisation: cf.map(([p, e]) => (e > 1 ? `${p}^${e}` : `${p}`)).join(" · "),
      nRange: `8..${nMax}`,
      tested,
      millerRabinPasses: mrPasses,
      provenPrimes: prothPrimes,
      examples,
    });
  }
  record(
    "E-009",
    "Proth-type family N = c·2^n + 1: proven primes via the Lucas criterion (n <= 1500)",
    t,
    { rows },
    [
      "Every 'provenPrime' here has a checked Lucas certificate because N-1 is fully factored by construction.",
      "This demonstrates proof-by-structure, not a formula that guarantees primality for every n.",
    ],
  );
}

// E-010 Mersenne primes via Lucas-Lehmer, p <= 2000
{
  const t = clock();
  const hits = [];
  const tested = [];
  for (const p of SMALL_PRIMES.filter((q) => q <= 2000)) {
    tested.push(p);
    if (lucasLehmer(p).prime) hits.push(p);
  }
  record(
    "E-010",
    "Mersenne primes 2^p - 1 for prime p <= 2000 (Lucas-Lehmer, deterministic)",
    t,
    { testedCount: tested.length, exponents: hits, largestDigits: hits.length ? ((1n << BigInt(hits.at(-1))) - 1n).toString().length : 0 },
    [
      "Lucas-Lehmer is a deterministic primality proof for Mersenne numbers, not a probabilistic test.",
      "The exponent list is a reproduction of classical results, produced by our own implementation.",
    ],
  );
}

// E-011 Sylvester recurrence s_{k+1} = s_k^2 - s_k + 1
{
  const t = clock();
  const terms = [];
  let s = 2n;
  for (let k = 0; k <= 7; k++) {
    const fs = factor(s, 12);
    const fullyFactored = fs.every(([p]) => millerRabin(p).probable);
    terms.push({
      k,
      termsShort: short(s, 34),
      digits: s.toString().length,
      factorisation: fs.map(([p, e]) => (e > 1 ? `${short(p, 20)}^${e}` : short(p, 20))).join(" · "),
      fullyFactored,
      residuesMod6: fs.filter(([p]) => p % 2n === 1n).map(([p]) => `${p % 6n}`),
    });
    s = s * s - s + 1n;
  }
  record(
    "E-011",
    "Sylvester-type recurrence: terms and partial factorisations",
    t,
    { terms },
    [
      "Every odd prime divisor p of s_k satisfies (-3/p)=1, hence p = 1 mod 6; the residue column checks this.",
      "An unfactored block is kept as-is rather than guessed.",
    ],
  );
}

// E-012 smallest base-2 strong pseudoprime counts up to 10^6
{
  const t = clock();
  let strong = 0;
  let fermat = 0;
  const firstStrong = [];
  const composite = new Uint8Array(1_000_000);
  for (let i = 2; i * i < 1_000_000; i++) if (!composite[i]) for (let j = i * i; j < 1_000_000; j += i) composite[j] = 1;
  for (let i = 9; i < 1_000_000; i += 2) {
    if (!composite[i]) continue;
    const n = BigInt(i);
    if (fermatTest(n, [2n]).probable) {
      fermat++;
      if (strongTest(n, [2n])) {
        strong++;
        if (firstStrong.length < 10) firstStrong.push(i);
      }
    }
  }
  record(
    "E-012",
    "Base-2 Fermat and strong pseudoprimes below 10^6",
    t,
    { limit: 1_000_000, fermatPseudoprimes: fermat, strongPseudoprimes: strong, firstStrong },
    ["A pseudoprime is composite; these counts measure how often a test fails to detect compositeness."],
  );
}

// ---------------------------------------------------------------- output

const summary = [
  "# PRIME LAB · Experiment summary",
  "",
  `Generated: ${new Date().toISOString()}`,
  `Hardware: ${HARDWARE}`,
  "",
  ...records.map(
    (r) =>
      `## ${r.id} · ${r.title}\n\nRuntime: ${r.runtimeMs} ms\n\n\`\`\`json\n${JSON.stringify(r.data, null, 2)}\n\`\`\`\n`,
  ),
].join("\n");

writeFileSync(new URL("experiment-results.json", outDir), JSON.stringify({ hardware: HARDWARE, generatedAt: new Date().toISOString(), records }, null, 2));
writeFileSync(new URL("experiment-summary.md", outDir), summary);
console.log(`\nWrote ${records.length} experiment records to research/`);
