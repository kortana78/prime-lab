/-
  PRIME LAB · formal verification
  Lean 4 core only (Mathlib is not installed in this environment).

  This file formalises the logical core of a compositeness certificate:
  a proper divisor proves non-primality, and a repdigit with a proper
  divisor is therefore not prime. It also checks a concrete four-digit
  palindrome divisibility by 11.

  Verified by compiling with `lean research/formal/PrimeLab.lean`.
-/

import Init

/-- A self-contained primality predicate: n ≥ 2 and every divisor is 1 or n. -/
def IsPrime (n : Nat) : Prop :=
  2 ≤ n ∧ ∀ d, d ∣ n → d = 1 ∨ d = n

/-- A proper divisor is a compositeness certificate. -/
theorem not_isPrime_of_proper_dvd {N q : Nat} (hq1 : 1 < q) (hqN : q < N) (hd : q ∣ N) :
    ¬ IsPrime N := by
  intro h
  obtain ⟨_, hdiv⟩ := h
  rcases hdiv q hd with h1 | hN
  · omega
  · omega

/-- For d ≥ 2 and d < d·R, the repdigit d·R is not prime. -/
theorem repdigit_not_prime (d R : Nat) (hd : 1 < d) (hR : d < d * R) :
    ¬ IsPrime (d * R) :=
  not_isPrime_of_proper_dvd hd hR ⟨R, rfl⟩

/-- Concrete verified instance: 33 = 3 · 11 is not prime. -/
example : ¬ IsPrime 33 := by
  apply not_isPrime_of_proper_dvd (q := 3) <;> decide

/-- Every four-digit decimal palindrome 1001a + 110b is divisible by 11. -/
theorem four_digit_palindrome_dvd_11 (a b : Nat) : 11 ∣ 1001 * a + 110 * b := by
  have h : 1001 * a + 110 * b = 11 * (91 * a + 10 * b) := by omega
  rw [h]
  exact ⟨91 * a + 10 * b, rfl⟩
