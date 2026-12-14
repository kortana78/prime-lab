# Session 08 · proofs

## PL-P-029 · Algebraic factorization of Lucas power-of-two terms

**Statement.** Let t ≥ 3, W_m = V_{2^m}(t), W_0 = t. Then

```
W_m + 1 = (t^2 - 1) * prod_{j=1}^{m-1} (W_j - 1)          (m >= 1)
W_m - 2 = t^2 (t^2 - 4) * prod_{j=1}^{m-2} W_j^2          (m >= 2)
```

Consequently every prime factor of W_m+1 divides t²−1 or some W_j−1, and is at most W_{m−1}−1 < √(W_m+2).

**Proof.** Use W_{j+1} = W_j²−2. For the first identity induct on m: the case m=1 is W_1+1 = t²−1, and W_{m+1}+1 = W_m²−1 = (W_m−1)(W_m+1). For the second, the case m=2 is W_2−2 = t²(t²−4), and W_{m+1}−2 = (W_m−2)(W_m+2) = (W_m−2)W_{m−1}². The final claim follows because each W_j−1 ≤ W_{m−1}−1 and W_{m−1}² = W_m+2. □

**Verification.** E-031: exact BigInt check for t ∈ {3,5,7,11,17,39,77,101}, 2 ≤ m ≤ 8, 0 failures.

**Failed first formulation.** The initial guess for the minus identity was W_m−2 = (t²−4)∏_{j=1}^{m−1}W_j², which is false (it misses t² and has the wrong range). Exact checking caught it; the corrected form above is the one proved. This is recorded rather than silently fixed.

**Novelty.** Elementary telescoping from a Lucas doubling identity. No priority claim.

**Limit.** It is a factorization identity, not a primality proof. The pieces are composite in general.

## Earlier proofs

PL-P-016, PL-P-019, PL-P-020, PL-P-028 and PL-P-021..027 are published at `/proofs` and in `content/proofs.ts`; Session 05's originals are in `research/session-05/proofs.md`.
