# New conjectures · Session 03

## C-S-001 · Infinitely many safe primes

**Statement.** There are infinitely many primes p with 2p+1 prime.

**Programme.** Shared (generation by a recurrence, certification by N−1).

**Evidence.** 4322 safe primes with p > 3 below 10^6 (E-019). Maximal Cunningham chains of length ≥ 2: 3486; length 4: 33; length 6: 1 (from 89). Every term of the longest chain was proven prime, so the evidence is about *existence*, not merely probable primality.

**Obstructions.** For p > 3, p ≡ 5 (mod 6) is forced. The exact admissibility fractions over q = 3,5,7,11,13 are 0.0989 for length 2, 0.0426 for length 3 and 0.0168 for length 4. These are local densities, not proofs.

**Known counterexamples.** None. A gap cannot refute an infinitude statement.

**Next attack.** This is a special case of Schinzel's Hypothesis H for the pair (x, 2x+1). A proof of even the length-2 case would be a major result; a conditional theorem under H is not progress. A realistic partial target is a lower bound for the number of safe primes up to x (currently only sieve upper bounds and trivial lower bounds from dyadic intervals are expected).

---

## C-B-009 · Infinitely many prime Lucas V terms

**Statement.** For every odd t ≥ 3 there are infinitely many n with V_n(t) = α^n+α^{−n} prime, where α+α^{−1}=t.

**Programme.** B.

**Evidence.** t=3: n = 2,4,8 give 7,47,2207; t=5: n = 2,16; t=7: n = 2,4; t=9: n = 2; t=11: n = 2,4 (E-020, MR probable primes). No exponent violations of the proven restriction n prime or power of 2.

**Obstructions.** If V_n is prime with n>1, n is prime or a power of 2 (PL-P-018). For even t, all V_n with n ≥ 2 are even, so t must be odd. The parity and exponent restrictions are the only ones established.

**Known counterexamples.** None. t=4 has only V_0 = 2 as a prime term, which is why the conjecture is restricted to odd t.

**Next attack.** Compute fixed divisors of V_n(t) for small t and the Bateman–Horn density; check whether any odd t has a covering system. If not, this is another genuinely hard sparse-sequence problem.
