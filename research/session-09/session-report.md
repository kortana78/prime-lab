# Session 09 · report

## 1. Rigorous mathematical summary

The Lucas power-of-two family has an internal factorization architecture. For `W_m=V_{2^m}(t)`:

```
W_m+1 = (t^2-1) * prod_{j=1}^{m-1} (W_j-1)
W_m-2 = t^2(t^2-4) * prod_{j=1}^{m-2} W_j^2
```

and, in `Z[z,z^{-1}]` with `t=z+z^{-1}`:

```
z^(2^m)(W_m+1) = (z^(3*2^m)-1)/(z^(2^m)-1) = prod_{j=0}^{m} Phi_{3*2^j}(z).
```

Both are exact polynomial identities. The second shows the integer factorization is cyclotomic. Neither supplies new integer prime factors automatically.

## 2. Exact general identities

- PL-P-029 (integer form), for all `t` and all stated `m`, no exceptions.
- PL-P-030 (cyclotomic form), for all `z ≠ 0`.
- General `d`: `a_m+1 = z^(-d^m) * prod_{e | 3d^m, e ∤ d^m} Phi_e(z)` for `a_m = z^(d^m)+z^(-d^m)`.

## 3. Proofs and counterexamples

- PL-P-029: proved by induction; E-031 checked 56 parameter pairs, 0 failures. The first guess for the `−2` identity was wrong and is recorded.
- PL-P-030: proved; E-033 checked m=1..9 symbolically, all passed.
- No counterexample to either identity exists (they are polynomial identities). The counterexample to the *brief's* `W_m−1` premise is the correct identity `W_m−1 = W_{m-1}²−3`.

## 4. New executable construction

`scripts/session-08/lucas_factorization_identity.mjs` (identity checks) and `scripts/session-08/certify_w6_221.py` (certificate construction for the 151-digit prime). The latter produced a direct order proof with Q of 309 bits.

## 5. Reproducible scripts and data

- `scripts/session-09/cyclotomic_identity.py` · `research/session-09/cyclotomic-identity.json`
- `scripts/session-08/*` · `research/session-08/factorization-identity.json`, `w6-221-certificate.json`
- `scripts/session-05/*` · `research/session-05/*`

## 6. Independent verification tests

- Session 05's verifier passed; its 121-digit certificate was rechecked with separate ring arithmetic and the DRC code cross-checked on 619 fresh cases.
- The 151-digit certificate's order conditions were checked in the same script that constructs it; the recursive Pocklington certificates are verified by the package verifier. It is **not** formally verified, and the 178-bit factor is not certified.

## 7. Billion-digit complexity model

See `complexity-model.md`. `b ≈ 3.3219·D`, work `~ b² log2 b`. At `D=10^9`, `b≈3.32·10^9`, about `1.6×10^14` times the record's per-candidate work, with ≈415 MB per number. Memory is not the wall; the sequential squaring chain is.

## 8. Ranked most promising routes

1. **Half-size N+1 factorization (PL-P-029).** The hard cofactor for `W_m` is `√N`. If certification of those pieces scales, `Q>√N` becomes reachable at much larger `m`. This already produced the 151-digit record.
2. **Compact DRC certificates.** Make the divisor search independently verifiable without rerunning it.
3. **Higher-degree power maps and cyclotomic families.** The algebraic identity generalizes to `z→z^d`; the open question is which `d` give clean integer grouping.
4. **ECPP or hybrid proof systems** for candidates whose neighbours cannot be factored.
5. **Infinitude theorems** for prime `W_m` or digit classes. Highest value, lowest short-term probability; the standard barriers remain.

## 9. What is actually proven

- PL-P-029, PL-P-030: proved.
- E-032: `W_6(221)`, 151 digits, proven prime by an exact certificate.
- The 121-digit `V_64(77)`: proven prime, independently rechecked.
- Everything else (infinitude, billion-digit feasibility) is conjecture or estimate.
