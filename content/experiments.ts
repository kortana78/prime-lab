import type { Experiment } from "@/lib/types";

const HW = "Intel Core i5-8250U @ 1.60 GHz · Windows 10.0.26200 · Node 22.20.0";
const RAW = "Raw data: research/experiment-results.json. Run: node scripts/run-experiments.mjs";

export const experiments: Experiment[] = [
  {
    id: "E-001",
    title: "Correctness cross-check of Fermat, Miller-Rabin and Solovay-Strassen",
    programme: "A",
    hypothesis:
      "Probabilistic tests never reject a prime, and their false-positive behaviour differs in a way explained by Carmichael numbers.",
    method:
      "For every 2 ≤ n < 100000, compare five-base Fermat, Miller-Rabin and Solovay-Strassen verdicts with an exhaustive prime sieve. Independently test Korselt's criterion using a smallest-prime-factor sieve to count Carmichael numbers.",
    parameters: { range: "2 ≤ n < 100000", bases: "2, 3, 5, 7, 11" },
    result:
      "Zero false negatives for all three tests. Zero false positives for Miller-Rabin and Solovay-Strassen. The five-base Fermat test was fooled by exactly two composites, 29341 and 46657, both Carmichael. There are 16 Carmichael numbers below 100000, beginning 561, 1105, 1729, 2465.",
    metrics: [
      { label: "Range", value: "10^5" },
      { label: "MR/SS false positives", value: "0" },
      { label: "Fermat false positives", value: "2" },
      { label: "Carmichael < 10^5", value: "16" },
    ],
    runtimeMs: 2251,
    hardware: HW,
    reproducibility: RAW,
    interpretation:
      "A Fermat probable prime is not a prime, and no fixed small set of bases removes the problem in general. Miller-Rabin and Solovay-Strassen behaved as the theory predicts over this range; neither is a proof.",
    conjectureIds: ["C-A-001"],
    status: "Completed",
  },
  {
    id: "E-002",
    title: "Cost profile of classical tests by input size",
    programme: "A",
    hypothesis:
      "At equal base counts, MR, Solovay-Strassen and Fermat have comparable modular-multiplication counts, while trial division scales exponentially in bit length.",
    method:
      "Generate one probable prime of each bit size with a fixed PRNG seed, then time five repetitions of each test and take the median. Count modular multiplications exactly (squarings + multiplications) in binary exponentiation. Trial division is capped at primes below 10^6.",
    parameters: { bitSizes: "32, 64, 128, 256, 512, 1024", bases: "12 for MR/SS/Fermat", repeats: "5" },
    result:
      "At 64 bits: trial division 132.6 ms versus MR 1.07 ms. At 1024 bits: MR 516.9 ms, SS 433.8 ms, Fermat 422.7 ms, with 18942 modular multiplications for MR. Trial division at 1024 bits exhausts the 78498-prime cap in ~190 ms without deciding primality.",
    metrics: [
      { label: "64-bit MR", value: "1.07 ms · 1166 modmuls" },
      { label: "1024-bit MR", value: "516.9 ms · 18942 modmuls" },
      { label: "1024-bit trial cap", value: "78498 divisions" },
    ],
    runtimeMs: 14090,
    hardware: HW,
    reproducibility: RAW,
    interpretation:
      "Trial division is not a competitor beyond small inputs; at 1024 bits it cannot even complete. The exponentiation dominates, and all three exponentiation-based tests have nearly identical operation counts, so algorithmic gains must come from reducing the exponentiation/ certificate work, not from swapping one of these tests for another.",
    conjectureIds: [],
    status: "Completed",
  },
  {
    id: "E-003",
    title: "Smallest strong pseudoprimes to the first k prime bases",
    programme: "A",
    hypothesis:
      "The smallest composite passing the first k strong tests grows rapidly with k, which explains why fixed base sets are useful but not a proof.",
    method:
      "Sieve composites up to 2·10^6 and apply the pure strong probable-prime test (no trial-division shortcut) for bases {2} and {2,3}.",
    parameters: { limit: "2,000,000", bases: "{2}, {2,3}" },
    result:
      "The smallest base-2 strong pseudoprime is 2047 = 23·89; the smallest to bases 2 and 3 is 1373653. No search was attempted for k ≥ 3 within this budget.",
    metrics: [
      { label: "Base 2", value: "2047" },
      { label: "Bases 2,3", value: "1373653" },
      { label: "Search limit", value: "2·10^6" },
    ],
    runtimeMs: 2676,
    hardware: HW,
    reproducibility: RAW,
    interpretation:
      "2047 passes the base-2 strong test and is composite, so a single MR base is a filter, not a proof. This is the empirical face of the 1/4 error bound.",
    conjectureIds: ["C-A-001"],
    status: "Completed",
  },
  {
    id: "E-004",
    title: "Palindromic prime counts by decimal length up to 10 digits",
    programme: "B",
    hypothesis:
      "Even-length decimal palindromes are always composite (except 11), while odd-length palindromes contain primes at a density comparable to random integers in the same range.",
    method:
      "Enumerate every palindrome of each length 2–10 by mirroring its half, then apply a five-base MR test after a divisibility check by 3.",
    parameters: { lengths: "2–10 digits", bases: "2, 3, 5, 7, 11" },
    result:
      "Probable prime counts by length: 1 (2 digits), 15 (3), 0 (4), 93 (5), 0 (6), 668 (7), 0 (8), 5172 (9), 0 (10).",
    metrics: [
      { label: "3 digits", value: "15" },
      { label: "5 digits", value: "93" },
      { label: "7 digits", value: "668" },
      { label: "9 digits", value: "5172" },
      { label: "Even lengths > 2", value: "0" },
    ],
    runtimeMs: 15963,
    hardware: HW,
    reproducibility: RAW,
    interpretation:
      "The zero counts at every even length > 2 are not an accident: every even-length decimal palindrome is divisible by 11. The counts are probable primes, not proofs.",
    conjectureIds: ["C-B-001"],
    status: "Completed",
  },
  {
    id: "E-005",
    title: "Repunit probable primes for prime exponents up to 1000",
    programme: "B",
    hypothesis:
      "R_n = (10^n−1)/9 can be prime only when n is prime, and prime values are rare.",
    method:
      "For each prime n ≤ 1000, test R_n with four MR bases. Composite n are excluded by the proven factorisation 10^a−1 | 10^{ab}−1.",
    parameters: { exponents: "prime n ≤ 1000", bases: "2, 3, 5, 7" },
    result:
      "Among 168 prime exponents, the probable primes are n = 2, 19, 23, 317. All other 164 prime exponents gave composites.",
    metrics: [
      { label: "Prime exponents", value: "168" },
      { label: "Probable primes", value: "2, 19, 23, 317" },
      { label: "Largest tested", value: "R_997 (997 digits)" },
    ],
    runtimeMs: 20405,
    hardware: HW,
    reproducibility: RAW,
    interpretation:
      "This reproduces the classical small repunit primes. It is not a proof for R_317; a deterministic certificate would be needed. The infinitude of repunit primes is open.",
    conjectureIds: ["C-B-001"],
    status: "Completed",
  },
  {
    id: "E-006",
    title: "Repdigits d·R_n are composite for every d > 1",
    programme: "B",
    hypothesis:
      "The family d·R_n is trivially composite for d ≥ 2, so only repunits can produce primes.",
    method:
      "For d = 2..9 and n = 2..300, check that d divides d·R_n and that the number exceeds d.",
    parameters: { d: "2–9", n: "2–300" },
    result: "2392 numbers tested, 0 violations.",
    metrics: [
      { label: "Tested", value: "2392" },
      { label: "Violations", value: "0" },
    ],
    runtimeMs: 4,
    hardware: HW,
    reproducibility: RAW,
    interpretation:
      "A proof, not merely a computation: d is a proper divisor. The family is eliminated as a source of primes for d > 1.",
    conjectureIds: [],
    status: "Completed",
  },
  {
    id: "E-007",
    title: "Polynomial and exponential families: n²+n+41, n²+1, 2^n+1",
    programme: "B",
    hypothesis:
      "Long prime runs in polynomials are finite and explained by algebraic number theory; 2^n+1 is prime only for powers of two.",
    method:
      "Scan the initial prime run of n²+n+41, count MR probable primes for n²+1 up to 10^5, and test 2^n+1 for n ≤ 20. Verify the classical factor 641 of F_5.",
    parameters: { n2plus1: "n ≤ 100000", euler: "n ≥ 0", fermat: "n ≤ 20 and F_5" },
    result:
      "n²+n+41 is prime for 0 ≤ n ≤ 39 and composite first at n = 40 (1681 = 41²) and n = 41 (1763 = 41·43). n²+1 gave 6656 probable primes for n ≤ 10^5. 2^n+1 is prime exactly at n = 1, 2, 4, 8, 16 in the tested range; F_5 = 4294967297 = 641 · 6700417.",
    metrics: [
      { label: "Euler run", value: "40 consecutive primes" },
      { label: "n²+1 primes ≤ 10^5", value: "6656" },
      { label: "F_5", value: "641 · 6700417" },
    ],
    runtimeMs: 10761,
    hardware: HW,
    reproducibility: RAW,
    interpretation:
      "The run of 40 is real but does not generalise: a nonconstant polynomial cannot be prime for all n. n²+1 infinitude remains Landau's open problem. The 2^n+1 structure is forced by the factorisation a+1 | a^m+1 for odd m.",
    conjectureIds: ["C-B-002", "C-B-003"],
    status: "Completed",
  },
  {
    id: "E-008",
    title: "Centered palindromic triples: obstruction and prime counts",
    programme: "B",
    hypothesis:
      "For P(a,b,k) = a·10^{2k}+b·10^k+a, the residue classes killed by 11 and 3 contain no primes, and the surviving classes all keep producing primes as k grows.",
    method:
      "For k = 1..100 and all 90 digit pairs (a,b), skip classes with the parity-dependent 11 obstruction, trial divide by primes below 1000 and apply five MR bases.",
    parameters: { k: "1–100", a: "1–9", b: "0–9", bases: "2, 3, 5, 7, 11" },
    result:
      "16 classes are hit by the 11 obstruction (for 50 of the 100 lengths in the worst case). 67 of 90 classes produced no probable prime; every class with 2a+b ≡ 0 (mod 3) is in that set. The most prolific class was (a,b) = (1,8) with 9 probable primes in 100 lengths, e.g. 181 and 1008001.",
    metrics: [
      { label: "Classes tested", value: "90" },
      { label: "Classes with 11 obstruction", value: "16" },
      { label: "Zero-prime classes", value: "67" },
      { label: "Best class", value: "(1,8): 9 primes / 100 lengths" },
    ],
    runtimeMs: 9183,
    hardware: HW,
    reproducibility: RAW,
    interpretation:
      "The mod-3 and mod-11 obstructions are exact and explain several zero classes. The remaining zeros are consistent with a sparse Poisson process at 200-digit scale; they are not evidence of a deeper obstruction. All counts are probable primes.",
    conjectureIds: ["C-B-004"],
    status: "Completed",
  },
  {
    id: "E-009",
    title: "Proth-type family: proven primes via the Lucas criterion",
    programme: "B",
    hypothesis:
      "Numbers N = c·2^n+1 with fully factored N−1 can be certified prime cheaply whenever a witness of order N−1 exists.",
    method:
      "For ten odd c and n = 8..1500, trial divide, run four MR bases, then run the Lucas criterion with the complete prime factorisation of N−1 = c·2^n.",
    parameters: { c: "3,5,7,11,13,15,17,21,25,27", n: "8–1500" },
    result:
      "135 proven primes in total. Counts by c: 3→15, 5→8, 7→16, 11→8, 13→9, 15→18, 17→9, 21→14, 25→17, 27→21. Every MR pass was certified, and no composite survived the certificate step.",
    metrics: [
      { label: "Candidates", value: "14930" },
      { label: "MR passes", value: "135" },
      { label: "Proven primes", value: "135" },
      { label: "Example (certified)", value: "46-digit prime (c=17, n=147)" },
    ],
    runtimeMs: 61437,
    hardware: HW,
    reproducibility: RAW,
    interpretation:
      "This is the programme's clearest constructive result: structure (smooth N−1) turns a probable prime into a proof. It does not guarantee primality for any infinite family; it makes each found prime cheap to certify.",
    conjectureIds: ["C-B-005"],
    status: "Completed",
  },
  {
    id: "E-010",
    title: "Mersenne primes for prime exponents up to 2000",
    programme: "B",
    hypothesis:
      "The Lucas–Lehmer test reproduces the classical Mersenne primes and is deterministic, unlike MR.",
    method:
      "Implement s_0 = 4, s_{i+1} = s_i²−2 mod (2^p−1) and test every prime p ≤ 2000, with the special case p = 2.",
    parameters: { p: "prime ≤ 2000" },
    result:
      "Exponents: 2, 3, 5, 7, 13, 17, 19, 31, 61, 89, 107, 127, 521, 607, 1279. The largest is 2^1279−1 with 386 digits.",
    metrics: [
      { label: "Exponents tested", value: "303" },
      { label: "Mersenne primes", value: "15" },
      { label: "Largest", value: "2^1279−1 (386 digits)" },
    ],
    runtimeMs: 10776,
    hardware: HW,
    reproducibility: RAW,
    interpretation:
      "A deterministic proof for each listed number, and a reproduction of a classical list. The infinitude of Mersenne primes remains open.",
    conjectureIds: ["C-B-001"],
    status: "Completed",
  },
  {
    id: "E-011",
    title: "Sylvester-type recurrence: terms and factorisations",
    programme: "B",
    hypothesis:
      "Every odd prime divisor of s_k (k ≥ 1) is 1 mod 6 because the recurrence has discriminant −3.",
    method:
      "Iterate s_{k+1} = s_k²−s_k+1 from s_0 = 2, then trial divide and apply Pollard rho. Check residues modulo 6 of every odd prime factor.",
    parameters: { k: "0–7" },
    result:
      "s_0..s_7 = 2; 3; 7; 43; 13·139; 3263443; 547·607·1033·31051; 29881·67003·9119521·6212157481. Every listed odd prime factor is 1 mod 6 (except 3 at k=1).",
    metrics: [
      { label: "Terms", value: "8" },
      { label: "s_7 digits", value: "27" },
      { label: "Residue check", value: "all 1 mod 6" },
    ],
    runtimeMs: 2888,
    hardware: HW,
    reproducibility: RAW,
    interpretation:
      "The residue restriction is a theorem, not a pattern: if p | s_k then (2s_{k−1}−1)² ≡ −3 (mod p), so −3 is a quadratic residue and p ≡ 1 (mod 3), hence 1 mod 6 for odd p. The terms are pairwise coprime, so the sequence generates infinitely many distinct prime divisors, but it is not known whether infinitely many terms are prime.",
    conjectureIds: ["C-B-006"],
    status: "Completed",
  },
  {
    id: "E-012",
    title: "Base-2 Fermat and strong pseudoprimes below 10^6",
    programme: "A",
    hypothesis:
      "Strong pseudoprimes are far rarer than Fermat pseudoprimes, but both exist in abundance compared with primes.",
    method:
      "Sieve composites below 10^6 and apply the pure base-2 Fermat and strong tests without trial-division shortcuts.",
    parameters: { limit: "1,000,000", base: "2" },
    result:
      "245 base-2 Fermat pseudoprimes and 46 base-2 strong pseudoprimes below 10^6. The first strong pseudoprimes are 2047, 3277, 4033, 4681, 8321, 15841, 29341.",
    metrics: [
      { label: "Fermat pseudoprimes", value: "245" },
      { label: "Strong pseudoprimes", value: "46" },
      { label: "First", value: "2047" },
    ],
    runtimeMs: 3385,
    hardware: HW,
    reproducibility: RAW,
    interpretation:
      "The strong test is a much better filter than Fermat, but it is still not a proof. The counts are a baseline for any claimed improvement in witness selection.",
    conjectureIds: ["C-A-001"],
    status: "Completed",
  },
  {
    id: "E-013",
    title: "Primality certificates from N−1 and N+1 structure",
    programme: "A",
    hypothesis:
      "If a large part of N−1 or N+1 is known by construction, a deterministic certificate is cheap; if only trial division of a random N is available, it is not.",
    method:
      "Implement Pocklington witnesses, Lucas N+1 witnesses in the ring (Z/NZ)[t]/(t²−Dt+1), and the combined criterion of PL-P-012. Test on N = c·2^n±1, on random 128-bit probable primes with trial division to 10^5, and on 40 composites.",
    parameters: { structured: "c ∈ {3,5,7}, n ∈ [40,160]", random: "8 primes of 128 bits", composites: "40", factorLimit: "10^5 for random N, 10^3 for structured N" },
    result:
      "All 15 structured primes were certified. For the 8 random 128-bit primes, partial trial division gave L/N < 0.001 in every case, so no certificate was possible from that information. No composite produced a certificate.",
    metrics: [
      { label: "Structured certified", value: "15 / 15" },
      { label: "Random L/N", value: "< 0.001 (all 8)" },
      { label: "Composite false certificates", value: "0 / 40" },
      { label: "Modmuls (example)", value: "348 + 246 at 43 bits" },
    ],
    runtimeMs: 152,
    hardware: HW,
    reproducibility: "node scripts/run-research-session-2.mjs · raw: research/session-02/experiment-results.json",
    interpretation:
      "Structure buys proof. For c·2^n+1 the whole N−1 is known; for c·2^n−1 the whole N+1 is known. For a random 128-bit prime, trial division leaves L thousands of times smaller than N: the bottleneck is information about N±1, not the certificate arithmetic. The combined criterion was proven but is dominated by the single-side criteria (PL-P-012).",
    conjectureIds: [],
    status: "Completed",
  },
  {
    id: "E-014",
    title: "Fixed divisors and covering systems for centered palindromic triples",
    programme: "B",
    hypothesis:
      "The classes of P(a,b,k) = a·10^{2k}+b·10^k+a with no primes are exactly those forced composite by exact algebraic or congruence obstructions.",
    method:
      "For all 90 digit pairs, compute the quadratic factorisation, fixed divisors (p ≤ 2000), and covering systems with periods L ∈ {12,60,120,360}. Cross-check against three-base MR counts for k ≤ 100.",
    parameters: { classes: "90", k: "1..100", primes: "p ≤ 2000", periods: "L ∈ {12,60,120,360}" },
    result:
      "Exactly 67 classes are proven barren, and exactly the same 67 had no probable prime. The obstruction sources are: last digit 2 or 5 (50 classes, 47 not already algebraic), 3 | 2a+b (32), five algebraic factorisations, 7 | gcd(a,b) at (7,0), and the covering system {7,11,13} at (9,4). No contradiction occurred.",
    metrics: [
      { label: "Proven barren", value: "67 / 90" },
      { label: "Observed zero primes", value: "67 / 90" },
      { label: "Explained by proof", value: "67" },
      { label: "Contradictions", value: "0" },
      { label: "Nontrivial covering", value: "{7,11,13} for (9,4)" },
    ],
    runtimeMs: 1150,
    hardware: HW,
    reproducibility: "node scripts/run-research-session-2.mjs · raw: research/session-02/experiment-results.json",
    interpretation:
      "The 23 surviving classes have at least one probable prime. This does not prove infinitude; it proves that the simple obstruction programme is exhausted for this family. The (9,4) covering shows that a parity-dependent 11 obstruction can combine with 7 and 13 into an exact proof.",
    conjectureIds: ["C-B-004", "C-B-008"],
    status: "Completed",
  },
  {
    id: "E-015",
    title: "Euclid–Mullin sequence: a proven infinite prime process",
    programme: "B",
    hypothesis:
      "There exist infinite provably-prime constructions, but they have no closed form and no size control.",
    method:
      "a_1 = 2; a_n = least prime factor of a_1···a_{n−1}+1. Trial division up to 10^7, with MR for a residual below 10^14.",
    parameters: { terms: "up to 16", trialBound: "10^7" },
    result:
      "First 14 terms: 2, 3, 7, 43, 13, 53, 5, 6221671, 38709183810571, 139, 2801, 11, 17, 5471. The computation stopped at term 15 because the least prime factor exceeded the search bound.",
    metrics: [
      { label: "Terms computed", value: "14" },
      { label: "Product digits at term 14", value: "36" },
      { label: "Infinitude", value: "Proven (Euclid argument)" },
    ],
    runtimeMs: 494,
    hardware: HW,
    reproducibility: "node scripts/run-research-session-2.mjs · raw: research/session-02/experiment-results.json",
    interpretation:
      "This is a CLASS II construction: infinitely many prime members are proven. But the terms are not controlled, and certifying the n-th term is not obviously cheaper than searching. It shows that 'infinite prime generation' is trivially possible recursively; the hard problem is a useful closed-form family.",
    conjectureIds: [],
    status: "Completed",
  },
];

export const experimentsByProgramme = (id: "A" | "B" | "shared") =>
  experiments.filter((e) => e.programme === id);
