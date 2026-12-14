# Proof attempts · Session 03

| Record | Statement | Status | What is complete | What is missing |
|---|---|---|---|---|
| PL-P-016 | F−Q ≥ N^(2/3) with F− \| N−1, Q odd prime power \| N+1 ⇒ N prime | Proven | Full case analysis: prime powers, mixed factors, order lifting, the M³ < N² inequality | Optimality of the exponent 2/3 is open |
| PL-P-017 | Prime divisors of a y²+by+a at y=10^k lie in QR classes mod 4\|Δ\| | Proven | The identity (2ay+b)² = 4aP+Δ and reciprocity periodicity | No new barren class: the restriction is necessary only |
| PL-P-018 | Prime V_n ⇒ n prime or power of 2 | Proven | Divisibility V_a \| V_ab for odd b; classification of admissible n | Infinitude and divisor structure of prime terms are open |
| PL-P-009 | Infinitely many centered palindromic primes | Open | Heuristic density and a 67/90 exact classification of barren classes | No rigorous method for prime values of 10^k-based sequences |
| (unregistered) | p \| V_n ⇒ p² ≡ 1 mod 4n | Not attempted as theorem | Order argument gives m \| p²−1 for some m = 4n/d | 4n \| p²−1 is not forced; no proof |

## Notes on PL-P-016

The proof was checked in all three cases:

1. **N = p^e.** If p ≡ 1 mod Q then N ≡ 1, contradiction. Hence p ≡ −1 and e odd. For e ≥ 3, M ≤ p²−1 < p² ≤ N^(2/3). For e = 2, Q | N+1 and Q | p²−1 = N−1 give Q | 2, impossible.
2. **N has at least two distinct prime factors.** A factor r ≡ −1 mod Q exists because the product of all residues is N ≡ −1. The cofactor s = N/r satisfies s ≡ 1 mod F−Q, so s ≥ M+1 and r < N/M. Meanwhile M ≤ r²−1. Hence M³ < N².
3. **Witness checks.** The norm-one group order is p−1, p or p+1; Q cannot divide p because gcd(Q,N)=1.

The exact failed implication in the N^(1/2) attempt: from M ≤ r²−1 and r < N/M one can only infer M < N^(2/3); at M ≈ N^(1/2) both remain satisfiable.
