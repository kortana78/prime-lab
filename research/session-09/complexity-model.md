# Session 09 · billion-digit complexity model

**Estimates only.** The single measured point is the 499-bit record (E-032). Constants are omitted.

Let `D` be decimal digits, `b = log2 N ≈ 3.3219·D`.

## Per-candidate cost

A Lucas/Proth-style test needs about `b` modular squarings. One FFT squaring costs about `b log2 b` word operations. Hence

```
work ~ b^2 log2 b   (times an unknown constant)
```

| Digits | bits `b` | relative work | memory per number |
|---:|---:|---:|---:|
| 151 (record) | 499 | 1× | 62 B |
| 1,000 | 3,322 | ≈ 55× | 415 B |
| 10,000 | 33,219 | ≈ 7×10^3 | 4.2 kB |
| 100,000 | 332,190 | ≈ 9×10^5 | 42 kB |
| 10^6 | 3.32×10^6 | ≈ 1.1×10^8 | 415 kB |
| 10^7 | 3.32×10^7 | ≈ 1.3×10^10 | 4.2 MB |
| 10^8 | 3.32×10^8 | ≈ 1.4×10^12 | 42 MB |
| 10^9 | 3.32×10^9 | ≈ 1.6×10^14 | 415 MB |

## Sequential versus parallel

- **Sequential:** the squaring chain of length `b`. No amount of parallelism shortens it.
- **Parallel:** each squaring (FFT butterflies), many independent candidates, factor discovery for independent pieces.
- **Memory:** at 10^9 digits, one number is ≈415 MB; a handful plus FFT workspace is tens of GB. Memory is not the wall; time is.
- **Certificate size:** structured families (`N±1` smooth by construction) need O(log N) data plus witnesses. Generic Pratt-style certificates need O(log² N) bits, ≈10^17 bytes at 10^9 digits, which is impossible. Structure is what makes the certificate fit.
- **Verification:** for a single exponentiation certificate, verification costs about the same as generation. ECPP-style short certificates are the classical exception but are not a billion-digit tool here.

## Consequence

Any route that only improves constants cannot close 14 orders of magnitude. The decisive target is a structure that shortens the proof chain or makes the certificate verification dramatically cheaper. PL-P-029 is a step in that direction (the hard cofactor is √N), but it does not change the exponent.
