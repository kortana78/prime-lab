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
  {
    id: "E-016",
    title: "Combined N−1/N+1 certificate at the N^(2/3) threshold",
    programme: "A",
    hypothesis:
      "Using an odd prime power Q | N+1 together with F− | N−1 proves primality once F−Q reaches N^(2/3), below the earlier N threshold.",
    method:
      "Implement Pocklington witnesses, Lucas N+1 witnesses in R=(Z/NZ)[t]/(t²−Dt+1), and the new N^(2/3) criterion. Test structured N=c·2^n+1, synthetic CRT numbers N≡1 mod F−, N≡−1 mod Q with only F− and Q disclosed, and composites.",
    parameters: {
      structured: "3·2^n+1, 191 to 2210 bits",
      synthetic: "5 CRT pairs with F−,Q ≈ 10^5",
      composites: "270",
    },
    result:
      "All four structured numbers were proven. For the synthetic numbers, a verifier knowing only F− and Q had F−Q ≥ N^(2/3) but F−Q < N in all five cases; all five were proven by the new criterion, which the old one could not apply. No composite produced a certificate.",
    metrics: [
      { label: "Structured proven", value: "4 / 4" },
      { label: "Synthetic pass N^(2/3)", value: "5 / 5" },
      { label: "Synthetic pass N", value: "0 / 5" },
      { label: "Composite false certificates", value: "0 / 270" },
    ],
    runtimeMs: 14610,
    hardware: HW,
    reproducibility: "node scripts/run-research-session-3.mjs · raw: research/session-03/experiments.json",
    interpretation:
      "The threshold improvement is real but modest: N^(2/3) instead of N. It does not change the billion-digit cost model, because the dominant cost is still the exponentiation of length log N. It does sharpen where a combined certificate can be applied.",
    conjectureIds: [],
    status: "Completed",
  },
  {
    id: "E-017",
    title: "Strong Lucas test: validation and Baillie–PSW evidence below 10^6",
    programme: "A",
    hypothesis:
      "A correctly implemented strong Lucas test never rejects a prime, and no composite below 10^6 survives base-2 strong MR plus strong Lucas.",
    method:
      "Implement pair-doubling for U_n, V_n, Q^n with Selfridge parameter selection, validate against an iterative Lucas recurrence, then cross-check against a sieve to 10^6.",
    parameters: { limit: "10^6", bases: "base-2 strong MR plus strong Lucas (Selfridge)" },
    result:
      "The U/V implementation matched the iterative recurrence for n ≤ 30. Zero primes below 10^5 failed the Lucas test. 12 Lucas pseudoprimes occur below 10^5 (5459, 5777, ...). Of 34 base-2 strong pseudoprimes below 10^6 (after the small-prime prefilter), none passed the Lucas stage; there were zero Baillie–PSW survivors. None of the 16 Carmichael numbers below 10^5 passed Lucas.",
    metrics: [
      { label: "Prime false negatives", value: "0" },
      { label: "Lucas pseudoprimes < 10^5", value: "12" },
      { label: "BPSW survivors < 10^6", value: "0" },
      { label: "Carmichael passing Lucas", value: "0 / 16" },
    ],
    runtimeMs: 3473,
    hardware: HW,
    reproducibility: "node scripts/run-research-session-3.mjs · raw: research/session-03/experiments.json",
    interpretation:
      "Bounded evidence for C-A-001, not a proof. The base-2 strong pseudoprime count differs from E-012's 46 because this run keeps the small-prime prefilter (34 survive it); the pure strong count remains 46.",
    conjectureIds: ["C-A-001"],
    status: "Completed",
  },
  {
    id: "E-018",
    title: "Discriminant divisor restrictions and self-character for centered palindromes",
    programme: "B",
    hypothesis:
      "Every prime divisor p of P(a,b,k) satisfies (Δ/p)=1, and applying this with p=P proves extra classes barren.",
    method:
      "For all 90 classes compute Δ=b²−4a², the orbit of 10^k mod 4|Δ|, the Jacobi character at every residue, and validate against small prime factors and actual probable primes.",
    parameters: { classes: "90", modulus: "4|Δ|", factorsChecked: "p ≤ 10000, k ≤ 8" },
    result:
      "The character was −1 or 0 at every k for 14 classes, all already known barren; it added 0 new barren classes. No probable prime violated the character (0 of 23+), and 756 small prime-factor checks had 0 violations.",
    metrics: [
      { label: "Self-character barren", value: "14 / 90" },
      { label: "New beyond session 02", value: "0" },
      { label: "Prime-value violations", value: "0" },
      { label: "Factor checks / violations", value: "756 / 0" },
    ],
    runtimeMs: 205,
    hardware: HW,
    reproducibility: "node scripts/run-research-session-3.mjs · raw: research/session-03/experiments.json",
    interpretation:
      "The quadratic character is a genuine but already-saturated obstruction for this family. It is exact and useful as a sieve, not as a source of new barren classes.",
    conjectureIds: ["C-B-004"],
    status: "Completed",
  },
  {
    id: "E-019",
    title: "Cunningham chains: structure, admissibility and recursive certificates",
    programme: "B",
    hypothesis:
      "Safe-prime chains are a prime-generating structure whose certificates reduce recursively to the previous term, with exact local admissibility conditions.",
    method:
      "Sieve to 10^6, count safe primes and maximal chains, prove the mod-6 residue restriction, compute admissibility fractions for lengths 2–5, and certify the longest chain term by term.",
    parameters: { limit: "10^6", chainLengths: "2–5", q: "3,5,7,11,13" },
    result:
      "4322 safe primes (p>3) below 10^6, 0 residue violations. Maximal chain counts by length: 3486 (2), 359 (3), 33 (4), 3 (5), 1 (6). The longest starts at 89: 89, 179, 359, 719, 1439, 2879, and every term was proven by an N−1 certificate. Admissibility fraction for length 2 is 0.0989.",
    metrics: [
      { label: "Safe primes ≤ 10^6", value: "4322" },
      { label: "Longest chain", value: "6 terms from 89" },
      { label: "Chain certificates", value: "6 / 6 proven" },
      { label: "Length-2 admissibility", value: "0.0989" },
    ],
    runtimeMs: 64,
    hardware: HW,
    reproducibility: "node scripts/run-research-session-3.mjs · raw: research/session-03/experiments.json",
    interpretation:
      "This is the cleanest generate-and-certify structure found: each extension N=2p+1 has N−1 fully factored once p is proven. Infinitude of safe primes is open and is a special case of Schinzel's hypothesis H.",
    conjectureIds: ["C-S-001"],
    status: "Completed",
  },
  {
    id: "E-020",
    title: "Lucas V_n families: exponent theorem and the Lucas–Lehmer identity",
    programme: "B",
    hypothesis:
      "The Lucas V sequence satisfies V_a | V_ab for odd b, so prime terms require prime or power-of-two indices; t=4 recovers Lucas–Lehmer.",
    method:
      "Iterate V_n = tV_{n−1}−V_{n−2} for t=3,5,7,9,11 to n=120, apply MR, check the exponent restriction, and compare V_{2^m}(4) with LL terms.",
    parameters: { t: "3,5,7,9,11", n: "≤ 120" },
    result:
      "No exponent violations. Prime indices: t=3: 0,1,2,4,8; t=5: 0,1,2,16; t=7: 0,1,2,4; t=9: 0,2; t=11: 0,1,4. The identity V_{2^m}(4)=s_m held exactly for m ≤ 6.",
    metrics: [
      { label: "Exponent violations", value: "0" },
      { label: "LL identity", value: "exact for m ≤ 6" },
      { label: "Families tested", value: "5" },
    ],
    runtimeMs: 75,
    hardware: HW,
    reproducibility: "node scripts/run-research-session-3.mjs · raw: research/session-03/experiments.json",
    interpretation:
      "The Mersenne test is the t=4, n=2^m slice of a general Lucas family. The exponent theorem is a genuine structural restriction but leaves infinitude completely open.",
    conjectureIds: ["C-B-009"],
    status: "Completed",
  },
  {
    id: "E-021",
    title: "Divisors in residue classes: an N^(1/3) primality criterion",
    programme: "A",
    hypothesis:
      "If every prime divisor of N lies in one of two classes modulo M and M > N^(1/3), then finding all divisors in those classes decides primality.",
    method:
      "Prove the two-class reduction from PL-P-016, implement an exact divisor-in-class prototype (enumerate the classes up to √N), validate against brute force, and test constructed primes in three regimes: M > N^(2/3), N^(1/2) < M < N^(2/3), and N^(1/3) < M < N^(1/2).",
    parameters: { Fminus: "100003", Q: "100019", regimes: "3", bruteForceCases: "55" },
    result:
      "The prototype matched brute force in 55/55 cases. All three constructed primes were decided prime with valid witnesses; in the two lower regimes the old N^(2/3) criterion cannot apply. Among 8 composites tested, none had both witnesses, so compositeness was already decided by witness failure.",
    metrics: [
      { label: "Brute-force mismatches", value: "0 / 55" },
      { label: "Prime decisions correct", value: "3 / 3" },
      { label: "Cases beyond N^(2/3)", value: "2" },
      { label: "Composites with both witnesses", value: "0 / 8" },
    ],
    runtimeMs: 717,
    hardware: HW,
    reproducibility: "node scripts/run-research-session-3.mjs · raw: research/session-03/experiments.json",
    interpretation:
      "This is a genuine threshold improvement to N^(1/3), conditional on Lenstra's polynomial DRC theorem. The implementation here is an exact prototype, not Lenstra's algorithm: the original paper was located but is a scanned image with no text layer. The criterion is likely known; no novelty is claimed.",
    conjectureIds: [],
    status: "Completed",
  },
  {
    id: "E-022",
    title: "Lucas V_n order theorem and the 4n residue sieve",
    programme: "B",
    hypothesis:
      "A prime V_n(t) must have primitive rank 4n, so V_n mod 4n is necessarily 1 or 4n−1.",
    method:
      "Prove the order structure in F_p or F_{p²}, then apply fast doubling for V_n mod 4n to t = 3,5,7,9,11, restricting indices to primes or powers of 2 and validating against MR for n ≤ 5000.",
    parameters: { t: "3,5,7,9,11", n: "≤ 200000", mrLimit: "n ≤ 5000" },
    result:
      "0 prime violations. Per t, 18001 exponent-admissible indices produced only 23, 19, 19, 20 and 20 residue survivors (about 0.1%); MR prime counts below 5000 were 4, 3, 3, 1, 2.",
    metrics: [
      { label: "Prime violations", value: "0" },
      { label: "Survivor fraction", value: "≈ 0.1%" },
      { label: "Indices per t", value: "18001" },
    ],
    runtimeMs: 95617,
    hardware: HW,
    reproducibility: "node scripts/run-research-session-3.mjs · raw: research/session-03/experiments.json",
    interpretation:
      "The 4n condition is a cheap, exact necessary condition with a very high rejection rate. It is a sieve, not a proof; survivors are candidates only.",
    conjectureIds: ["C-B-009"],
    status: "Completed",
  },
  {
    id: "E-023",
    title: "Lenstra DRC: validation and size benchmarks",
    programme: "A",
    hypothesis:
      "The reconstructed Lenstra algorithm returns exactly the divisors in a residue class for s³>n.",
    method:
      "Compare the Euclidean-recurrence implementation with brute-force factor-pair enumeration: exhaustive triples for n≤250, random cases up to 10 digits, and edge cases. Benchmark prime and known-factor semiprimes at 128–1024 bits.",
    parameters: { exhaustive: "n ≤ 250", random: "500 large + 400 small", benchmarkBits: "128, 256, 512, 1024" },
    result:
      "1,118,433 admissible cases plus 4 edge cases, 0 mismatches. Individual DRC calls at 128–1024 bits took about 0.1–1.5 ms in the Python prototype.",
    metrics: [
      { label: "Validation cases", value: "1,118,433 + 4" },
      { label: "Mismatches", value: "0" },
      { label: "DRC call (128–1024 bits)", value: "≈0.1–1.5 ms" },
    ],
    runtimeMs: 0,
    hardware: "Session 05 package; hardware not recorded",
    reproducibility: "scripts/session-05/run_session_05.py, benchmark_lenstra_drc.py · research/session-05/lenstra-benchmark.json",
    interpretation:
      "The real Lenstra algorithm is now implemented and validated against a brute-force reference. Timings are a Python prototype, not a universal performance claim.",
    conjectureIds: [],
    status: "Completed",
  },
  {
    id: "E-024",
    title: "Lucas power-of-two sequence: gcds and prime-factor residues",
    programme: "B",
    hypothesis:
      "The terms W_m=V_{2^m}(t) are pairwise coprime and every prime factor is ±1 mod 2^{m+2}.",
    method:
      "Iterate the Lucas recurrence for the power-of-two subsequence over several odd t, compute pairwise gcds, factor small terms, and check the residue class of each prime factor.",
    parameters: { family: "W_m(t), t odd ≥3", checks: "gcds and factor residues" },
    result:
      "The package reports pairwise gcd 1 throughout and every tested prime factor in ±1 modulo 2^{m+2}, with at least one factor −1. The residue statement is now proved in PL-P-023.",
    metrics: [
      { label: "Pairwise gcd failures", value: "0 reported" },
      { label: "Residue violations", value: "0 reported" },
    ],
    runtimeMs: 0,
    hardware: "Session 05 package; hardware not recorded",
    reproducibility: "scripts/session-05/lucas_v_power_two.py · research/session-05/lucas-v-power-two.json",
    interpretation:
      "Computational illustration of PL-P-022/023. Pairwise coprimality gives infinitely many distinct prime divisors, not infinitely many prime terms.",
    conjectureIds: ["C-B-009"],
    status: "Completed",
  },
  {
    id: "E-025",
    title: "Automatic 2-power witness and multi-class DRC for Lucas candidates",
    programme: "A",
    hypothesis:
      "z in R_N supplies an automatic order-2^{m+2} witness, and further odd witnesses put every prime factor in a small number of CRT classes.",
    method:
      "Build R_N=(Z/NZ)[z]/(z²−tz+1), verify the exact 2-power order, add odd prime-power witnesses, derive the residue classes, and run DRC on Lucas candidates.",
    parameters: { family: "N=V_{2^m}(t)", classes: "two per same-algebra sign pattern" },
    result:
      "The package reports valid automatic 2-power witnesses for all tested Lucas candidates and DRC decisions in the resulting classes. Same-algebra aggregation reduces the sign choices to two classes rather than four.",
    metrics: [
      { label: "Automatic witness failures", value: "0 reported" },
      { label: "Classes per algebra", value: "2" },
    ],
    runtimeMs: 0,
    hardware: "Session 05 package; hardware not recorded",
    reproducibility: "scripts/session-05/lucas_v_drc_certificates.py · research/session-05/lucas-v-drc-certificates.json",
    interpretation:
      "Illustrates PL-P-024/026. The 2-power modulus alone is below N^(1/3) at large N; the odd part must be certified.",
    conjectureIds: [],
    status: "Completed",
  },
  {
    id: "E-026",
    title: "Pocklington certificates for selected digit families",
    programme: "B",
    hypothesis:
      "Some centered digit-family values admit complete N−1 certificates from small factors.",
    method:
      "For selected values of a·10^{2k}+b·10^k+a, factor N−1 completely and verify Pocklington witnesses for each prime factor.",
    parameters: { examples: "101, 929, 9002009, 90000200009" },
    result: "Four digit-family values were proved prime by complete N−1 Pocklington certificates.",
    metrics: [{ label: "Certificates", value: "4" }],
    runtimeMs: 0,
    hardware: "Session 05 package; hardware not recorded",
    reproducibility: "scripts/session-05/digit_family_certificates.py · research/session-05/digit-family-certificates.json",
    interpretation:
      "Individual certificates only; they do not establish infinitude for a digit family.",
    conjectureIds: ["C-B-004"],
    status: "Completed",
  },
  {
    id: "E-027",
    title: "Five Lucas N+1 same-algebra certificates",
    programme: "A",
    hypothesis:
      "Selected odd factors of N+1, certified in the same norm-one algebra as the automatic 2-power witness, prove Lucas candidates prime.",
    method:
      "Factor N+1, recursively Pocklington-certify selected factors, construct one odd norm-one witness, check exact order conditions, and run DRC or the direct square-root bound.",
    parameters: { cases: "5", largestQ: "129 and 169 bits" },
    result:
      "Five primes proved, including 40-digit/131-bit and 51-digit/170-bit values. The two largest Q values exceed √N+1, so PL-P-027 already proves them directly; DRC returned only {1,N} as well.",
    metrics: [
      { label: "Certificates", value: "5" },
      { label: "Largest digits", value: "51" },
      { label: "Largest bits", value: "170" },
    ],
    runtimeMs: 0,
    hardware: "Session 05 package; hardware not recorded",
    reproducibility: "scripts/session-05/lucas_v_plus1_certificates.py · research/session-05/lucas-v-plus1-certificates.json",
    interpretation:
      "Every displayed factor has a recursive Pocklington proof or a trial-division leaf. The package's verifier checks all order conditions.",
    conjectureIds: [],
    status: "Completed",
  },
  {
    id: "E-028",
    title: "61-bit composite control for product-Q same-algebra DRC",
    programme: "A",
    hypothesis:
      "A composite can satisfy two odd prime-power norm-one order checks in one algebra, yet DRC must still recover its factors.",
    method:
      "Construct N with two Pocklington-proven prime factors, certify Q=10007·10009 in one norm-one algebra, then run two-class DRC.",
    parameters: { N: "61 bits", Q: "10007·10009" },
    result:
      "The composite passed the order conditions and DRC recovered both proper prime factors (1685382423191068177 as reported by the verifier).",
    metrics: [
      { label: "Factors recovered", value: "2" },
      { label: "Order checks", value: "passed" },
    ],
    runtimeMs: 0,
    hardware: "Session 05 package; hardware not recorded",
    reproducibility: "scripts/session-05/norm_one_multiq_composite.py · research/session-05/norm-one-multiq-composite.json",
    interpretation:
      "This exercises the composite branch that session 04 could not: a passing order certificate is not a primality proof until the DRC divisor search is run.",
    conjectureIds: [],
    status: "Completed",
  },
  {
    id: "E-029",
    title: "Lucas primes in the strict Lenstra window, including 121 digits",
    programme: "A",
    hypothesis:
      "Partial N+1 factor selection with N^(1/3)<Q<√N is enough for DRC to prove Lucas candidates prime.",
    method:
      "Select a partial factorization Q of N+1, recursively certify each selected prime power, verify the automatic 2-power and odd norm-one witnesses exactly, then run two-class Lenstra DRC.",
    parameters: { cases: "4", bits: "131, 170, 250, 402", Qbits: "44, 57, 84, 134" },
    result:
      "Four Lucas primes proven, up to V_64(77), a 121-digit / 402-bit prime. For each case Q³>N and Q²<N, so neither N^(2/3) nor the direct square-root bound suffices; DRC is essential.",
    metrics: [
      { label: "Proven primes", value: "4" },
      { label: "Largest", value: "121 digits / 402 bits" },
      { label: "Q/N^(1/3)", value: "just above 1" },
      {
        label: "V_64(77), proven prime",
        value:
          "5379194850889025375225257592421735500099248499736697765386815105183406532850234975945250266288415825354950051985876035327",
      },
    ],
    runtimeMs: 0,
    hardware: "Session 05 package; hardware not recorded",
    reproducibility: "scripts/session-05/lucas_v_drc_partial_certificates.py · research/session-05/lucas-v-drc-partial-certificates.json",
    interpretation:
      "The 121-digit certificate was independently rechecked in Session 06 with separate ring arithmetic: N recomputed as V_64(77), Q bounds verified, exact order conditions verified, and DRC returned {1,N}. The DRC code itself was cross-checked against brute force on fresh random cases. E-032 later surpassed it with a 151-digit prime.",
    conjectureIds: [],
    status: "Completed",
  },
  {
    id: "E-030",
    title: "Projected norm-one witness discovery",
    programme: "A",
    hypothesis:
      "Projecting a random norm-one element into Q_o-torsion finds witnesses far faster than random sampling, without changing the proof conditions.",
    method:
      "Sample g, compute h=g^{(N+1)/Q_o}, then verify h^{Q_o}=1 and every norm-gcd condition exactly.",
    parameters: { cases: "t=17 and t=39", rawTrials: "421 and 660", projectedTrials: "2 and 1" },
    result:
      "With the same deterministic seeds, witness discovery dropped from 421 to 2 trials and from 660 to 1 trial. Projection is only a discovery heuristic; the verifier still checks every exact condition.",
    metrics: [
      { label: "Trial reduction (case 1)", value: "421 → 2" },
      { label: "Trial reduction (case 2)", value: "660 → 1" },
    ],
    runtimeMs: 0,
    hardware: "Session 05 package; hardware not recorded",
    reproducibility: "scripts/session-05/lucas_v_plus1_certificates.py · research/session-05/projected-norm-one-witness-search.json",
    interpretation:
      "For a prime candidate with (D/N)=−1 the norm-one group has order N+1, so projection lands in the required torsion subgroup. It does not weaken the certificate.",
    conjectureIds: [],
    status: "Completed",
  },
  {
    id: "E-031",
    title: "Algebraic factorization of Lucas power-of-two terms",
    programme: "B",
    hypothesis:
      "W_m+1 and W_m−2 factor completely into the smaller terms of the same sequence.",
    method:
      "Prove the telescoping identities from W_{j+1}=W_j²−2 and verify them with exact BigInt arithmetic for eight odd t and m=2..8. For the 402-bit record, measure the digit size of each algebraic piece of N+1.",
    parameters: { t: "3,5,7,11,17,39,77,101", m: "2..8", pairs: "56" },
    result:
      "0 failures. W_m+1 = (t²−1)·∏(W_j−1) and W_m−2 = t²(t²−4)·∏W_j². For the record N=V_64(77), N+1's largest algebraic piece W_5−1 has 61 digits while N has 121: the hard part of N+1 is confined to a √N-sized number.",
    metrics: [
      { label: "Pairs checked", value: "56" },
      { label: "Failures", value: "0" },
      { label: "Record N digits", value: "121" },
      { label: "Largest N+1 piece", value: "61 digits" },
    ],
    runtimeMs: 0,
    hardware: HW,
    reproducibility: "node scripts/session-08/lucas_factorization_identity.mjs · raw: research/session-08/factorization-identity.json",
    interpretation:
      "A structural advantage of the Lucas family: a certificate for W_m does not need to factor a 2^m-sized N+1 from scratch; the hard cofactor is only about √N. It does not prove primality, and the pieces are composite in general.",
    conjectureIds: [],
    status: "Completed",
  },
  {
    id: "E-032",
    title: "A 151-digit proven Lucas prime, W_6(221)",
    programme: "B",
    hypothesis:
      "Because W_m+1 factors into √N-sized pieces (PL-P-029), a Lucas term far beyond 121 digits can be certified from the half-size term.",
    method:
      "Factor the W_j−1 pieces of W_6(221)+1, recursively Pocklington-certify the odd prime factors, build one norm-one element of order Q = 2^8·Qodd in (Z/NZ)[z]/(z²−221z+1), check every exact order condition, and apply the direct square-root bound Q>√N+1 (PL-P-027).",
    parameters: { t: "221", m: "6", Nbits: "499", Qbits: "309", sqrtBits: "250" },
    result:
      "N = 1097833325508467120306914371398262029039788573510149535166282049489777632743273568591124103964210369999191538361881410979781111065136432329052149502719 is prime. Qodd is 301 bits (11 certified odd factors), Q is 309 bits > √N+1, and a single norm-one element of exact order Q was verified. Eleven of twelve odd factors were certified; the 178-bit factor was not needed and was not used.",
    metrics: [
      { label: "Digits", value: "151" },
      { label: "Bits", value: "499" },
      { label: "Q bits / √N bits", value: "309 / 250" },
      { label: "Certified odd factors", value: "11" },
      { label: "Witness trials", value: "1" },
    ],
    runtimeMs: 0,
    hardware: HW,
    reproducibility: "python scripts/session-08/certify_w6_221.py · raw: research/session-08/w6-221-certificate.json",
    interpretation:
      "A new laboratory record (previous: 121 digits, E-029) and the first case where the half-size factorization directly supplied a square-root order bound, so no DRC was needed. The proof is exact but not a formal verification, and the billion-digit target remains far away.",
    conjectureIds: [],
    status: "Completed",
  },
  {
    id: "E-033",
    title: "Cyclotomic interpretation of W_m+1 checked symbolically",
    programme: "B",
    hypothesis:
      "z^(2^m)(W_m+1) equals the cyclotomic quotient and the product ∏Φ_{3·2^j}(z) for every m.",
    method:
      "Exact SymPy Laurent-polynomial arithmetic: compute W_m(z+z^-1), expand z^(2^m)(W_m+1), compare with (z^(3·2^m)−1)/(z^(2^m)−1) and with the cyclotomic product, for m=1..9.",
    parameters: { m: "1..9", tool: "SymPy" },
    result: "All nine cases passed both equalities; no failures.",
    metrics: [
      { label: "Cases", value: "9" },
      { label: "Failures", value: "0" },
    ],
    runtimeMs: 0,
    hardware: HW,
    reproducibility: "python scripts/session-09/cyclotomic_identity.py · raw: research/session-09/cyclotomic-identity.json",
    interpretation:
      "The N+1 factor structure is not a lucky factorization: it is the cyclotomic decomposition of z^(3·2^m)−1. It does not by itself yield new integer prime factors.",
    conjectureIds: [],
    status: "Completed",
  },
];

export const experimentsByProgramme = (id: "A" | "B" | "shared") =>
  experiments.filter((e) => e.programme === id);
