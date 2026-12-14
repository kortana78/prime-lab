# Scaling roadmap · Session 08

**These are theoretical estimates, not measured benchmarks.** The only measured point is the 121-digit / 402-bit record in this repository. Constants are omitted; the purpose is to show which quantity dominates.

Let D be the decimal digits, b = log2 N ≈ 3.3219·D bits. A Lucas/Proth-style test costs about b modular squarings; an FFT squaring costs about b log2 b word operations. So the per-candidate cost scales like

```
b^2 log2 b  (times an unknown constant)
```

| Digits D | bits b | relative cost vs 121 digits | memory per number (b/8) | certificate size |
|---:|---:|---:|---:|---|
| 121 | 402 | 1× | 50 B | small (structured) |
| 1,000 | 3,322 | ≈ 90× | 415 B | O(log N) numbers |
| 10,000 | 33,219 | ≈ 1.2×10^4 | 4.2 kB | O(log N) numbers |
| 100,000 | 332,190 | ≈ 1.4×10^6 | 42 kB | O(log N) numbers |
| 1,000,000 | 3.32×10^6 | ≈ 1.7×10^8 | 415 kB | O(log N) numbers |
| 10,000,000 | 3.32×10^7 | ≈ 2.0×10^10 | 4.2 MB | O(log N) numbers |
| 100,000,000 | 3.32×10^8 | ≈ 2.2×10^12 | 42 MB | O(log N) numbers |
| 1,000,000,000 | 3.32×10^9 | ≈ 2.5×10^14 | 415 MB | O(log N) numbers |

## What the table says

- **Time is the bottleneck, not memory.** A billion-digit number needs ≈415 MB per copy; a few copies plus FFT workspace fit in tens of GB. The squaring chain is b ≈ 3.3×10^9 long, and the total work is 14–15 orders of magnitude above the 121-digit record.
- **Sequential depth.** Exponentiation is a chain of b squarings. Each squaring can be parallelised (FFT), but the chain cannot. Even with unlimited cores, the critical path is b squarings, each with FFT latency. This favours a *shortcut that shortens the chain*, not more hardware.
- **Certificate size depends on the family.** Pratt-style certificates are O(log² N) bits, ≈10^17 bytes at 10^9 digits: impossible. For Proth/Mersenne/Lucas-structured N, the certificate is the exponent plus a witness plus a factorization of N±1 by construction: small. Structure is what makes the certificate fit.
- **Verification is not automatically cheap.** For a single exponentiation certificate, verification costs about the same as generation. ECPP is the classical exception (short certificate, cheaper verification), but it is not a billion-digit tool here.
- **Parallelisation** helps in two places: FFT inside a squaring, and distributing many candidates. It does not shorten the proof chain.

## Stages and what must be true to advance

| Target | What is needed |
|---|---|
| 1,000 digits | A candidate family with a smooth side and a working certificate pipeline; still a large computation. |
| 10,000 digits | Efficient FFT arithmetic in the pipeline; factor discovery for a half-size cofactor. |
| 10^5–10^6 digits | A certificate whose size stays polynomial with a small constant; memory-aware FFT. |
| 10^7–10^8 digits | Massive distributed computation or a structural theorem that shortens the exponentiation chain. |
| 10^9 digits | A fundamentally cheaper proof, or an enormous multi-year computation. Nothing in PRIME LAB currently changes the exponent. |

The honest conclusion: the b² log b wall is unchanged by our residue-class improvements. The most valuable direction is a structure that reduces the number of squarings needed for a proof, not a faster constant.
