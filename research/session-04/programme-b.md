# Programme B · Session 04

## 1. Lucas V sequences: exact order structure

Let t ≥ 3, p an odd prime with p ∤ (t²−4), and p | V_n(t). Let α be a root of X²−tX+1 and d = ord_p(α).

**Theorem (PL-P-020).**

1. If ε = (D/p) with D = t²−4, then d | p−ε.
2. d | 4n and d ∤ 2n.
3. Hence d = 4a for some a | n with n/a odd.
4. If V_n itself is prime, then a = n, and V_n ≡ (−1/V_n) (mod 4n). Equivalently V_n mod 4n ∈ {1, 4n−1}.

**Proof sketch.** α lies in F_p if D is a square and in F_{p²} otherwise, giving (1). From V_n ≡ 0, α^{2n} = −1, giving (2). Writing 4n = dm, m must be odd, and then m | n, giving (3). If V_n is prime and a<n, then n/a is odd and V_a is a proper divisor of V_n, impossible; so a=n. The norm identity V_n² − D U_n² = 4 gives D ≡ −4U_n^{−2}, so ε = (−1/p), and p ≡ ε mod 4n.

**Data (E-022).** For t=3,5,7,9,11 and n ≤ 200000 (restricted to prime or power-of-two indices by PL-P-018), 0 prime violations. Of 18001 admissible indices per t, only 19–23 survived the filter (≈0.1%). The filter is necessary but not sufficient; it does not prove infinitude (C-B-009).

## 2. Cyclotomic factorisations in surviving digit classes

For a class P(a,b,k) = A(10^k), a factorisation of A(x^ℓ) gives an exact infinite composite subfamily at every k multiple of ℓ. SymPy checked ℓ = 2..16 for all 23 surviving classes (`research/session-04/digit-cyclotomic.json`).

Two classes reduce:

- **(1,0):** A(x) = x²+1. For every odd m > 1, x^{2m}+1 is divisible by x²+1. Hence 10^{2k}+1 is composite whenever k has an odd divisor m > 1, i.e. unless k is a power of 2. This is a proved reduction: prime values can occur only at k = 2^m, where the number is a Fermat-type number 10^{2^{m+1}}+1. (k=1: 101 prime; k=2: 10001 = 73·137; k=4: 10^8+1 composite.) Infinitude reduces to a Fermat-type question and remains open.
- **(9,2):** A(x) = 9x²+2x+9, and 9x⁴+2x²+9 = (3x²+4x+3)(3x²−4x+3). Hence every even k gives a composite. This is proved by expansion. Prime candidates require k odd.

The other 21 surviving classes have A(x^ℓ) irreducible for 2 ≤ ℓ ≤ 16. That is a bounded computation, not a theorem.

## 3. Other Programme B records

- E-018: the discriminant character (Δ/P) added no new barren class to the 67/90 classification and was violated by no probable prime (0/756 factor checks violated it).
- E-019: 4322 safe primes below 10^6; the six-term chain 89 → 179 → 359 → 719 → 1439 → 2879 fully certified recursively.
- E-020: V_n exponent theorem confirmed; V_{2^m}(4) equals the Lucas–Lehmer term exactly.

## 4. Status

Proven this session: PL-P-020 (order structure and 4n filter), the (1,0) power-of-two reduction, and the (9,2) even-k factorisation. Open: infinitude in any surviving class, infinitude of prime V_n, and the distribution of prime Lucas terms.
