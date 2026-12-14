#!/usr/bin/env node
/**
 * Session 06 · scaling search over W_m(t) = V_{2^m}(t).
 *
 * Filters, cheapest first:
 *   - exact recurrence with BigInt;
 *   - small-prime trial division;
 *   - strong Miller-Rabin to twelve prime bases (probable prime only).
 *
 * A probable prime is NOT published as a prime. Candidates are written to
 * research/session-06/scaling-search.json for a later certificate attempt.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { performance } from "node:perf_hooks";
import os from "node:os";

const HW = `${os.cpus()?.[0]?.model ?? "unknown CPU"} · ${os.platform()} ${os.release()} · Node ${process.version}`;
const outDir = new URL("../../research/session-06/", import.meta.url);
mkdirSync(outDir, { recursive: true });

const mod = (x, m) => ((x % m) + m) % m;

function powmod(base, exp, m) {
  let r = 1n % m, b = base % m, e = exp;
  while (e > 0n) {
    if (e & 1n) r = (r * b) % m;
    e >>= 1n;
    if (e > 0n) b = (b * b) % m;
  }
  return r;
}

const BASES = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n];

function millerRabin(n) {
  if (n < 2n) return false;
  for (const p of BASES) {
    if (n === p) return true;
    if (n % p === 0n) return false;
  }
  let d = n - 1n, s = 0;
  while ((d & 1n) === 0n) { d >>= 1n; s++; }
  for (const a of BASES) {
    let x = powmod(a, d, n);
    if (x === 1n || x === n - 1n) continue;
    let ok = false;
    for (let r = 1; r < s; r++) {
      x = (x * x) % n;
      if (x === n - 1n) { ok = true; break; }
    }
    if (!ok) return false;
  }
  return true;
}

function W(m, t) {
  let v = BigInt(t);
  for (let i = 0; i < m; i++) v = v * v - 2n;
  return v;
}

const started = performance.now();
const rows = [];
const candidates = [];
const plans = [
  { m: 6, tMax: 999 },
  { m: 7, tMax: 199 },
  { m: 8, tMax: 39 },
];
for (const { m, tMax } of plans) {
  let tested = 0, survivedSmall = 0, probable = 0;
  let largest = null;
  for (let t = 3; t <= tMax; t += 2) {
    const n = W(m, t);
    tested++;
    let small = false;
    for (let p = 2; p < 2000; p++) {
      if (n % BigInt(p) === 0n) { small = true; break; }
    }
    if (small) continue;
    survivedSmall++;
    if (!millerRabin(n)) continue;
    probable++;
    const rec = { m, t, digits: n.toString().length, bits: n.toString(2).length, N: n.toString() };
    candidates.push(rec);
    if (!largest || rec.bits > largest.bits) largest = rec;
  }
  rows.push({ m, tMax, tested, survivedSmall, probable, largest });
}

const runtimeMs = Math.round(performance.now() - started);
const out = {
  hardware: HW,
  runtimeMs,
  disclaimer: "Probable primes from 12-base Miller-Rabin only; none is claimed prime without a certificate.",
  rows,
  candidates,
};
writeFileSync(new URL("scaling-search.json", outDir), JSON.stringify(out, null, 2));
console.log(JSON.stringify({ hardware: HW, runtimeMs, rows: rows.map(({ m, tMax, tested, survivedSmall, probable, largest }) => ({ m, tMax, tested, survivedSmall, probable, largest: largest ? { t: largest.t, digits: largest.digits, bits: largest.bits } : null })) }, null, 2));
