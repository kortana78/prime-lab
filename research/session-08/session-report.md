# Session 08 · completion report

## 1. What changed on the website

- Published **PL-P-029** (algebraic factorization of Lucas power-of-two terms) and **E-031** (its exact verification).
- Published **E-032**, a 151-digit / 499-bit proven Lucas prime, with its full value and certificate summary.
- Added Programme B note **B12** and the billion-digit scaling roadmap artifact.
- Added activity entries. No earlier record was rewritten; E-029 is marked as superseded for size.

## 2. New mathematical results

- **PL-P-029 (proved):** W_m+1 = (t²−1)∏_{j=1}^{m−1}(W_j−1) and W_m−2 = t²(t²−4)∏_{j=1}^{m−2}W_j². Consequently every prime factor of W_m+1 is at most W_{m−1}−1 < √(W_m+2).
- **E-032 (computationally certified prime):** N = W_6(221) = V_64(221), 151 digits / 499 bits, with Q = 2^8·Qodd of 309 bits > √N+1 (250 bits), so PL-P-027 proves it directly. Qodd is a product of 11 recursively Pocklington-certified primes; a single norm-one element of exact order Q was verified.

## 3. Open conjectures

C-B-004, C-B-009, C-S-001 and C-A-001 remain open. No conjecture was promoted. The new record does not change any infinitude question.

## 4. Failed experiments and why

- **Certifying the 178-bit odd factor of W_5−1:** `RecursivePocklington` returned no verified certificate. It was not needed: the other 11 factors already give Q > √N.
- **First guess for the W_m−2 identity:** wrong (missing t² and an extra W_{m−1}²). Exact checking caught it; the corrected identity is proved.
- **A third cyclotomic torus (d=3) to harvest Φ_3(N) factors:** rejected after analysis, because the local norm-one group order is p−1, p+1 or 2p depending on splitting, not uniformly Φ_3(p). It would not add a new constraint.
- **BLS Theorem 21:** the AMS archive is still inaccessible (HTTP 403), so no faithful implementation was attempted.

## 5. Largest newly proven prime

```
1097833325508467120306914371398262029039788573510149535166282049489777632743273568591124103964210369999191538361881410979781111065136432329052149502719
```

151 decimal digits, 499 bits: `W_6(221) = V_64(221)`. The previous laboratory record was 121 digits.

## 6. Certificate verification

- The algebraic identity was checked exactly, and the recorded odd factors multiply back to each W_j−1.
- Each of the 11 used odd factors has a recursive Pocklington certificate verified by `verify_certificate`.
- In R_N = (Z/NZ)[z]/(z²−221z+1), z has exact order 256 and the odd witness h has order divisible by Qodd; their product has exact order Q, and every q | Q passes the norm-gcd unit check.
- Q is 309 bits versus √N at 250 bits, and 8 | Q, so PL-P-027 applies.
- Not formally verified in Lean; not a probable prime.

## 7. BLS versus Lenstra comparison

Still incomplete. The original BLS paper could not be read in this environment. No simplified substitute was implemented.

## 8. Git and publication

Committed locally and pushed to the remote `main`, then deployed with Vercel. The exact hash and live verification are in the final message and `research/CHANGELOG.md`.

## 9. Best next research direction

Systematically exploit PL-P-029: for larger m, the hard cofactor of N+1 is only √N. If enough of the W_j−1 pieces can be certified (ECM, better recursive certificates), Q can exceed √N and the direct bound proves N prime without DRC. The immediate bottleneck is factor certification, not the primality logic.
