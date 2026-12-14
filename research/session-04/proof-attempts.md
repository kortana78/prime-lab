# Proof attempts · Session 04

| Record | Statement | Status | Complete part | Missing part |
|---|---|---|---|---|
| PL-P-019 | Two classes mod M via N±1 orders; M > N^(1/3) ⇒ N prime (given DRC) | Proven, conditional | Two-class reduction, decision argument, unit check | Faithful Lenstra algorithm; the proof leans on his theorem |
| PL-P-020 | p \| V_n ⇒ d = ord_p(α) = 4a, a \| n, n/a odd; prime V_n ⇒ V_n ≡ ±1 mod 4n | Proven | All steps: root field, d \| 4n, d ∤ 2n, primitive rank for prime V_n, (D/V_n) = (−1/V_n) | Necessity only; no infinitude |
| PL-P-016 (audit) | Ramified group order | Corrected | \|G_p\| = 2p; Q odd ⇒ Q \| p²−1 | None: theorem unchanged |
| Centered-palindrome infinitude | Infinitely many primes in the 23 surviving classes | Open | Exact classification of 67 barren classes | No method for sparse digit sequences |

## Notes on the DRC criterion

The theorem is a reduction, not an algorithm: it says that if divisors in residue classes are polynomial-time computable for s > N^(1/3), then primality is decidable at the same threshold. Lenstra's paper proves the algorithmic half. The reduction itself is short:

1. every prime divisor is in one of two CRT classes;
2. for a prime, only 1 and N are in those classes;
3. for a composite, the least prime factor is a proper divisor in one class.

The exact prototype validates the reduction on primes in all three regimes, but it was not possible to validate the composite branch because no tested composite had both order witnesses. That branch follows logically from the class property, which is exactly what the witnesses certify.

## Notes on the Lucas V theorem

The key step is that a prime V_n cannot have a proper divisor V_a. This uses V_a | V_ab for odd b from PL-P-018. The sign (D/V_n) = (−1/V_n) follows from the norm identity, so the filter is simply V_n mod 4n ∈ {1, 4n−1}. No prime V_n tested below n = 5000 violated it.
