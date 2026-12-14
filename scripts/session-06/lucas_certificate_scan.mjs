#!/usr/bin/env node
/**
 * Session 06 · certificate feasibility scan for larger Lucas candidates.
 *
 * For each probable prime W_m(t) above the 402-bit record, trial-divide N-1 and
 * N+1 to a fixed bound, form F and Q, and test M = F*Q against N^(1/3).
 * This is a *feasibility* test: passing M > N^(1/3) still requires exact order
 * witnesses and a DRC run before N is proven prime.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { performance } from "node:perf_hooks";

const outDir = new URL("../../research/session-06/", import.meta.url);
mkdirSync(outDir, { recursive: true });

const BOUND = 10_000_000;
const composite = new Uint8Array(BOUND + 1);
const primes = [];
for (let i = 2; i <= BOUND; i++) {
  if (!composite[i]) {
    primes.push(i);
    if (i * i <= BOUND) for (let j = i * i; j <= BOUND; j += i) composite[j] = 1;
  }
}

const mod = (x, m) => ((x % m) + m) % m;
function powmod(b, e, m) { let r = 1n % m; b %= m; while (e > 0n) { if (e & 1n) r = (r * b) % m; e >>= 1n; if (e) b = (b * b) % m; } return r; }
function isProbablePrime(n) {
  if (n < 2n) return false;
  for (const p of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]) { if (n === p) return true; if (n % p === 0n) return false; }
  let d = n - 1n, s = 0; while ((d & 1n) === 0n) { d >>= 1n; s++; }
  for (const a of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n]) {
    let x = powmod(a, d, n); if (x === 1n || x === n - 1n) continue;
    let ok = false; for (let r = 1; r < s; r++) { x = (x * x) % n; if (x === n - 1n) { ok = true; break; } }
    if (!ok) return false;
  }
  return true;
}
function W(m, t) { let v = BigInt(t); for (let i = 0; i < m; i++) v = v * v - 2n; return v; }

function trialFactor(n, bound) {
  const factors = new Map();
  let rest = n;
  for (const p of primes) {
    if (p > bound) break;
    const bp = BigInt(p);
    if (bp * bp > rest) break;
    while (rest % bp === 0n) { factors.set(bp, (factors.get(bp) ?? 0) + 1); rest /= bp; }
  }
  let value = 1n;
  for (const [p, e] of factors) value *= p ** BigInt(e);
  return { factors, value, cofactor: rest };
}

const targets = [
  [6, 221], [6, 237], [6, 243], [6, 247], [6, 275], [6, 301], [6, 315], [6, 499], [7, 69],
];
const started = performance.now();
const rows = [];
for (const [m, t] of targets) {
  const N = W(m, t);
  const minus = trialFactor(N - 1n, BOUND);
  const plus = trialFactor(N + 1n, BOUND);
  let Qodd = 1n;
  for (const [p, e] of plus.factors) if (p !== 2n) Qodd *= p ** BigInt(e);
  const M = minus.value * Qodd;
  const pass = M * M * M > N;
  rows.push({
    m, t, bits: N.toString(2).length, digits: N.toString().length,
    Fbits: minus.value.toString(2).length, Qbits: Qodd.toString(2).length, Mbits: M.toString(2).length,
    N13bits: Math.ceil((N.toString(2).length) / 3),
    passesN13: pass,
    probablePrime: isProbablePrime(N),
  });
  console.log(rows.at(-1));
}
const out = { bound: BOUND, runtimeMs: Math.round(performance.now() - started), rows };
writeFileSync(new URL("certificate-scan.json", outDir), JSON.stringify(out, null, 2));
console.log("wrote research/session-06/certificate-scan.json");
