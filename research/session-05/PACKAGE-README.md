# PRIME LAB — Session 05 Research Package

This package contains CPU-only mathematical research and reproducible code extending PRIME LAB Sessions 03–04. It is a local research artifact; it has **not** been pushed to GitHub.

## Headline results

- Reconstructed Lenstra’s actual divisors-in-residue-classes algorithm (1984), not the earlier square-root sweep. The code matches an independent brute-force factor-pair reference in 1,118,433 admissible cases plus four edge cases, with zero mismatches.
- Benchmarked DRC on prime and known-factor semiprime inputs from 128 to 1024 bits.
- Proved the Lucas V power-of-two index reduction and pairwise-coprimality results for \(W_m(t)=V_{2^m}(t)\).
- Strengthened the norm-one residue restriction: when all certified prime-power orders live in the same quadratic algebra, all prime divisors have one common sign, \(p\equiv\pm1\pmod Q\); only two DRC classes are needed.
- Built five Lucas N+1 order certificates with recursive Pocklington proofs for N+1 factors, including 40-digit / 131-bit and 51-digit / 170-bit primes.
- Added E-029: four Lucas primes proved using only selected partial N+1 factors with N^(1/3)<Q<sqrt(N); actual Lenstra DRC decides all four, up to a 121-digit / 402-bit prime.
- Added E-030: projection of random norm-one elements into the required Q-torsion subgroup, cutting witness-search trials dramatically while retaining exact proof checks.
- Added an independent verifier for the recursive factor certificates, norm-one order conditions, and DRC divisor lists.
- Constructed a 61-bit composite passing a product-Q norm-one order certificate in one algebra; two-class DRC recovered both factors.

## Files

- `scripts/lenstra_drc.py` — Lenstra DRC implementation, exact ring arithmetic and CRT utilities.
- `scripts/run_session_05.py` — exhaustive/random DRC validation, prime examples and composite controls.
- `scripts/benchmark_lenstra_drc.py` — 128–1024-bit prime/semiprime DRC benchmarks.
- `scripts/lucas_v_power_two.py` — Lucas power-of-two recurrence, gcd and prime-factor residue experiments.
- `scripts/lucas_v_drc_certificates.py` — initial automatic 2-power DRC test.
- `scripts/lucas_v_plus1_certificates.py` — stronger same-algebra N+1 certificates (E-027).
- `scripts/norm_one_multiq_composite.py` — product-Q composite control (E-028).
- `scripts/digit_family_certificates.py` — Pocklington certificates for selected digit families.
- `research/session-05/` — Programme A/B reports, proofs, failed approaches and literature comparison.
- `research/session-05-experiments.json` — consolidated results from E-023 through E-028.
- `research/lucas-v-plus1-certificates.json` — complete E-027 certificate details.
- `research/norm-one-multiq-composite.json` — complete E-028 composite-control details.
- `research/lucas-v-drc-partial-certificates.json` — E-029 certificates in the N^(1/3)<Q<sqrt(N) window, including the 121-digit case.
- `research/projected-norm-one-witness-search.json` — E-030 witness-search comparison data.

## Reproduce

From this directory (Python 3 required; SymPy is used by the benchmark/factor-discovery scripts):

```bash
python scripts/run_session_05.py
python scripts/benchmark_lenstra_drc.py
python scripts/lucas_v_power_two.py
python scripts/lucas_v_drc_certificates.py
python scripts/lucas_v_plus1_certificates.py
python scripts/norm_one_multiq_composite.py
python scripts/lucas_v_drc_partial_certificates.py
python scripts/digit_family_certificates.py
python scripts/verify_session_05.py
```

The Lucas certificate scripts use SymPy only for factor discovery. Every selected factor used in a proof is proven either by exact trial division or a recursively verified Pocklington certificate. In E-029, the unselected N+1 cofactor is intentionally not claimed prime or fully factored. The Lenstra DRC itself uses only the Python standard library. `verify_session_05.py` checks the supplied proof objects without running factor discovery.

## Important limitations

- The DRC method is Lenstra’s classical result, not a new general primality algorithm.
- The Lucas order criteria are classical group-order reasoning; no priority claim is made.
- The recursive Pocklington layer proves selected factors of N+1; it does not establish an infinite prime family.
- These are individual prime certificates, not infinitude proofs for Lucas sequences or digit families.
- No billion-digit prime or complexity improvement for the billion-digit exponentiation bottleneck is claimed.
