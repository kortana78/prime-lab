# Session 05 · Failed approaches and limits

1. **Treating the Session 04 square-root sweep as Lenstra's algorithm.** Rejected. It enumerates multiples up to sqrt(N) and is not polynomial. Replaced with the Euclidean/quadratic reconstruction algorithm from Lenstra (1984).
2. **Using only the N^(1/3) divisor-count statement from Lenstra's introduction.** A bounded number of divisors per class is not by itself an algorithm to find them. The efficient algorithm is the separate Section 1 construction.
3. **Claiming an N^(1/4+epsilon) primality algorithm from Lenstra.** Not supported. The paper's alpha>1/4 statement is a divisor-count bound; the algorithmic modification in Section 1.9(c) is stated for alpha>1/3.
4. **Claiming the multi-Q construction is a new general primality criterion.** Not justified. BLS Theorem 21 already combines multiple coprime factors of N−1 and N+1 with separate witnesses. Session 05 records the residue-class/DRC implementation and examples without a priority claim.
5. **Claiming the Lucas V index restriction proves infinitely many prime terms.** False. The exact reduction is to the power-of-two subsequence \(W_{m+1}=W_m^2-2\); its infinitude of prime values remains open.
6. **Claiming pairwise coprimality proves infinitely many prime-valued W_m.** It only proves distinct prime factors across different terms. A composite W_m may still contribute entirely new prime factors.
7. **Using probable-prime labels as proofs.** Avoided. DRC prime decisions are based on complete divisor-class searches; the selected digit-family primes have complete Pocklington checks. Other computational labels remain exploratory only.
