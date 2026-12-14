# PRIME LAB · Session 06

## What this session did

1. **Found and integrated the Session 05 package** (`prime-lab-session-05 (2).zip`). Its reports, data and scripts now live in `research/session-05/` and `scripts/session-05/`. Nothing was rewritten.
2. **Verified the headline computational claim independently.** `V_64(77)` was recomputed from the Lucas recurrence; `Q` was rebuilt from its selected prime factors (each proved by trial division); the exact norm-one orders of `z` and `h` were checked with separate ring arithmetic; and Lenstra DRC returned exactly `{1, N}` for the two classes. The DRC code itself was cross-checked against brute force on 619 fresh random cases with zero mismatches.
3. **Published the verified records:** PL-P-021..027 and E-023..E-030 on the site, plus the 121-digit prime.
4. **Proved one new strengthening:** PL-P-028, a factor-count bound for W_m.
5. **Attempted the scaling and BLS tracks.** Both are recorded as failures with exact reasons; no result was invented.

## The 121-digit record

```
V_64(77) = 5379194850889025375225257592421735500099248499736697765386815105183406532850234975945250266288415825354950051985876035327
```

121 decimal digits, 402 bits, proven prime by norm-one order restrictions plus Lenstra DRC on the two classes modulo Q = 2^8 · 82341830134729417669337924906894014659.

## Honest limits

- The DRC algorithm is Lenstra's classical result, not a new primality theorem.
- The certificate check imports the package's DRC implementation; only that one step is not independently reimplemented here.
- BLS Theorem 21 could not be read (AMS returned 403; no mirror found), so no faithful BLS implementation was attempted.
- No larger prime was proven: every larger probable prime found had M = F·Q far below N^(1/3) with available factors.
- No energy measurements, no Mathlib formalisation, no billion-digit claim.

## Files

- `research/session-05/` · integrated package (reports, datasets, package README)
- `scripts/session-05/` · integrated package scripts
- `research/session-06/` · this session's reports, scan data and search data
- `scripts/session-06/` · scaling search and certificate-feasibility scan
