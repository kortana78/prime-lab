# PRIME LAB · Session 05

**Focus:** actual Lenstra DRC implementation; Lucas V power-of-two structure; certificate-aware candidate generation.

## Reproduce

From this folder's parent:

```bash
python scripts/run_session_05.py
python scripts/lucas_v_drc_certificates.py
python scripts/digit_family_certificates.py
python scripts/lucas_v_power_two.py
```

Optional SymPy benchmark (requires SymPy):

```bash
python scripts/benchmark_lenstra_drc.py
```

## Files

- `scripts/lenstra_drc.py` — exact Lenstra DRC implementation and residue-class helpers.
- `scripts/recursive_pocklington.py` — recursive Pocklington proof builder and verifier.
- `scripts/lucas_v_drc_partial_certificates.py` — E-029 four-candidate certificate set in the strict Lenstra DRC window.
- `scripts/verify_session_05.py` — independent verifier for E-026/E-027/E-028/E-029 proof objects and E-030 metadata.
- `scripts/run_session_05.py` — exhaustive/random DRC cross-checks, prime and composite order certificates, multi-Q example.
- `scripts/benchmark_lenstra_drc.py` — optional 128–1024-bit DRC size benchmark.
- `scripts/lucas_v_power_two.py` — pairwise-coprime Lucas subsequence experiments.
- `scripts/lucas_v_drc_certificates.py` — automatic 2-power order witness and four-class DRC.
- `scripts/digit_family_certificates.py` — Pocklington verification for selected digit families.
- `research/session-05-experiments.json` — raw DRC and composite-order witness data.
- `research/lenstra-benchmark.json` — runtime/candidate counts at increasing bit sizes.
- `research/lucas-v-power-two.json` — exact Lucas subsequence factor/gcd data.
- `research/lucas-v-drc-certificates.json` — four-class DRC decisions.
- `research/digit-family-certificates.json` — Pocklington witness records.

See `programme-a.md`, `programme-b.md`, `unified-framework.md`, `proofs.md`, and `literature-comparison.md` for the mathematics.

**Status:** the Lenstra DRC algorithm is an implementation of a classical method. No priority claim is made for the underlying primality criteria. No infinitude result for prime-valued Lucas subsequence terms is claimed.


## Session 05 extension: same-algebra N+1 certificates

Run `python scripts/lucas_v_plus1_certificates.py` for E-027 and `python scripts/norm_one_multiq_composite.py` for E-028. The first proves five Lucas values prime, including 40- and 51-digit examples, using norm-one order witnesses in one algebra and actual two-class Lenstra DRC. The second demonstrates the composite branch with a 61-bit semiprime. See `research/session-05/proofs.md` for PL-P-024..027.


### E-027 exact prime certificates

The new file `research/lucas-v-plus1-certificates.json` contains five reproducible Lucas V prime proofs. The 40-digit and 51-digit examples are 131-bit and 170-bit respectively; they use actual Lenstra DRC in two classes, not square-root enumeration. Every prime factor in N+1 is backed by a recursively verified Pocklington certificate or an exact trial-division leaf, and all modular order and norm-gcd checks are exact.

### E-028 composite control

`research/norm-one-multiq-composite.json` records a 61-bit composite with two trial-proven prime factors. A norm-one witness in one algebra has order divisible by 10007·10009 at both prime factors; Lenstra DRC returns the two factors in the classes +1 and −1.


## Session 05 extensions

The E-029 strict-window experiment contains four, not three, proven candidates (131, 170, 250 and 402 bits). In the 402-bit case, only the selected N+1 prime powers are certified; the remaining cofactor is not claimed prime.

- E-027 uses recursively certified N+1 factors and same-algebra norm-one order witnesses for five Lucas primes.
- E-028 supplies a composite control in the same-algebra product-Q setting.
- E-029 selects only partial N+1 factors with N^(1/3)<Q<sqrt(N), then uses actual Lenstra DRC to prove four Lucas candidates at 131, 170, 250 and 402 bits (up to 121 digits).
- `scripts/verify_session_05.py` independently checks E-026 digit-family certificates, E-027/E-028/E-029 order and divisor certificates, and the E-030 projection metadata.

### E-030 projected witness search

`research/projected-norm-one-witness-search.json` records the projection \(h=g^{(N+1)/Q_o}\). For true prime Lucas candidates in the inert quadratic algebra this moves a random norm-one element into the required \(Q_o\)-torsion. Every candidate is still subjected to exact order and norm-gcd checks. The recorded seeded searches reduced 421/660 raw trials to 2/1 projected trials for the two large E-027 examples.
