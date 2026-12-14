#!/usr/bin/env node
/**
 * PRIME LAB · research session 02.
 *
 * New mathematical investigations, CPU-only and dependency-free:
 *   E-013  N-1 / N+1 primality certificates (Pocklington, Lucas N+1, combined)
 *   E-014  Fixed divisors and covering systems for centered palindrome families
 *   E-015  Euclid-Mullin: a proven infinite prime process with exploding cost
 *
 * Run: node scripts/run-research-session-2.mjs
 * Raw output: research/session-02/experiment-results.json
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { performance } from "node:perf_hooks";
import os from "node:os";

const HARDWARE = `${os.cpus()?.[0]?.model ?? "unknown CPU"} · ${os.platform()} ${os.release()} · Node ${process.version}`;
const outDir = new URL("../research/session-02/", import.meta.url);
mkdirSync(outDir, { recursive: true });
const records = [];
const clock = () => performance.now();

function record(id, title, started, data, notes = []) {
  const runtimeMs = Math.round(performance.now() - started);
  records.push({ id, title, runtimeMs, hardware: HARDWARE, notes, data });
  console.log(`[${id}] ${title} (${runtimeMs} ms)`);
}

// ---------------------------------------------------------------- arithmetic
const mod = (x, m) => ((x % m) + m) % m;

function gcd(a, b) {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b) [a, b] = [b, a % b];
  return a;
}

function powmod(base, exp, m) {
  let r = 1n % m;
  let b = base % m;
  let e = exp;
  let squarings = 0;
  let multiplications = 0;
  while (e > 0n) {
    if (e & 1n) {
      r = (r * b) % m;
      multiplications++;
    }
    e >>= 1n;
    if (e > 0n) {
      b = (b * b) % m;
      squarings++;
    }
  }
  return { result: r, squarings, multiplications, total: squarings + multiplications };
}

function jacobi(a, n) {
  a %= n;
  let out = 1;
  while (a !== 0n) {
    while (a % 2n === 0n) {
      a /= 2n;
      const r = n % 8n;
      if (r === 3n || r === 5n) out = -out;
    }
    [a, n] = [n, a];
    if (a % 4n === 3n && n % 4n === 3n) out = -out;
    a %= n;
  }
  return n === 1n ? out : 0;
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
const SMALL_PRIME_SET = new Set(SMALL_PRIMES);

function smallFactor(n, maxPrime = 1_000_000) {
  for (const p of SMALL_PRIMES) {
    if (p > maxPrime) return null;
    const bp = BigInt(p);
    if (bp * bp > n) return null;
    if (n % bp === 0n) return bp;
  }
  return null;
}

function pollardRho(n, maxIter = 200_000) {
  if (n % 2n === 0n) return 2n;
  if (n % 3n === 0n) return 3n;
  for (let c = 1n; c <= 10n; c++) {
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

const MR_BASES_12 = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n];

function millerRabin(n, bases = MR_BASES_12) {
  if (n < 2n) return false;
  for (const p of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]) {
    if (n === p) return true;
    if (n % p === 0n) return false;
  }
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
    let ok = false;
    for (let r = 1; r < s; r++) {
      x = (x * x) % n;
      if (x === n - 1n) {
        ok = true;
        break;
      }
    }
    if (!ok) return false;
  }
  return true;
}

function lcm(a, b) {
  return (a / gcd(a, b)) * b;
}

function isqrt(n) {
  if (n < 2n) return n;
  let x = n;
  let y = (x + 1n) / 2n;
  while (y < x) {
    x = y;
    y = (x + n / x) / 2n;
  }
  return x;
}

// ---------------------------------------------------------------- E-013 certificates
// Ring R = (Z/NZ)[t]/(t^2 - D t + 1), elements [u,v] = u + v t, norm = u^2 + D u v + v^2.
function ringMul(x, y, D, N) {
  const [u, v] = x;
  const [u2, v2] = y;
  return [
    mod(u * u2 - v * v2, N),
    mod(u * v2 + v * u2 + D * v * v2, N),
  ];
}

function ringPow(x, e, D, N) {
  let r = [1n, 0n];
  let b = x;
  let k = e;
  let multiplications = 0;
  while (k > 0n) {
    if (k & 1n) {
      r = ringMul(r, b, D, N);
      multiplications++;
    }
    k >>= 1n;
    if (k > 0n) {
      b = ringMul(b, b, D, N);
      multiplications++;
    }
  }
  return { result: r, multiplications };
}

function ringNorm([u, v], D) {
  return u * u + D * u * v + v * v;
}

const ringIsOne = ([u, v]) => u === 1n && v === 0n;

function partialFactor(n, limit) {
  const factors = new Map();
  let rest = n;
  for (const p of SMALL_PRIMES) {
    if (p > limit) break;
    const bp = BigInt(p);
    if (bp * bp > rest) break;
    while (rest % bp === 0n) {
      factors.set(bp, (factors.get(bp) ?? 0) + 1);
      rest /= bp;
    }
  }
  let value = 1n;
  for (const [p, e] of factors) value *= p ** BigInt(e);
  return { factors, value, cofactor: rest };
}

function findNMinusWitness(N, primeFactors) {
  const ops = { modmuls: 0 };
  for (let a = 2n; a < 200n; a++) {
    const g = gcd(a, N);
    if (g > 1n) return { success: false, base: a, properFactor: g, ops };
    const x = powmod(a, N - 1n, N);
    ops.modmuls += x.total;
    if (x.result !== 1n) continue;
    let ok = true;
    let properFactor = null;
    for (const q of primeFactors) {
      const y = powmod(a, (N - 1n) / q, N);
      ops.modmuls += y.total;
      const d = gcd(y.result - 1n, N);
      if (d === N) {
        ok = false;
        break;
      }
      if (d > 1n) {
        properFactor = d;
        ok = false;
        break;
      }
    }
    if (ok) return { success: true, base: a, properFactor: null, ops };
    if (properFactor) return { success: false, base: a, properFactor, ops };
  }
  return { success: false, base: null, properFactor: null, ops };
}

function findNPlusWitness(N, Fplus, primeFactors) {
  const ops = { modmuls: 0 };
  const Ds = [5n, -7n, 9n, -11n, 13n, -15n, 17n, -19n, 21n, -23n, 25n, -27n, 29n];
  for (const D of Ds) {
    const Delta = D * D - 4n;
    if (jacobi(Delta, N) !== -1) continue;
    const tPow = ringPow([0n, 1n], N + 1n, D, N);
    ops.modmuls += tPow.multiplications;
    if (!ringIsOne(tPow.result)) continue;
    const hPow = ringPow([0n, 1n], (N + 1n) / Fplus, D, N);
    ops.modmuls += hPow.multiplications;
    const h = hPow.result;
    const check = ringPow(h, Fplus, D, N);
    ops.modmuls += check.multiplications;
    if (!ringIsOne(check.result)) continue;
    let ok = true;
    for (const q of primeFactors) {
      const x = ringPow(h, Fplus / q, D, N);
      ops.modmuls += x.multiplications;
      const y = [mod(x.result[0] - 1n, N), x.result[1]];
      if (gcd(ringNorm(y, D), N) !== 1n) {
        ok = false;
        break;
      }
    }
    if (ok) return { success: true, D, h: h.map(String), ops };
  }
  return { success: false, D: null, h: null, ops };
}

function certificate(N, limit = 100_000) {
  const minus = partialFactor(N - 1n, limit);
  const plus = partialFactor(N + 1n, limit);
  const L = lcm(minus.value, plus.value);
  const qMinus = [...minus.factors.keys()];
  const qPlus = [...plus.factors.keys()];
  const g = qMinus.length ? findNMinusWitness(N, qMinus) : { success: false, ops: { modmuls: 0 } };
  const h = plus.value > 1n ? findNPlusWitness(N, plus.value, qPlus) : { success: true, ops: { modmuls: 0 } };
  const rootN = isqrt(N);
  const pocklington = minus.value > rootN && g.success;
  const lucasPlus = plus.value > rootN + 1n && h.success;
  const combined = L > N && g.success && h.success;
  return {
    N: N.toString(),
    bits: N.toString(2).length,
    Fminus: minus.value.toString(),
    Fplus: plus.value.toString(),
    cofactorMinus: minus.cofactor.toString(),
    cofactorPlus: plus.cofactor.toString(),
    LoverN: Number((L * 1000n) / N) / 1000,
    gWitness: g.success ? g.base.toString() : null,
    hWitness: h.success ? { D: h.D?.toString(), h: h.h } : null,
    pocklington,
    lucasPlus,
    combined,
    proven: pocklington || lucasPlus || combined,
    ops: { g: g.ops.modmuls, h: h.ops.modmuls },
    properFactor: g.properFactor?.toString() ?? null,
  };
}

{
  const t = clock();
  const primeCases = [];
  const compositeCases = [];
  const randomPartial = [];

  // Structured primes: N = c*2^n + 1 (N-1 smooth) and N = c*2^n - 1 (N+1 smooth).
  for (const c of [3, 5, 7]) {
    let found = 0;
    for (let n = 40; n <= 160 && found < 3; n++) {
      const N = BigInt(c) * (1n << BigInt(n)) + 1n;
      if (!millerRabin(N, [2n, 3n, 5n, 7n])) continue;
      const cert = certificate(N, 1000);
      primeCases.push({ family: `${c}·2^n+1`, n, ...cert });
      found++;
    }
    found = 0;
    for (let n = 40; n <= 160 && found < 3; n++) {
      const N = BigInt(c) * (1n << BigInt(n)) - 1n;
      if (!millerRabin(N, [2n, 3n, 5n, 7n])) continue;
      const cert = certificate(N, 1000);
      primeCases.push({ family: `${c}·2^n-1`, n, ...cert });
      found++;
    }
  }

  // Random 128-bit probable primes: only partial trial division of N±1 is available.
  let seed = 0x12345678;
  const rnd = () => {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    return seed >>> 0;
  };
  for (let i = 0; i < 8; i++) {
    let N = 0n;
    for (let j = 0; j < 4; j++) N = (N << 32n) | BigInt(rnd());
    N |= (1n << 127n) | 1n;
    while (!millerRabin(N, [2n, 3n, 5n, 7n, 11n])) N += 2n;
    randomPartial.push({ i, ...certificate(N, 100_000) });
  }

  // Composites: the certificate must never succeed.
  let falseCertificates = 0;
  for (let i = 0; i < 40; i++) {
    let N = 0n;
    for (let j = 0; j < 2; j++) N = (N << 32n) | BigInt(rnd());
    N |= (1n << 63n) | 1n;
    N += 2n;
    if (millerRabin(N, MR_BASES_12)) continue;
    const cert = certificate(N, 10_000);
    if (cert.proven) falseCertificates++;
    compositeCases.push({ N: N.toString(), proven: cert.proven, factor: cert.properFactor });
  }

  record(
    "E-013",
    "Primality certificates from N-1 and N+1 structure",
    t,
    {
      theoremUsed:
        "If F- | N-1 and F+ | N+1 are certified orders and lcm(F-,F+) > N, then N is prime (PL-P-012). Pocklington and Lucas N+1 are recorded separately.",
      structuredPrimeCount: primeCases.filter((x) => x.proven).length,
      structuredTested: primeCases.length,
      structured: primeCases.slice(0, 12),
      randomPartial,
      compositeTested: compositeCases.length,
      falseCertificates,
      compositeSample: compositeCases.slice(0, 6),
    },
    [
      "A certificate is a proof only when the stated hypotheses hold; MR passes are not counted.",
      "For c·2^n+1 the entire N-1 is known, for c·2^n-1 the entire N+1 is known.",
      "Random 128-bit primes show the regime where partial trial division is far from a certificate.",
    ],
  );
}

// ---------------------------------------------------------------- E-014 fixed divisors
{
  const t = clock();
  const aRange = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const bRange = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  const P_MAX = 2000;
  const primes = sieve(P_MAX).filter((p) => p !== 2 && p !== 5);
  const orbits = new Map();
  for (const p of primes) {
    const arr = [];
    let x = 1 % p;
    do {
      arr.push(x);
      x = (x * 10) % p;
    } while (x !== 1 % p && arr.length < p);
    orbits.set(p, arr);
  }
  const Ls = [12, 60, 120, 360];
  const K = 100;
  const obsPrimeCount = (a, b) => {
    let count = 0;
    for (let k = 1; k <= K; k++) {
      const N = BigInt(a) * 10n ** BigInt(2 * k) + BigInt(b) * 10n ** BigInt(k) + BigInt(a);
      if (smallFactor(N, 1000)) continue;
      if (millerRabin(N, [2n, 3n, 5n]) ) count++;
    }
    return count;
  };
  const rows = [];
  let algFactorCount = 0;
  let provenBarren = 0;
  let observedZero = 0;
  let explainedZero = 0;
  let contradiction = 0;
  for (const a of aRange) {
    for (const b of bRange) {
      const Delta = b * b - 4 * a * a;
      const s = Math.round(Math.sqrt(Delta));
      let algebraic = null;
      if (s * s === Delta) {
        if (b === 2 * a) {
          algebraic = `${a === 1 ? "" : a}(y+1)^2`;
        } else {
          // integer factorisation (u y + v)(w y + z), u w = a, v z = a
          outer: for (let u = 1; u <= a; u++) {
            if (a % u !== 0) continue;
            const w = a / u;
            for (let v = 1; v <= a; v++) {
              if (a % v !== 0) continue;
              const z = a / v;
              if (u * z + v * w === b) {
                algebraic = `(${u === 1 ? "" : u}y+${v})(${w === 1 ? "" : w}y+${z})`;
                break outer;
              }
            }
          }
        }
        if (algebraic) algFactorCount++;
      }
      const fixedPrimes = [];
      if (a % 2 === 0) fixedPrimes.push(2);
      if (a === 5) fixedPrimes.push(5);
      const covers = {};
      for (const L of Ls) {
        const cover = new Array(L).fill(false);
        const killByPrime = new Map();
        for (const p of primes) {
          const orbit = orbits.get(p);
          const r = orbit.length;
          if (L % r !== 0) continue;
          const kill = new Array(r).fill(false);
          for (let i = 0; i < r; i++) {
            const y = orbit[i];
            if ((a * y * y + b * y + a) % p === 0) kill[i] = true;
          }
          if (kill.every(Boolean)) fixedPrimes.push(p);
          if (!kill.some(Boolean)) continue;
          killByPrime.set(p, kill);
          for (let k = 0; k < L; k++) if (kill[k % r]) cover[k] = true;
        }
        if (cover.every(Boolean)) {
          // greedy subset
          const uncovered = new Set([...Array(L).keys()]);
          const chosen = [];
          while (uncovered.size > 0) {
            let best = null;
            let bestGain = 0;
            for (const [p, kill] of killByPrime) {
              if (chosen.includes(p)) continue;
              let gain = 0;
              for (const k of uncovered) if (kill[k % orbits.get(p).length]) gain++;
              if (gain > bestGain) {
                bestGain = gain;
                best = p;
              }
            }
            if (!best) break;
            chosen.push(best);
            const kill = killByPrime.get(best);
            const r = orbits.get(best).length;
            for (const k of [...uncovered]) if (kill[k % r]) uncovered.delete(k);
          }
          if (uncovered.size === 0) covers[L] = chosen;
        }
      }
      const obs = obsPrimeCount(a, b);
      const hasCovering = Object.keys(covers).length > 0;
      const reasons = [];
      if (algebraic) reasons.push(`algebraic:${algebraic}`);
      for (const p of [...new Set(fixedPrimes)].sort((x, y) => x - y)) reasons.push(`fixed:${p}`);
      for (const [L, set] of Object.entries(covers)) {
        if (set.length === 1 && fixedPrimes.includes(set[0])) continue;
        reasons.push(`covering@${L}:{${set.join(",")}}`);
      }
      const proven = reasons.length > 0;
      if (proven) provenBarren++;
      if (obs === 0) observedZero++;
      if (obs === 0 && proven) explainedZero++;
      if (obs > 0 && proven) contradiction++;
      rows.push({
        a,
        b,
        algebraic,
        fixedPrimes: [...new Set(fixedPrimes)].sort((x, y) => x - y),
        coveringSets: covers,
        proofReasons: reasons,
        proven,
        observedProbablePrimes: obs,
      });
    }
  }
  record(
    "E-014",
    "Fixed divisors and covering systems for centered palindromic triples P = a·10^(2k)+b·10^k+a",
    t,
    {
      definition: "P(a,b,k) = a y^2 + b y + a with y = 10^k, k >= 1",
      primeSearchBound: P_MAX,
      lengthsForCovering: Ls,
      observedRange: `k = 1..${K}, three MR bases`,
      classes: rows.length,
      algebraicallyReducible: algFactorCount,
      provenBarrenClasses: provenBarren,
      provenByAlgebraicFactorisation: rows.filter((r) => r.algebraic).length,
      provenByFixedDivisor2or5: rows.filter((r) => !r.algebraic && (r.fixedPrimes.includes(2) || r.fixedPrimes.includes(5))).length,
      provenByCoveringArgument: rows.filter((r) => Object.keys(r.coveringSets).length > 0).length,
      observedZeroPrimeClasses: observedZero,
      observedZeroExplainedByProof: explainedZero,
      unexplainedZeroCount: observedZero - explainedZero,
      contradictionsObservedPrimeInProvenBarrenClass: contradiction,
      allClasses: rows,
      interesting: rows.filter((r) => r.algebraic || r.fixedPrimes.length > 0 || Object.keys(r.coveringSets).length > 0),
      unexplainedZeroClasses: rows.filter((r) => r.observedProbablePrimes === 0 && Object.keys(r.coveringSets).length === 0),
    },
    [
      "A covering set is a finite set of primes such that every k is killed by one of them; this is a proof of compositeness for all k, not evidence.",
      "The observed counts are probable primes from three bases, used only as a cross-check of the proofs.",
      "Classes with zero observed primes but no covering set are not proven barren; they may simply be sparse.",
    ],
  );
}

// ---------------------------------------------------------------- E-015 Euclid-Mullin
{
  const t = clock();
  const primes = sieve(10_000_000);
  const terms = [];
  let product = 1n;
  let stoppedAt = null;
  for (let i = 1; i <= 16; i++) {
    const x = product + 1n;
    let least = null;
    for (const p of primes) {
      const bp = BigInt(p);
      if (bp * bp > x) break;
      if (x % bp === 0n) {
        least = bp;
        break;
      }
    }
    if (least === null && x > 1n) {
      // no factor below 10^7: the least prime factor is x itself only if x is prime and < 10^14
      if (x.toString().length <= 14 && millerRabin(x)) least = x;
    }
    if (least === null) {
      stoppedAt = i;
      break;
    }
    terms.push({ index: i, term: least.toString(), productDigits: product.toString().length });
    product *= least;
  }
  record(
    "E-015",
    "Euclid-Mullin sequence: an infinitely prime-producing process with uncontrolled growth",
    t,
    {
      definition: "a_1 = 2; a_n = least prime factor of (a_1...a_{n-1}) + 1",
      provenInfinite:
        "yes: the new term cannot divide the previous product, so it is a new prime (Euclid's argument)",
      termsComputed: terms,
      stoppedAt,
      searchBound: "10^7 by trial division; primality of a residual x below 10^14 by 12-base MR",
    },
    [
      "This is a CLASS II construction (infinitely many prime members proven) but it has no closed form and no control over size.",
      "It sharpens the classification: infinite prime generation is trivial recursively; the hard problem is a useful closed-form family.",
    ],
  );
}

// ---------------------------------------------------------------- output
const summary = [
  "# PRIME LAB · research session 02",
  "",
  `Generated: ${new Date().toISOString()}`,
  `Hardware: ${HARDWARE}`,
  "",
  ...records.map(
    (r) => `## ${r.id} · ${r.title}\n\nRuntime: ${r.runtimeMs} ms\n\n\`\`\`json\n${JSON.stringify(r.data, null, 2)}\n\`\`\`\n`,
  ),
].join("\n");

writeFileSync(
  new URL("experiment-results.json", outDir),
  JSON.stringify({ hardware: HARDWARE, generatedAt: new Date().toISOString(), records }, null, 2),
);
writeFileSync(new URL("summary.md", outDir), summary);
console.log(`\nWrote ${records.length} experiment records to research/session-02/`);
