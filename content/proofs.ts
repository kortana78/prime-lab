import type { Proof } from "@/lib/types";

export const proofs: Proof[] = [
  {
    id: "PL-P-001",
    title: "There are infinitely many primes",
    area: "Foundations",
    programme: "shared",
    status: "Proven",
    statement: "The set of prime numbers is infinite.",
    definitions: [
      { term: "Prime", meaning: "An integer p > 1 whose only positive divisors are 1 and p." },
    ],
    lemmas: [],
    theorem: "There are infinitely many primes.",
    proof:
      "Suppose, for contradiction, that there are only finitely many primes $p_1, \\dots, p_k$. Let $N = p_1 p_2 \\cdots p_k + 1$. Since $N > 1$, it has a prime divisor $q$ (by well-ordering, take its smallest divisor greater than 1). By hypothesis $q = p_i$ for some $i$. Then $p_i \\mid N$ and $p_i \\mid p_1 \\cdots p_k$, hence $p_i \\mid N - p_1 \\cdots p_k = 1$, which is impossible. Therefore no finite list contains all primes.",
    verification:
      "Informal proof checked line by line. Not formalised in a proof assistant in this lab.",
    references: ["Euclid, Elements, Book IX, Proposition 20."],
    gaps: "None.",
    origin: "established",
  },
  {
    id: "PL-P-002",
    title: "No nonconstant integer polynomial is prime for every integer",
    area: "Polynomial arithmetic",
    programme: "B",
    status: "Proven",
    statement:
      "Let f ∈ Z[x] be nonconstant. Then f(n) is not prime for infinitely many integers n. In particular, f is not prime for every integer n.",
    definitions: [
      { term: "Nonconstant", meaning: "Degree at least 1." },
      { term: "Composite", meaning: "An integer with a positive divisor other than 1 and itself." },
    ],
    lemmas: [
      {
        name: "Congruence invariance of polynomial values",
        statement: "If a ≡ b (mod m), then f(a) ≡ f(b) (mod m) for every f ∈ Z[x].",
        proof:
          "Every monomial satisfies a^j ≡ b^j (mod m); multiply by the integer coefficient and sum.",
      },
    ],
    theorem: "No nonconstant integer polynomial is prime at every integer.",
    proof:
      "Choose $n_0$ with $|f(n_0)| > 1$; such an $n_0$ exists because a nonconstant polynomial is unbounded. Let $p$ be a prime divisor of $f(n_0)$. By the lemma, for every integer $k$, $f(n_0 + kp) \\equiv f(n_0) \\equiv 0 \\pmod p$. As $k \\to \\infty$, $|f(n_0 + kp)| \\to \\infty$, so for all sufficiently large $k$ we have $|f(n_0 + kp)| > p$. Each such value is divisible by $p$ and larger in absolute value than $p$, hence composite (or negative, hence not prime). Thus there are infinitely many composite values.",
    verification:
      "Proof checked by hand. The experiment E-007 illustrates the phenomenon at n = 40 and 41 for n²+n+41.",
    references: ["Standard argument; see Hardy & Wright, An Introduction to the Theory of Numbers."],
    gaps: "None. The statement is about integer values; rational-valued polynomials are different.",
    origin: "established",
  },
  {
    id: "PL-P-003",
    title: "Even-length decimal palindromes are divisible by 11",
    area: "Positional arithmetic",
    programme: "B",
    status: "Proven",
    statement:
      "Let N have an even number of decimal digits and read the same forwards and backwards. Then 11 | N.",
    definitions: [
      { term: "Decimal palindrome", meaning: "Digits satisfy d_j = d_{L−1−j} for 0 ≤ j ≤ L−1." },
    ],
    lemmas: [
      {
        name: "10 ≡ −1 (mod 11)",
        statement: "For every j ≥ 0, 10^j ≡ (−1)^j (mod 11).",
        proof: "10 ≡ −1 (mod 11); raise to the j-th power.",
      },
    ],
    theorem: "Every even-length decimal palindrome is divisible by 11.",
    proof:
      "Write $N = \\sum_{j=0}^{L-1} d_j 10^j$ with $L$ even. By the lemma, $N \\equiv \\sum_j (-1)^j d_j \\pmod{11}$. Pair the terms $j$ and $L-1-j$. Since $L-1$ is odd, $L-1-j$ has parity opposite to $j$, and the palindrome condition gives $d_{L-1-j} = d_j$. Each pair contributes $d_j((-1)^j + (-1)^{L-1-j}) = 0$. Hence $N \\equiv 0 \\pmod{11}$.",
    verification:
      "Proof checked by hand; E-004 found zero even-length palindromic primes beyond 11 up to 10 digits.",
    references: ["Elementary; standard divisibility rule for 11."],
    gaps: "None. The converse is false: odd-length palindromes can also be divisible by 11.",
    origin: "established",
  },
  {
    id: "PL-P-004",
    title: "If 2^n+1 is prime then n is a power of two",
    area: "Exponential families",
    programme: "B",
    status: "Proven",
    statement: "Let n ≥ 1. If 2^n+1 is prime, then n = 2^k for some k ≥ 0.",
    definitions: [{ term: "Fermat number", meaning: "F_k = 2^{2^k}+1." }],
    lemmas: [
      {
        name: "a+1 divides a^m+1 for odd m",
        statement: "For odd m ≥ 1, a+1 | a^m+1.",
        proof:
          "Since m is odd, a ≡ −1 (mod a+1) gives a^m ≡ (−1)^m = −1 (mod a+1).",
      },
    ],
    theorem: "2^n+1 prime implies n is a power of 2.",
    proof:
      "If $n$ is not a power of 2, write $n = ab$ with $b > 1$ odd. Then $2^n+1 = (2^a)^b+1$. By the lemma with $a = 2^a$ and $m = b$, the number $2^a+1$ divides $2^n+1$. Moreover $1 < 2^a+1 < 2^n+1$ because $a < n$. Hence $2^n+1$ is composite.",
    verification:
      "Proof checked by hand; E-007 observed primes only at n = 1, 2, 4, 8, 16 for n ≤ 20.",
    references: ["Standard; see Hardy & Wright."],
    gaps: "None. The converse fails: n a power of two does not make 2^n+1 prime (F_5 is composite).",
    origin: "established",
  },
  {
    id: "PL-P-005",
    title: "641 divides F_5 = 2^32+1",
    area: "Exponential families",
    programme: "B",
    status: "Proven",
    statement: "641 | 2^32 + 1.",
    definitions: [{ term: "F_5", meaning: "2^{2^5}+1 = 2^32+1." }],
    lemmas: [],
    theorem: "641 divides 2^32+1.",
    proof:
      "Note $641 = 5 \\cdot 2^7 + 1$ and $641 = 5^4 + 2^4$. From the first identity, $5 \\cdot 2^7 \\equiv -1 \\pmod{641}$; raising to the fourth power gives $5^4 \\cdot 2^{28} \\equiv 1$. From the second, $5^4 \\equiv -2^4$. Substituting, $-2^4 \\cdot 2^{28} \\equiv 1$, i.e. $-2^{32} \\equiv 1$, so $2^{32} \\equiv -1 \\pmod{641}$.",
    verification:
      "E-007 verified 641 · 6700417 = 4294967297 = F_5.",
    references: ["Classical; attributed to Euler."],
    gaps: "None.",
    origin: "established",
  },
  {
    id: "PL-P-006",
    title: "A prime repunit has a prime number of digits",
    area: "Digit families",
    programme: "B",
    status: "Proven",
    statement: "Let R_n = (10^n−1)/9. If R_n is prime, then n is prime.",
    definitions: [{ term: "Repunit", meaning: "R_n is the n-digit number consisting only of 1s." }],
    lemmas: [
      {
        name: "R_a divides R_{ab}",
        statement: "For positive integers a, b, R_a | R_{ab}.",
        proof:
          "10^{ab}−1 = (10^a)^b−1 = (10^a−1)(1+10^a+\\cdots+10^{a(b-1)}). Dividing by 9 gives R_{ab} = R_a · (1+10^a+\\cdots+10^{a(b-1)}), an integer multiple of R_a.",
      },
    ],
    theorem: "R_n prime implies n prime.",
    proof:
      "Suppose $n = ab$ with $a, b > 1$. By the lemma $R_a \\mid R_n$, and $1 < R_a < R_n$. Hence $R_n$ is composite. Contrapositive: if $R_n$ is prime, $n$ has no such factorisation, so $n$ is prime.",
    verification:
      "Proof checked by hand; E-005 tested only prime exponents, consistent with the theorem.",
    references: ["Elementary; standard repunit result."],
    gaps: "None. The converse is false: R_3 = 111 = 3·37.",
    origin: "established",
  },
  {
    id: "PL-P-007",
    title: "Wilson's theorem and its converse",
    area: "Congruences",
    programme: "A",
    status: "Proven",
    statement: "For n ≥ 2, n is prime if and only if (n−1)! ≡ −1 (mod n).",
    definitions: [{ term: "Factorial", meaning: "(n−1)! = 1·2·...·(n−1)." }],
    lemmas: [
      {
        name: "Self-inverse residues",
        statement: "If a² ≡ 1 (mod p) for prime p, then a ≡ ±1 (mod p).",
        proof: "p | (a−1)(a+1), and p prime implies p | a−1 or p | a+1.",
      },
    ],
    theorem: "n prime iff (n−1)! ≡ −1 (mod n).",
    proof:
      "If $n = p$ is prime, pair each $a \\in \\{1,\\dots,p-1\\}$ with its inverse modulo $p$. Every pair has product 1, except the self-inverse elements, which by the lemma are $1$ and $p-1$. Hence $(p-1)! \\equiv 1 \\cdot (p-1) \\equiv -1 \\pmod p$.\n\nConversely, suppose $n$ is composite. If $n = 4$, $3! = 6 \\equiv 2 \\not\\equiv -1 \\pmod 4$. If $n > 4$: if $n = ab$ with $1 < a < b < n$, then both $a$ and $b$ occur in $(n-1)!$, so $n \\mid (n-1)!$; if $n = p^2$ with $p > 2$, then $p$ and $2p$ both occur (since $2p < p^2$), so $p^2 \\mid (n-1)!$. In both cases $(n-1)! \\equiv 0 \\not\\equiv -1 \\pmod n$.",
    verification: "Proof checked by hand. Not used computationally because of its cost.",
    references: ["Wilson, J. (1770); Lagrange's proof (1771)."],
    gaps: "None. The theorem is exact but computationally useless: it costs Θ(n) multiplications.",
    origin: "established",
  },
  {
    id: "PL-P-008",
    title: "Prime divisors of Sylvester terms are 1 mod 6",
    area: "Recurrences",
    programme: "B",
    status: "Proven",
    statement:
      "Let s_0 = 2 and s_{k+1} = s_k² − s_k + 1. For k ≥ 2, every odd prime divisor p of s_k satisfies p ≡ 1 (mod 6).",
    definitions: [
      { term: "Sylvester sequence", meaning: "The sequence above; it satisfies s_k = s_0···s_{k−1}+1." },
      { term: "Legendre symbol", meaning: "(a/p) = 1 if a is a nonzero square mod p, −1 if not, 0 if p | a." },
    ],
    lemmas: [
      {
        name: "−3 is a residue iff p ≡ 1 mod 3",
        statement: "For an odd prime p ≠ 3, (−3/p) = 1 if and only if p ≡ 1 (mod 3).",
        proof:
          "By multiplicativity, $(-3/p) = (-1/p)(3/p)$. Quadratic reciprocity gives $(3/p) = (p/3)(-1)^{(p-1)/2}$, and $(-1/p) = (-1)^{(p-1)/2}$. The signs cancel, so $(-3/p) = (p/3)$, which equals 1 exactly when $p \\equiv 1 \\pmod 3$.",
      },
      {
        name: "s_k ≡ 1 mod 3 for k ≥ 2",
        statement: "For k ≥ 2, s_k ≡ 1 (mod 3).",
        proof:
          "s_2 = 7 ≡ 1. If s_k ≡ 1 then s_{k+1} ≡ 1−1+1 = 1 (mod 3). By induction.",
      },
    ],
    theorem: "For k ≥ 2 and p an odd prime divisor of s_k, p ≡ 1 (mod 6).",
    proof:
      "Since $s_k = s_{k-1}^2 - s_{k-1} + 1$, we have $(2s_{k-1}-1)^2 = 4s_k - 3 \\equiv -3 \\pmod p$. Hence $-3$ is a quadratic residue modulo $p$. By the second lemma $p \\neq 3$ for $k \\ge 2$, so the first lemma gives $p \\equiv 1 \\pmod 3$. Since $p$ is odd, $p \\equiv 1 \\pmod 6$.",
    verification:
      "E-011 factored s_0..s_7 and confirmed every odd prime factor is 1 mod 6 (with the expected exception of 3 at k = 1).",
    references: ["Own derivation, standard quadratic reciprocity."],
    gaps: "None for the residue statement. It says nothing about whether the terms themselves are prime.",
    origin: "prime-lab",
  },
  {
    id: "PL-P-009",
    title: "Attempt: infinitely many centered palindromic primes",
    area: "Digit families",
    programme: "B",
    status: "Proof attempt",
    statement:
      "For admissible (a,b), there are infinitely many k with P(a,b,k) = a·10^{2k}+b·10^k+a prime.",
    definitions: [
      { term: "Admissible", meaning: "2a+b not ≡ 0 mod 3, and no 11 obstruction for either parity of k." },
    ],
    lemmas: [],
    theorem: "Heuristic, not a theorem: the expected number of prime values up to K grows like a constant times log log K.",
    proof:
      "The number $P(a,b,k)$ has size $\\approx 10^{2k}$, so a naive prime probability is $\\approx 1/(2k \\ln 10)$. The exact obstructions remove a fixed fraction of classes. Summing the remaining density over $k \\le K$ gives $\\sum_k C/(k \\ln 10)$, which diverges like $C \\log\\log K$. This predicts infinitely many prime values for each admissible class, but the argument assumes that the values behave like random integers after the small-prime sieve. That assumption is unproved. $P(a,b,k)$ is not a polynomial in $k$, so Bunyakovsky's conjecture does not even apply directly.",
    verification:
      "E-008 found probable primes in 23 of 90 classes for k ≤ 100. No proof exists.",
    references: ["Heuristic in the style of Bateman–Horn; own construction."],
    gaps:
      "The heuristic is not a proof. A rigorous argument would need an exponential-sum estimate over the digit expansion, far beyond current methods. The statement remains open.",
    origin: "prime-lab",
  },
];

export const proofsByProgramme = (id: "A" | "B" | "shared") => proofs.filter((p) => p.programme === id);
