import type { ProgrammeMeta } from "@/lib/types";

export const programmes: ProgrammeMeta[] = [
  {
    id: "A",
    code: "PROGRAMME A",
    name: "Low-Complexity Primality Testing",
    shortName: "Primality Testing",
    question:
      "Can we develop a fundamentally simpler, more computationally efficient and energy-efficient method for determining whether an arbitrary large integer is prime?",
    objective:
      "Reduce the work needed to establish primality — not the confidence of a guess, but the cost of a proof.",
    stance:
      "A test that says 'probably prime' is not a proof. We treat probable primality, deterministic proof and certificate cost as three different objects, and we never let one masquerade as another.",
    domains: [
      "Primality testing",
      "Computational number theory",
      "Algebraic number theory",
      "Computational complexity",
      "Cryptographic mathematics",
    ],
    objectives: [
      {
        title: "Foundations",
        detail:
          "Separate exact characterisations of primality from practical filters, and define precisely what a certificate must contain.",
      },
      {
        title: "Benchmarking",
        detail:
          "Compare algorithms at equal input size and equal correctness guarantee, counting modular multiplications as well as wall-clock time.",
      },
      {
        title: "Shortcut search",
        detail:
          "Audit alternative characterisations for the possibility of reducing computation rather than merely renaming the test.",
      },
      {
        title: "New algorithms",
        detail:
          "Propose genuinely distinct tests or certificate schemes, each with a correctness analysis and an adversarial counterexample search.",
      },
      {
        title: "Complexity and energy",
        detail:
          "Keep asymptotic complexity, practical runtime, memory and energy consumption separate. No energy claim without measurement.",
      },
      {
        title: "Certificates",
        detail:
          "Study the asymmetry between generating and verifying a proof, including Pocklington, Pratt and elliptic-curve certificates.",
      },
    ],
    approaches: [
      {
        name: "Trial division",
        kind: "Deterministic",
        complexity: "O(√N) divisions = O(2^{b/2}) for b-bit N",
        certificate: "Complete search up to √N; a found factor is a compositeness proof",
        role: "Correctness baseline, unusable beyond small N",
      },
      {
        name: "Fermat test",
        kind: "Probabilistic (deterministic only with extra structure)",
        complexity: "O(k log N) modular multiplications for k bases",
        certificate: "None: a Carmichael number passes every coprime base",
        role: "Historical foundation; illustrates why a necessary condition is not a test",
      },
      {
        name: "Miller–Rabin",
        kind: "Probabilistic; deterministic for bounded ranges or under ERH",
        complexity: "O(k log N · M(N)) bit operations",
        certificate: "A witness is a compositeness proof; a pass is not a primality proof",
        role: "Practical workhorse and standard screening test",
      },
      {
        name: "Solovay–Strassen",
        kind: "Probabilistic",
        complexity: "O(k log N · M(N)), plus Jacobi symbols",
        certificate: "Euler–Jacobi contradiction proves compositeness",
        role: "Theoretical benchmark with a clean 1/2 error bound",
      },
      {
        name: "AKS",
        kind: "Deterministic",
        complexity: "Polynomial in log N, with large degree and constants",
        certificate: "A polynomial congruence certificate",
        role: "Proves PRIMES is in P; not competitive in practice",
      },
      {
        name: "ECPP",
        kind: "Deterministic given curve construction; heuristic expected time",
        complexity: "Heuristic polynomial in log N; no unconditional polynomial bound",
        certificate: "A chain of elliptic curves with certified orders and points",
        role: "Practical proof for large numbers with compact certificates",
      },
      {
        name: "Pocklington / Lucas / Pratt",
        kind: "Deterministic given the factorisation of N−1",
        complexity: "Polynomial verification; generation requires factoring N−1",
        certificate: "Factored part F > √N with witnesses for each prime factor",
        role: "The certificate route, and the bridge to Programme B",
      },
      {
        name: "Specialised tests",
        kind: "Deterministic for narrow families",
        complexity: "Lucas–Lehmer: p−2 squarings for M_p; Proth: one exponentiation",
        certificate: "Lucas–Lehmer residue, Proth witness, Pepin witness",
        role: "Structure buys proof: the clearest link between the programmes",
      },
    ],
    openProblems: [
      {
        title: "Practical deterministic polynomial-time test",
        detail:
          "AKS is polynomial but impractical; ECPP is practical but not unconditionally polynomial. Is there a test with both properties?",
        status: "Open",
      },
      {
        title: "Baillie–PSW",
        detail:
          "No composite is known that passes base-2 strong MR and a strong Lucas test. Is there one?",
        status: "Open",
      },
      {
        title: "Cheap certificate generation",
        detail:
          "Verification of an N−1 certificate is cheap; generating one requires factoring N−1. Can partial factorisations with F > √N be leveraged systematically?",
        status: "Open",
      },
      {
        title: "Unconditional ECPP complexity",
        detail:
          "ECPP's expected runtime rests on heuristics about elliptic curve orders. Can it be made unconditionally polynomial?",
        status: "Open",
      },
      {
        title: "Energy per proven prime",
        detail:
          "There is no standard benchmark for joules per deterministic proof. We define a protocol in note A5 but cannot measure it on this hardware.",
        status: "Methodology",
      },
    ],
    notes: [
      {
        id: "A1",
        title: "Foundations audit: what actually establishes primality?",
        body: [
          "An integer N ≥ 2 is prime when it has no divisor d with 2 ≤ d ≤ √N. This is an exact definition, but it is also an algorithm: trial division decides primality in O(√N) divisions, which is exponential in the bit length b = log2 N. Everything that follows is an attempt to avoid that exhaustive search.",
          "There are many exact characterisations. Wilson: N is prime iff (N−1)! ≡ −1 (mod N). Euler: N is prime iff φ(N) = N−1. The divisor function version: N is prime iff σ(N) = N+1. Group-theoretic: N is prime iff (Z/NZ)× is cyclic of order N−1. These are theorems, but each is computationally at least as hard as factoring or as a huge factorial: evaluating φ or the group structure requires the prime factorisation of N. They tell us what primality is, not how to test it cheaply.",
          "The practical tests are contrapositive. Fermat's little theorem says a^{N−1} ≡ 1 (mod N) for prime N and gcd(a,N)=1. If the congruence fails, N is composite, and the failure is a certificate of compositeness. If it holds, N is a Fermat probable prime to base a. Carmichael numbers pass for every coprime base, so this can never be a proof by itself.",
          "Miller–Rabin strengthens the test using the factorisation N−1 = 2^s d with d odd. A prime must have a^d ≡ 1 or a^{2^r d} ≡ −1 for some r < s. For odd composite N, at most 1/4 of bases are strong liars (Rabin), so k independent bases give error at most 4^{−k}. Solovay–Strassen uses the Euler criterion a^{(N−1)/2} ≡ (a/N) (mod N) and has error at most 1/2. These are filters with quantified error, not proofs.",
          "A primality certificate is a short object that a verifier can check. Pratt's certificate is a chain: N is prime if a has order N−1, which requires the factorisation of N−1 and recursively certified prime factors. Pocklington needs only a factored part F of N−1 with F > √N, plus witnesses. Lucas–Lehmer is the N+1 analogue for Mersenne numbers. ECPP replaces N−1 by the order of a point on an elliptic curve. AKS gives a polynomial congruence certificate. The certificate model is the right abstraction: it separates 'is this number prime?' from 'is this proof short and cheap to check?'.",
          "The dominant cost in every exponentiation-based test is modular multiplication. With schoolbook multiplication the cost per multiplication is O(b²), with Karatsuba O(b^{1.585}), and with FFT-type methods O(b log b log log b). A Miller–Rabin test with k bases uses about k·b squarings and k·b/2 multiplications. Trial division, by contrast, uses up to 2^{b/2} divisions. This is why the exponentiation-based methods win decisively for b beyond a few hundred bits, and why any real improvement must reduce the number of exponentiations, their length, or the cost of the certificate they replace.",
          "Probable primality and proven primality are different states. A probable prime has survived a set of filters; a pseudoprime has survived them while being composite. A proven prime has a checked certificate. For N < 2^64 the strong test to a suitable fixed base set is deterministic, which is a bounded-range theorem, not a general one. Under ERH, Miller's test with O(log² N) bases is deterministic. Neither gives an unconditional practical proof for arbitrary N. Baillie–PSW has no known counterexample and no proof.",
          "The audit's conclusion is narrow and useful: the only characterisation that becomes cheap with extra information is the order/certificate one. If N−1 is fully factored, verification is polynomial. The expensive part is generating that factorisation. Therefore Programme A should not hunt for a magical closed-form predicate; it should attack certificate generation, reuse of exponentiation chains, and structured inputs where N±1 is smooth. That is exactly what Programme B can supply.",
        ],
      },
      {
        id: "A3",
        title: "Shortcut audit: which characterisations could reduce work?",
        body: [
          "We tested each classical characterisation against a simple question: what would it cost to evaluate, and what extra information would make it cheap?",
          "Wilson's theorem requires (N−1)! mod N, which is Θ(N) multiplications even with fast factorial algorithms. It is worse than trial division in the relevant regime and gives no certificate shorter than the computation itself. Verdict: no shortcut.",
          "φ(N) = N−1 and σ(N) = N+1 require the prime factorisation of N. Computing either is at least as hard as factoring, and factoring is not known to be feasible at cryptographic sizes. The same applies to deciding whether (Z/NZ)× is cyclic of order N−1. Verdict: these are reformulations, not tests.",
          "Quadratic-character conditions are more interesting because they are cheap: the Jacobi symbol costs O(log N). But Euler's criterion is only an equivalence for prime moduli. For composite N the Jacobi symbol can agree with the power residue, which is exactly the Solovay–Strassen false positive. Verdict: cheap necessary conditions, no sufficiency.",
          "Order-based conditions are the exception. If the full factorisation of N−1 is known, finding a with order exactly N−1 proves primality (Lucas). If a factored part F > √N is known, Pocklington proves it. Verification costs a handful of exponentiations, while generation costs the factorisation. This is a genuine asymmetry: the prover does the expensive work once, the verifier checks cheaply. Verdict: the only direction where a mathematical shortcut changes the cost profile.",
          "That redirects the programme. A faster test for arbitrary N would need a way to obtain a certificate without factoring N−1 (ECPP is one such route) or a proof that a cheap filter is complete (Baillie–PSW would be one). Both are open. In the meantime, structured N with smooth N±1 are the natural laboratory, which is why the two programmes are independent but not isolated.",
        ],
      },
      {
        id: "A5",
        title: "Energy measurement methodology (and what this machine cannot measure)",
        body: [
          "Asymptotic complexity, wall-clock time, memory and energy are four different claims. This note defines what would be needed to make the fourth one honestly.",
          "A valid energy comparison fixes the hardware, the CPU frequency governor, the number of active cores and the input distribution. It measures package energy (RAPL on Linux, powermetrics on macOS, or an external wall meter) at fine granularity, repeats at least 30 times per configuration, and reports the median with a bootstrap confidence interval. It compares algorithms at equal correctness: a probabilistic test with error 4^{−k} is not equal to a deterministic proof with the same runtime. It also reports the energy of the whole task, including certificate verification, not just the hot loop.",
          "Operation counts are the hardware-independent proxy we can report here: exact numbers of modular squarings and multiplications. They are reproducible on any machine. Wall-clock times are reported with the hardware string, but they are not portable.",
          "This Windows host exposes no CPU package-energy counter, and no external meter is attached. Therefore this laboratory makes no energy claim at all. The energy column of every comparison is explicitly empty rather than estimated from runtime. The protocol above is the deliverable; the measurement is future work on suitable hardware.",
          "The distinction matters for the project's ambition. An energy improvement is not implied by an asymptotic improvement, and a constant-factor reduction in modular multiplications may or may not survive the memory hierarchy. We will not advertise either without data.",
        ],
      },
      {
        id: "A6",
        title: "Certificate cost: an exact model and a limitation",
        body: [
          "A certificate turns primality into an object that can be checked. For N−1 certificates the verifier needs, for each prime q dividing the factored part F, a witness a with a^{N−1} ≡ 1 and gcd(a^{(N−1)/q}−1, N) = 1. This costs one exponentiation modulo N per q (plus one shared base search). For N+1 certificates the same is done in the ring R = (Z/NZ)[t]/(t²−Dt+1) with a norm-one element h. Both are polynomial-time checks.",
          "How many bases must be tried? If N is prime and N−1 = ∏ q^{e_q}, the unit group is cyclic of order N−1, and exactly φ(N−1) elements have order N−1. Hence the witness density is φ(N−1)/(N−1) = ∏(1−1/q), and the expected number of trials is ∏ q/(q−1) (PL-P-013). For N = c·2^n+1 with small c this is at most a small constant. But if N−1 is a primorial, the expected trials grow like e^γ log log N. Fully factoring N−1 is therefore not sufficient for a cheap witness search: the number of distinct prime factors matters.",
          "The combined criterion deserves a precise statement. If F⁻ | N−1 and F⁺ | N+1 are certified orders, then for every prime p | N we get F⁻ | p−1 and F⁺ | p²−1, hence lcm(F⁻,F⁺) | p²−1. If the lcm exceeds N, then p > √N for every prime divisor, so N is prime (PL-P-012). This is a valid theorem, proved and implemented.",
          "It is also a disappointment, and we record it as such: lcm(F⁻,F⁺) > N forces max(F⁻,F⁺) > √N. If F⁻ > √N, Pocklington already proves primality; if F⁺ > √N, the N+1 argument itself gives p ≥ F⁺−1. The combined criterion adds no asymptotic power and at most a boundary case. The exact unresolved step is a sharper use of p±1: the p²−1 bound throws away the information that F⁺ divides one of p−1, p+1, not merely their product. The classical Brillhart–Lehmer–Selfridge theory exploits this; deriving it rigorously is a future task (A9).",
          "Experiment E-013 confirms the practical picture. For N = c·2^n±1, where one of N−1, N+1 is fully factored by construction, 15 of 15 probable primes were certified, with 0 false certificates among 40 composites. For random 128-bit primes with trial division to 10^5, lcm(F⁻,F⁺)/N was below 0.001 in all eight cases. The arithmetic is cheap; the information about N±1 is what is missing.",
          "The conclusion for the billion-digit ambition is the same one reached in B6: smooth-shift structure makes a proof verifiable, but it does not make the search cheap. A cheaper certificate would have to reduce the exponentiation length or the number of required exponentiations, not merely the constant in the verifier.",
        ],
      },
      {
        id: "A7",
        title: "The N^(2/3) certificate: derivation, scope and limit",
        body: [
          "Session 02 proved that if F− | N−1 and F+ | N+1 are certified orders, then lcm(F−,F+) > N implies N prime, but also that this is dominated by the single-side tests. The natural next question was whether the p²−1 bound can be sharpened. It can, when F+ is an odd prime power Q.",
          "The sharper proof is as follows (PL-P-016). For any prime p | N, the witnesses give F− | p−1 and Q | ord_p(h). The norm-one group modulo p has order p−1 (split), 2p (ramified) or p+1 (inert), so Q | p²−1; since Q is an odd prime power, p ≡ ±1 mod Q. If N were a prime power p^e, then p^e ≡ −1 mod Q forces p ≡ −1 and e odd; for e ≥ 3 we get F−Q ≤ p²−1 < N^(2/3), and e = 2 is impossible. Otherwise choose a prime factor r ≡ −1 mod Q and set s = N/r. Then s ≡ 1 mod F− and mod Q, so s ≡ 1 mod M = F−Q and s ≥ M+1. Hence r < N/M, while F− ≤ r−1 and Q ≤ r+1 give M ≤ r²−1. Combining, M³ < N². Therefore M ≥ N^(2/3) forces N prime.",
          "The threshold moved from N to N^(2/3), a genuine improvement of the elementary method. It did not move to N^(1/2): the argument uses only M ≤ r² and r < N/M, and these are consistent with M near N^(1/2). A further improvement needs a new constraint linking r, s and the two order conditions. That is registered as task A11.",
          "The scope is also narrower than the session-02 criterion: Q must be an odd prime power for the step p ≡ ±1 mod Q. If N+1 has several prime powers, one chooses the largest. If only a general composite F+ is known, the old N threshold still applies.",
          "E-016 tests the difference directly. For five CRT-constructed primes N ≡ 1 mod F−, N ≡ −1 mod Q, a verifier who is told only F− and Q has M ≥ N^(2/3) but M < N; all five were proven by the new criterion, which the old one cannot apply. All four structured N = 3·2^n+1 up to 2210 bits were proven, and none of 270 composites produced a certificate.",
          "What this changes for the long-term objective is small but real: combined certificates can now be applied when each side is only partially factored, as long as the product is large enough. What it does not change is the per-candidate exponentiation cost. The billion-digit bottleneck is not the threshold; it is the length of the exponentiation chain.",
        ],
      },
      {
        id: "A8",
        title: "Residue classes: from N^(2/3) to N^(1/3)",
        body: [
          "The witnesses of PL-P-016 place every prime divisor p of N in one of exactly two classes modulo M = F−Q: p ≡ 1 mod F− and p ≡ ±1 mod Q. Since Q is an odd prime power, the two classes are r+ = 1 and the CRT solution r− ≡ 1 mod F−, r− ≡ −1 mod Q. Both are units modulo M.",
          "This turns primality into a divisor search. If M > N^(1/3), Lenstra's divisors-in-residue-classes theorem applies: all divisors of N in a class r mod M can be found in polynomial time. For a prime N the classes contain only 1 and N; for a composite N the least prime factor is a proper divisor in one class. Hence the two searches decide primality (PL-P-019).",
          "E-021 tests an exact prototype of the search on constructed primes in three regimes. In the first, M > N^(2/3), the old criterion also applies. In the second, N^(1/2) < M < N^(2/3), and in the third N^(1/3) < M < N^(1/2), only the residue-class criterion applies; both were decided correctly with valid witnesses. The prototype matched brute force in 55/55 checks.",
          "The Session 04 prototype was not Lenstra's algorithm. It enumerated the two classes up to √N, which is O(√N/M) ≤ O(M^(1/2)) in the applicable regime. The original paper was retrieved but is a scanned image without a text layer, and no OCR was available. The criterion is therefore proved conditional on Lenstra's theorem, and the implementation is labelled a prototype (task A12).",
          "A correction from the same audit: in the ramified case the norm-one group modulo p has order 2p, not p (the elements ±1+uε). Since Q is odd, Q | 2p would force Q | p, impossible when Q | N+1 and p | N. So Q | p²−1 still follows, and PL-P-016 stands with the corrected group order. The explicit statement in the proof record was updated.",
        ],
      },
      {
        id: "A9",
        title: "From N^(1/3) to a 402-bit verified certificate",
        body: [
          "With the real DRC in place, the Session 05 package (research/session-05/, scripts/session-05/) extended the certificate machinery: multi-factor norm-one orders in one algebra, composite controls that pass the order tests, and large Lucas certificates. The Session 04 prototype note above is historical; A12 is now complete.",
          "The same-algebra rule (PL-P-024) is the structural refinement. If pairwise-coprime prime powers q^e | N+1 are certified by norm-one elements in the same quadratic algebra, their product K divides one local group order. Since 8 | K excludes the ramified order 2p, the local order is p−1 or p+1 and every prime divisor lies in just two classes, ±1 mod K.",
          "Two composite controls keep the logic honest. N = 9,979,390,346,943,826,638,007 satisfies both the scalar N−1 and norm-one N+1 order conditions for F=100003, Q=100019; DRC then returns {1, p+} and {p−, N}, with p+=60013200343 and p−=166286588449. A 61-bit composite passes two odd prime-power checks in one algebra (E-028). A passing order test is not a primality proof until the divisor search is run.",
          "E-029 selected partial N+1 factors with N^(1/3) < Q < √N, where neither the N^(2/3) criterion nor the direct square-root bound suffices, and proved four primes at 131, 170, 250 and 402 bits. The largest is V_64(77), 121 digits, Q of 134 bits. In Session 06 the certificate was rechecked with separate ring arithmetic: N recomputed, Q rebuilt from its selected factors, the bounds and exact orders verified, and DRC returning {1,N}. The DRC code was cross-checked against brute force on 619 fresh cases with no mismatch.",
        ],
      },
    ],
  },
  {
    id: "B",
    code: "PROGRAMME B",
    name: "Structural Prime Generation",
    shortName: "Prime Generation",
    question:
      "Can we discover mathematical structures, numerical representations, formulas or infinite families that guarantee the production of prime numbers?",
    objective:
      "Find structure strong enough that primality follows from the structure itself, rather than from a search that happens to succeed.",
    stance:
      "A finite computation can refute a universal claim but can never establish it. Every family carries an explicit status: prime for every parameter, prime for infinitely many, prime for some, probable prime, or composite. These are different claims and are never merged.",
    domains: [
      "Prime number theory",
      "Structural prime generation",
      "Modular arithmetic",
      "Algebra",
      "Positional representations",
      "Mathematical proof",
    ],
    objectives: [
      {
        title: "Structure inventory",
        detail:
          "Enumerate digit, algebraic, exponential and recurrence structures, with precise definitions and parameter domains.",
      },
      {
        title: "Obstruction sieve",
        detail:
          "For every family, determine the primes that divide entire residue classes, and remove those classes before searching.",
      },
      {
        title: "Polynomial families",
        detail:
          "Understand why n²+n+41 works for 40 values, where it fails, and which parts are theorems versus heuristics.",
      },
      {
        title: "New families",
        detail:
          "Propose families that are not renamed classics, and search for counterexamples before attempting a proof.",
      },
      {
        title: "Infinitude versus universality",
        detail:
          "Never conflate 'every member is prime', 'infinitely many members are prime' and 'some member is prime'.",
      },
      {
        title: "Billion-digit pathway",
        detail:
          "Model the arithmetic cost of a 10^9-digit proven prime and separate mathematical feasibility from EFF award eligibility.",
      },
    ],
    approaches: [
      {
        name: "Palindromic numbers",
        kind: "Digit structure",
        complexity: "Even lengths forced composite by 11; odd lengths heuristic density",
        certificate: "None in general; MR only",
        role: "Clean example of an exact obstruction",
      },
      {
        name: "Repdigits and repunits",
        kind: "Digit structure",
        complexity: "d·R_n composite for d>1; R_n requires prime n",
        certificate: "Repunit certificates only in special cases",
        role: "Shows how a family can be eliminated or reduced by elementary algebra",
      },
      {
        name: "Polynomial families",
        kind: "Algebraic",
        complexity: "Prime divisors infinite (Schur); prime values conjectural (Bunyakovsky)",
        certificate: "None; individual values need separate proofs",
        role: "The central gap between provable and heuristic",
      },
      {
        name: "Exponential families",
        kind: "Exponential",
        complexity: "2^n−1: Lucas–Lehmer deterministic; 2^n+1: only n a power of 2",
        certificate: "Lucas–Lehmer, Proth, Pepin",
        role: "Structure plus a specialised theorem gives actual proofs",
      },
      {
        name: "Smooth-shift families",
        kind: "Algebraic / exponential",
        complexity: "N = c·2^n+1 has fully factored N−1",
        certificate: "Lucas/Pocklington, Proth when c < 2^n",
        role: "The main constructive bridge to Programme A",
      },
      {
        name: "Recurrence sequences",
        kind: "Recurrence",
        complexity: "Pairwise coprimality gives infinitely many prime divisors, not prime terms",
        certificate: "None in general",
        role: "Distinguish a prime-producing process from prime values",
      },
      {
        name: "Cyclotomic / Aurifeuillean",
        kind: "Algebraic",
        complexity: "Algebraic factorisations can force compositeness",
        certificate: "Sometimes a complete factorisation",
        role: "Structure as an obstruction, not only as a promise",
      },
      {
        name: "Digit-pattern families",
        kind: "Positional",
        complexity: "Modular sieves over the exponent; heuristic density after screening",
        certificate: "None; MR only unless N±1 is smooth",
        role: "The search space for genuinely new constructions",
      },
    ],
    openProblems: [
      {
        title: "Infinitely many primes n²+1",
        detail: "Landau's fourth problem. No proof, no counterexample.",
        status: "Open",
      },
      {
        title: "Infinitely many palindromic primes",
        detail: "Heuristically yes; the even-length obstruction is the only exact one known.",
        status: "Open",
      },
      {
        title: "Infinitely many Mersenne primes",
        detail: "Open. Lucas–Lehmer proves individual cases but says nothing about infinitude.",
        status: "Open",
      },
      {
        title: "A family proven prime for all parameters",
        detail:
          "Impossible for nonconstant polynomials. Is there any infinite family with a non-trivial parameter and a universal primality proof?",
        status: "Open",
      },
      {
        title: "Billion-digit proven prime",
        detail:
          "Computationally conceivable only with enormous distributed resources; EFF rules require a deterministic proof and a published paper.",
        status: "Open",
      },
    ],
    notes: [
      {
        id: "B1",
        title: "Numerical structure exploration: what survives elementary obstructions?",
        body: [
          "We classified candidate structures by the representation they use: decimal digits, binary digits, polynomial values, exponential values, cyclotomic values and recurrences. For each, the first question is not 'is it prime?' but 'can it ever be prime?'",
          "Palindromes. A decimal palindrome of even length L has digits d_j = d_{L−1−j}. Since 10 ≡ −1 (mod 11), the value is congruent to the alternating digit sum. For even L the paired digits have opposite parity, so the sum cancels: 11 divides the number. The only possible even-length prime palindrome is 11 itself. Our enumeration to 10 digits found exactly zero even-length palindromic primes beyond 11 (E-004), and the counts for odd lengths were 15, 93, 668 and 5172 for 3, 5, 7 and 9 digits.",
          "Repdigits. d·R_n with R_n = (10^n−1)/9 is divisible by d, and exceeds d for n ≥ 2. Hence it is composite for every d ≥ 2. Only d = 1, the repunits, can produce primes. This is a proof, not a pattern (PL-P-006 gives the repunit exponent condition).",
          "Repunits. If R_n is prime then n is prime, because R_a divides R_{ab}. The converse is false. Searching prime exponents to 1000 reproduced the probable primes R_2 = 11, R_19, R_23 and R_317 (E-005). These are probable, not proven, at this lab; the classical proofs for the smaller ones use N−1 or N+1 certificates.",
          "Fixed leading and trailing digits. The last digit of a prime above 5 lies in {1,3,7,9}; the digit sum must not be divisible by 3. These are necessary conditions, not structure. A family with fixed prefix and suffix is best treated as a polynomial in 10^k for a varying middle block, and screened modulo small primes using the period of 10 modulo p.",
          "The general lesson: a representation is useful when it turns the primality question into an algebraic one. Digit symmetry alone gives obstructions (11, 3, 2, 5) but no guarantee. Algebraic families with known factorisations of N±1 do give guarantees of provability, though not of primality. That is the distinction the programme must keep sharp.",
        ],
      },
      {
        id: "B2",
        title: "Modular obstruction analysis: the sieve before the search",
        body: [
          "For a family N(t) and a small prime p, the set of t with p | N(t) is often a union of residue classes. For digit families, 10^k mod p is periodic with period dividing ord_p(10); for polynomial families, it is the set of roots mod p. Computing these classes is cheap and eliminates most candidates before any exponentiation.",
          "Examples with exact proofs. A decimal number with digit sum s is divisible by 3 iff 3 | s. An even-length palindrome is divisible by 11. A number ending in an even digit or 5 is composite. For P(a,b,k) = a·10^{2k}+b·10^k+a, the digit sum is 2a+b, and 10^k ≡ (−1)^k (mod 11), so 11 | P iff 2a+b ≡ 0 (mod 11) for even k or 2a−b ≡ 0 for odd k. In E-008, all classes with 2a+b ≡ 0 (mod 3) had zero probable primes, as forced.",
          "For polynomial families, p | f(n) has at most deg f roots mod p unless f vanishes identically. Thus n²+1 is even for odd n and divisible by 5 for n ≡ ±2 (mod 5); n²+n+41 is divisible by 41 exactly when n ≡ 0 or 40 (mod 41). These classes reduce the search but do not eliminate the family.",
          "For exponential families c·2^n+1, the residue of N mod p depends on n mod ord_p(2). This gives a periodic sieve in n. It explains why observed prime counts are higher than the naive 1/ln N density: the family avoids several small primes automatically.",
          "The obstruction table is recorded per family in the experiments and conjectures. The rule is simple: never run a primality test on a candidate that a proven congruence already kills, and never mistake the absence of an obstruction for evidence of primality.",
        ],
      },
      {
        id: "B3",
        title: "Polynomial prime families: the long run of n²+n+41 and its limits",
        body: [
          "Euler's polynomial f(n) = n²+n+41 is prime for n = 0..39, and f(40) = 41², f(41) = 41·43. This is not luck alone. Writing 4f(n) = (2n+1)² + 163, the discriminant is −163, and Q(√−163) has class number one. Rabinowitsch's theorem states that n²+n+p is prime for n = 0..p−2 exactly when Q(√(1−4p)) has class number one. The Heegner number 163 is the largest of the nine class-number-one imaginary quadratic fields, which is why the run is so long. It is still finite.",
          "No nonconstant integer polynomial is prime for every integer n (PL-P-002). The proof is elementary: if p divides f(n0), then p divides f(n0 + kp) for every k, and for large k the value is larger than p and therefore composite. Long runs are compatible with this; universal runs are not.",
          "For n²+1, the situation is different. It is Landau's fourth problem whether infinitely many values are prime. The obstruction analysis is exact: n odd gives an even value > 2, and n ≡ ±2 (mod 5) gives a value divisible by 5. Our count to 10^5 was 6656 probable primes (E-007), consistent with the Bateman–Horn heuristic but not evidence of infinitude.",
          "For 2^n+1, algebra is decisive: if n has an odd factor m > 1, write n = ab with b odd; then 2^n+1 = (2^a)^b+1 is divisible by 2^a+1. Hence n must be a power of 2. The resulting Fermat numbers F_k = 2^{2^k}+1 begin 3, 5, 17, 257, 65537, and then F_5 = 4294967297 = 641 · 6700417. Only five Fermat primes are known, and it is unknown whether there are finitely many.",
          "The general conjectures are Bunyakovsky (irreducible f with no fixed prime divisor takes infinitely many prime values), Schinzel's hypothesis H for tuples, and the Bateman–Horn asymptotic formula. All are open. We use them as heuristics with explicit labels, never as results.",
        ],
      },
      {
        id: "B4",
        title: "Candidate families: definitions, evidence and honest statuses",
        body: [
          "Five families are registered. For each, the record contains a definition, a parameter domain, examples, a computational record, a counterexample search, a conjecture, a proof strategy and a status. None is proven to be prime for all parameters; several are proven composite for entire classes.",
          "F1, centered palindromic triples: P(a,b,k) = a·10^{2k}+b·10^k+a. Exact obstructions come from 3 and 11. In E-008, over k = 1..100, the best digit class produced 9 probable primes and 67 of 90 classes produced none. The class (1,8) is the current leader. Status: probable primes only; no proof of infinitude.",
          "F2, smooth-shift Proth numbers: N = c·2^n+1 with c small and fully factored. This family is special because N−1 is fully factored, so every probable prime can be certified by the Lucas criterion. E-009 found and proved 135 primes for ten values of c and n ≤ 1500. This is not a formula that guarantees primes; it is a family in which every found prime is cheap to prove. Status: individual members proven; infinitude conjectural.",
          "F3, cyclotomic / Aurifeuillean values: Φ_m(x) evaluated at special x often factors algebraically. For example x⁴+4y⁴ = (x²−2xy+2y²)(x²+2xy+2y²), so the family is composite except for tiny cases. Status: obstruction results; the irreducible cofactors are the only interesting objects.",
          "F4, Sylvester-type recurrence: s_{k+1} = s_k²−s_k+1. Terms are pairwise coprime, so the sequence produces infinitely many distinct prime divisors. Every odd prime divisor p of s_k (k ≥ 2) is 1 mod 6 (PL-P-008). The terms themselves are rarely prime. Status: proved divisor structure, open term-primality.",
          "F5, prefix–suffix digit families: numbers with prescribed leading and trailing blocks and a variable middle. These are best analysed as N = A·10^k + M·10^r + B. The mod-3 and mod-11 conditions are computable exactly; primality evidence is MR-only. Status: exploratory, no conjecture strong enough to state yet.",
          "The ranking is by mathematical content, not by the size of the numbers: F2 has proofs for its members, F1 has the cleanest new parameterised structure, F4 has the cleanest theorem about prime divisors, and F3 is mostly an obstruction machine.",
        ],
      },
      {
        id: "B5",
        title: "Infinite prime generation: what is proven and what is not",
        body: [
          "There are four distinct claims that are often conflated: (i) every member of a family is prime; (ii) infinitely many members are prime; (iii) some member is prime; (iv) a member is a probable prime. Only (i)–(iii) are mathematical statements, and (iv) is a computational state.",
          "For nonconstant integer polynomials, (i) is impossible (PL-P-002). Infinitude of prime divisors is a theorem (Schur): a nonconstant polynomial takes values with infinitely many distinct prime divisors. Infinitude of prime values is Bunyakovsky's conjecture and is open even for n²+1.",
          "For linear polynomials an+b with gcd(a,b)=1, Dirichlet's theorem proves (ii). This is the strongest known infinitude result for a natural family of polynomial values. Green–Tao proves arbitrarily long arithmetic progressions of primes, but not that a fixed progression is all prime.",
          "For exponential families, 2^n−1 is prime only for prime n, and each candidate is decidable by Lucas–Lehmer. Whether infinitely many are prime is open. For 2^n+1, only powers of 2 are possible, and whether infinitely many Fermat numbers are prime is open (five are known). For c·2^n+1 with fixed c, infinitude is a special case of Bateman–Horn, open.",
          "For digit families, even-length palindromes are eliminated, but odd-length palindromic primes are only conjectured infinite. Repunit primes are conjectured infinite but unproven. No closed-form family in this laboratory has a proof of infinitely many prime members. The one family with proven individual primes is the smooth-shift family, because the proof is per member, not from the family structure alone. There is, however, a trivial recursive construction with infinitely many proven prime terms: a_1 = 2 and a_n the least prime factor of a_1···a_{n−1}+1 (PL-P-015). It proves that infinite prime generation is easy when no control on size or form is required.",
          "The honest summary is that structure currently buys certificates, not infinitude. A proof of infinitude would require a new idea about the distribution of primes in a sparse sequence, which is far beyond the reach of this programme's initial tools.",
        ],
      },
      {
        id: "B6",
        title: "Billion-digit construction: a cost model, not a claim",
        body: [
          "Target: a proven prime P ≥ 10^{999999999}. The EFF rules require a deterministic proof for a specific integer, a peer-reviewed published paper, and full disclosure; probable primes are explicitly ineligible. No construction in this laboratory qualifies, and none is claimed.",
          "Let b = log2 P ≈ 3.32·10^9 bits. A Lucas–Lehmer or Proth-style test performs about b squarings modulo a b-bit number. With FFT multiplication, one squaring costs on the order of b log b word operations, up to a constant. The total is on the order of b² log b ≈ 3.5·10^20 word operations per candidate, before constants. At 10^10 word operations per second per core, that is about 1.1·10^10 core-seconds, or roughly 350 core-years for a single candidate.",
          "That estimate is deliberately rough, but the conclusion is robust to constants: one candidate is a supercomputer-scale computation, and a prime must be found among many candidates. Sieving removes most candidates cheaply, but the survivor density is still governed by 1/ln P ≈ 4·10^{−10} before admissibility corrections. Even with deep sieving, the expected number of full tests is enormous.",
          "Both routes in the project brief converge on the same bottleneck. Route 1 (a cheaper test) would have to reduce the b squarings, not the constant factor. Route 2 (a prime-producing construction) would need to guarantee primality from structure, which no known family does at unbounded size. The Mersenne and Proth families are the closest existing examples: they make the proof cheap to verify, but they do not make the search cheap.",
          "For calibration, the largest known primes are in the tens of millions of digits, and EFF's 100-million-digit and billion-digit prizes remain unawarded according to its rules page. Going from 10^8 to 10^9 digits multiplies the per-candidate work by roughly a hundred, and requires many candidates. This is why the billion-digit objective is a long-term constraint on the research, not an experiment that can be run now.",
          "The only honest pathway is: find a structural theorem that makes a huge prime certifiable without a full exponentiation chain, or accept a massive distributed computation. The first is a mathematical problem; the second is an engineering and resource problem. We keep them separate.",
        ],
      },
      {
        id: "B7",
        title: "Fixed divisors, covering systems and an exact classification",
        body: [
          "For a digit family N_k = A(10^k), a prime p divides every member exactly when A vanishes on the cyclic subgroup H_p = ⟨10⟩ of (Z/pZ)^×. This gives an exact fixed-divisor criterion (PL-P-011). For A(y) = a y²+b y+a the criterion is sharp: every fixed divisor lies in {2,3,5} ∪ {primes dividing gcd(a,b)}. Indeed p = 2 or 5 comes from the last digit a, p = 3 from the digit sum 2a+b (since 10 ≡ 1 mod 3), and any other fixed p must divide the content gcd(a,b) or have |H_p| ≤ deg A = 2, which forces p ≤ 3.",
          "Algebraic factorisation is a second exact source. The discriminant of a y²+b y+a is b²−4a². When it is a square, the quadratic factors over Z. Among the 90 digit pairs this happens exactly five times: b = 2a gives a(y+1)² for a = 1,2,3,4, and (a,b) = (2,5) gives (2y+1)(y+2).",
          "A third source is a covering system: a finite set of primes such that every k is killed by one of them, even though no single prime kills all k. The search found exactly one nontrivial case, (a,b) = (9,4). There, 11 divides P for even k (because 2a+b = 22), 13 divides P for k ≡ 1, 5 mod 6, and 7 divides P for k ≡ 3 mod 6. Since every odd k is 1, 3 or 5 mod 6, {7,11,13} covers all k. This is a complete proof, not evidence.",
          "The exact outcome (E-014): 67 of the 90 classes are proven barren, and exactly the same 67 had no probable prime for k ≤ 100. There were no contradictions. The remaining 23 classes each have at least one probable prime. The proof sources are: last digit 2 or 5 (50 classes), 3 (32), algebraic factorisation (5), the factor 7 at (7,0), and the covering system at (9,4); these overlap.",
          "What remains unproven: whether any of the 23 surviving classes contains infinitely many primes (C-B-004). A bounded covering search cannot rule out a covering system with larger primes or periods (C-B-008). And no digit family can be prime for all large k: for any nonconstant A, a prime divisor p of A(10^{k0}) recurs with period ord_p(10), so A(10^k) is composite infinitely often (PL-P-010). The dream of a CLASS I digit family with an infinite parameter is therefore impossible, not merely unachieved.",
        ],
      },
      {
        id: "B8",
        title: "What infinite prime generation can and cannot mean",
        body: [
          "Four claims must be separated: every member prime (CLASS I), infinitely many members prime (CLASS II), some member prime (CLASS III), and observed probable primes (CLASS IV). A refuted family is CLASS V. The classification is not decorative; most confusion in the subject comes from sliding between these.",
          "CLASS II is trivially nonempty. The Euclid–Mullin sequence a_n = least prime factor of a_1···a_{n−1}+1 is provably infinite and all its terms are prime (PL-P-015). We computed its first 14 terms (E-015). This proves that 'generate infinitely many primes' is easy if no control is imposed. It also shows why the interesting question is not existence but structure: the terms have no closed form, no predictable size and no cheap certificate.",
          "Nonconstructive prime-representing formulas exist (Mills, Wright): there are real constants A such that floor(A^{3^n}) is prime for every n. These are existence theorems whose constants are defined using the primes themselves. They are not generation methods and give no insight into primality.",
          "For structured families the proven infinitude results are sparse: Dirichlet for linear polynomials, and trivial recurrences. For degree ≥ 2 polynomials, exponential families and digit families, infinitude is open (Bunyakovsky, Landau, Mersenne, Fermat, palindromes). CLASS I is impossible for nonconstant polynomials (PL-P-002) and for nonconstant digit families (PL-P-010). The realistic target is CLASS II with a certificate per member.",
          "What would count as a breakthrough: a proven CLASS II family with a closed form, plus a deterministic certificate for each member that is cheaper than searching for it. No such family is known. The smooth-shift families achieve the certificate half (E-009, E-013), not the infinitude half.",
        ],
      },
      {
        id: "B9",
        title: "Divisor characters, covering systems and two recurrence families",
        body: [
          "For P(y) = a y²+b y+a and Δ = b²−4a², any odd prime p ∤ 2aΔ dividing P(10^k) satisfies (Δ/p)=1, because (2a·10^k+b)² ≡ Δ (mod p) (PL-P-017). This is a classic quadratic-residue restriction, now recorded per class. In E-018, 756 small prime factors were checked and none violated it. Applying the same character to the value itself, (Δ/P)=−1 proves P composite. Fourteen classes had character −1 at every k, but all were already known barren; no new class was proved barren and no actual probable prime violated the character.",
          "The obstruction picture for centered palindromes is therefore: 67 classes proven barren by last-digit, mod-3, algebraic factorisation, a common factor 7, or the {7,11,13} covering system; 23 survive; the quadratic character adds no new exclusion. Whether the 23 contain infinitely many primes is C-B-004, still open.",
          "Cunningham chains give the cleanest generate-and-certify structure. A safe prime is N = 2p+1 with p prime. Then N−1 = 2p is fully factored as soon as p is proven, so a Pocklington witness proves N. The residue restriction p ≡ 5 mod 6 (for p > 3) is elementary: p ≡ 1 mod 6 makes 2p+1 divisible by 3. E-019 found 4322 safe primes below 10^6, maximal chain counts 3486, 359, 33, 3, 1 for lengths 2..6, and certified the six terms of the chain 89 → 179 → 359 → 719 → 1439 → 2879 recursively. The admissibility fraction for length 2 is 0.0989; infinitude is C-S-001, a case of Schinzel's hypothesis H.",
          "Lucas V sequences are the second family: V_0=2, V_1=t, V_n=tV_{n−1}−V_{n−2}. For odd b, V_a | V_ab, so a prime V_n with n>1 forces n prime or a power of 2 (PL-P-018). E-020 confirmed this for t = 3,5,7,9,11 up to n=120 with no violations. For t=4 the subsequence V_{2^m} is exactly the Lucas–Lehmer sequence, which makes the Mersenne test a special case. The theorem is a genuine exponent restriction, but it says nothing about how many prime terms exist; C-B-009 records that open question.",
          "The shared lesson is that structural theorems buy restrictions and certificates, not infinitude. The two families with the most structure (Cunningham chains and V_{2^m}) are exactly the ones tied to deterministic primality proofs, and exactly the ones where the remaining question is a deep distribution problem.",
        ],
      },
      {
        id: "B10",
        title: "Lucas V sequences: exact order structure and a 4n sieve",
        body: [
          "Let p be an odd prime not dividing D = t²−4, and p | V_n(t). With α a root of X²−tX+1 and d = ord_p(α), the root lies in F_p when (D/p)=1 and in F_{p²} otherwise, so d | p−ε with ε=(D/p). Moreover V_n ≡ 0 gives α^{2n} = −1, hence d | 4n and d ∤ 2n. Writing 4n = dm forces m odd, so d = 4a with a | n and n/a odd (PL-P-020).",
          "If V_n itself is prime, then a = n: otherwise V_a would be a proper divisor of V_n, since V_a | V_n for odd n/a. Hence a prime V_n has primitive rank 4n and satisfies V_n ≡ ε mod 4n. The norm identity V_n² − D U_n² = 4 gives D ≡ −4 U_n^{−2} mod V_n, so ε = (−1/V_n). The condition becomes simply: V_n mod 4n is 1 or 4n−1.",
          "This is a cheap exact filter: fast doubling computes V_n mod 4n in O(log n) operations. E-022 applied it to t = 3,5,7,9,11 up to n = 200000, after the exponent theorem restricts n to primes or powers of 2. Of 18001 admissible indices per t, only 19–23 survived (about 0.1%). No prime V_n tested up to n = 5000 violated the condition.",
          "The filter is necessary, not sufficient. It does not prove infinitude (C-B-009), and survivors are candidates only. The order argument is classical Lucas/Carmichael theory; the explicit 4n formulation is this lab's, with no priority claimed.",
        ],
      },
      {
        id: "B11",
        title: "Lucas power-of-two terms: exact order and factor-count limits",
        body: [
          "For W_m(t)=V_{2^m}(t), t≥3 odd, every prime factor p of W_m with p∤2(t²−4) has ord_p(α)=2^{m+2} exactly, so it is a primitive divisor and p ≡ ±1 mod 2^{m+2} (PL-P-023). The order cannot be a smaller power of two: α^{2^{m+1}}=−1 and α^{2^{m+2}}=1.",
          "Because the order is exact, every such prime factor is at least 2^{m+2}−1. Hence W_m has at most log(W_m)/log(2^{m+2}−1) prime factors (PL-P-028). For m=6 and t=77 this is a bound in the dozens, not a proof of compositeness or primality.",
          "Pairwise coprimality (PL-P-022) gives infinitely many distinct prime divisors across m. It does not give infinitely many prime terms, and no such claim is made.",
          "The residue restriction is also a search filter: it rejects almost every m-index candidate for a prime term, but leaves infinitely many survivors and provides no density or infinitude result (C-B-009).",
        ],
      },
      {
        id: "B12",
        title: "The Lucas family factors its own N+1",
        body: [
          "The doubling identity W_{m+1}=W_m²−2 telescopes. It gives W_m+1=(t²−1)∏_{j=1}^{m−1}(W_j−1) and W_m−2=t²(t²−4)∏_{j=1}^{m−2}W_j² (PL-P-029). Both were checked exactly for 56 parameter pairs.",
          "The first identity is the one that matters for certificates. The largest factor is W_{m−1}−1, and W_{m−1}²=W_m+2, so it is just below √N. Every prime factor of N+1 is therefore at most √N, and the hard part of an N+1 certificate is a number of half the bit length, not N+1 itself.",
          "This explains the 402-bit certificate: the selected Q came from factors spread across the W_j−1, and the unfactored remainder lives in the √N-sized term. It also suggests a scaling route: factor the half-size term instead of the full N+1. Whether that suffices at 1,000 or 10,000 digits is a separate question, and no claim is made beyond the identity.",
          "It is an elementary telescoping result and no priority is claimed. It is a structural advantage of the family, not an infinitude theorem. In Session 08 the identity led to W_6(221), a 151-digit proven prime (E-032), because the odd part of N+1 could be certified from its half-size pieces.",
        ],
      },
    ],
  },
];

export const programmeById = (id: "A" | "B") => programmes.find((p) => p.id === id)!;
