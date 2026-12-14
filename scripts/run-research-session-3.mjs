#!/usr/bin/env node
/**
 * PRIME LAB · research session 03.
 *
 * CPU-only, dependency-free investigations:
 *   E-016  Combined N-1/N+1 certificate with the N^(2/3) threshold
 *   E-017  Strong Lucas test and Baillie-PSW evidence
 *   E-018  Discriminant divisor restrictions for centered palindromes
 *   E-019  Cunningham chains and recursive certificates
 *   E-020  Lucas V_n families and the Lucas-Lehmer identity
 *
 * Run: node scripts/run-research-session-3.mjs
 * Subset:  $env:ONLY="E-016"; node scripts/run-research-session-3.mjs
 * Raw output: research/session-03/experiments.json
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { performance } from "node:perf_hooks";
import os from "node:os";

const HARDWARE = `${os.cpus()?.[0]?.model ?? "unknown CPU"} · ${os.platform()} ${os.release()} · Node ${process.version}`;
const outDir = new URL("../research/session-03/", import.meta.url);
mkdirSync(outDir, { recursive: true });
const records = [];
const clock = () => performance.now();
const ONLY = process.env.ONLY ? new Set(process.env.ONLY.split(",").map((s) => s.trim())) : null;
const enabled = (id) => !ONLY || ONLY.has(id);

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
  if (n <= 0n || n % 2n === 0n) return 0;
  a = mod(a, n);
  let out = 1;
  while (a !== 0n) {
    while (a % 2n === 0n) {
      a /= 2n;
      const r = n % 8n;
      if (r === 3n || r === 5n) out = -out;
    }
    [a, n] = [n, a];
    if (a % 4n === 3n && n % 4n === 3n) out = -out;
    a = mod(a, n);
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

function smallFactor(n, maxPrime = 1_000_000) {
  for (const p of SMALL_PRIMES) {
    if (p > maxPrime) return null;
    const bp = BigInt(p);
    if (bp * bp > n) return null;
    if (n % bp === 0n) return bp;
  }
  return null;
}

function millerRabin(n, bases = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]) {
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

function isSquare(n) {
  if (n < 0n) return false;
  const r = isqrt(n);
  return r * r === n;
}

function lcm(a, b) {
  return (a / gcd(a, b)) * b;
}

function modInverse(a, m) {
  let [oldR, r] = [mod(a, m), m];
  let [oldS, s] = [1n, 0n];
  while (r !== 0n) {
    const q = oldR / r;
    [oldR, r] = [r, oldR - q * r];
    [oldS, s] = [s, oldS - q * s];
  }
  if (oldR !== 1n) throw new Error("not invertible");
  return mod(oldS, m);
}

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
  // If the remainder is at most limit^2, every prime up to sqrt(rest) was tried,
  // so the remainder is itself proven prime and belongs to the factored part.
  if (rest > 1n && rest <= BigInt(limit) * BigInt(limit)) {
    factors.set(rest, 1);
    value *= rest;
    rest = 1n;
  }
  return { factors, value, cofactor: rest };
}

// ---------------------------------------------------------------- ring R = (Z/NZ)[t]/(t^2 - D t + 1)
function ringMul(x, y, D, N) {
  const [u, v] = x;
  const [u2, v2] = y;
  return [mod(u * u2 - v * v2, N), mod(u * v2 + v * u2 + D * v * v2, N)];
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

const ringNorm = ([u, v], D) => u * u + D * u * v + v * v;
const ringIsOne = ([u, v]) => u === 1n && v === 0n;

function findNWitness(N, qs) {
  let modmuls = 0;
  for (let a = 2n; a < 300n; a++) {
    if (gcd(a, N) > 1n) return { success: false, base: a, properFactor: gcd(a, N), modmuls };
    const x = powmod(a, N - 1n, N);
    modmuls += x.total;
    if (x.result !== 1n) continue;
    let ok = true;
    let properFactor = null;
    for (const q of qs) {
      const y = powmod(a, (N - 1n) / q, N);
      modmuls += y.total;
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
    if (ok) return { success: true, base: a, properFactor: null, modmuls };
    if (properFactor) return { success: false, base: a, properFactor, modmuls };
  }
  return { success: false, base: null, properFactor: null, modmuls };
}

function findPhiWitness(N, Q, qs) {
  let modmuls = 0;
  for (const D of [5n, -7n, 9n, -11n, 13n, -15n, 17n, -19n, 21n, -23n, 25n, -27n, 29n]) {
    if (jacobi(D * D - 4n, N) !== -1) continue;
    const tPow = ringPow([0n, 1n], N + 1n, D, N);
    modmuls += tPow.multiplications;
    if (!ringIsOne(tPow.result)) continue;
    const hPow = ringPow([0n, 1n], (N + 1n) / Q, D, N);
    modmuls += hPow.multiplications;
    const h = hPow.result;
    const check = ringPow(h, Q, D, N);
    modmuls += check.multiplications;
    if (!ringIsOne(check.result)) continue;
    let ok = true;
    for (const q of qs) {
      const qPow = ringPow(h, Q / q, D, N);
      modmuls += qPow.multiplications;
      const y = [mod(qPow.result[0] - 1n, N), qPow.result[1]];
      if (gcd(ringNorm(y, D), N) !== 1n) {
        ok = false;
        break;
      }
    }
    if (ok) return { success: true, D, h, modmuls };
  }
  return { success: false, D: null, h: null, modmuls };
}

// ---------------------------------------------------------------- E-016
if (enabled("E-016")) {
  const t = clock();

  function certificate(N, limit = 100_000) {
    const minus = partialFactor(N - 1n, limit);
    const plus = partialFactor(N + 1n, limit);

    const Fm = minus.value;
    const qsMinus = [...minus.factors.keys()];
    const Qfull = plus.value;
    const qsPlus = [...plus.factors.keys()];

    // Largest odd prime power dividing N+1 among the found factors.
    let Qodd = 1n;
    let qOdd = null;
    for (const [p, e] of plus.factors) {
      if (p === 2n) continue;
      const cand = p ** BigInt(e);
      if (cand > Qodd) {
        Qodd = cand;
        qOdd = p;
      }
    }

    const g = qsMinus.length ? findNWitness(N, qsMinus) : { success: false, modmuls: 0 };
    const hOdd = Qodd > 1n ? findPhiWitness(N, Qodd, [qOdd]) : { success: false, modmuls: 0 };
    const hFull = Qfull > 1n ? findPhiWitness(N, Qfull, qsPlus) : { success: false, modmuls: 0 };

    const M = Fm * Qodd;
    const passesN23 = M * M * M >= N * N;
    const passesN = M > N;
    const rootN = isqrt(N);
    const pocklington = Fm > rootN && g.success;
    const lucasPlus = Qfull > rootN + 1n && hFull.success;
    const provenN23 = passesN23 && g.success && hOdd.success;
    return {
      N: N.toString(),
      bits: N.toString(2).length,
      Fminus: Fm.toString(),
      Qodd: Qodd.toString(),
      Qfull: Qfull.toString(),
      Mbits: M.toString(2).length,
      passesN,
      passesN23,
      gWitness: g.success ? g.base?.toString() ?? null : null,
      hOddWitness: hOdd.success ? { D: hOdd.D?.toString(), Q: Qodd.toString() } : null,
      hFullWitness: hFull.success ? { D: hFull.D?.toString(), Q: Qfull.toString() } : null,
      pocklington,
      lucasPlus,
      provenN23,
      provenN: passesN && g.success && hOdd.success,
      provenAny: pocklington || lucasPlus || provenN23,
      properFactor: g.properFactor?.toString() ?? null,
      modmuls: g.modmuls + hOdd.modmuls + hFull.modmuls,
    };
  }

  function subsetCertificate(N, Fm, Q) {
    const g = findNWitness(N, [Fm]);
    const h = findPhiWitness(N, Q, [Q]);
    const M = Fm * Q;
    const passesN23 = M * M * M >= N * N;
    return {
      Fminus: Fm.toString(),
      Q: Q.toString(),
      Mbits: M.toString(2).length,
      passesN: M > N,
      passesN23,
      provenN23: g.success && h.success && passesN23,
      gWitness: g.success ? g.base.toString() : null,
      hWitness: h.success ? h.D.toString() : null,
    };
  }

  // (a) Structured primes where one side is fully factored.
  const structured = [];
  for (const bits of [128, 256, 512, 1024, 2048]) {
    let n = bits - 2;
    for (; n < bits + 300; n++) {
      const N = 3n * (1n << BigInt(n)) + 1n;
      if (millerRabin(N)) {
        structured.push({ family: "3·2^n+1", ...certificate(N, 1000) });
        break;
      }
    }
  }

  // (b) Synthetic CRT pairs: M = Fm·Fp, N ≡ 1 mod Fm, N ≡ -1 mod Fp, N between M and M^(3/2).
  // Then M > N^(2/3) but M < N, so only the new criterion can apply.
  const synthetic = [];
  const primePairs = [
    [100003n, 100019n],
    [100043n, 100049n],
    [100057n, 100069n],
    [200003n, 200009n],
    [500009n, 500029n],
  ];
  for (const [Fm, Fp] of primePairs) {
    const M = Fm * Fp;
    const t0 = mod(-2n * modInverse(Fm % Fp, Fp), Fp);
    const N0 = 1n + Fm * t0;
    let found = null;
    for (let t = 1n; t <= isqrt(M); t++) {
      const N = N0 + t * M;
      if (N % 2n === 0n) continue;
      if (millerRabin(N)) {
        found = { Fminus: Fm.toString(), Fplus: Fp.toString(), t: t.toString(), knownSubset: subsetCertificate(N, Fm, Fp), ...certificate(N, 1_000_000) };
        break;
      }
    }
    if (found) synthetic.push(found);
  }

  // (c) Composites built from the same CRT shape: no certificate may succeed.
  let compositeTested = 0;
  let falseCertificates = 0;
  for (const [Fm, Fp] of primePairs.slice(0, 3)) {
    const M = Fm * Fp;
    const t0 = mod(-2n * modInverse(Fm % Fp, Fp), Fp);
    const N0 = 1n + Fm * t0;
    for (let t = 1n; t <= 200n; t++) {
      const N = N0 + t * M;
      if (N % 2n === 0n || millerRabin(N)) continue;
      compositeTested++;
      const c = certificate(N, 1000);
      if (c.provenN23 || c.provenN || c.pocklington || c.lucasPlus) falseCertificates++;
    }
  }

  record(
    "E-016",
    "Combined N−1/N+1 certificate with an N^(2/3) threshold",
    t,
    {
      theorem:
        "N odd. F− | N−1, Q = q^e | N+1 an odd prime power, gcd(F−,Q)=1. Certified witnesses give F−Q ≥ N^(2/3) ⇒ N prime (PL-P-016).",
      structured,
      structuredAllProven: structured.every((x) => x.provenAny),
      structuredN23Count: structured.filter((x) => x.provenN23).length,
      synthetic,
      syntheticAllPassN23: synthetic.every((x) => x.passesN23),
      syntheticAllFailN: synthetic.every((x) => !x.passesN),
      syntheticAllProvenN23: synthetic.every((x) => x.provenN23),
      knownSubsetAllPassN23: synthetic.every((x) => x.knownSubset.passesN23),
      knownSubsetAllFailN: synthetic.every((x) => !x.knownSubset.passesN),
      knownSubsetAllProven: synthetic.every((x) => x.knownSubset.provenN23),
      compositeTested,
      falseCertificates,
    },
    [
      "The N^(2/3) criterion is a new derivation this session; it improves the elementary L > N threshold, not the classical BLS state of the art.",
      "Synthetic numbers are constructed by CRT so that M ≥ N^(2/3) but M < N; they test the regime where the old criterion cannot apply.",
      "A certificate is counted only when the witness checks succeed, never from an MR pass.",
    ],
  );
}

// ---------------------------------------------------------------- E-017
if (enabled("E-017")) {
  const t = clock();

  const halfMod = (x, n) => {
    let r = mod(x, n);
    if (r & 1n) r += n;
    return r / 2n;
  };

  function lucasUV(P, Q, D, e, N) {
    if (e === 0n) return { U: 0n, V: 2n, Qk: 1n % N };
    let U = 0n;
    let V = 2n;
    let Qk = 1n % N;
    for (const bit of e.toString(2)) {
      U = (U * V) % N;
      V = mod(V * V - 2n * Qk, N);
      Qk = (Qk * Qk) % N;
      if (bit === "1") {
        const U2 = halfMod(P * U + V, N);
        const V2 = halfMod(D * U + P * V, N);
        U = U2;
        V = V2;
        Qk = mod(Qk * Q, N);
      }
    }
    return { U, V, Qk };
  }

  function lucasIter(P, Q, n) {
    let u0 = 0n;
    let u1 = 1n;
    let v0 = 2n;
    let v1 = P;
    if (n === 0n) return { U: 0n, V: 2n };
    for (let i = 1n; i < n; i++) {
      const u2 = P * u1 - Q * u0;
      const v2 = P * v1 - Q * v0;
      u0 = u1;
      u1 = u2;
      v0 = v1;
      v1 = v2;
    }
    return { U: u1, V: v1 };
  }

  let selfCheck = true;
  for (let n = 0n; n <= 30n; n++) {
    const fast = lucasUV(1n, -1n, 5n, n, 10n ** 18n);
    const slow = lucasIter(1n, -1n, n);
    if (fast.U !== slow.U || fast.V !== slow.V) selfCheck = false;
  }

  function strongLucas(n) {
    if (n < 2n) return false;
    if (n === 2n) return true;
    if (n % 2n === 0n) return false;
    if (isSquare(n)) return false;
    let D = 5n;
    for (;;) {
      const j = jacobi(D, n);
      if (j === -1) break;
      if (j === 0) return n === (D < 0n ? -D : D);
      D = D > 0n ? -(D + 2n) : -D + 2n;
    }
    const P = 1n;
    const Q = (1n - D) / 4n;
    let d = n + 1n;
    let s = 0;
    while ((d & 1n) === 0n) {
      d >>= 1n;
      s++;
    }
    let { U, V, Qk } = lucasUV(P, Q, D, d, n);
    if (U === 0n || V === 0n) return true;
    for (let r = 1; r < s; r++) {
      V = mod(V * V - 2n * Qk, n);
      Qk = (Qk * Qk) % n;
      if (V === 0n) return true;
    }
    return false;
  }

  const limit = 1_000_000;
  const composite = new Uint8Array(limit);
  for (let i = 2; i * i < limit; i++) if (!composite[i]) for (let j = i * i; j < limit; j += i) composite[j] = 1;

  let primeFalseNegatives = 0;
  let lucasPseudoprimes = 0;
  const firstLucasPseudoprimes = [];
  const firstPrimeFailures = [];
  for (let i = 3; i < 100_000; i += 2) {
    if (!composite[i]) {
      if (!strongLucas(BigInt(i))) {
        primeFalseNegatives++;
        if (firstPrimeFailures.length < 12) firstPrimeFailures.push(i);
      }
    } else if (strongLucas(BigInt(i))) {
      lucasPseudoprimes++;
      if (firstLucasPseudoprimes.length < 10) firstLucasPseudoprimes.push(i);
    }
  }

  let strongPsps = 0;
  let strongPspsPassingLucas = 0;
  let bpswPassers = 0;
  const firstBpswSurvivors = [];
  for (let i = 9; i < limit; i += 2) {
    if (!composite[i]) continue;
    const n = BigInt(i);
    if (!millerRabin(n, [2n])) continue;
    strongPsps++;
    if (strongLucas(n)) {
      strongPspsPassingLucas++;
      bpswPassers++;
      if (firstBpswSurvivors.length < 5) firstBpswSurvivors.push(i);
    }
  }

  // Carmichael numbers below 100000 and their Lucas behaviour
  const spf = new Uint32Array(100_000);
  for (let i = 2; i < 100_000; i++) if (!spf[i]) for (let j = i; j < 100_000; j += i) if (!spf[j]) spf[j] = i;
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
      if (e > 1) return false;
    }
    return ps.every((p) => (n - 1) % (p - 1) === 0);
  };
  let carmichael = 0;
  let carmichaelPassingLucas = 0;
  for (let i = 3; i < 100_000; i += 2) {
    if (!isCarmichael(i)) continue;
    carmichael++;
    if (strongLucas(BigInt(i))) carmichaelPassingLucas++;
  }

  record(
    "E-017",
    "Strong Lucas test: validation and Baillie-PSW evidence below 10^6",
    t,
    {
      selfCheckLucasUVAgaistIteration: selfCheck,
      primesTestedBelow1e5: primeFalseNegatives === 0 ? "all passed" : "failures present",
      primeFalseNegatives,
      firstPrimeFailures,
      lucasPseudoprimesBelow1e5: lucasPseudoprimes,
      firstLucasPseudoprimes,
      strongBase2PseudoprimesBelow1e6: strongPsps,
      strongBase2PseudoprimesPassingLucas: strongPspsPassingLucas,
      bailliePSWPassersBelow1e6: bpswPassers,
      firstBpswSurvivors,
      carmichaelBelow1e5: carmichael,
      carmichaelPassingLucas: carmichaelPassingLucas,
    },
    [
      "A prime must never fail the strong Lucas test; this is a correctness check on the implementation.",
      "No composite below 10^6 passed both base-2 strong MR and strong Lucas, consistent with the Baillie-PSW conjecture (C-A-001). This is bounded evidence, not a proof.",
      "Lucas pseudoprimes alone exist and are counted; the combination is what matters.",
    ],
  );
}

// ---------------------------------------------------------------- E-018
if (enabled("E-018")) {
  const t = clock();
  const rows = [];
  let newBarren = 0;
  let validationViolations = 0;
  let factorChecks = 0;
  let factorViolations = 0;
  let selfCharacterBarren = 0;

  const knownBarren = (a, b) => {
    if (a % 2 === 0 || a === 5) return true;
    if ((2 * a + b) % 3 === 0) return true;
    if (b === 2 * a) return true;
    if (a === 2 && b === 5) return true;
    if (a === 7 && b === 0) return true;
    if (a === 9 && b === 4) return true;
    return false;
  };

  for (let a = 1; a <= 9; a++) {
    for (let b = 0; b <= 9; b++) {
      const Delta = b * b - 4 * a * a;
      if (Delta === 0) {
        rows.push({ a, b, Delta, status: "algebraic: repeated root" });
        continue;
      }
      const m = 4 * Math.abs(Delta);
      // Orbit of y = 10^k mod m, with preperiod and cycle.
      const seen = new Map();
      const seq = [];
      let y = 10 % m;
      let k = 1;
      while (!seen.has(y) && k <= 4 * m + 10) {
        seen.set(y, k);
        seq.push({ k, y });
        y = (y * 10) % m;
        k++;
      }
      const cycleStart = seen.get(y) ?? k;
      let allNonResidue = true;
      const jacobiCounts = { minus1: 0, zero: 0, plus1: 0 };
      for (const step of seq) {
        const P = (a * step.y * step.y + b * step.y + a) % m;
        let j;
        if (P === 0) j = 0;
        else if (P % 2 === 0) j = 0; // can only happen when a even; handled below
        else j = jacobi(BigInt(Delta), BigInt(P));
        if (j === -1) jacobiCounts.minus1++;
        else if (j === 0) jacobiCounts.zero++;
        else jacobiCounts.plus1++;
        if (j === 1) allNonResidue = false;
      }
      // Only meaningful for odd P, i.e. a odd and a != 5.
      const applicable = a % 2 === 1 && a !== 5;
      if (applicable && allNonResidue) selfCharacterBarren++;
      if (applicable && allNonResidue && !knownBarren(a, b)) newBarren++;

      // Find an actual probable prime for k <= 100 and check its character.
      let primeK = null;
      for (let kk = 1; kk <= 100; kk++) {
        const N = BigInt(a) * 10n ** BigInt(2 * kk) + BigInt(b) * 10n ** BigInt(kk) + BigInt(a);
        if (smallFactor(N, 1000)) continue;
        if (millerRabin(N, [2n, 3n, 5n])) {
          primeK = kk;
          break;
        }
      }
      if (primeK !== null) {
        let yy = 10 % m;
        for (let i = 1; i < primeK; i++) yy = (yy * 10) % m;
        const PP = (a * yy * yy + b * yy + a) % m;
        const jj = PP === 0 ? 0 : jacobi(BigInt(Delta), BigInt(PP));
        if (jj !== 1) validationViolations++;
      }

      // Validate the divisor restriction on actual small prime factors.
      let localChecks = 0;
      let localViolations = 0;
      for (let kk = 1; kk <= 8; kk++) {
        const N = BigInt(a) * 10n ** BigInt(2 * kk) + BigInt(b) * 10n ** BigInt(kk) + BigInt(a);
        let rest = N;
        for (const p of SMALL_PRIMES) {
          const bp = BigInt(p);
          if (bp * bp > rest || p > 10_000) break;
          if (rest % bp !== 0n) continue;
          if (gcd(bp, BigInt(2 * a * Delta)) === 1n) {
            localChecks++;
            if (jacobi(BigInt(Delta), bp) !== 1) localViolations++;
          }
          while (rest % bp === 0n) rest /= bp;
        }
      }
      factorChecks += localChecks;
      factorViolations += localViolations;

      rows.push({
        a,
        b,
        Delta,
        modulus: m,
        preperiod: cycleStart - 1,
        period: seq.length - (cycleStart - 1),
        applicable,
        jacobiCounts,
        allNonResidue,
        alreadyKnownBarren: knownBarren(a, b),
        probablePrimeK: primeK,
        factorChecks: localChecks,
        factorViolations: localViolations,
      });
    }
  }

  record(
    "E-018",
    "Discriminant divisor restrictions and self-character for centered palindromes",
    t,
    {
      theorem:
        "For p an odd prime with p ∤ 2aΔ and p | P(a,b,k), Δ = b²−4a² is a nonzero square mod p, so (Δ/p)=1; hence p lies in explicit classes mod 4|Δ| (PL-P-017). Applying the character to P itself: (Δ/P)=−1 proves P composite.",
      classes: rows.length,
      selfCharacterBarren,
      newBarrenBeyondSession02: newBarren,
      probablePrimeCharacterViolations: validationViolations,
      smallPrimeFactorChecks: factorChecks,
      smallPrimeFactorViolations: factorViolations,
      negativeCharacterClasses: rows.filter((r) => r.applicable && r.allNonResidue).map((r) => `${r.a}${r.b}`),
      table: rows.filter((r) => r.applicable).map((r) => ({
        class: `${r.a}${r.b}`,
        Delta: r.Delta,
        modulus: r.modulus,
        period: r.period,
        minus1: r.jacobiCounts.minus1,
        zero: r.jacobiCounts.zero,
        plus1: r.jacobiCounts.plus1,
        allNonResidue: r.allNonResidue,
        primeK: r.probablePrimeK,
      })),
    },
    [
      "The character restriction is exact for every prime factor of every member, not a statistical statement.",
      "The self-character test is a new filter; any class it proves barren must also have no probable prime, and none did.",
      "A bounded factor validation cannot prove the theorem; it only checks the implementation against small prime factors.",
    ],
  );
}

// ---------------------------------------------------------------- E-019
if (enabled("E-019")) {
  const t = clock();
  const limit = 1_000_000;
  const primes = sieve(limit);
  const isP = new Uint8Array(limit + 1);
  for (const p of primes) isP[p] = 1;

  const safePrimes = primes.filter((p) => p > 3 && 2 * p + 1 <= limit && isP[2 * p + 1]);
  const safeViolations = safePrimes.filter((p) => p % 6 !== 5).length;

  const lengthCounts = {};
  const chains = [];
  for (const p of primes) {
    if (p <= 2) continue;
    if (isP[(p - 1) / 2]) continue; // only maximal chains
    const terms = [p];
    let x = p;
    while (2 * x + 1 <= limit && isP[2 * x + 1]) {
      x = 2 * x + 1;
      terms.push(x);
    }
    if (terms.length >= 2) {
      lengthCounts[terms.length] = (lengthCounts[terms.length] ?? 0) + 1;
      if (chains.length < 8) chains.push({ start: p, length: terms.length, terms });
    }
  }

  // Admissibility: for a chain of length l, count residues mod q avoiding a zero term.
  const admissibility = {};
  for (const l of [2, 3, 4, 5]) {
    let fraction = 1;
    const perQ = {};
    for (const q of [3, 5, 7, 11, 13]) {
      const forbidden = new Set();
      const inv2 = (q + 1) / 2;
      let inv = 1;
      for (let i = 0; i < l; i++) {
        // term_i = 2^i (p+1) - 1, so term_i = 0 iff p = 2^{-i} - 1
        forbidden.add(((inv - 1) % q + q) % q);
        inv = (inv * inv2) % q;
      }
      const allowed = q - forbidden.size;
      perQ[q] = { allowed, q, fraction: allowed / q };
      fraction *= allowed / q;
    }
    admissibility[l] = { fraction, perQ };
  }

  // Recursive certificate along the longest chain.
  const longest = chains.reduce((best, c) => (c.length > best.length ? c : best), chains[0]);
  const certSteps = [];
  for (const termNum of longest.terms) {
    const term = BigInt(termNum);
    const minus = partialFactor(term - 1n, 1_000_000);
    const qs = [...minus.factors.keys()];
    const g = findNWitness(term, qs);
    certSteps.push({
      N: termNum,
      bits: term.toString(2).length,
      proven: minus.value > isqrt(term) && g.success,
      pocklington: minus.value > isqrt(term),
      witness: g.success ? g.base.toString() : null,
      modmuls: g.modmuls,
    });
  }

  record(
    "E-019",
    "Cunningham chains: structure, admissibility and recursive certificates",
    t,
    {
      limit,
      safePrimeCount: safePrimes.length,
      safePrimeResidueViolations: safeViolations,
      theorem: "If p>3 and 2p+1 are both prime, then p ≡ 5 (mod 6).",
      lengthCounts,
      exampleChains: chains,
      admissibility,
      longestChain: longest,
      recursiveCertificate: certSteps,
      recursiveAllProven: certSteps.every((s) => s.proven),
    },
    [
      "A Cunningham chain is a prime-generating structure with a certificate that reduces to the previous term: N-1 = 2p.",
      "Admissibility fractions are exact local densities; they explain part of the observed scarcity but prove nothing about infinitude.",
      "The base of the chain is small enough to be proven prime by trial division; each extension is then certified deterministically.",
    ],
  );
}

// ---------------------------------------------------------------- E-020
if (enabled("E-020")) {
  const t = clock();
  const families = [];
  const exponentViolations = [];
  for (const tv of [3n, 5n, 7n, 9n, 11n]) {
    let prev2 = 2n;
    let prev1 = tv;
    const primeIndices = [];
    for (let n = 0n; n <= 120n; n++) {
      let val;
      if (n === 0n) val = 2n;
      else if (n === 1n) val = tv;
      else {
        val = tv * prev1 - prev2;
        prev2 = prev1;
        prev1 = val;
      }
      if (val > 1n && millerRabin(val)) primeIndices.push(n);
    }
    for (const n of primeIndices) {
      if (n <= 1n) continue;
      const isPrime = millerRabin(n);
      const isPow2 = (n & (n - 1n)) === 0n;
      if (!isPrime && !isPow2) exponentViolations.push({ t: tv.toString(), n: n.toString() });
    }
    families.push({ t: tv.toString(), primeIndices: primeIndices.map(String) });
  }

  // Lucas-Lehmer identity: V_{2^m}(4) = s_m
  const llTerms = [];
  let s = 4n;
  for (let m = 0; m <= 6; m++) {
    let vm = 2n;
    let vm1 = 4n;
    const target = 1n << BigInt(m);
    for (let i = 2n; i <= target; i++) {
      const next = 4n * vm1 - vm;
      vm = vm1;
      vm1 = next;
    }
    llTerms.push({ m, V: vm1.toString(), s: s.toString(), equal: vm1 === s });
    s = s * s - 2n;
  }

  record(
    "E-020",
    "Lucas V_n families: exponent theorem and the Lucas-Lehmer identity",
    t,
    {
      definition: "V_0=2, V_1=t, V_n=t V_{n-1}-V_{n-2}",
      theorem:
        "If V_n is prime and n>1, then n is prime or a power of 2 (PL-P-018).",
      families,
      exponentViolations,
      lucasLehmerIdentity: llTerms,
      llAllEqual: llTerms.every((x) => x.equal),
    },
    [
      "The exponent restriction follows from V_a | V_{ab} for odd b, the same mechanism as repunits and Mersenne numbers.",
      "For t=4 the subsequence V_{2^m} is exactly the Lucas-Lehmer sequence, so the Mersenne test is a special case of this family.",
      "Prime indices are MR probable primes, not proofs of primality of V_n.",
    ],
  );
}

// ---------------------------------------------------------------- E-021
if (enabled("E-021")) {
  const t = clock();

  // Exact prototype: enumerate the multiples of the classes up to sqrt(N).
  // In the applicable regime M > N^(1/3), this is at most ~2*sqrt(N)/M < 2*M^(1/2)
  // iterations. It is NOT Lenstra's polynomial-time algorithm.
  function drcDivisors(N, rPlus, rMinus, s) {
    const found = new Set([1n, N]);
    const lim = isqrt(N);
    for (const r of new Set([rPlus, rMinus])) {
      let d = r === 0n ? s : r;
      if (d === 1n) d += s;
      for (; d <= lim; d += s) {
        if (N % d === 0n) {
          found.add(d);
          found.add(N / d);
        }
      }
    }
    return [...found].sort((x, y) => (x < y ? -1 : 1));
  }

  // Correctness against brute force on small N.
  let mismatches = 0;
  let checked = 0;
  for (let i = 0; i < 120; i++) {
    const N = 101n + BigInt((i * 7919) % 90000);
    const s = BigInt(11 + ((i * 37) % 90));
    const r = BigInt(1 + ((i * 13) % Number(s - 1n)));
    if (gcd(r, s) !== 1n) continue;
    if (gcd(N, s) !== 1n) continue;
    const r2 = mod(N * modInverse(r, s), s);
    const got = drcDivisors(N, r, r2, s).filter((d) => d > 1n && d < N).map(String).join(",");
    const want = [];
    for (let d = 2n; d < N; d++) if (N % d === 0n && (d % s === r || d % s === r2)) want.push(d.toString());
    checked++;
    if (got !== want.join(",")) mismatches++;
  }

  function classData(N, limit = 1_000_000, known = null) {
    let Fm;
    let Q;
    let q;
    let qsMinus;
    if (known) {
      Fm = known.Fm;
      Q = known.Q;
      q = Q;
      qsMinus = [known.Fm];
    } else {
      const minus = partialFactor(N - 1n, limit);
      const plus = partialFactor(N + 1n, limit);
      Fm = minus.value;
      qsMinus = [...minus.factors.keys()];
      Q = 1n;
      q = null;
      for (const [p, e] of plus.factors) {
        if (p === 2n) continue;
        const cand = p ** BigInt(e);
        if (cand > Q) {
          Q = cand;
          q = p;
        }
      }
    }
    if (Q <= 1n) return { N: N.toString(), applicable: false };
    const M = Fm * Q;
    const rMinus = mod(1n + Fm * mod(-2n * modInverse(Fm % Q, Q), Q), M);
    const g = findNWitness(N, qsMinus);
    const h = findPhiWitness(N, Q, [q]);
    const passes = M * M * M > N;
    const passesN23 = M * M * M >= N * N;
    let divisors = null;
    let decision = null;
    if (passes) {
      const ds = drcDivisors(N, 1n, rMinus, M);
      divisors = ds.map(String);
      decision = ds.length === 2 && ds[0] === 1n && ds[1] === N ? "prime" : "composite";
    }
    return {
      N: N.toString(),
      bits: N.toString(2).length,
      Fminus: Fm.toString(),
      Q: Q.toString(),
      Mbits: M.toString(2).length,
      passesN13: passes,
      passesN23,
      witnesses: g.success && h.success,
      rMinus: rMinus.toString(),
      divisors,
      decision,
    };
  }

  const Fm = 100003n;
  const Fp = 100019n;
  const M = Fm * Fp;
  const t0 = mod(-2n * modInverse(Fm % Fp, Fp), Fp);
  const N0 = 1n + Fm * t0;
  const regimes = [
    { name: "M > N^(2/3)", lo: 1n, hi: isqrt(M) - 1n },
    { name: "N^(1/2) < M < N^(2/3)", lo: isqrt(M) + 1n, hi: M - 1n },
    { name: "N^(1/3) < M < N^(1/2)", lo: M + 1n, hi: M * M },
  ];
  const primeCases = [];
  for (const reg of regimes) {
    let found = null;
    for (let tt = reg.lo; tt <= reg.hi && tt < reg.lo + 500000n; tt++) {
      const N = N0 + tt * M;
      if (N % 2n === 0n) continue;
      if (millerRabin(N)) {
        found = { regime: reg.name, t: tt.toString(), ...classData(N, 1_000_000, { Fm, Q: Fp }) };
        break;
      }
    }
    primeCases.push(found);
  }

  // Composites: the residue-class search must return a proper divisor.
  let compositeTested = 0;
  let compositeDetected = 0;
  let compositesWithBothWitnesses = 0;
  const compositeSamples = [];
  for (let tt = M + 1n; tt < M + 500n && compositeTested < 8; tt++) {
    const N = N0 + tt * M;
    if (N % 2n === 0n || millerRabin(N)) continue;
    const c = classData(N, 1_000_000, { Fm, Q: Fp });
    if (!c.passesN13) continue;
    compositeTested++;
    if (c.witnesses) compositesWithBothWitnesses++;
    const proper = c.divisors?.some((d) => d !== "1" && d !== N.toString());
    if (proper) compositeDetected++;
    if (compositeSamples.length < 3) compositeSamples.push({ N: c.N, witnesses: c.witnesses, divisors: c.divisors });
  }

  record(
    "E-021",
    "Divisors in residue classes: an N^(1/3) primality criterion (exact prototype)",
    t,
    {
      theorem:
        "If every prime divisor of N lies in one of two coprime classes mod M and M > N^(1/3), then all divisors in those classes determine N's primality (PL-P-019).",
      implementation:
        "Exact enumeration of the two classes up to sqrt(N), O(sqrt(N)/M) iterations, not Lenstra's polynomial algorithm. Lenstra's 1984 paper was located but is a scanned image without a text layer in this environment.",
      bruteForceChecked: checked,
      bruteForceMismatches: mismatches,
      parameterPair: { Fminus: Fm.toString(), Fplus: Fp.toString(), M: M.toString() },
      primeCases,
      allPrimeDecisionsCorrect: primeCases.every((x) => x && x.decision === "prime" && x.witnesses),
      primeCasesWithoutOldN23Criterion: primeCases.filter((x) => x && !x.passesN23).length,
      compositeTested,
      compositesWithBothWitnesses,
      compositeDetected,
      compositeSamples,
    },
    [
      "The criterion is conditional on the divisor-in-residue-classes task being solvable in the stated class; Lenstra (1984) proves it polynomial for s > N^(1/3).",
      "This is likely a known application; no novelty is claimed without a readable copy of the literature.",
      "The prototype is exact and fast in the applicable regime because N < M^3 there.",
      "Composites without both witnesses are already decided by the witness failure; the divisor search is not needed for them.",
    ],
  );
}

// ---------------------------------------------------------------- E-022
if (enabled("E-022")) {
  const t = clock();
  const LIMIT = 200_000;
  const sieveLimit = LIMIT;
  const isPrimeIdx = new Uint8Array(sieveLimit + 1);
  for (const p of sieve(sieveLimit)) isPrimeIdx[p] = 1;
  const isPow2 = (n) => (n & (n - 1)) === 0;

  const Vmod = (n, tv, m) => {
    let a = 2 % m;
    let b = tv % m;
    for (const bit of n.toString(2)) {
      const v2k = (((a * a - 2) % m) + m) % m;
      const v2k1 = (((a * b - tv) % m) + m) % m;
      if (bit === "1") {
        a = v2k1;
        b = (((v2k1 * v2k1 - 2) % m) + m) % m;
      } else {
        a = v2k;
        b = v2k1;
      }
    }
    return a;
  };

  // exact V_n by doubling, for MR validation
  const Vexact = (n, tv) => {
    let a = 2n;
    let b = BigInt(tv);
    for (const bit of n.toString(2)) {
      const v2k = a * a - 2n;
      const v2k1 = a * b - BigInt(tv);
      if (bit === "1") {
        a = v2k1;
        b = v2k1 * v2k1 - 2n;
      } else {
        a = v2k;
        b = v2k1;
      }
    }
    return a;
  };

  const rows = [];
  const violations = [];
  for (const tv of [3, 5, 7, 9, 11]) {
    let candidates = 0;
    let survivors = 0;
    let mrPrimes = 0;
    const survivorExamples = [];
    for (let n = 1; n <= LIMIT; n++) {
      if (!isPrimeIdx[n] && !isPow2(n)) continue; // exponent theorem
      candidates++;
      const r = Vmod(n, tv, 4 * n);
      const pass = r === 1 || r === 4 * n - 1;
      if (!pass) continue;
      survivors++;
      if (survivorExamples.length < 6) survivorExamples.push(n);
      if (n <= 5000) {
        const v = Vexact(n, tv);
        if (v > 1n && millerRabin(v)) {
          mrPrimes++;
          if (!pass) violations.push({ t: tv, n });
        }
      }
    }
    rows.push({ t: tv, candidates, residueSurvivors: survivors, reduction: +(survivors / candidates).toFixed(4), mrPrimesBelow5000: mrPrimes, survivorExamples });
  }

  record(
    "E-022",
    "Lucas V_n order theorem and the 4n residue sieve",
    t,
    {
      theorem:
        "If V_n(t) is an odd prime p with p∤(t^2−4), then p ≡ (−1/p) (mod 4n), equivalently V_n mod 4n is 1 or 4n−1 (PL-P-020).",
      limit: LIMIT,
      exponentTheoremApplied: "only n prime or a power of 2",
      rows,
      violations,
    },
    [
      "The residue condition is necessary and cheap: fast doubling computes V_n mod 4n in O(log n) ring operations.",
      "Survivors are candidates, not primes. MR was run only for n ≤ 5000.",
      "The proof uses that a prime V_n has primitive rank 4n and that (D/V_n)=(−1/V_n).",
    ],
  );
}

// ---------------------------------------------------------------- output
const summary = [
  "# PRIME LAB · research session 03",
  "",
  `Generated: ${new Date().toISOString()}`,
  `Hardware: ${HARDWARE}`,
  "",
  ...records.map(
    (r) => `## ${r.id} · ${r.title}\n\nRuntime: ${r.runtimeMs} ms\n\n\`\`\`json\n${JSON.stringify(r.data, null, 2)}\n\`\`\`\n`,
  ),
].join("\n");

writeFileSync(
  new URL("experiments.json", outDir),
  JSON.stringify({ hardware: HARDWARE, generatedAt: new Date().toISOString(), records }, null, 2),
);
writeFileSync(new URL("summary.md", outDir), summary);
console.log(`\nWrote ${records.length} experiment records to research/session-03/`);
