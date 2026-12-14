# Failed approaches · Session 06

## 1. Reading BLS (1975), Theorem 21

**Attempt.** Download the original paper from the AMS archive to implement Theorem 21 faithfully.

**Failure.** The AMS PDF returned HTTP 403 (both `Invoke-WebRequest` and `webfetch`); no accessible mirror was found by web search. Only snippets were available.

**Consequence.** No implementation of Theorem 21 was attempted. Substituting a simplified or remembered version would violate the rule against silently weakening hypotheses. The BLS comparison is therefore qualitative and incomplete, and task S5 remains open.

## 2. Scaling the 402-bit record

**Attempt.** Search W_6(t) for t ≤ 999, W_7(t) for t ≤ 199, W_8(t) for t ≤ 39; then test M = F·Q > N^(1/3) for the first probable primes above 402 bits, with trial division of N±1 to 10^7.

**Result.** The search found 14 probable primes for m=6 (largest 631 bits, t=919), 1 for m=7 (782 bits, t=69), 0 for m=8. But for the tested candidates above 402 bits, M was 77–132 bits while N^(1/3) was 167–261 bits. No candidate was certifiable with available factors.

**Why it failed.** The odd part of N+1 that can be discovered by trial division grows slowly, while N^(1/3) grows with the number. Pushing further would need ECM-class factor discovery or a larger F from N−1, neither available here.

**Status.** No new prime was proven. The 402-bit record stands.

## 3. Fully independent verification of the DRC step

**Attempt.** Avoid importing the package's DRC code.

**Failure.** Reimplementing Lenstra's algorithm from the scanned paper was not possible in Session 04, and this session did not redo it. The certificate check uses the package implementation for the two DRC calls, after cross-checking it against brute force on fresh random cases (619/619 matched) and auditing the exact-order conditions independently.

## 4. Energy and formal verification

No package-energy counter on this host; Mathlib is still not installed. Neither was replaced by an estimate or a claim.
