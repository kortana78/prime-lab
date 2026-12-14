import type { Activity } from "@/lib/types";

export const activity: Activity[] = [
  {
    date: "2026-12-14",
    kind: "Proof",
    title: "Cyclotomic interpretation of the Lucas N+1 factorization",
    detail:
      "PL-P-030: z^(2^m)(W_m+1) = (z^(3·2^m)−1)/(z^(2^m)−1) = ∏Φ_{3·2^j}(z). The factor structure is cyclotomic, not accidental; the same computation works for z→z^d.",
    href: "/proofs",
  },
  {
    date: "2026-12-14",
    kind: "Note",
    title: "Audit correction: the identity is for W_m−2, not W_m−1",
    detail:
      "W_m−1 = W_{m−1}²−3 has no product identity. The proved factorization is W_m+1 = (t²−1)∏(W_j−1) and W_m−2 = t²(t²−4)∏W_j².",
    href: "/programmes/b",
  },
  {
    date: "2026-12-14",
    kind: "Experiment",
    title: "151-digit proven Lucas prime: new laboratory record",
    detail:
      "W_6(221) = V_64(221) is proven prime (499 bits) with Q of 309 bits > √N, using the half-size factorization of N+1. It supersedes the 121-digit record.",
    href: "/experiments",
  },
  {
    date: "2026-12-14",
    kind: "Proof",
    title: "Lucas family factors its own N+1",
    detail:
      "PL-P-029: W_m+1 = (t²−1)∏(W_j−1) and W_m−2 = t²(t²−4)∏W_j². The hard part of an N+1 certificate for W_m is therefore only a √N-sized term, not N+1 itself.",
    href: "/proofs",
  },
  {
    date: "2026-12-14",
    kind: "Experiment",
    title: "E-031: factorization identity verified exactly",
    detail:
      "Both identities checked with BigInt for 56 (t,m) pairs, 0 failures. For the 402-bit record, the largest N+1 piece is 61 digits against N's 121.",
    href: "/experiments",
  },
  {
    date: "2026-12-14",
    kind: "Note",
    title: "Billion-digit scaling roadmap published",
    detail:
      "Stages from 121 to 10^9 digits with b = 3.3219·D bits and a b² log b cost model. Time, not memory, is the wall; the 10^9-digit stage is ~2.5×10^14 times the 121-digit work per candidate.",
    href: "/programmes/b",
  },
  {
    date: "2026-12-14",
    kind: "Infrastructure",
    title: "Session 05 research package integrated",
    detail:
      "Nine reports, nine datasets and twelve scripts added under research/session-05/ and scripts/session-05/. Its seven proofs (PL-P-021..027) and eight experiments (E-023..E-030) are now published records.",
    href: "/proofs",
  },
  {
    date: "2026-12-14",
    kind: "Experiment",
    title: "121-digit Lucas prime independently rechecked",
    detail:
      "V_64(77) was recomputed from the recurrence, Q rebuilt from its selected prime factors, exact norm-one orders verified with separate ring arithmetic, and DRC returned only {1,N}. DRC code cross-checked on 619 fresh random cases.",
    href: "/experiments",
  },
  {
    date: "2026-12-14",
    kind: "Proof",
    title: "Factor-count bound for Lucas power-of-two terms",
    detail:
      "PL-P-028: every prime factor of W_m has exact order 2^(m+2), so Ω(W_m) ≤ log W_m / log(2^(m+2)−1). This bounds the number of factors, not the number of prime terms.",
    href: "/proofs",
  },
  {
    date: "2026-12-14",
    kind: "Note",
    title: "BLS Theorem 21 access blocked",
    detail:
      "The AMS archive returned HTTP 403 and no mirror was found. No simplified version of Theorem 21 was substituted; the comparison is recorded as incomplete.",
    href: "/tasks",
  },
  {
    date: "2026-12-14",
    kind: "Proof",
    title: "N^(1/3) primality criterion proved (conditional on Lenstra DRC)",
    detail:
      "PL-P-019: two residue classes from certified N±1 orders decide primality when M=F−Q > N^(1/3). Improves the unconditional N^(2/3) threshold of PL-P-016.",
    href: "/proofs",
  },
  {
    date: "2026-12-14",
    kind: "Experiment",
    title: "E-021: N^(1/3) criterion tested in three regimes",
    detail:
      "Exact DRC prototype matched brute force 55/55; constructed primes in the N^(1/2)<M<N^(2/3) and N^(1/3)<M<N^(1/2) regimes were decided correctly, where the old criterion fails. The faithful Lenstra implementation remains open (A12).",
    href: "/experiments",
  },
  {
    date: "2026-12-14",
    kind: "Proof",
    title: "Lucas V order theorem and 4n filter",
    detail:
      "PL-P-020: if V_n(t) is prime then V_n mod 4n is 1 or 4n−1. The proof uses primitive rank 4n and (D/V_n)=(−1/V_n).",
    href: "/proofs",
  },
  {
    date: "2026-12-14",
    kind: "Experiment",
    title: "E-022: 4n filter reduces 18001 candidates to ~20",
    detail:
      "For t=3,5,7,9,11 and n ≤ 200000, 0 prime violations; only 19–23 survivors per t. The exponent theorem was applied first.",
    href: "/experiments",
  },
  {
    date: "2026-12-14",
    kind: "Note",
    title: "Ramified-case correction in PL-P-016",
    detail:
      "The norm-one group in the ramified case has order 2p, not p. Since Q is odd, Q | p²−1 still follows; the theorem is unchanged.",
    href: "/proofs",
  },
  {
    date: "2026-12-14",
    kind: "Proof",
    title: "N^(2/3) combined primality certificate proved",
    detail:
      "PL-P-016: with F− | N−1, Q=q^e | N+1 an odd prime power and witnesses for both, F−Q ≥ N^(2/3) implies N is prime. It improves the earlier L > N threshold; N^(1/2) remains open.",
    href: "/proofs",
  },
  {
    date: "2026-12-14",
    kind: "Experiment",
    title: "E-016: synthetic primes proven where the old threshold fails",
    detail:
      "Five numbers with F−Q ≥ N^(2/3) but F−Q < N were all certified; 0 of 270 composites produced a false certificate.",
    href: "/experiments",
  },
  {
    date: "2026-12-14",
    kind: "Experiment",
    title: "E-017: strong Lucas validated; no BPSW survivor below 10^6",
    detail:
      "Zero prime false negatives below 10^5, 12 Lucas pseudoprimes, and 0 composites passing base-2 strong MR plus strong Lucas.",
    href: "/experiments",
  },
  {
    date: "2026-12-14",
    kind: "Experiment",
    title: "E-018/E-019/E-020: characters, Cunningham chains and Lucas V families",
    detail:
      "Discriminant character added no new barren class (0 violations); 4322 safe primes with a 6-term recursively certified chain; V_n exponent theorem confirmed with the Lucas–Lehmer identity.",
    href: "/experiments",
  },
  {
    date: "2026-12-14",
    kind: "Conjecture",
    title: "C-S-001 and C-B-009 registered",
    detail:
      "Infinitely many safe primes (a case of Schinzel H) and infinitely many prime Lucas V terms. Both carry evidence and an explicit next attack.",
    href: "/conjectures",
  },
  {
    date: "2026-12-14",
    kind: "Proof",
    title: "Lean 4 core check passed for four formal lemmas",
    detail:
      "research/formal/PrimeLab.lean compiles with Lean 4.15: proper-divisor certificate, conditional repdigit non-primality, 33 not prime, and 11 divides four-digit palindromes. Mathlib is not installed; no Mathlib result is claimed.",
    href: "/tasks",
  },
  {
    date: "2026-12-14",
    kind: "Proof",
    title: "Six new proof records added",
    detail:
      "Digit-polynomial impossibility, fixed-divisor criterion, combined N−1/N+1 certificate (and its limitation), Lucas witness density, centered-palindrome classification, Euclid–Mullin infinitude.",
    href: "/proofs",
  },
  {
    date: "2026-12-14",
    kind: "Experiment",
    title: "E-014: centered palindrome classes classified exactly",
    detail:
      "67 of 90 classes proven barren by exact obstructions, matching 67 observed zero-prime classes with 0 contradictions. The {7,11,13} covering system for (9,4) is the only nontrivial one found.",
    href: "/experiments",
  },
  {
    date: "2026-12-14",
    kind: "Experiment",
    title: "E-013: 15/15 structured primes certified, 0 false certificates",
    detail:
      "Pocklington and Lucas N+1 witnesses implemented. Random 128-bit primes with trial division to 10^5 had lcm(F−,F+)/N below 0.001: the bottleneck is information about N±1, not arithmetic.",
    href: "/experiments",
  },
  {
    date: "2026-12-14",
    kind: "Experiment",
    title: "E-015: Euclid–Mullin sequence, first 14 terms",
    detail:
      "2, 3, 7, 43, 13, 53, 5, 6221671, ... A proven infinite prime process with no closed form or size control.",
    href: "/experiments",
  },
  {
    date: "2026-12-14",
    kind: "Conjecture",
    title: "C-B-004 refined, C-B-008 registered",
    detail:
      "The centered-palindrome infinitude conjecture is now restricted to the 23 surviving classes; the new conjecture asserts no covering system exists for them.",
    href: "/conjectures",
  },
  {
    date: "2026-12-14",
    kind: "Task",
    title: "Certificate tasks advanced; four follow-ups created",
    detail:
      "A3 and A6 completed, B7 and B8 completed or superseded, S1 updated. New: A9 sharper N±1 combination, A10 ECPP-lite, B9 infinitude for a surviving class, B10 larger covering search.",
    href: "/tasks",
  },
  {
    date: "2026-12-14",
    kind: "Infrastructure",
    title: "PRIME LAB research site initialised",
    detail:
      "Next.js 16 + TypeScript + Tailwind 4, static-first, CPU-only, with typed records for tasks, conjectures, experiments, proofs and library entries.",
    href: "/",
  },
  {
    date: "2026-12-14",
    kind: "Infrastructure",
    title: "Record schema and JSON/Markdown export online",
    detail: "Every research record is exportable from a single endpoint; the schema is versioned in Git.",
    href: "/library",
  },
  {
    date: "2026-12-14",
    kind: "Task",
    title: "20 research tasks registered across two programmes",
    detail:
      "Programme A: foundations, benchmarks, shortcut search, proposals, energy methodology. Programme B: structures, obstructions, polynomials, new families, infinitude, billion-digit pathway. Plus four shared tasks.",
    href: "/tasks",
  },
  {
    date: "2026-12-14",
    kind: "Experiment",
    title: "E-001 to E-003: probabilistic tests audited",
    detail:
      "Zero false positives for 5-base MR and SS below 100000; Fermat fooled by two composites; smallest base-2 strong pseudoprime 2047; base 2 and 3: 1373653.",
    href: "/experiments",
  },
  {
    date: "2026-12-14",
    kind: "Experiment",
    title: "E-002: cost profile measured to 1024 bits",
    detail:
      "At 1024 bits, 12-base MR took ~517 ms and 18942 modular multiplications; trial division exhausted its 10^6 cap without deciding.",
    href: "/experiments",
  },
  {
    date: "2026-12-14",
    kind: "Experiment",
    title: "E-004 to E-006: digit families screened",
    detail:
      "Palindrome probable primes to 10 digits: 15, 93, 668, 5172 at odd lengths and 0 at every even length > 2. Repunit probable primes: R_2, R_19, R_23, R_317. All 2392 tested repdigits composite.",
    href: "/experiments",
  },
  {
    date: "2026-12-14",
    kind: "Experiment",
    title: "E-007: Euler polynomial run of 40 reproduced",
    detail:
      "n²+n+41 prime for 0 ≤ n ≤ 39, first composite at 40. 6656 probable primes n²+1 below 10^5. F_5 = 641 · 6700417 verified.",
    href: "/experiments",
  },
  {
    date: "2026-12-14",
    kind: "Experiment",
    title: "E-008: centered palindromes, 90 classes to k=100",
    detail:
      "16 classes hit by the 11 obstruction; 67 of 90 classes had no probable prime; the best class (1,8) had 9. Every class with digit sum divisible by 3 had zero primes.",
    href: "/experiments",
  },
  {
    date: "2026-12-14",
    kind: "Experiment",
    title: "E-009: 135 primes proven by Lucas certificates",
    detail:
      "For N = c·2^n+1 with c ∈ {3,...,27} and n ≤ 1500, every Miller–Rabin pass was upgraded to a deterministic proof because N−1 is fully factored.",
    href: "/experiments",
  },
  {
    date: "2026-12-14",
    kind: "Experiment",
    title: "E-010 to E-012: deterministic and pseudoprime baselines",
    detail:
      "15 Mersenne primes for p ≤ 2000 reproduced by Lucas–Lehmer; Sylvester terms s_0..s_7 factorised; 245 Fermat and 46 strong base-2 pseudoprimes below 10^6.",
    href: "/experiments",
  },
  {
    date: "2026-12-14",
    kind: "Conjecture",
    title: "9 conjectures registered with explicit statuses",
    detail:
      "Including Baillie–PSW (computationally supported), infinitude of palindromic primes and of n²+1 primes (open), and the centered-palindrome class conjecture (computationally supported only).",
    href: "/conjectures",
  },
  {
    date: "2026-12-14",
    kind: "Proof",
    title: "9 proof records: 8 proven lemmas, 1 explicit attempt",
    detail:
      "Including even-length palindromes divisible by 11, nonconstant polynomials never prime everywhere, 641 | F_5, Wilson's theorem, and the Sylvester divisor residue theorem. The centered-palindrome infinitude record is marked as a failed-to-close attempt, not a proof.",
    href: "/proofs",
  },
  {
    date: "2026-12-14",
    kind: "Note",
    title: "Programme notes A1, A3, A5 and B1–B6 published",
    detail:
      "Foundations audit, shortcut audit, energy methodology, structure exploration, obstruction analysis, polynomial families, candidate families, infinitude status and the billion-digit cost model.",
    href: "/programmes",
  },
  {
    date: "2026-12-14",
    kind: "Task",
    title: "EFF award requirements reviewed",
    detail:
      "The 10^9-digit prize is $250,000 and requires a deterministic proof of a specific prime, a peer-reviewed published paper and full disclosure. Methods alone are explicitly ineligible.",
    href: "/tasks",
  },
];
