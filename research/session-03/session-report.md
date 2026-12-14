# PRIME LAB · Session 03 report

Date: 2026-12-14 · Repository: https://github.com/kortana78/prime-lab · Site: https://prime-lab-gules.vercel.app

Commit: the session-03 commit (see `git log --oneline`; this file is part of it).

## 1. Summary of actual mathematical progress

- Proved a new combined N−1/N+1 certificate criterion with threshold **N^(2/3)** (PL-P-016), improving the session-02 N threshold, and implemented it.
- Proved a divisor-restriction theorem for quadratic digit families (PL-P-017) and tested it exhaustively on the centered-palindrome family: no new barren class, but 0 violations in 756 factor checks.
- Proved an exponent theorem for Lucas V sequences (PL-P-018) and identified the Lucas–Lehmer sequence as its t=4, n=2^m slice.
- Validated a strong Lucas implementation and found **0 Baillie–PSW survivors below 10^6**.
- Certified the six-term Cunningham chain 89 → 179 → 359 → 719 → 1439 → 2879 recursively.
- Ran five reproducible experiments (E-016..E-020) and recorded all raw data.

No major theorem was proven. The N^(2/3) criterion is a genuine but modest improvement; the centered-palindrome infinitude problem remains untouched.

## 2. New theorems

| ID | Statement | Proof |
|---|---|---|
| PL-P-016 | F− \| N−1, Q=q^e \| N+1 odd prime power, certified witnesses, F−Q ≥ N^(2/3) ⇒ N prime | Complete (content/proofs.ts) |
| PL-P-017 | p \| a·10^{2k}+b·10^k+a, p ∤ 2aΔ ⇒ (Δ/p)=1 | Complete |
| PL-P-018 | V_n prime, n>1 ⇒ n prime or power of 2 | Complete |

Known dependencies: quadratic reciprocity (PL-P-017), Lucas-sequence divisibility (PL-P-018), and elementary group theory (PL-P-016). No priority is claimed; PL-P-016 is close in spirit to Brillhart–Lehmer–Selfridge (1975) and PL-P-017 is a classical character restriction.

## 3. New conjectures

- **C-S-001:** infinitely many safe primes (special case of Hypothesis H). Evidence: 4322 below 10^6, recursive certificates.
- **C-B-009:** for every odd t ≥ 3, infinitely many prime V_n(t). Evidence: prime indices for t=3,5,7,9,11.

Both include exact statements, evidence, obstructions and a next attack in `new-conjectures.md`.

## 4. Counterexamples

**None new.** No composite produced a certificate (270 tested in E-016). No probable prime violated the discriminant character. No exponent-theorem violation occurred. Register: `research/counterexamples/README.md`.

## 5. Experiments and raw data

| ID | Question | Key result |
|---|---|---|
| E-016 | Does the N^(2/3) certificate work where N fails? | 5/5 synthetic proven; 0/270 false certificates; 4/4 structured |
| E-017 | Is strong Lucas correct, and are there BPSW survivors? | 0 prime false negatives; 0 survivors below 10^6 |
| E-018 | Does the discriminant character exclude new classes? | 0 new; 0 factor violations |
| E-019 | Can Cunningham chains be certified recursively? | 4322 safe primes; 6/6 chain terms proven |
| E-020 | Do prime V_n indices obey the exponent theorem? | 0 violations; LL identity exact |

Raw data: `research/session-03/experiments.json`. Code: `scripts/run-research-session-3.mjs`. Hardware: Intel Core i5-8250U, Windows 10.0.26200, Node 22.20.0.

## 6. Literature

No new library entries this session. Sources used are already in `content/library.ts`: Pocklington (LIB-008), Brillhart–Lehmer–Selfridge (LIB-011), Pratt (LIB-007), Atkin–Morain (LIB-009), Crandall–Pomerance (LIB-001), Schinzel (LIB-018), Bateman–Horn (LIB-017), EFF awards (LIB-025). New proof records cite their own sources.

## 7. Failed approaches

See `failed-approaches.md`. In brief: N^(1/2) is unreachable by the p²−1 method (exact inequality); the quadratic character adds no new barren class; a covering system for a surviving class would contradict its probable prime; the naive (Δ/p)=1 restriction for Lucas V_n is false (7 divides V_2(3), (5/7)=−1); no energy measurement; Mathlib unavailable.

## 8. Task statuses

25 tasks. Completed this session: **A9**, **S1**. Added: **A11** (optimality of N^(2/3)). Remaining active: A4, A7, A8, A10, A11, B6, B9, B10.

## 9. New tasks from the results

- **A11:** optimality of the N^(2/3) threshold.

The character sieve (E-018) did not justify a new task: the invariant is saturated for this family.

## 10. Critical review

- **Novelty:** N^(2/3) may be a special case of known BLS results. It was derived independently and proved completely, but no literature search can certify priority offline. Do not cite it as new until checked.
- **The 67/90 match:** a cross-check between proof criteria and probable-prime counts, not evidence for infinitude.
- **Probable primes:** E-017, E-018 and E-020 use MR probable primes for values, not proofs. Only the certificate steps are deterministic.
- **Covering search:** bounded (p ≤ 2000, L ≤ 360); absence is not a theorem.
- **Lean:** only core lemmas compiled; the three new theorems are not formally verified.
- **Energy:** no claim.
- **Billion digits:** no progress on the b-squarings bottleneck; the N^(2/3) criterion does not change the exponent.
- **V_n divisor structure:** the naive character attempt failed; no replacement theorem is claimed.

## 11. Next-session plan

1. **A11:** search for small composite N with M near N^(2/3) and witnesses, to test whether the bound is tight; attempt a N^(1/2) argument using the joint factor structure.
2. **A10:** implement an ECPP-lite verifier with CM curves and compare verification cost.
3. **A4/A8:** finish the batched-exponentiation measurement and the Baillie–PSW counterexample search at larger bounds.
4. **B9/B10:** exact-cover search for covering systems with larger periods; attack one surviving centered class with higher-power residue symbols.
5. **S2:** install Mathlib and formalise the palindrome/11 theorem and the fixed-divisor criterion.
