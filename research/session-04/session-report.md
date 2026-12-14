# PRIME LAB · Session 04 report

Date: 2026-12-14 · Repository: https://github.com/kortana78/prime-lab · Site: https://prime-lab-gules.vercel.app

Commit: the session-04 commit (see `git log --oneline`).

## 1. Summary of mathematical progress

- Proved a combined N−1/N+1 primality criterion at **N^(1/3)**, conditional on Lenstra's divisors-in-residue-classes theorem (PL-P-019). This improves the unconditional N^(2/3) bound of session 03.
- Proved the exact order structure of prime divisors of Lucas V terms and derived a **4n deterministic filter** (PL-P-020).
- Corrected the ramified norm-one group order in PL-P-016 from p to 2p; the theorem survives.
- Proved that (1,0) centered palindromes can be prime only when k is a power of two, and that (9,2) is composite for every even k.

## 2. New theorems

| ID | Statement | Status |
|---|---|---|
| PL-P-019 | Two classes mod M from certified N±1 orders; M > N^(1/3) ⇒ N prime, given DRC | Proven, conditional on Lenstra (1984) |
| PL-P-020 | p \| V_n ⇒ d=ord_p(α)=4a, a \| n, n/a odd; prime V_n ⇒ V_n mod 4n ∈ {1,4n−1} | Proven |
| (in PL-P-018/P-020) | (1,0): prime only for k a power of 2; (9,2): composite for even k | Proven |

Known dependencies: Lenstra's DRC theorem; Lucas/Carmichael sequence theory; quadratic reciprocity.

## 3. New conjectures

None. The register's C-B-009 received an evidence update from E-022. No conjecture was promoted.

## 4. Counterexamples

**None new.** No prime V_n violated the 4n filter; no brute-force mismatch occurred in 55 DRC checks; no probable prime violated the discriminant character.

## 5. Experiments and raw data

| ID | Question | Key result |
|---|---|---|
| E-021 | Does the residue-class reduction give a N^(1/3) criterion? | 3/3 constructed primes decided correctly; 2 cases beyond N^(2/3); 0/55 brute-force mismatches |
| E-022 | Does the Lucas V order theorem give a useful filter? | 0 violations; 19–23 survivors of 18001 admissible indices per t (≈0.1%) |

Raw data: `research/session-04/experiments.json` (E-021, E-022) and the full suite in `research/session-03/experiments.json`. Code: `scripts/run-research-session-3.mjs`. Cyclotomic data: `research/session-04/digit-cyclotomic.json` from `scripts/explore-digit-cyclotomic.py`.

## 6. Literature

See `literature-comparison.md`. Lenstra (1984) was located but is a scanned image without a text layer, so the algorithm was not reproduced. BLS (1975) was not read directly. No priority is claimed.

## 7. Failed approaches

See `failed-approaches.md`: faithful Lenstra implementation (no OCR), naive (D/p)=1 for V_n (false at p=7, n=2, t=3), composite DRC branch (no composite with both witnesses), new quadratic-character classes (none), N^(1/2) target (superseded).

## 8. Task statuses

26 tasks. Completed this session: **A11**. Added: **A12** (faithful Lenstra DRC). B9 remains open with updated findings.

## 9. New tasks

- **A12:** polynomial-time DRC implementation, needed to turn PL-P-019 into a practical prover.

## 10. Critical review

- The N^(1/3) criterion is **conditional** and is likely a known application of Lenstra's theorem. The self-contained part is the two-class reduction and its decision argument.
- The DRC prototype is exact but not polynomial. It is fast in the tested regime only because N < M³ there.
- The 4n filter is necessary, not sufficient. Survivors are not primes.
- The (1,0) reduction to Fermat-type numbers does not make the problem easier; it identifies it as a known hard family.
- The cyclotomic search for ℓ ≤ 16 is bounded; irreducibility beyond 16 is not excluded.
- No energy claim; no new Lean work (Mathlib still unavailable).
- The billion-digit bottleneck (b squarings at b ≈ 3.32·10^9 bits) is untouched.

## 11. Next-session plan

1. **A12:** obtain a text copy of Lenstra (1984) and implement DRC; benchmark at 128–512 bits.
2. Determine whether M > N^(1/3) is optimal for this method (can DRC be applied to more than two classes or to smaller s?).
3. **B9:** use the (1,0) reduction to search Fermat-type primes 10^(2^m)+1 with existing BPSW/certificates.
4. Extend the cyclotomic factorisation search beyond ℓ=16 and record infinite composite subfamilies.
5. Install Mathlib and formalise PL-P-020's order argument.
