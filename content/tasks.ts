import type { Task } from "@/lib/types";

export const tasks: Task[] = [
  {
    id: "A1",
    programme: "A",
    title: "Mathematical foundations audit",
    question: "What information is actually necessary to establish that an integer is prime?",
    description:
      "Audit the definitions, certificates and complexity bounds underlying primality testing. Separate exact characterisations of primality from practical tests, and separate probable primality from proof.",
    priority: "P0",
    dependencies: [],
    deliverable:
      "Foundations report: exact characterisations, certificate models, dominant costs, known bounds, unresolved questions.",
    status: "Done",
    findings:
      "Every practical test is a compositeness filter plus, for proof, a certificate. Exact characterisations (Wilson, φ(n)=n−1, cyclicity of (Z/nZ)×) are all at least as expensive as factoring. The only route to cheap proofs is a short certificate: factored n−1 (Pocklington/Pratt), factored n+1 (Lucas–Lehmer), or an elliptic-curve order certificate (ECPP).",
    nextSteps:
      "Turn the certificate observation into a cost model and test whether structured n±1 families make proof verification cheaper than MR-based search.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "A2",
    programme: "A",
    title: "Existing algorithm benchmarking",
    question: "How do the classical tests compare at equal input sizes and equal correctness guarantees?",
    description:
      "Implement trial division, Fermat, Miller–Rabin and Solovay–Strassen over BigInt. Count modular multiplications and exponentiations, measure wall-clock time, and cross-check correctness against exhaustive trial division.",
    priority: "P0",
    dependencies: ["A1"],
    deliverable: "Benchmark suite with reproducible parameters, hardware record and raw counts.",
    status: "Done",
    findings:
      "At 64-bit inputs trial division (all primes below 10^6) took ~132 ms versus ~1.1 ms for 12-base Miller-Rabin; at 32-bit it was ~6.6 ms versus ~0.29 ms. Miller-Rabin, Solovay–Strassen and Fermat cost the same order of modular multiplications at equal base counts. Correctness cross-check over n < 100,000 found zero disagreements with trial division for MR and SS; Fermat was fooled by 29341 and 46657, both Carmichael. See experiments E-001 to E-004 and E-012.",
    nextSteps:
      "Extend to 256–2048-bit inputs and to certificate verification (Pocklington, ECPP-style) where the cost profile changes.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "A3",
    programme: "A",
    title: "Search for mathematical shortcuts",
    question: "Can a different characterisation of primality reduce the computation required?",
    description:
      "Survey congruence, order, algebraic, group-theoretic and divisor-based characterisations. For each, identify what it would cost to evaluate and whether it can be turned into a cheaper test or certificate.",
    priority: "P0",
    dependencies: ["A1"],
    deliverable: "Shortcut audit with explicit cost verdicts and the certificate direction isolated.",
    status: "Done",
    findings:
      "Wilson's theorem costs Θ(n) multiplications; φ(n)=n−1 and cyclicity of the unit group require factoring n; divisor identities require factoring n. The only characterisation that is cheap when given extra structure is the order/certificate one: if a large part of N−1 or N+1 is factored, verification is polynomial. We derived an exact combined N−1/N+1 criterion (PL-P-012) and proved it is dominated by the single-side criteria: L > N forces one side > √N. So the naive combination is not an improvement; a sharper p±1 argument (as in Brillhart–Lehmer–Selfridge) is required.",
    nextSteps:
      "Quantify certificate verification versus generation; investigate partial-factorisation certificates with F > √n.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "A4",
    programme: "A",
    title: "New algorithm proposals",
    question: "Which genuinely distinct test or certificate designs survive first analysis?",
    description:
      "Register candidate approaches with principle, algorithm, correctness status, counterexample search, complexity and comparison. Do not promote an approach without a proof or an explicit open gap.",
    priority: "P1",
    dependencies: ["A2", "A3"],
    deliverable: "Five candidate records, each with an adversarial analysis and an honest status.",
    status: "In progress",
    findings:
      "Five proposals registered: batched witness testing; adaptive base selection with a Lucas complement (Baillie–PSW direction); Pratt-chain compression; Aurifeuillean/cyclotomic family tests; CM-curve certificate construction. None is proven to improve the asymptotic state of the art. The batched and certificate-compression directions have the lowest mathematical risk.",
    nextSteps:
      "Prototype batched multi-exponentiation; measure exact modular multiplication counts against sequential MR.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "A5",
    programme: "A",
    title: "Complexity and energy analysis",
    question: "Can energy claims be made as rigorously as time claims?",
    description:
      "Distinguish asymptotic complexity, practical runtime, memory and energy. Define a measurement protocol that could support an energy claim, and record what this environment cannot measure.",
    priority: "P1",
    dependencies: ["A2"],
    deliverable: "Energy measurement methodology plus an explicit list of unavailable measurements.",
    status: "Done",
    findings:
      "Operation counts are a hardware-independent proxy; wall-clock time is measured. This Windows host exposes no CPU package-energy counter, so no energy claim is made. A valid protocol requires an external meter or RAPL, fixed frequency governor, identical input distribution, ≥30 repeats, and comparison at equal correctness (probabilistic error versus deterministic proof).",
    nextSteps:
      "Run the same suite on a Linux host with RAPL to obtain joules per proven primality, not merely joules per probable prime.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "A6",
    programme: "A",
    title: "Certificate verification cost study",
    question: "How much cheaper is verifying a primality certificate than generating one?",
    description:
      "Implement Pocklington/Pratt-style verification and count modular multiplications. Compare against repeated MR at equal confidence, and against the cost of factoring n−1.",
    priority: "P1",
    dependencies: ["A3", "A4"],
    deliverable: "Verification microbenchmark and a written comparison of generation versus verification.",
    status: "Done",
    findings:
      "Implemented Pocklington and Lucas N+1 witnesses, and the combined criterion. E-013 certified 15/15 structured primes (N = c·2^n±1) and produced 0 false certificates on 40 composites. For random 128-bit primes with trial division to 10^5, lcm(F−,F+)/N < 0.001 in all cases: the arithmetic is cheap, but the information is missing. Witness density for a fully factored N−1 is exactly φ(N−1)/(N−1) (PL-P-013), so structured N with few factors in N−1 are the cheap cases.",
    nextSteps:
      "Implement ECM/Pollard rho to extract larger factors from random N±1, and try to derive a BLS-style combination that genuinely improves on the single-side tests.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "A7",
    programme: "A",
    title: "Batched modular exponentiation experiment",
    question: "Does batching MR bases reduce total modular multiplications in practice?",
    description:
      "Compare k independent modular exponentiations with a shared addition-chain or product-tree approach over the same modulus.",
    priority: "P2",
    dependencies: ["A2"],
    deliverable: "Reproducible operation-count comparison and a clear verdict.",
    status: "Open",
    findings: "Not started. Proposal A4-01 predicts only a constant-factor gain.",
    nextSteps: "Implement fixed-window multi-exponentiation and count multiplications for k=1..16 bases.",
    agent: "Unassigned",
    updated: "2026-12-14",
  },
  {
    id: "A8",
    programme: "A",
    title: "Baillie–PSW counterexample search",
    question: "Is there a composite that passes base-2 strong MR and a strong Lucas test?",
    description:
      "No counterexample is known. Search structured composite families and record the search space covered. Any claim of security based on Baillie–PSW remains conjectural.",
    priority: "P2",
    dependencies: ["A2"],
    deliverable: "Search record with covered ranges and explicit non-conclusion.",
    status: "Open",
    findings: "Not started. This is a counterexample search, not a proof direction.",
    nextSteps: "Implement strong Lucas test and search Carmichael-like constructions first.",
    agent: "Unassigned",
    updated: "2026-12-14",
  },
  {
    id: "B1",
    programme: "B",
    title: "Numerical structure exploration",
    question: "Which digit and representation structures survive elementary divisibility obstructions?",
    description:
      "Enumerate palindromes, repdigits, repunits, fixed-prefix/suffix patterns and algebraic representations. Count primes, record obstructions, and generate testable families.",
    priority: "P0",
    dependencies: [],
    deliverable: "Exploration report with counts, obstruction lemmas and candidate families.",
    status: "Done",
    findings:
      "Even-length decimal palindromes are all divisible by 11 (proved). Repdigits d·R_n are composite for every d>1 (proved), and repunit primes require prime n (proved). Probable-prime counts by length up to 10 digits: 1 (2 digits), 15, 93, 668, 5172 for 3,5,7,9 digits, and 0 for every even length > 2 (E-004). Repunit probable primes at n = 2, 19, 23, 317 were reproduced by search up to 1000 (E-005).",
    nextSteps:
      "Push palindrome counts to length 12; screen fixed-prefix families with modular sieves before primality testing.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "B2",
    programme: "B",
    title: "Modular obstruction analysis",
    question: "Which candidate families are automatically composite for entire residue classes?",
    description:
      "For each family, compute the set of small primes dividing members, using ord_p(10) for digit families and roots modulo p for polynomial families. Derive admissible parameter classes.",
    priority: "P0",
    dependencies: ["B1"],
    deliverable: "Obstruction table per family and a sieve that removes forced composites.",
    status: "Done",
    findings:
      "Mod 11 kills even-length palindromes; mod 2 and 5 kill last digits outside {1,3,7,9}; mod 3 kills digit sums divisible by 3. For centered palindromes a·10^{2k}+b·10^k+a the digit sum is 2a+b, so 2a+b ≡ 0 (mod 3) is automatically composite, and 11 divides exactly when 2a+b ≡ 0 (even k) or 2a−b ≡ 0 (odd k). All such classes had zero primes in E-008. Polynomial families have root classes modulo every small prime; n²+1 is even for odd n and divisible by 5 when n ≡ ±2 (mod 5).",
    nextSteps: "Compute the exact obstruction density for each family and compare with observed prime density.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "B3",
    programme: "B",
    title: "Polynomial prime families",
    question: "Why do some polynomials produce long prime runs, and what can be proven?",
    description:
      "Investigate n²+n+41, n²+1 and 2^n+1. Prove the impossibility of a nonconstant polynomial being prime for every integer, record known heuristics, and separate the proven from the conjectural.",
    priority: "P0",
    dependencies: ["B2"],
    deliverable: "Report with proofs, data and the Bateman–Horn heuristic comparison.",
    status: "Done",
    findings:
      "n²+n+41 is prime for 0 ≤ n ≤ 39 and composite at n=40 and 41; the long run is tied to the class number one field Q(√−163), a heuristic explanation, not a guarantee. No nonconstant integer polynomial is prime for all n (proved). n²+1 infinitude is Landau's problem, open. 2^n+1 can be prime only when n is a power of 2; F_5 is composite via 641.",
    nextSteps: "Compare actual counts for n²+n+41 and n²+1 against Bateman–Horn over a larger range.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "B4",
    programme: "B",
    title: "Discover new families",
    question: "Which new structured families deserve a counterexample search?",
    description:
      "Combine digit arrangements, algebraic identities, exponential constructions and modular restrictions. For each candidate give a definition, domain, examples, computation, counterexample search, conjecture, proof strategy and status.",
    priority: "P0",
    dependencies: ["B1", "B2"],
    deliverable: "Five candidate family records with honest statuses.",
    status: "Done",
    findings:
      "Five candidates registered: centered palindromic triples; smooth-shift Proth families; cyclotomic/Aurifeuillean values; the Sylvester coprime recurrence; and prefix–suffix digit families. E-014 proved exactly 67 of the 90 centered-palindrome classes barren (algebraic factors, fixed divisors 2/3/5/7, and a {7,11,13} covering system for (9,4)); the other 23 have probable primes. No candidate is proven to be prime for all parameters. E-009 proved 135 Proth-type primes individually.",
    nextSteps:
      "Try to prove infinitude for one surviving centered class, and search for covering systems beyond p = 2000.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "B5",
    programme: "B",
    title: "Infinite prime generation",
    question: "Which families can be proven to contain infinitely many primes?",
    description:
      "Separate 'every member is prime', 'infinitely many members are prime' and 'some member is prime'. Collect the proven cases (Euclid, Dirichlet, Schur) and the open ones (Bunyakovsky, Landau, Mersenne, Fibonacci).",
    priority: "P1",
    dependencies: ["B3"],
    deliverable: "Status map of proven versus conjectural infinitude results.",
    status: "Done",
    findings:
      "For nonconstant integer polynomials, only the infinitude of prime divisors is proven (Schur), not of prime values (Bunyakovsky open). For linear polynomials Dirichlet proves infinitude in coprime classes. For exponential families, infinitude of Mersenne primes and of Fermat primes are both open; only five Fermat primes are known. No closed-form family in this lab has a proof of infinitely many prime members. The only proven infinite prime construction is the trivial recursive Euclid process (PL-P-015, E-015), which has no closed form or size control.",
    nextSteps: "Try to prove conditional infinitude results under admissible heuristics, clearly labelled.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "B6",
    programme: "B",
    title: "Billion-digit construction pathway",
    question: "What would it actually take to certify a prime with 10^9 decimal digits?",
    description:
      "Model the two routes: a cheaper test applied to a huge candidate, or a structured family with a deterministic certificate. Estimate the arithmetic cost and check the EFF award requirements separately.",
    priority: "P1",
    dependencies: ["A3", "B5"],
    deliverable: "Feasibility model with explicit assumptions and an award-requirements checklist.",
    status: "In progress",
    findings:
      "The dominant fact is that proof cost is driven by exponentiation chains of length ~ log2 N ≈ 3.3·10^9 squarings at 10^9 digits. Structured n±1 families (Proth, Mersenne) make the certificate cheap to verify but do not reduce the per-candidate test cost. No construction in this lab is proven to produce a billion-digit prime.",
    nextSteps: "Derive a precise operation-count model and compare against published GIMPS-scale throughput.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "B7",
    programme: "B",
    title: "Centered palindrome deeper search",
    question: "Do all admissible (a,b) classes keep producing primes as length grows?",
    description:
      "Extend E-009 to k ≤ 300 and fit a Bateman–Horn-style heuristic to the observed counts. A single admissible class with no prime over a long range is itself informative.",
    priority: "P2",
    dependencies: ["B4"],
    deliverable: "Extended counts and a per-class comparison with the heuristic.",
    status: "Done",
    findings:
      "Superseded by a stronger structural result: E-014 classified all 90 classes, proving 67 barren and finding probable primes in the other 23, instead of merely extending counts to k ≤ 300. The Bateman–Horn comparison was not carried out.",
    nextSteps: "If needed, extend the 23 surviving classes to k ≤ 300 to test the heuristic density.",
    agent: "Unassigned",
    updated: "2026-12-14",
  },
  {
    id: "B8",
    programme: "B",
    title: "Sylvester sequence factorisation",
    question: "Are all prime divisors of the Sylvester terms ≡ 1 (mod 6)?",
    description:
      "The recurrence s_{k+1}=s_k²−s_k+1 has discriminant −3, so every odd prime divisor p satisfies (−3/p)=1. Factor early terms and verify the residue restriction computationally.",
    priority: "P2",
    dependencies: ["B4"],
    deliverable: "Proof of the residue restriction plus factorisations of early terms.",
    status: "Done",
    findings:
      "The residue restriction is proved as a lemma (p ≡ 1 mod 6 for odd p | s_k, k ≥ 2; PL-P-008). E-011 factored s_0..s_7: 2; 3; 7; 43; 13·139; 3263443; 547·607·1033·31051; 29881·67003·9119521·6212157481. Every odd prime factor is 1 mod 6.",
    nextSteps: "Factor s_8 and beyond with ECM, which is beyond this session's CPU budget.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "S1",
    programme: "shared",
    title: "Cross-programme certificate strategy",
    question: "Can structured prime families supply cheap certificates for Programme A?",
    description:
      "Join the two programmes: families with smooth n−1 or n+1 turn a primality proof into a short certificate. Investigate Proth and Mersenne numbers as the canonical examples and look for families with even better factorisation structure.",
    priority: "P0",
    dependencies: ["A3", "B4"],
    deliverable: "Joint note and a candidate list ranked by certificate cost.",
    status: "Done",
    findings:
      "For N = k·2^n + 1 with k fully factored, N−1 is fully factored, so a Pocklington/Proth certificate exists whenever a witness is found; Proth's theorem applies when k < 2^n. For N = 2^n − 1, N+1 is a power of two and Lucas–Lehmer gives a deterministic test. E-013 certified 15/15 structured primes this way. The combined N−1/N+1 criterion was improved from L > N (PL-P-012) to F−Q ≥ N^(2/3) for an odd prime power Q (PL-P-016), and E-016 demonstrated it on numbers where the old threshold fails. Cunningham chains are the recursive prototype: N−1 = 2p with p already proven (E-019).",
    nextSteps: "Seek families where both N−1 and N+1 have several known prime powers, so that Q can be chosen large without fully factoring either side.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "S2",
    programme: "shared",
    title: "Formal verification of small lemmas",
    question: "Which of our elementary proofs can be checked in a proof assistant?",
    description:
      "Select short lemmas (divisibility of palindromes by 11, polynomial non-primality, 641 | F_5) and write informal proofs that are ready for Lean formalisation. Do not claim formal verification unless it has been run.",
    priority: "P2",
    dependencies: ["B1"],
    deliverable: "Lean-ready lemma statements; formal status recorded honestly.",
    status: "Done",
    findings:
      "Lean 4.15 is installed but Mathlib is not. A core-only file (research/formal/PrimeLab.lean) was written and compiled successfully: it defines primality, proves that a proper divisor is a compositeness certificate, derives the conditional repdigit result, checks 33 is not prime, and proves 11 | 1001a+110b for four-digit palindromes. No Mathlib theorem was used or claimed.",
    nextSteps: "Install Lean 4 + Mathlib and formalise the general palindrome theorem and the Proth/Pocklington criteria.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "S3",
    programme: "shared",
    title: "EFF award requirements review",
    question: "What exactly must be true to claim a cooperative computing award?",
    description:
      "Read the current EFF rules and record the requirements. Keep this separate from mathematical feasibility: qualifying is a legal and procedural question as well as a mathematical one.",
    priority: "P2",
    dependencies: ["B6"],
    deliverable: "Requirements checklist with the official source.",
    status: "Done",
    findings:
      "Award claims require a proven prime (not a probable prime), an official announcement, publication of the full decimal expansion, and compliance with EFF's claim procedure and eligibility rules. The mathematical work is necessary but not sufficient. Source: EFF Cooperative Computing Awards.",
    nextSteps: "Re-read the rules at claim time; they can change.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "S4",
    programme: "shared",
    title: "Record schema and export",
    question: "Can every research record be exported without loss?",
    description:
      "Define typed records for tasks, conjectures, experiments, proofs and library entries, and expose JSON and Markdown exports.",
    priority: "P1",
    dependencies: [],
    deliverable: "Typed schema plus /api/export endpoints.",
    status: "Done",
    findings:
      "All five record types are typed and exportable as JSON or Markdown from a single endpoint.",
    nextSteps: "Add a citation export (BibTeX) for the library.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "A9",
    programme: "A",
    title: "Sharper N−1/N+1 combination",
    question: "Can the p²−1 bound be replaced by an argument that genuinely uses p±1 together?",
    description:
      "The combined criterion L > N is dominated by single-side tests. Study the Brillhart–Lehmer–Selfridge approach and derive an exact theorem with a threshold below N.",
    priority: "P1",
    dependencies: ["A6", "S1"],
    deliverable: "A proved combined criterion or a rigorous impossibility result.",
    status: "Done",
    findings:
      "Proved a stronger criterion: if F− | N−1 and Q=q^e | N+1 is an odd prime power with certified witnesses, then F−Q ≥ N^(2/3) implies N is prime (PL-P-016). The proof uses that each prime factor is ±1 mod Q, that one factor is −1 and the cofactor is 1 mod F−Q, and derives M³ < N². E-016: 5/5 synthetic numbers with M ≥ N^(2/3) but M < N were proven; 0/270 composites were falsely certified.",
    nextSteps:
      "Determine whether N^(2/3) is optimal for this method; reaching N^(1/2) needs a new constraint on the two factors (A11).",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "A11",
    programme: "A",
    title: "Optimality of the N^(2/3) certificate threshold",
    question: "Can the combined certificate be pushed below N^(2/3), or is the p²−1 method exhausted?",
    description:
      "The proof of PL-P-016 uses M ≤ r² and r < N/M. Investigate whether the factor structure (r ≡ −1 mod Q, r ≡ 1 mod F−, s ≡ 1 mod M) yields any further constraint that would lower the threshold.",
    priority: "P2",
    dependencies: ["A9"],
    deliverable: "A sharper bound, or a rigorous argument that this method cannot improve.",
    status: "Done",
    findings:
      "The threshold drops to N^(1/3) if one may solve the divisor-in-residue-classes problem for s = M > N^(1/3) (PL-P-019). The two classes contain every prime factor, so the smallest factor of a composite is found, while a prime returns only 1 and N. Lenstra (1984) proves DRC polynomial for s > N^(1/3). The exact prototype in E-021 decided three constructed primes across all regimes, including two where N^(2/3) fails. The remaining limit is the faithful implementation of Lenstra's algorithm.",
    nextSteps: "Implement Lenstra's polynomial DRC (A12) and re-run at 128–512 bits.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "A12",
    programme: "A",
    title: "Faithful implementation of Lenstra's DRC",
    question: "Can the divisor-in-residue-classes task be implemented in polynomial time?",
    description:
      "The 1984 paper is a scanned image without a text layer here. Reconstruct the algorithm from the theorem statement and secondary sources, or obtain a text version, then replace the O(√N/M) prototype.",
    priority: "P1",
    dependencies: ["A11"],
    deliverable: "Polynomial-time DRC implementation with tests against brute force.",
    status: "Done",
    findings:
      "The actual Lenstra Section 1 Algorithm (1.2) was reconstructed in the Session 05 package: Euclidean recurrence, bounded c search, quadratic reconstruction and the terminal index. Validated against brute force on 1,118,433 admissible cases plus 4 edge cases with 0 mismatches; benchmarked at 128–1024 bits (≈0.1–1.5 ms per call). Implemented at scripts/session-05/lenstra_drc.py.",
    nextSteps: "Package DRC outputs as compact independently verifiable certificates and benchmark at larger sizes.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "A10",
    programme: "A",
    title: "ECPP-lite implementation",
    question: "Can a small elliptic-curve certificate verifier be built and benchmarked?",
    description:
      "Implement point arithmetic and order verification for ECPP certificates on small numbers, then compare verification cost with N−1 certificates.",
    priority: "P1",
    dependencies: ["A6"],
    deliverable: "Working verifier and a cost comparison.",
    status: "Open",
    findings: "Not started. Requires curve construction and order certification, a larger implementation than this session's N±1 work.",
    nextSteps: "Use CM curves with small discriminant to avoid a full point-counting implementation.",
    agent: "Unassigned",
    updated: "2026-12-14",
  },
  {
    id: "B9",
    programme: "B",
    title: "Infinitude for one surviving centered class",
    question: "Can any of the 23 surviving classes be proven to contain infinitely many primes?",
    description:
      "Attack the simplest surviving class, (1,8) or (1,3), with algebraic and analytic number theory. A full proof would solve a case of a sparse digit family, likely as hard as standard open problems, but a conditional or partial result may be possible.",
    priority: "P1",
    dependencies: ["B4"],
    deliverable: "A conditional theorem or a rigorous explanation of the obstruction.",
    status: "Open",
    findings:
      "The values are not a polynomial sequence in k, so Bunyakovsky does not apply. The Bateman–Horn heuristic predicts infinitude, but there is no known method. E-018 proved every prime divisor p satisfies (Δ/p)=1, and E-020 showed the related Lucas V family has a prime-or-power-of-2 index restriction; neither yields an infinitude proof.",
    nextSteps: "Investigate whether the sequence contains a polynomial subsequence, or a divisor structure that forces a contradiction.",
    agent: "Unassigned",
    updated: "2026-12-14",
  },
  {
    id: "B10",
    programme: "B",
    title: "Covering systems beyond the search bound",
    question: "Does any surviving class have a covering system with larger primes or periods?",
    description:
      "Extend the covering search to primes up to 10^5 and L up to 2520, with an exact cover solver rather than a greedy one.",
    priority: "P2",
    dependencies: ["B4"],
    deliverable: "Extended search record, positive or negative.",
    status: "Open",
    findings:
      "The current search (p ≤ 2000, L ≤ 360) found exactly one nontrivial covering system, for (9,4). A covering system for any of the 23 surviving classes would prove that class barren and hence would show a probable prime found there is a pseudoprime; the search is therefore also a (very unlikely) Baillie–PSW-style counterexample search.",
    nextSteps: "Implement an exact-cover search with pruning over the kill sets.",
    agent: "Unassigned",
    updated: "2026-12-14",
  },
  {
    id: "B11",
    programme: "B",
    title: "Lucas W_m prime-factor structure",
    question: "Can the exact order 2^(m+2) of prime factors of W_m be turned into stronger factor-count or size restrictions?",
    description:
      "Every prime factor of W_m has exact order 2^(m+2), so it is at least 2^(m+2)−1. Derive consequences for the number of prime factors, primitive divisors and relations between W_m and W_{m+1}.",
    priority: "P2",
    dependencies: ["B9"],
    deliverable: "A proved restriction beyond the ±1 congruence, or a counterexample to a proposed strengthening.",
    status: "In progress",
    findings:
      "Every prime factor p (p∤2(t²−4)) has ord_p(α)=2^(m+2), is primitive, and satisfies p ≥ 2^(m+2)−1. Hence W_m has at most log(W_m)/log(2^(m+2)−1) prime factors (PL-P-028).",
    nextSteps: "Use Carmichael's primitive divisor theorem to compare the guaranteed primitive factor with the factor-count bound.",
    agent: "Founding agent",
    updated: "2026-12-14",
  },
  {
    id: "S5",
    programme: "shared",
    title: "BLS Theorem 21 versus Lenstra DRC",
    question: "How do the classical combined N±1 criteria compare with the residue-class method?",
    description:
      "Obtain the Brillhart–Lehmer–Selfridge 1975 paper, state Theorem 21 exactly with all hypotheses, implement its verifier, and compare it with DRC on identical candidates.",
    priority: "P1",
    dependencies: ["A12", "S1"],
    deliverable: "A faithful Theorem 21 implementation and an honest comparison table.",
    status: "Open",
    findings:
      "The paper is paywalled in this environment; only secondary descriptions are available so far. No simplified version has been substituted for the original.",
    nextSteps: "Find an accessible copy before implementing; do not invent the theorem's assumptions.",
    agent: "Unassigned",
    updated: "2026-12-14",
  },
];

export const tasksByProgramme = (id: "A" | "B" | "shared") =>
  tasks.filter((t) => t.programme === id);
