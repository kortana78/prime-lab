# Failed approaches · Session 08

## 1. The first W_m−2 identity

**Attempt.** Guess `W_m−2 = (t²−4)∏_{j=1}^{m−1}W_j²`.

**Failure.** Exact checking gave counterexamples at m=2 (e.g. t=3). The correct identity is `W_m−2 = t²(t²−4)∏_{j=1}^{m−2}W_j²`. The failure was recorded, not silently fixed.

## 2. Certifying the 178-bit factor of W_5(221)−1

**Attempt.** Use `RecursivePocklington` to prove `254900452589525104559905659745484604020729088269828737` prime.

**Failure.** `certify` returned no certificate that `verify_certificate` accepted. The reason: its N−1 factorization does not expose enough proven prime factors for the recursive Pocklington criterion.

**Consequence.** None for the record: the other 11 odd factors already give Q > √N. The factor remains unproven and unused.

## 3. A third cyclotomic torus (d=3)

**Attempt.** Harvest a large factor from Φ_3(N) = N²+N+1 using the norm-one group of Z[ζ_3]/N.

**Failure of the premise.** For a prime p | N, the local norm-one group has order p−1 (split), p+1 (inert) or 2p (ramified), not uniformly Φ_3(p). A certified order would still only constrain p modulo p±1, adding no class beyond the existing ±1 constraints. The idea was dropped before implementation.

## 4. BLS Theorem 21

**Attempt.** Read the original paper to implement it faithfully.

**Failure.** The AMS archive returns HTTP 403 and no mirror was found. No simplified version was substituted.

## 5. Infinitude attempts

No new infinitude proof was obtained. The standard barriers remain: prime values of polynomials (Bunyakovsky), prime Lucas terms (primitive divisors give prime *divisors*, not prime *terms*), and sparse digit families. The half-size factorization does not change any of these.
