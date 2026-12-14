# PRIME LAB · Session 05 report
Date: 2026-12-14
Baseline: Session 04, commit `bd99695`

## Main progress

### Programme A
- Reconstructed the actual Lenstra (1984) divisors-in-residue-classes algorithm (Section 1, Algorithm 1.2), including its Euclidean recurrence, bounded c search, quadratic reconstruction, terminal Euclidean case and exact divisor verification.
- The implementation was checked against brute force in 1,118,433 cases, plus four edge cases, with zero mismatches.
- Benchmarked prime and known-factor semiprime inputs at 128, 256, 512 and 1024 bits; the sample Python calls completed in approximately 0.1–1.5 ms.
- Reproduced the three Session 04 prime examples using actual DRC rather than square-root enumeration.
- Constructed a composite satisfying both scalar N−1 and norm-one N+1 order-witness conditions. DRC recovered both Pocklington-certified prime factors.
- Constructed a two-independent-Q composite with four distinct CRT sign classes; the four DRC searches recovered the two prime factors.
- Strengthened the 2-power and same-algebra multi-Q restrictions: the norm-one group order gives a single sign, so only two classes are needed, not four.

### Programme B
- Proved that for t≥3, a prime Lucas V_n(t) term with n>1 can only occur when t is odd and n is a power of two.
- Proved pairwise coprimality of the subsequence W_m(t)=V_{2^m}(t) for fixed odd t.
- Proved every prime factor p of W_m lies in ±1 modulo 2^(m+2), and at least one prime factor lies in −1 modulo that modulus.
- Found that W_m itself supplies an automatic norm-one order witness of order 2^(m+2). The local norm-one group order sharpens the four-root residue consequence to two signs modulo the certified same-algebra product Q.
- Proved pairwise coprimality of W_m(t)=V_{2^m}(t), and that every W_m has at least one prime factor congruent to −1 modulo 2^(m+2).
- Five full N+1 Lucas certificates were constructed with recursive Pocklington proofs for the factors of N+1. The largest was a 51-digit, 170-bit proven prime.
- E-029 deliberately selected partial N+1 factors so that N^(1/3)<Q<sqrt(N), then used actual Lenstra DRC in two classes to prove four candidates at 131, 170, 250 and 402 bits. The largest is a 121-digit proven prime.
- E-030: projected random norm-one elements into the required Q_o-torsion subgroup using exponent (N+1)/Q_o. This reduced witness discovery from 421/660 raw trials to 2/1 projected trials for the two earlier large cases, while preserving exact verification conditions.
- Added four complete Pocklington certificates for digit-family examples (101, 929, 9,002,009, 90,000,200,009).
- Constructed a 61-bit composite passing two odd prime-power order checks in one norm-one algebra; two-class DRC recovered both proven prime factors.

## Experiments
- E-023: Lenstra DRC validation and size benchmarks.
- E-024: Lucas power-of-two sequence, pairwise gcds, prime-factor residue classes.
- E-025: automatic 2-power norm-one witness and four-class DRC for Lucas candidates.
- E-026: Pocklington certificates for selected centered-digit families.
- E-027: five Lucas N+1 same-algebra order certificates; two largest primes are 40 and 51 digits.
- E-028: 61-bit composite control for product-Q same-algebra DRC.
- E-029: four proven Lucas primes in the strict Lenstra window, including the 402-bit / 121-digit case.
- E-030: projection-based norm-one witness discovery, with exact order checks retained.
- E-029: four proven Lucas primes in the strict Lenstra window, up to 402 bits / 121 digits.
- E-030: projected norm-one witness discovery; see `research/projected-norm-one-witness-search.json`.

## Limits
- The DRC algorithm is a classical algorithm, not a new primality theorem.
- The N−1/N+1 multi-factor structure has close classical precedent in Brillhart–Lehmer–Selfridge (1975), especially Theorem 21.
- No infinitude theorem for prime-valued Lucas W_m terms is proved.
- The 121-digit E-029 prime is an individual certificate, not evidence of infinitude by itself.
- Pairwise coprimality implies distinct prime divisors, not infinitely many prime terms.
- The automatic 2-power Lucas modulus is small for large m; the odd part of N+1 must be factored and certified to raise Q above N^(1/3).
- No billion-digit prime is claimed.

## Strongest next questions
1. Can the N−1 factor F for Lucas candidates be built recursively from the same recurrence, making FQ>N^(1/3) at much larger indices?
2. Can an ECPP or BLS21 certificate be layered on top of the automatic 2-power N+1 witness?
3. For which odd t are infinitely many W_m(t)=V_{2^m}(t) prime?
4. Can the multi-Q DRC class count be reduced without exponential dependence on the number of independent signs?
5. Can Lenstra DRC outputs be packaged as compact proof certificates with small independent verifiers?
6. Can the odd part of N+1 be certified recursively for much larger Lucas indices without full factorization?
7. Can partial-factor selection be optimized to reach Q just above N^(1/3), minimizing proof size and DRC work?
8. Can recursive certification scale the 121-digit Lucas example to substantially larger indices without full factorization of N+1?
