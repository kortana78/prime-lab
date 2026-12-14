import type { Conjecture } from "@/lib/types";

export const conjectures: Conjecture[] = [
  {
    id: "C-A-001",
    title: "Baillie–PSW has no composite counterexample",
    statement:
      "No composite integer passes both the strong Miller–Rabin test to base 2 and a strong Lucas test with Selfridge parameters.",
    programme: "A",
    definitions: [
      "A strong pseudoprime to base a is a composite N with N−1 = 2^s d, d odd, such that a^d ≡ 1 or a^{2^r d} ≡ −1 (mod N) for some r < s.",
      "The Lucas stage uses the Selfridge choice of parameters: P = 1, Q = (1 − D)/4 where D is the first of 5, −7, 9, −11, ... with Jacobi symbol (D/N) = −1.",
      "Baillie–PSW is the combined test, not a proof of primality.",
    ],
    examples: [
      "2047 = 23·89 is the smallest strong pseudoprime to base 2 (E-003); under the conjecture it must be detected by the Lucas stage.",
      "No composite passing both stages is known below the extensively searched bounds reported in the literature.",
    ],
    counterexamples: ["None known."],
    proofAttempts: [
      {
        date: "2026-12-14",
        approach: "Surveyed in the foundations audit; no proof attempt was run in this lab.",
        outcome: "Open. The test is used as a filter, never as a proof.",
      },
    ],
    status: "Computationally supported",
    history: [
      { date: "2026-12-14", note: "Registered from the foundations audit. Not original to PRIME LAB." },
      {
        date: "2026-12-14",
        note: "Base-2 pseudoprime baselines computed: 245 Fermat and 46 strong pseudoprimes below 10^6 (E-012); smallest strong pseudoprimes 2047 and 1373653 (E-003).",
      },
      {
        date: "2026-12-14",
        note: "Strong Lucas stage implemented and validated: 0 prime false negatives below 10^5, and 0 Baillie–PSW survivors below 10^6 (E-017). Still bounded evidence.",
      },
    ],
    origin: "established",
    references: [
      "Baillie, R.; Wagstaff, S. S. (1980). Lucas pseudoprimes. Math. Comp. 35, 1391–1417.",
      "Pomerance, C. (1984). Are there counterexamples to the Baillie–PSW primality test?",
    ],
  },
  {
    id: "C-A-002",
    title: "Adaptive witness selection dominates fixed bases per multiplication",
    statement:
      "For odd N < 2^64, choosing Miller–Rabin bases from the small-prime residue profile of N detects at least as many composites per modular multiplication as the fixed set of the first twelve prime bases.",
    programme: "A",
    definitions: [
      "A witness is a base a that proves N composite by the strong test.",
      "The cost of a base is the number of modular squarings plus multiplications in its exponentiation.",
      "The claim is a statement about a strategy family, not about primality itself.",
    ],
    examples: [
      "The fixed 12-base test and an adaptive test can both be run on the same N; only the detection rate per operation differs.",
    ],
    counterexamples: ["None tested yet; the experiment has not been run."],
    proofAttempts: [
      {
        date: "2026-12-14",
        approach: "Registered as proposal A4-02.",
        outcome: "No data yet. Requires an implementation and a counterexample search.",
      },
    ],
    status: "New",
    history: [{ date: "2026-12-14", note: "Proposed in the Programme A candidate list." }],
    origin: "prime-lab",
    references: ["Jaeschke, G. (1993). On strong pseudoprimes to several bases. Math. Comp. 61, 915–926."],
  },
  {
    id: "C-B-001",
    title: "Infinitely many palindromic primes",
    statement:
      "There are infinitely many primes whose decimal expansion is a palindrome.",
    programme: "B",
    definitions: [
      "A palindrome reads the same forwards and backwards.",
      "Even-length decimal palindromes are divisible by 11 (PL-P-003), so only odd lengths (and 11) can be prime.",
    ],
    examples: [
      "11, 101, 131, 151, 181, 191, 313, 353, ...",
      "Counts to 10 digits (five-base MR, E-004): 1, 15, 93, 668, 5172 for lengths 2, 3, 5, 7, 9.",
    ],
    counterexamples: ["None; even-length composites are explained by 11 and do not refute infinitude."],
    proofAttempts: [
      {
        date: "2026-12-14",
        approach: "Heuristic density after the 11 obstruction; no rigorous attempt.",
        outcome: "Open. The family is sparse and not a polynomial sequence in a single variable.",
      },
    ],
    status: "Under investigation",
    history: [{ date: "2026-12-14", note: "Registered with computed counts to 10 digits." }],
    origin: "established",
    references: ["Palindromic prime counts are tracked in the prime tables; the infinitude question is classical and open."],
  },
  {
    id: "C-B-002",
    title: "Infinitely many primes of the form n²+1",
    statement: "There are infinitely many integers n such that n²+1 is prime.",
    programme: "B",
    definitions: [
      "n²+1 is the norm of n+i in the Gaussian integers.",
      "The value is even for odd n > 1, and divisible by 5 when n ≡ ±2 (mod 5).",
    ],
    examples: [
      "n = 1, 2, 4, 6, 10, 14, 16, 20, 24, 26 give 2, 5, 17, 37, 101, 197, 257, 401, 577, 677.",
      "6656 probable primes for n ≤ 100000 (E-007).",
    ],
    counterexamples: ["None; individual composite values are expected and irrelevant to the infinitude claim."],
    proofAttempts: [
      {
        date: "2026-12-14",
        approach: "Heuristic Bateman–Horn density; no rigorous attempt.",
        outcome: "Open. This is Landau's fourth problem.",
      },
    ],
    status: "Under investigation",
    history: [{ date: "2026-12-14", note: "Registered; count to 10^5 computed." }],
    origin: "established",
    references: [
      "Landau, E. (1912). Gelöste und ungelöste Probleme aus der Theorie der Primzahlverteilung.",
      "Bateman, P. T.; Horn, R. A. (1962). A heuristic asymptotic formula concerning the distribution of prime numbers. Math. Comp. 16, 363–367.",
    ],
  },
  {
    id: "C-B-003",
    title: "Every Fermat number F_n with n ≥ 5 is composite",
    statement: "For every n ≥ 5, F_n = 2^{2^n}+1 is composite.",
    programme: "B",
    definitions: [
      "F_n is a Fermat number.",
      "2^n+1 can be prime only when n is a power of 2 (PL-P-004).",
    ],
    examples: [
      "F_5 = 4294967297 = 641 · 6700417, verified in E-007.",
      "F_0..F_4 = 3, 5, 17, 257, 65537 are prime.",
    ],
    counterexamples: ["None known. A Fermat prime with n ≥ 5 would refute it."],
    proofAttempts: [
      {
        date: "2026-12-14",
        approach: "Verified the classical factor 641 of F_5; no general attempt.",
        outcome: "Open. Many F_n are known composite by explicit factors, but the universal statement is unproven.",
      },
    ],
    status: "Under investigation",
    history: [
      { date: "2026-12-14", note: "Registered; F_5 factorisation verified computationally." },
    ],
    origin: "established",
    references: ["Fermat number factorisations are maintained by the Prime Pages and distributed factoring projects."],
  },
  {
    id: "C-B-004",
    title: "Admissible centered palindrome classes are infinite",
    statement:
      "For every digit pair (a,b) not covered by the proven obstructions of PL-P-014, the number P(a,b,k) = a·10^{2k}+b·10^k+a is prime for infinitely many k.",
    programme: "B",
    definitions: [
      "a ∈ {1,...,9}, b ∈ {0,...,9}, k ≥ 1.",
      "P has 2k+1 digits.",
      "Proven obstructions (PL-P-014): a even or a = 5; 2a+b ≡ 0 (mod 3); the five algebraic factorisations; 7 | gcd(a,b); and the covering system {7,11,13} for (9,4).",
      "These cover 67 of the 90 classes; the conjecture concerns the remaining 23.",
    ],
    examples: [
      "(a,b) = (1,8): 181, 1008001, and 9 probable primes over k ≤ 100 (E-008).",
      "(a,b) = (1,3): 131, 10301, 1003001.",
    ],
    counterexamples: [
      "None known. Zero probable primes in a class over k ≤ 100 is not a counterexample.",
    ],
    proofAttempts: [
      {
        date: "2026-12-14",
        approach: "Heuristic: after the exact obstructions, the density is of order 1/(k log 10); summing over k diverges like log log K.",
        outcome: "No proof. The parameter k enters through the digit positions, not as a polynomial variable.",
      },
    ],
    status: "Computationally supported",
    history: [
      { date: "2026-12-14", note: "Proposed; 90 classes searched to k = 100 with five MR bases." },
      {
        date: "2026-12-14",
        note: "E-014 proved exactly 67 classes barren; the 67 classes with no observed probable prime were exactly those, and 23 classes survive with at least one probable prime. The conjecture is now restricted to the 23.",
      },
      {
        date: "2026-12-14",
        note: "E-018 tested the discriminant character (Δ/P): it added no new barren class and was never violated at an actual probable prime. The surviving classes remain unobstructed by this character.",
      },
    ],
    origin: "prime-lab",
    references: ["Own construction; the heuristic is the standard Bateman–Horn-type model."],
  },
  {
    id: "C-B-005",
    title: "Every smooth-shift Proth family contains infinitely many primes",
    statement: "For every odd positive integer c, there are infinitely many n such that c·2^n+1 is prime.",
    programme: "B",
    definitions: [
      "N = c·2^n+1.",
      "N−1 is fully factored whenever c is factored, so each prime can be certified by the Lucas criterion.",
      "Proth's theorem applies when c < 2^n.",
    ],
    examples: [
      "c = 3: n = 8, 12, 18, 30, ... give proven primes (E-009).",
      "135 proven primes across ten c values with n ≤ 1500.",
    ],
    counterexamples: ["None known; the claim is about infinitude, not about every n."],
    proofAttempts: [
      {
        date: "2026-12-14",
        approach: "Each found member is proven individually by a Lucas certificate.",
        outcome: "For any finite range the claim is decidable per member; the infinitude statement is open (a special case of Bateman–Horn).",
      },
    ],
    status: "Under investigation",
    history: [
      { date: "2026-12-14", note: "135 members proven prime for n ≤ 1500." },
    ],
    origin: "prime-lab",
    references: ["Bateman–Horn heuristic; Proth's theorem (1878)."],
  },
  {
    id: "C-B-006",
    title: "Only finitely many Sylvester terms are prime",
    statement:
      "For the recurrence s_0 = 2, s_{k+1} = s_k² − s_k + 1, only finitely many terms s_k are prime.",
    programme: "B",
    definitions: [
      "The sequence is pairwise coprime: s_k ≡ 1 (mod s_j) for j < k.",
      "Every odd prime divisor p of s_k (k ≥ 2) satisfies p ≡ 1 (mod 6) (PL-P-008).",
    ],
    examples: [
      "s_0..s_3 = 2, 3, 7, 43 are prime.",
      "s_4 = 13·139, s_5 = 3263443, s_6 = 547·607·1033·31051, s_7 = 29881·67003·9119521·6212157481.",
    ],
    counterexamples: ["None known. s_5 is a probable prime."],
    proofAttempts: [
      {
        date: "2026-12-14",
        approach: "Heuristic: terms grow doubly exponentially, so Σ 1/log s_k converges; the expected number of prime terms is finite.",
        outcome: "Heuristic only. No proof that any given large term is composite, and none that the list ends.",
      },
    ],
    status: "New",
    history: [{ date: "2026-12-14", note: "Registered with factorisations of s_0..s_7." }],
    origin: "prime-lab",
    references: ["Sylvester, J. J. (1880). On a theorem concerning prime numbers."],
  },
  {
    id: "C-B-007",
    title: "Infinitely many Mersenne primes",
    statement: "There are infinitely many primes p such that 2^p−1 is prime.",
    programme: "B",
    definitions: [
      "If 2^p−1 is prime, p must be prime.",
      "Lucas–Lehmer decides each candidate deterministically.",
    ],
    examples: [
      "p = 2, 3, 5, 7, 13, 17, 19, 31, 61, 89, 107, 127, 521, 607, 1279 for p ≤ 2000 (E-010).",
    ],
    counterexamples: ["None known."],
    proofAttempts: [
      {
        date: "2026-12-14",
        approach: "Reproduced deterministic tests for p ≤ 2000.",
        outcome: "Open. Computational evidence at any finite bound says nothing about infinitude.",
      },
    ],
    status: "Under investigation",
    history: [{ date: "2026-12-14", note: "15 Mersenne primes reproduced below 2000." }],
    origin: "established",
    references: ["Crandall, R.; Pomerance, C. (2005). Prime Numbers: A Computational Perspective. Springer."],
  },
  {
    id: "C-B-008",
    title: "No covering system for the surviving centered palindrome classes",
    statement:
      "For each of the 23 centered palindrome classes not covered by the obstructions of PL-P-014, there is no finite set S of primes such that every member P(a,b,k) is divisible by some p ∈ S.",
    programme: "B",
    definitions: [
      "A covering system for P(a,b,k) is a finite set of primes S such that for every k ≥ 1 some p ∈ S divides P(a,b,k).",
      "If a covering system exists, the class is provably barren, independently of any primality conjecture.",
    ],
    examples: [
      "For (9,4), S = {7,11,13} is a covering system: 11 covers even k, 7 covers k ≡ 3 mod 6, 13 covers k ≡ 1,5 mod 6 (proved in PL-P-014).",
      "For (1,2), the algebraic factorisation (y+1)² covers the class without a prime covering system.",
    ],
    counterexamples: [
      "None; the search up to primes 2000 and periods L ≤ 360 found no covering system for the survivors.",
    ],
    proofAttempts: [
      {
        date: "2026-12-14",
        approach: "Exhaustive covering check for L ∈ {12,60,120,360} and p ≤ 2000.",
        outcome: "No covering system found for the 23 survivors. This is not a proof of their infinitude.",
      },
    ],
    status: "Under investigation",
    history: [{ date: "2026-12-14", note: "Registered from the E-014 covering search." }],
    origin: "prime-lab",
    references: ["Own construction; covering-systems terminology follows Erdős."],
  },
  {
    id: "C-S-001",
    title: "Infinitely many safe primes",
    statement:
      "There are infinitely many primes p such that 2p+1 is also prime (equivalently, infinitely many Cunningham chains of length 2).",
    programme: "shared",
    definitions: [
      "p is a Sophie Germain prime and 2p+1 is a safe prime.",
      "For p > 3 both primes exist only when p ≡ 5 (mod 6) (proved in the E-019 record).",
      "The local admissibility fraction for q = 3,5,7,11,13 is 0.0989.",
    ],
    examples: [
      "p = 5, 11, 23, 29, 41, 53, 83, 89, ... with 2p+1 prime.",
      "4322 safe primes with p > 3 below 10^6 (E-019); the chain from 89 reaches 2879, all certified.",
    ],
    counterexamples: ["None; the conjecture concerns infinitude and cannot be refuted by a gap."],
    proofAttempts: [
      {
        date: "2026-12-14",
        approach: "Admissibility sieve and recursive N−1 certificates.",
        outcome:
          "Certificates prove individual members (6/6 in the longest chain), but no infinitude proof exists. This is a special case of Schinzel's hypothesis H.",
      },
    ],
    status: "Under investigation",
    history: [{ date: "2026-12-14", note: "Registered from the Cunningham-chain experiment." }],
    origin: "established",
    references: ["Special case of Schinzel (1958), Hypothesis H."],
  },
  {
    id: "C-B-009",
    title: "Infinitely many prime Lucas V terms",
    statement:
      "For every odd t ≥ 3 there are infinitely many n such that V_n(t) = α^n+α^{−n} is prime, where α+α^{−1}=t.",
    programme: "B",
    definitions: [
      "V_0=2, V_1=t, V_n=tV_{n−1}−V_{n−2}.",
      "If V_n is prime and n>1 then n is prime or a power of 2 (PL-P-018).",
    ],
    examples: [
      "t=3: n = 2, 4, 8 give 7, 47, 2207 (probable primes).",
      "t=5: n = 2, 16; t=7: n = 2, 4; t=11: n = 2, 4 (E-020).",
    ],
    counterexamples: ["None known; t=4 has no odd prime terms at all, which is why t is required odd."],
    proofAttempts: [
      {
        date: "2026-12-14",
        approach: "Exponent restriction and computation to n ≤ 120.",
        outcome:
          "The exponent restriction is proved, but it leaves infinitely many candidates and does not provide a density. Open.",
      },
    ],
    status: "New",
    history: [{ date: "2026-12-14", note: "Registered from the V_n family experiment." }],
    origin: "prime-lab",
    references: ["Lucas sequences (Lucas, 1878); no infinitude result is known."],
  },
];

export const conjecturesByProgramme = (id: "A" | "B" | "shared") =>
  conjectures.filter((c) => c.programme === id);
