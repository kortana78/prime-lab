# Programme B · Session 03

## 1. Centered palindrome classes: where the obstructions end

The session-02 classification proved 67 of 90 classes barren and found probable primes in the other 23. This session asked whether a stronger invariant excludes more.

**Discriminant restriction (PL-P-017).** For P(y) = a y²+b y+a and Δ = b²−4a², any odd prime p ∤ 2aΔ with p | P(10^k) satisfies (Δ/p) = 1, because (2a·10^k+b)² ≡ Δ (mod p). Consequently p lies in explicit residue classes modulo 4|Δ|. Applying this with p = P itself: if (Δ/P) = −1 then P is composite.

**Result (E-018).** Across all 90 classes:

- 756 small prime factors checked, 0 violations;
- 14 classes have character −1 or 0 at every k, all already known barren;
- **0 new barren classes**;
- 0 violations at an actual probable prime.

So the quadratic character is exact and useful as a sieve, but this family's obstructions are already saturated. The 23 surviving classes remain open (C-B-004).

## 2. Cunningham chains: the cleanest generate-and-certify structure

A safe prime is N = 2p+1 with p prime. Then N−1 = 2p is fully factored once p is proven, so a Pocklington witness proves N. The residue restriction is elementary: for p > 3, p ≡ 5 (mod 6), because p ≡ 1 (mod 6) makes 3 | 2p+1.

**Data (E-019).** 4322 safe primes with p > 3 below 10^6, 0 residue violations. Maximal chain counts by length: 3486 (2), 359 (3), 33 (4), 3 (5), 1 (6). The longest chain is 89 → 179 → 359 → 719 → 1439 → 2879, and all six terms were proven by N−1 certificates. The length-2 admissibility fraction over q = 3,5,7,11,13 is 0.0989.

Infinitude of safe primes is C-S-001, a special case of Schinzel's Hypothesis H.

## 3. Lucas V families

For V_0 = 2, V_1 = t, V_n = tV_{n−1}−V_{n−2}, the identity V_a | V_ab for odd b implies: if V_n is prime and n > 1, then n is prime or a power of 2 (PL-P-018). E-020 confirmed this for t = 3,5,7,9,11 up to n = 120 with 0 violations. Prime indices found: t=3: 0,1,2,4,8; t=5: 0,1,2,16; t=7: 0,1,2,4; t=9: 0,2; t=11: 0,1,4.

For t = 4, V_{2^m} is exactly the Lucas–Lehmer sequence: V_{2^m}(4) = s_m, verified exactly for m ≤ 6. The Mersenne primality test is therefore the t=4, n=2^m slice of this family.

## 4. What is proven, what is not

Proven: PL-P-017, PL-P-018, and the exact 67-class classification from session 02 (PL-P-014). Not proven: infinitely many primes in any surviving centered class, in any Cunningham chain class, or in any V_n family. The exponent theorem restricts the indices; it does not supply a density or an infinitude result.

## 5. Next mathematical obstacle

For the centered classes, the next invariant must be non-quadratic (higher power residue symbols, or orders in the splitting field). For Cunningham chains, the obstacle is the parity of the sieve dimension, i.e., Hypothesis H. For V_n, the obstacle is the distribution of prime values in a Lucas sequence, for which no infinitude theorem is known.
