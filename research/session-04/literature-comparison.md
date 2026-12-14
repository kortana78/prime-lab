# Literature comparison · Session 04

What was actually accessed, and what was not.

## Lenstra (1984), Divisors in Residue Classes

- Reference: H. W. Lenstra Jr., Math. Comp. 42(165) (1984), 331–340, DOI 10.1090/S0025-5718-1984-0726007-1.
- The author-hosted PDF was downloaded from the Leiden publications page.
- It is a scanned image without a text layer. The `read` tool returned raw PDF data; no OCR tool is available here.
- Therefore the theorem is used as a black box and its exact algorithm was **not** read or reproduced. The implementation in this repository is an exact prototype, not Lenstra's algorithm.
- No novelty is claimed for the N^(1/3) criterion; applying DRC to primality is plausibly known.

## Brillhart, Lehmer and Selfridge (1975)

- Reference: Math. Comp. 29(130), 620–647, DOI 10.2307/2005583.
- Not read directly in this session (paywalled; no accessible copy).
- Known content used: N−1 and N+1 partial-factorisation criteria, including combined versions.
- Comparison is therefore limited: PL-P-016/019 may be special cases or variants of BLS theorems. The proofs here are self-contained, but priority is not claimed.

## Pocklington (1914), Pratt (1975), Lucas (1878), Carmichael (1913)

- Used through their standard statements, already in the library register.
- Pocklington: F > √N with witnesses.
- Pratt: recursive certificates.
- Lucas/Carmichael: V_n divisibility and primitive divisors.

## EFF rules

- Read from the official page (2026-12-14). $150,000 for 100,000,000 digits and $250,000 for 1,000,000,000 digits.
- A deterministic primality proof for a specific integer, a peer-reviewed published paper and full disclosure are required; probable primes are ineligible; methods alone are not eligible.

## What this session can and cannot claim

Can claim: complete, checked proofs of PL-P-019 (conditional on DRC) and PL-P-020, the (1,0) power-of-two reduction and the (9,2) even-k factorisation, plus reproducible computations.

Cannot claim: a faithful Lenstra implementation, priority over BLS or Lenstra, or a practical large-scale primality prover.
