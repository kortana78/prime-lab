# Literature comparison · Session 06

## Read or consulted

- **Lenstra (1984), Divisors in Residue Classes.** The Session 05 package reconstructed Section 1 Algorithm (1.2) from pp. 332–335. The original PDF in this environment is a scanned image without a text layer, so this session could not re-read it. The implementation is validated against brute force (1,118,433 cases, 0 mismatches) rather than against the prose.
- **Lucas (1878), Carmichael (1913).** Used through standard sequence theory: V_n = α^n + α^{−n}, primitive divisors, rank of apparition. No priority claim.
- **Pocklington (1914), Pratt (1975).** Used for recursive factor certificates.
- **EFF Cooperative Computing Awards.** Read from the official page. Rules require a deterministic proof of a specific integer, a peer-reviewed published paper and full disclosure; probable primes are ineligible.

## Not available

- **Brillhart, Lehmer, Selfridge (1975), New Primality Criteria and Factorizations of 2^m ± 1.** The AMS archive returned HTTP 403 and no mirror was found. Theorem 21 was therefore **not read**, and no faithful implementation or exact-hypothesis comparison is claimed. The Session 05 package's comparison to BLS Theorems 20–21 is based on secondary description; it is honest but not a substitute for the original.

## What can be said honestly

The BLS combined N−1/N+1 criteria and the Lenstra DRC method have different resource profiles. BLS uses factorizations of N−1 and N+1 together with algebraic factor structure and a product inequality; DRC uses a polynomial-time divisor search once a product of certified orders exceeds N^(1/3). The Session 05 results (PL-P-024..027) are applications of classical group-order reasoning plus DRC. No claim that either method is new is made.

## Novelty assessment

- PL-P-021..023: elementary Lucas-order results, close to classical theory.
- PL-P-024..027: classical group-order reasoning plus Lenstra; BLS precedent acknowledged.
- PL-P-028: a corollary of the order results; no priority claim.
- The 121-digit certificate is an individual computational record, not a new method.
