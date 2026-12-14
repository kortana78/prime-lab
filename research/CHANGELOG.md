# Research changelog

## 2026-12-14 · Session 09

- Secured the uncommitted Session 08 work as commit `012e1de` before new research.
- Audit correction: the Lucas factorization is for `W_m+1` and `W_m−2`; there is no product identity for `W_m−1`.
- PL-P-030 · cyclotomic interpretation `z^(2^m)(W_m+1)=∏Φ_{3·2^j}(z)`; E-033 verified m=1..9 symbolically.
- Billion-digit complexity model consolidated in `research/session-09/complexity-model.md`.
- No change to the billion-digit exponent; no new prime this session; BLS still inaccessible.

## 2026-12-14 · Session 08

- PL-P-029 · W_m+1 = (t²−1)∏(W_j−1) and W_m−2 = t²(t²−4)∏W_j²; E-031 verified 56 pairs with 0 failures.
- E-032 · W_6(221) = V_64(221), a **151-digit / 499-bit proven prime**, with Q of 309 bits > √N+1 (direct PL-P-027 bound). New laboratory record, superseding the 121-digit E-029.
- Scaling roadmap from 121 to 10^9 digits (estimate document, not a benchmark).
- Failed: certification of the 178-bit factor of W_5(221)−1; initial W_m−2 identity guess; a d=3 cyclotomic-torus route (local order is not uniformly Φ_3(p)); BLS Theorem 21 remains inaccessible.

## 2026-12-14 · Session 06

- Found and integrated the Session 05 package into `research/session-05/` and `scripts/session-05/` (reports, nine datasets, twelve scripts).
- Published PL-P-021..027 and E-023..E-030 on the site, including the 121-digit V_64(77) prime.
- Independently rechecked the 121-digit certificate with separate ring arithmetic; DRC code cross-checked on 619 fresh random cases (0 mismatches).
- PL-P-028 · factor-count bound Ω(W_m) ≤ log W_m/log(2^(m+2)−1).
- Scaling search: larger probable primes found (up to 782 bits) but none certifiable with available factors; no new proven prime.
- BLS Theorem 21 could not be read (AMS HTTP 403, no mirror); no implementation attempted.
- Tasks: A12 completed; B11 and S5 added.

## 2026-12-14 · Session 05 (integrated package)

- Lenstra DRC implemented and validated (1,118,433 cases, 0 mismatches).
- PL-P-021..027; E-023..E-030; 402-bit / 121-digit Lucas prime; multi-factor norm-one certificates and composite controls.
- Source package: `prime-lab-session-05 (2).zip`; integrated copy under `research/session-05/`.

## 2026-12-14 · Session 04

- Added `research/session-04/` (reports, literature comparison, experiments E-021/E-022) and `scripts/explore-digit-cyclotomic.py`.
- PL-P-019 · N^(1/3) criterion from two residue classes, conditional on Lenstra's DRC theorem.
- PL-P-020 · Lucas V order structure: d=4a, a|n, n/a odd; prime V_n ⇒ V_n mod 4n ∈ {1,4n−1}.
- E-021 · exact DRC prototype: 55/55 brute-force agreement; primes decided in all three regimes, two beyond N^(2/3).
- E-022 · 4n filter: 0 prime violations; 19–23 survivors per 18001 indices for t=3,5,7,9,11.
- Ramified norm-one group corrected to order 2p in PL-P-016 (theorem unchanged).
- Digit cyclotomic: (1,0) prime only for k a power of 2; (9,2) composite for even k; other 21 surviving classes irreducible for 2 ≤ ℓ ≤ 16.
- Task A11 completed; A12 (faithful Lenstra implementation) added.

## 2026-12-14 · Session 03

- Added `scripts/run-research-session-3.mjs` and raw output `research/session-03/experiments.json`.
- E-016 · Combined N−1/N+1 certificate at N^(2/3): 5/5 synthetic numbers proven where M < N, 0/270 false certificates, structured N up to 2210 bits.
- E-017 · Strong Lucas validated; 0 prime false negatives below 10^5; 0 Baillie–PSW survivors below 10^6.
- E-018 · Discriminant character: 0 new barren classes, 0 violations in 756 factor checks.
- E-019 · Cunningham chains: 4322 safe primes below 10^6; longest chain of 6 recursively certified.
- E-020 · Lucas V_n: exponent theorem confirmed, 0 violations; V_{2^m}(4) = Lucas–Lehmer term exactly.
- New proofs: PL-P-016 (N^(2/3) certificate), PL-P-017 (divisor restriction), PL-P-018 (V_n exponent theorem).
- New conjectures: C-S-001 (infinitely many safe primes), C-B-009 (infinitely many prime V_n).
- Tasks: A9 and S1 completed; A11 added.
- The N^(1/2) threshold remains unproven; the exact failed inequality is recorded.

## 2026-12-14 · Session 02

- Added `scripts/run-research-session-2.mjs` and raw output `research/session-02/experiment-results.json`.
- E-013 · N−1/N+1 certificates: 15/15 structured primes certified, 0/40 composite false certificates, random 128-bit partial-factor L/N < 0.001.
- E-014 · Centered palindromes: 67/90 classes proven barren, exactly matching 67 observed zero-prime classes, 0 contradictions. Nontrivial covering system {7,11,13} for (9,4).
- E-015 · Euclid–Mullin: first 14 terms computed.
- New proofs: PL-P-010 (digit-polynomial impossibility), PL-P-011 (fixed-divisor criterion), PL-P-012 (combined certificate and its limitation), PL-P-013 (witness density), PL-P-014 (centered palindrome classification), PL-P-015 (Euclid–Mullin infinitude).
- New conjecture C-B-008 (no covering system for surviving classes); C-B-004 refined to 23 classes.
- Lean 4.15 core file `research/formal/PrimeLab.lean` compiles. Mathlib unavailable.
- Tasks A3, A6, B4, B7, B8, S2 completed; new follow-ups A9, A10, B9, B10.

## 2026-12-14 · Session 01

- Initial site, records and experiment suite E-001..E-012.
- 20 tasks, 9 conjectures, 12 experiments, 9 proofs, 32 library entries.
- GitHub repository and Vercel deployment.
