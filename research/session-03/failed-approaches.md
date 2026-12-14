# Failed approaches · Session 03

Recorded because a failed approach with a precise reason is research.

## 1. Reaching N^(1/2) with the p²−1 method

**Attempt.** Use F− | p−1 and Q | p²−1 to prove N prime below the N^(2/3) threshold.

**Failure point.** The proof gives M ≤ r²−1 and r < N/M, hence M < N^(2/3). Setting M ≈ N^(1/2) satisfies both inequalities (take r ≈ N^(1/4)), so no contradiction arises. The method has no further constraint on r. A N^(1/2) theorem needs a new relation between r, s = N/r and the two order conditions.

## 2. New barren centered classes from the quadratic character

**Attempt.** If (Δ/P) = −1 then P is composite; check whether this happens for all k in some new class.

**Failure point.** E-018 found 14 classes with character −1 or 0 at every k, but all were already barred by last digit, 3, 7 or algebraic factorisation. The character is saturated: it adds 0 new classes. It did pass every validation (756 factor checks, 0 violations; 0 violations at actual probable primes).

## 3. A covering system for the 23 surviving classes

**Attempt.** Extend the covering search to show some survivor is barren.

**Failure point and meta-argument.** Any covering system would prove the class barren, contradicting the probable prime already found in it unless that probable prime is a pseudoprime. The search is therefore also an extremely unlikely Baillie–PSW counterexample search. No covering was found for p ≤ 2000, L ≤ 360. This does not prove none exists.

## 4. The naive discriminant restriction for Lucas V_n

**Attempt.** Apply the same argument as for P(y): if p | V_n(t), then (t²−4/p) = 1.

**Failure point.** This is false. For t = 3, V_2 = 7 and (5/7) = −1. The reason is that α need not lie in F_p; it can lie in F_{p²}, where 5 may be a square even when it is not a square in F_p. The correct statement concerns the order of α in F_{p²}^×, not a character in F_p. Recorded as an open question (no theorem claimed).

## 5. Energy comparison

**Attempt.** Compare algorithms by energy.

**Failure point.** This Windows host has no package-energy counter and no external meter. No estimate was substituted. The protocol remains in note A5.

## 6. Formalising the main theorems in Lean

**Attempt.** Use Lean 4.15 for the N^(2/3) or palindrome theorems.

**Failure point.** Mathlib is not installed. Only core lemmas were formalised (proper-divisor certificates, a conditional repdigit result, four-digit palindrome divisibility). No claim is made that the main theorems are formally verified.

## 7. Billion-digit search

**Attempt.** Consider a direct Proth/Mersenne search at 10^9 digits.

**Failure point.** Order b² log b ≈ 3.5·10^20 word operations per candidate at b ≈ 3.32·10^9, plus the many candidates needed. This is not an experiment this hardware can run; it is a cost model. No prime is claimed.
