# Failed approaches · Session 04

## 1. Faithful implementation of Lenstra's DRC

**Attempt.** Read the 1984 paper and implement its algorithm.

**Failure point.** The retrieved PDF is a scanned image with no text layer; the environment has no OCR. The theorem could be used, but the algorithm could not be reproduced. The exact prototype (enumeration up to √N) is correct but O(√N/M), not polynomial. Task A12 records the gap.

## 2. The naive discriminant character for Lucas V

**Attempt.** Apply (D/p)=1 to prime divisors of V_n, as for centered palindromes.

**Failure point.** False: 7 | V_2(3) but (5/7)=−1. The root α need not lie in F_p. The correct statement is about d = ord_p(α) in F_p or F_{p²}, leading to PL-P-020 instead.

## 3. DRC detection on composites

**Attempt.** Exhibit a composite where both order witnesses hold and DRC returns a proper divisor.

**Failure point.** None of 8 constructed composites had both witnesses; the witness failure already proves compositeness. The DRC composite branch was therefore not exercised computationally, only proved.

## 4. New barren centered-palindrome classes from the quadratic character

**Attempt.** Use (Δ/P)=−1 to exclude more classes.

**Failure point.** 14 classes have character −1 or 0 at every k, but all were already barren. No new class; 0 violations at actual probable primes.

## 5. The N^(1/2) target

**Attempt.** Push the elementary p²−1 argument below N^(2/3).

**Failure point.** The elementary argument cannot pass N^(2/3). The DRC route instead reaches N^(1/3) conditionally, so N^(1/2) is no longer the frontier: the remaining question is whether DRC can be made practical and whether the N^(1/3) hypothesis is optimal.

## 6. Energy and formal verification

No energy meter on this host; no Mathlib installation. Neither was replaced by an estimate or a claim.
