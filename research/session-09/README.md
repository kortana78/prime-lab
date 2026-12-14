# PRIME LAB · Session 09 · Billion-Digit Attack

## What was actually done

1. **Recovered and secured the latest work.** The uncommitted Session 08 changes (PL-P-029, E-031, E-032, the 151-digit prime and the scaling roadmap) were built, checked and committed as `012e1de` before anything else.
2. **Audited the structural claims.** The identities are for `W_m+1` and `W_m−2`; there is no product identity for `W_m−1` (it equals `W_{m−1}²−3`). This correction is in `audit.md`.
3. **Proved a cyclotomic interpretation (PL-P-030).** `z^(2^m)(W_m+1) = (z^(3·2^m)−1)/(z^(2^m)−1) = ∏Φ_{3·2^j}(z)`, verified symbolically for m=1..9 (E-033). The same computation works for the d-th power map.
4. **Audited the 151-digit certificate.** `N=W_6(221)` is proven prime with a norm-one element of exact order Q (309 bits) above √N (250 bits), so PL-P-027 applies directly. Eleven of twelve odd factors were certified; the uncertified 178-bit factor was unused.
5. **Extended the complexity model** in `complexity-model.md`.

## What was NOT achieved

- No billion-digit prime, and no change to the `b² log b` exponent.
- No new infinitude theorem.
- No new prime beyond the 151-digit record this session.
- BLS Theorem 21 remains inaccessible.

## Honest classification

| Result | Status |
|---|---|
| PL-P-029 | PROVEN |
| PL-P-030 | PROVEN |
| E-032 (151-digit prime) | PROVEN PRIME (exact certificate, not formally verified) |
| E-031, E-033 | COMPUTATIONAL EVIDENCE for proved identities |
| Scaling roadmap | ESTIMATE, not a benchmark |
| Infinitely many prime `W_m` | CONJECTURE (C-B-009) |
