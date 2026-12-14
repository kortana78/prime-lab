# Programme A · Session 04

## Headline result: a primality criterion at N^(1/3)

**Theorem (PL-P-019).** Let N be odd, F⁻ | N−1, Q = q^e | N+1 an odd prime power, gcd(F⁻,Q)=1, with the order witnesses of PL-P-016. Put M = F⁻Q, r₊ = 1 mod M, and let r₋ be the CRT class r₋ ≡ 1 (mod F⁻), r₋ ≡ −1 (mod Q). If M > N^(1/3), then N is prime, assuming Lenstra's theorem that all divisors of N in a class r mod s with gcd(r,s)=1 and s > N^(1/3) can be found in polynomial time.

**Proof.** Every prime p | N satisfies F⁻ | p−1 and Q | p²−1, so p ≡ ±1 mod Q and p is r₊ or r₋ mod M. If N is prime, its only divisors are 1 and N, which lie in those two classes. If N is composite, its least prime factor p ≤ √N is a proper divisor in one class, so the corresponding search returns it. The two searches therefore decide primality.

This supersedes the N^(2/3) threshold of PL-P-016 as the best available criterion, conditional on the DRC algorithm. It does not supersede the proof of PL-P-016, which is unconditional.

## Implementation and data (E-021)

I implemented an exact divisor-in-class prototype: enumerate the two classes up to √N. In the applicable regime N < M³, this is O(√N/M) ≤ O(√M) iterations.

- 55/55 brute-force comparisons correct.
- Constructed primes in three regimes, all decided prime with valid witnesses:
  - M > N^(2/3): N = 166286588449;
  - N^(1/2) < M < N^(2/3): N = 1000846393491071;
  - N^(1/3) < M < N^(1/2): N = 100044006176543991869.
- In the last two regimes the old N^(2/3) criterion cannot apply.
- Among 8 composites tested, none had both witnesses, so compositeness was decided by the witness failure itself; DRC-based composite detection was not exercised.

**Honest limitation.** The prototype is not Lenstra's polynomial-time algorithm. The 1984 paper was downloaded but is a scanned image with no text layer; no OCR was available in this environment. The criterion is proved conditional on Lenstra's theorem, and task A12 records the missing implementation.

## Ramified-case correction

In R_p = F_p[t]/(t²−Dt+1) with vanishing discriminant, the norm-one group has order **2p** (the elements ±1+uε), not p as stated in session 02. Since Q is odd, Q | 2p would force Q | p, impossible because Q | N+1 and p | N. Hence Q | p²−1 still follows and PL-P-016 remains valid. The proof record was corrected.

## Other Programme A records

- E-017: strong Lucas validated; 0 prime false negatives below 10^5; 0 Baillie–PSW survivors below 10^6 (bounded evidence, not proof).
- E-016: N^(2/3) certificate; 5/5 synthetic primes proven where M < N; 0 false certificates.
- No energy claim: this host has no package-energy counter.
