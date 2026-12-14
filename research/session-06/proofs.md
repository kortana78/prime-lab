# Session 06 · proofs

## PL-P-028 · Factor-count bound for Lucas power-of-two terms

**Statement.** Let t ≥ 3 be odd, m ≥ 1, Q = 2^{m+2}, W_m = V_{2^m}(t). Every prime divisor p of W_m is primitive with ord_p(α) = Q, hence p ≡ ±1 (mod Q) and p ≥ Q−1. Consequently Ω(W_m) ≤ log W_m / log(Q−1), where Ω counts prime factors with multiplicity.

**Proof.** By PL-P-022/023, for every prime p | W_m the order of α is exactly Q. No odd prime dividing D = t²−4 divides W_m, because α = ±1 mod p gives W_m ≡ ±2; and W_m is odd. So all prime factors satisfy p ≥ Q−1. If W_m = ∏ p_i^{e_i}, then W_m ≥ (Q−1)^{Σe_i}, giving the bound. □

**Status.** Proven. It bounds the number of factors; it does not prove a lower bound beyond 1, nor infinitude of prime terms.

**Novelty.** It is a corollary of the Session 05 order results (PL-P-022/023). No priority claim.

**Related.** Carmichael's primitive divisor theorem already guarantees a primitive prime divisor of W_m for m ≥ 1 (up to standard exceptions), which is consistent with the exact-order result. It is not re-proved here.

## Session 05 proofs

PL-P-021..027 are recorded in `research/session-05/proofs.md` and published at `/proofs`. PL-P-024 is an application of Lenstra DRC and is related to BLS Theorems 20–21; PL-P-021..023 are elementary Lucas-order results. No priority claim is made.
