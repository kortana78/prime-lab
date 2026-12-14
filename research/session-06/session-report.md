# PRIME LAB · Session 06 completion report

Date: 2026-12-14 · Repository: https://github.com/kortana78/prime-lab · Site: https://prime-lab-gules.vercel.app

## 1. What changed on the website

- Published PL-P-021..027 from the Session 05 package and PL-P-028 from this session.
- Published E-023..E-030, including the 121-digit `V_64(77)` record with its full value.
- Added Programme A note A9 (DRC implementation and the 402-bit certificate) and Programme B note B11 (Lucas power-of-two structure).
- Updated the task board (A12 completed; B11 and S5 added), the activity feed, the research index and the README.
- Experiment entries with no recorded runtime now display "runtime not recorded" instead of a false 0 s.

## 2. New mathematical results

- **PL-P-028 (proved):** every prime factor of W_m has exact order 2^(m+2), so Ω(W_m) ≤ log W_m / log(2^(m+2)−1).
- **Session 05 results integrated and published:** PL-P-021 (prime V_n needs power-of-two index), PL-P-022 (pairwise coprimality of W_m), PL-P-023 (prime factors ±1 mod 2^(m+2), automatic 2-power witness), PL-P-024 (two-class DRC from one algebra), PL-P-025 (K>2√N direct), PL-P-026 (automatic N+1 order for Lucas), PL-P-027 (8|K gives K>√N+1).

## 3. Open conjectures

C-B-004 (infinitely many primes in the 23 surviving centered-palindrome classes), C-B-009 (infinitely many prime Lucas V terms), C-S-001 (infinitely many safe primes), and the Baillie–PSW conjecture C-A-001 remain open. No conjecture was promoted.

## 4. Failed experiments and why

- **BLS Theorem 21**: the AMS PDF returned HTTP 403; no mirror. Not implemented rather than guessed.
- **Scaling past 402 bits**: larger probable primes exist (up to 782 bits found), but M = F·Q was only 77–132 bits against N^(1/3) of 167–261 bits. Trial division to 10^7 is far from enough; ECM-class factoring is needed.
- **Fully independent DRC check**: the certificate's two DRC calls use the Session 05 implementation; it was cross-checked on fresh random cases (619/619) but not reimplemented.

## 5. Largest newly proven prime

The 121-digit `V_64(77)` (402 bits) was **not discovered in Session 06**; it is the Session 05 record, independently re-verified here. No larger prime was proven in this session. Its value:

5379194850889025375225257592421735500099248499736697765386815105183406532850234975945250266288415825354950051985876035327

## 6. Certificate verification results

- N = V_64(77) recomputed exactly: match.
- Q = 2^8 · 82341830134729417669337924906894014659; each selected factor proved prime by trial division; Q³>N and Q²<N.
- z has norm 1 and exact order 256; h has norm 1 and order divisible by Qodd (every prime q checked by a unit condition).
- DRC returned `{1}` for class 1 and `{N}` for class Q−1.
- The package's own verifier reports all checks passed; the DRC code matched brute force in 619 fresh random cases.

## 7. BLS versus Lenstra comparison

Incomplete. The BLS paper could not be obtained. Qualitatively: BLS uses combined N±1 factorizations and algebraic factors with a product inequality, while DRC needs a certified order product above N^(1/3) and then runs a polynomial divisor search. No claim about which is stronger is made without reading Theorem 21.

## 8. Git and publication status

Committed locally and pushed to `main`; deployment performed with Vercel. The exact commit hash and verification are reported in the final message and in `research/CHANGELOG.md`.

## 9. Best next research direction

Package DRC output as a compact, independently verifiable certificate and use ECM to extend N+1 odd factors for larger Lucas candidates. Both attack the real bottleneck: proof size and factor discovery, not the residue-class logic.
