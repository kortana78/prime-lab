#!/usr/bin/env node
/**
 * Session 08 · algebraic factorization of the Lucas power-of-two terms.
 *
 *   W_m(t) + 1 = (t^2 - 1) * prod_{j=1}^{m-1} (W_j(t) - 1)
 *   W_m(t) - 2 = t^2 (t^2 - 4) * prod_{j=1}^{m-2} W_j(t)^2      (m >= 2)
 *
 * Exact BigInt verification. Output: research/session-08/factorization-identity.json
 */
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = new URL("../../research/session-08/", import.meta.url);
mkdirSync(outDir, { recursive: true });

const W = (m, t) => {
  let v = BigInt(t);
  for (let i = 0; i < m; i++) v = v * v - 2n;
  return v;
};

const rows = [];
let failures = 0;
for (const t of [3n, 5n, 7n, 11n, 17n, 39n, 77n, 101n]) {
  for (let m = 2; m <= 8; m++) {
    const N = W(m, t);
    let plus = t * t - 1n;
    for (let j = 1; j <= m - 1; j++) plus *= W(j, t) - 1n;
    let minus = t * t * (t * t - 4n);
    for (let j = 1; j <= m - 2; j++) minus *= W(j, t) * W(j, t);
    const okPlus = plus === N + 1n;
    const okMinus = minus === N - 2n;
    if (!okPlus || !okMinus) failures++;
    rows.push({ t: t.toString(), m, bits: N.toString(2).length, okPlus, okMinus });
  }
}

// The 402-bit record: factor sizes of the algebraic pieces.
const t = 77n;
const m = 6;
const N = W(m, t);
const pieces = [{ name: "t^2-1", value: (t * t - 1n).toString() }];
for (let j = 1; j <= m - 1; j++) pieces.push({ name: `W_${j}-1`, digits: (W(j, t) - 1n).toString().length, value: (W(j, t) - 1n).toString() });
const record = {
  N: N.toString(),
  digits: N.toString().length,
  bits: N.toString(2).length,
  Nplus1Digits: (N + 1n).toString().length,
  largestAlgebraicPieceDigits: Math.max(...pieces.slice(1).map((p) => p.digits)),
  identityHolds: pieces.slice(1).reduce((p, x) => p * BigInt(x.value), t * t - 1n) === N + 1n,
  pieces,
};

const out = {
  identities: [
    "W_m(t)+1 = (t^2-1) * prod_{j=1}^{m-1} (W_j(t)-1)",
    "W_m(t)-2 = t^2 (t^2-4) * prod_{j=1}^{m-2} W_j(t)^2",
  ],
  checked: rows.length,
  failures,
  record,
  rows,
};
writeFileSync(new URL("factorization-identity.json", outDir), JSON.stringify(out, null, 2));
console.log(JSON.stringify({ checked: rows.length, failures, record: { digits: record.digits, bits: record.bits, largestPieceDigits: record.largestAlgebraicPieceDigits, identityHolds: record.identityHolds } }, null, 2));
