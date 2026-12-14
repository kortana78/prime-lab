# Programme A · Session 03

## 1. Main result: a combined N−1/N+1 certificate at N^(2/3)

**Theorem (PL-P-016).** Let N > 1 be odd, F⁻ | N−1, and Q = q^e | N+1 with q an odd prime, gcd(F⁻,Q)=1. Suppose:

1. a is a unit mod N, a^(N−1) ≡ 1, and gcd(a^((N−1)/q') − 1, N) = 1 for every prime q' | F⁻;
2. h is a norm-one unit in R_N = (Z/NZ)[t]/(t²−Dt+1), h^Q = 1, and gcd(Norm(h^(Q/q) − 1), N) = 1.

If F⁻Q ≥ N^(2/3), then N is prime.

**Proof structure.** For every prime p | N, order lifting gives F⁻ | p−1 and Q | ord_p(h). The norm-one group mod p has order p−1, p or p+1, so Q | p²−1; Q an odd prime power gives p ≡ ±1 (mod Q). Prime powers are eliminated separately. Otherwise choose r ≡ −1 (mod Q) and s = N/r ≡ 1 (mod F⁻Q). Then s ≥ M+1 with M = F⁻Q, so r < N/M, while M ≤ (r−1)(r+1) = r²−1. Hence M³ < N². The full proof is in `content/proofs.ts` (PL-P-016).

**Comparison.** Session 02 proved the threshold lcm(F⁻,F⁺) > N and showed it was dominated. The new threshold is N^(2/3), and it requires Q to be an odd prime power. It is not known to be optimal.

## 2. Prototype and data (E-016)

- 4/4 structured numbers N = 3·2^n+1 proven, from 191 to 2210 bits.
- 5/5 synthetic CRT numbers with only F⁻ and Q disclosed: F⁻Q ≥ N^(2/3) but F⁻Q < N in every case; all proven by the new criterion, none by the old.
- 0/270 composites falsely certified.

The synthetic construction solves N ≡ 1 (mod F⁻), N ≡ −1 (mod Q), and takes N = N₀ + tF⁻Q with t ≤ √(F⁻Q), which guarantees N ≤ (F⁻Q)^(3/2), hence N^(2/3) ≤ F⁻Q. Disclosing only F⁻ and Q makes the demonstration independent of any extra factors found by trial division.

## 3. Strong Lucas test and Baillie–PSW evidence (E-017)

Implemented the pair-doubling Lucas algorithm with Selfridge parameters, validated against an iterative recurrence for n ≤ 30. Results:

- 0 primes below 10^5 rejected (correctness check);
- 12 Lucas pseudoprimes below 10^5 (5459, 5777, ...);
- 0 of 34 base-2 strong pseudoprimes below 10^6 pass the Lucas stage;
- 0 Baillie–PSW survivors below 10^6;
- 0 of 16 Carmichael numbers below 10^5 pass the Lucas stage.

This is bounded evidence for C-A-001, not a proof. The base-2 strong count is 34 here versus 46 in E-012 because E-012 used a pure strong test while this run keeps the small-prime prefilter.

## 4. Multiplicative structure and cost

The dominant cost is still modular exponentiation: at 1024 bits, 12-base MR used 18942 modular multiplications in session 02. The N^(2/3) certificate does not change that order; it changes how much factorisation information is required before a proof can be checked. Witness density for a fully factored N−1 is φ(N−1)/(N−1), so N−1 with few prime factors is the cheap case (PL-P-013).

## 5. What failed, exactly

The attempt to reach N^(1/2) with the same method failed at the inequality M ≤ r²−1 and r < N/M. Minimising the upper bound gives M < N^(2/3); nothing in the hypotheses constrains the two factors further. A new idea, not a longer computation, is required.

## 6. Effect on the billion-digit pathway

None on the exponent: a certificate still costs about b squarings for b = log2 N ≈ 3.32·10^9. The improvement is in the fraction of N±1 that must be known, not in the length of the exponentiation. No billion-digit prime is claimed.
