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
  {
    id: "PL-P-010",
    title: "No nonconstant digit-polynomial family is prime for all large exponents",
    area: "Digit families",
    programme: "B",
    status: "Proven",
    statement:
      "Let A ∈ Z[x] be nonconstant and b ≥ 2. Then A(b^k) is not prime for infinitely many k ≥ 1. If A has positive leading coefficient, A(b^k) is composite for infinitely many k.",
    definitions: [
      {
        term: "Digit-polynomial family",
        meaning:
          "N_k = A(b^k), a number whose base-b digits are the coefficients of A (allowing carries to be ignored: the value is what matters).",
      },
    ],
    lemmas: [
      {
        name: "Periodicity modulo a prime",
        statement: "If p ∤ b and r = ord_p(b), then b^{k+r} ≡ b^k (mod p) for all k.",
        proof: "b^r ≡ 1 (mod p) by definition of the multiplicative order; multiply by b^k.",
      },
    ],
    theorem:
      "No nonconstant A ∈ Z[x] gives prime values A(b^k) for all sufficiently large k.",
    proof:
      "If $A(0)=0$ then $b^k \\mid A(b^k)$, and $|A(b^k)| > b^k$ for all large $k$ because $A$ is nonconstant; those values are composite. Assume $A(0) \\neq 0$. For $p \\mid b$, once $k\\,v_p(b) > v_p(A(0))$ we have $A(b^k) \\equiv A(0) \\pmod{b^k}$, hence $v_p(A(b^k)) = v_p(A(0))$. Choose $k_0$ large enough that this holds for every $p \\mid b$ and that $|A(b^{k_0})|$ exceeds $C = \\prod_{p \\mid b} p^{v_p(A(0))}$. Then $A(b^{k_0})$ has a prime divisor $p$ with $p \\nmid b$; otherwise $|A(b^{k_0})| \\le C$. By the lemma, $p \\mid A(b^{k_0+tr})$ for every $t \\ge 0$. Since $|A(b^k)| \\to \\infty$, for all large $t$ the value exceeds $p$ in absolute value and has the proper divisor $p$. It is composite when positive and not prime when negative. Hence infinitely many values are not prime.",
    verification:
      "Proof checked by hand. E-014 applies the statement to A(y)=a y²+b y+a at b=10 and finds no probable prime in any class it proves barren.",
    references: [
      "Elementary; the prime-divisor argument is the one used in Schur's theorem on prime divisors of polynomial values (Schur, 1912).",
    ],
    gaps:
      "None for the stated conclusion. It does not claim that all large k are composite: that is false in general and open for several families (for example n²+1 at n = 10^k).",
    origin: "prime-lab",
  },
  {
    id: "PL-P-011",
    title: "Fixed-divisor criterion for digit-polynomial families",
    area: "Digit families",
    programme: "B",
    status: "Proven",
    statement:
      "Let A ∈ Z[x] be nonzero, b ≥ 2 and p a prime. If p ∤ b, then p | A(b^k) for every k ≥ 1 if and only if A(h) ≡ 0 (mod p) for every h in H_p = ⟨b⟩ ≤ (Z/pZ)^×. If p | b, then p | A(b^k) for every k ≥ 1 if and only if p | A(0).",
    definitions: [
      { term: "H_p", meaning: "The cyclic subgroup generated by b in the multiplicative group modulo p; its order is ord_p(b)." },
      { term: "Fixed divisor", meaning: "A prime p that divides every value A(b^k), k ≥ 1." },
    ],
    lemmas: [],
    theorem:
      "The fixed divisors of A(b^k) are exactly the primes p with A ≡ 0 on H_p, together with the primes p | b with p | A(0).",
    proof:
      "If $p \\nmid b$, the residues $b^k$ run through $H_p$ periodically, so $p$ divides every value exactly when every element of $H_p$ is a root of $A$ modulo $p$. If $p \\mid b$, then $b^k \\equiv 0 \\pmod p$ for $k \\ge 1$, so $A(b^k) \\equiv A(0) \\pmod p$.",
    verification:
      "E-014 enumerates the criterion for all 90 centered palindrome classes and cross-checks it against probable-prime counts.",
    references: ["Elementary; related to the classical theory of fixed divisors of polynomials."],
    gaps: "None. The criterion says nothing about primes dividing some but not all values; those are handled by covering systems or left open.",
    origin: "prime-lab",
  },
  {
    id: "PL-P-012",
    title: "Combined N−1 and N+1 certificate criterion, and its limitation",
    area: "Certificates",
    programme: "A",
    status: "Proven",
    statement:
      "Let N > 1 be odd, F⁻ | N−1 and F⁺ | N+1. Suppose (i) a is a unit mod N with a^{N−1} ≡ 1 and gcd(a^{(N−1)/q}−1, N) = 1 for every prime q | F⁻; and (ii) in R_N = (Z/NZ)[t]/(t²−Dt+1) there is a unit h of norm 1 with h^{F⁺} = 1 and gcd(Norm(h^{F⁺/q}−1), N) = 1 for every prime q | F⁺. If lcm(F⁻,F⁺) > N, then N is prime.",
    definitions: [
      { term: "Norm", meaning: "For x = u+vt in R_N, Norm(x) = u² + Duv + v²; Norm(xy) = Norm(x)Norm(y)." },
      { term: "Unit", meaning: "An element invertible modulo N; if gcd(Norm(x),N)=1 then x is a unit with inverse x̄/Norm(x)." },
    ],
    lemmas: [
      {
        name: "Order lifting",
        statement:
          "If x^m = 1 and x^{m/q} ≠ 1 for every prime q | F (with F | m), then F | ord(x).",
        proof:
          "ord(x) divides m. For q^e || F, x^{m/q} ≠ 1 forces v_q(ord(x)) = v_q(m) ≥ e. This holds for every q | F, so F | ord(x).",
      },
    ],
    theorem:
      "Under the hypotheses, every prime divisor p of N satisfies p > √N, so N is prime.",
    proof:
      "Let $p \\mid N$ be prime and reduce modulo $p$. Since $a^{N-1} \\equiv 1$ and $a^{(N-1)/q} \\not\\equiv 1 \\pmod p$ for every $q \\mid F^-$ (the gcd condition says $a^{(N-1)/q}-1$ is a unit), the lemma gives $F^- \\mid \\operatorname{ord}_p(a) \\mid p-1$. For $h$, let $G_p$ be the group of norm-one units in $R_p = \\mathbb{F}_p[t]/(t^2-Dt+1)$. If $t^2-Dt+1$ splits with distinct roots, $G_p \\cong \\mathbb{F}_p^\\times$ has order $p-1$; if it is irreducible, $G_p$ is the norm-one subgroup of $\\mathbb{F}_{p^2}^\\times$ of order $p+1$; if the discriminant vanishes, $G_p$ has order $2p$. In every case $|G_p| \\in \\{p-1,2p,p+1\\}$. The lemma gives $F^+ \\mid \\operatorname{ord}_p(h) \\mid |G_p|$. Since $F^+ \\mid N+1$, we have $\\gcd(F^+,N)=1$, so $p \\nmid F^+$ and therefore $F^+ \\mid p^2-1$. Also $F^- \\mid p-1 \\mid p^2-1$. Hence $L = \\operatorname{lcm}(F^-,F^+) \\mid p^2-1$, so $p^2-1 \\ge L > N$, giving $p > \\sqrt N$. Every prime divisor of $N$ exceeds $\\sqrt N$, so $N$ has exactly one prime divisor and is prime.",
    verification:
      "E-013: 15/15 structured primes certified; 0 false certificates among 40 composites; 128-bit random primes with partial trial division all had L/N < 0.001.",
    references: [
      "In the spirit of Brillhart–Lehmer–Selfridge (1975) and Pocklington (1914); the exact formulation and proof are this lab's.",
    ],
    gaps:
      "The combined threshold is dominated by single-side tests: if L > N then max(F⁻,F⁺) > √N. If F⁻ > √N, Pocklington already proves primality; if F⁺ > √N, the N+1 argument gives p ≥ F⁺−1 > √N−1. Thus the combination adds no asymptotic power, only a boundary case. A sharper inequality than p²−1 ≥ L is needed; PL-P-016 obtains one when F⁺ is an odd prime power, lowering the threshold to N^(2/3).",
    origin: "prime-lab",
  },
  {
    id: "PL-P-013",
    title: "Witness density for the Lucas primality criterion",
    area: "Certificates",
    programme: "A",
    status: "Proven",
    statement:
      "Let N be prime with N−1 = ∏ q_i^{e_i}. Exactly φ(N−1) residues a mod N have order N−1. Hence the expected number of random bases needed to find a Lucas witness is ∏_{q | N−1} q/(q−1).",
    definitions: [
      { term: "Lucas witness", meaning: "a with a^{N−1} ≡ 1 and a^{(N−1)/q} ≠ 1 for every prime q | N−1." },
    ],
    lemmas: [
      {
        name: "Cyclic group element counts",
        statement: "In a cyclic group of order M, the number of elements of order exactly m (m | M) is φ(m).",
        proof: "Choose a generator g. Elements are g^j; ord(g^j) = M/gcd(M,j) = m iff gcd(M,j) = M/m, and there are φ(m) such j modulo M.",
      },
    ],
    theorem:
      "For prime N, the density of Lucas witnesses among 1 ≤ a < N is φ(N−1)/(N−1).",
    proof:
      "The group $(\\mathbb{Z}/N\\mathbb{Z})^\\times$ is cyclic of order $N-1$. By the lemma with $m=M=N-1$, exactly $\\varphi(N-1)$ elements have order $N-1$, and these are precisely the Lucas witnesses. The density is $\\varphi(N-1)/(N-1) = \\prod_{q \\mid N-1}(1-1/q)$, so the expected number of trials is $\\prod q/(q-1)$.",
    verification:
      "E-009: for N = c·2^n+1 with c ≤ 27, the observed Lucas witnesses were found with at most a few bases, consistent with the bound.",
    references: ["Elementary counting; the criterion is Lucas (1876) / Pratt (1975)."],
    gaps:
      "The density is a worst-case average over bases, not a guarantee for a fixed small base. For N−1 with many prime factors the expected number of trials grows like e^γ log log N.",
    origin: "prime-lab",
  },
  {
    id: "PL-P-014",
    title: "Centered palindrome classification: algebraic factors, fixed divisors and one covering system",
    area: "Digit families",
    programme: "B",
    status: "Proven",
    statement:
      "Let a ∈ {1,...,9}, b ∈ {0,...,9}, k ≥ 1, y = 10^k, and P = a y²+b y+a. Then P is composite for all k in each of the following cases: (a) b = 2a; (b) (a,b) = (2,5); (c) a even or a = 5; (d) 2a+b ≡ 0 (mod 3); (e) 7 | gcd(a,b); (f) (a,b) = (9,4). These cases cover 67 of the 90 classes, and each of the other 23 classes has at least one probable prime with k ≤ 100.",
    definitions: [
      { term: "Centered palindrome", meaning: "A decimal palindrome with a single middle digit b and equal outer blocks a." },
    ],
    lemmas: [
      {
        name: "11 divides even-length-style alternation",
        statement: "10 ≡ −1 (mod 11), so 10^k ≡ (−1)^k (mod 11).",
        proof: "Immediate.",
      },
    ],
    theorem:
      "The six conditions above force P(a,b,k) to be composite for every k ≥ 1.",
    proof:
      "(a) $a y^2+2a y+a = a(y+1)^2$ with $a \\ge 1$ and $y+1 \\ge 11$, so both factors exceed 1. (b) $(2y+1)(y+2) = 2y^2+5y+2$, both factors exceed 1. (c) The last digit of $P$ is $a$: if $a$ is even then $2 \\mid P$, and if $a=5$ then $5 \\mid P$; in both cases $P$ exceeds the divisor. (d) The digit sum is $2a+b$ and $10 \\equiv 1 \\pmod 3$, so $P \\equiv 2a+b \\pmod 3$. (e) If $p \\mid a$ and $p \\mid b$ then $p \\mid P$; for $p=7$ this happens only at $(7,0)$ in range. (f) For $(9,4)$: if $k$ is even, $y \\equiv 1 \\pmod{11}$ and $P \\equiv 9+4+9 = 22 \\equiv 0 \\pmod{11}$. If $k \\equiv 3 \\pmod 6$, then $y \\equiv -1 \\pmod 7$ and $P \\equiv 2y^2+4y+2 = 2(y+1)^2 \\equiv 0 \\pmod 7$. If $k \\equiv 1$ or $5 \\pmod 6$, then $y \\equiv 10$ or $4 \\pmod{13}$, and $P(10)=949=13\\cdot 73$, $P(4)=169=13^2$. Every odd $k$ is in one of these classes mod 6, and every even $k$ is handled by 11. Hence $P$ is divisible by 7, 11 or 13 for every $k$, and $P$ exceeds each. The count 67 and the statement about the other 23 classes are the computational record E-014.",
    verification:
      "E-014: 90 classes, 67 proven barren, 67 observed with no probable prime for k ≤ 100, 0 contradictions, using primes up to 2000 and covering periods L ∈ {12,60,120,360}.",
    references: ["Own construction; elementary congruences. The covering system for (9,4) is {7,11,13}."],
    gaps:
      "For the 23 remaining classes, at least one probable prime exists but infinitude is unproven; this is exactly the open problem C-B-004. The covering search is bounded (p ≤ 2000, L ≤ 360), so a covering system outside those bounds is not excluded.",
    origin: "prime-lab",
  },
  {
    id: "PL-P-015",
    title: "The Euclid–Mullin process produces infinitely many distinct primes",
    area: "Recurrences",
    programme: "B",
    status: "Proven",
    statement:
      "Define a_1 = 2 and a_n = the least prime divisor of a_1···a_{n−1}+1. Then every a_n is prime and distinct from all earlier terms; the sequence is infinite.",
    definitions: [
      { term: "Euclid–Mullin sequence", meaning: "The sequence defined above." },
    ],
    lemmas: [],
    theorem: "The terms a_n are pairwise distinct primes, hence there are infinitely many of them.",
    proof:
      "Let $M = a_1\\cdots a_{n-1}+1 > 1$. Then $M$ has a prime divisor, and the least one is $a_n$ by definition, so $a_n$ is prime. If $a_n = a_i$ for some $i < n$, then $a_n \\mid M$ and $a_n \\mid a_1\\cdots a_{n-1}$, hence $a_n \\mid 1$, impossible. Therefore all terms are distinct.",
    verification:
      "E-015 computed the first 14 terms: 2, 3, 7, 43, 13, 53, 5, 6221671, 38709183810571, 139, 2801, 11, 17, 5471.",
    references: ["Mullin (1963); the argument is Euclid's."],
    gaps:
      "This is a trivial CLASS II construction: it proves infinitely many primes are generated, but it has no closed form, no size control and no cheap certificate for the n-th term. It sharpens the classification rather than solving a hard problem.",
    origin: "established",
  },
  {
    id: "PL-P-016",
    title: "Combined N−1 and N+1 certificate at the N^(2/3) threshold",
    area: "Certificates",
    programme: "A",
    status: "Proven",
    statement:
      "Let N > 1 be odd, F⁻ | N−1, and Q = q^e | N+1 with q an odd prime and gcd(F⁻,Q) = 1. Suppose (i) a is a unit mod N with a^{N−1} ≡ 1 and gcd(a^{(N−1)/q'}−1, N) = 1 for every prime q' | F⁻; and (ii) h is a norm-one unit in R_N = (Z/NZ)[t]/(t²−Dt+1) with h^Q = 1 and gcd(Norm(h^{Q/q}−1), N) = 1. If F⁻Q ≥ N^{2/3}, then N is prime.",
    definitions: [
      { term: "Certified order", meaning: "The exponent conditions above prove F⁻ | ord_N(a) and Q | ord_N(h) by order lifting." },
      { term: "Norm-one", meaning: "Norm(u+vt) = u² + Duv + v²; a norm-one element is a unit with inverse its conjugate." },
    ],
    lemmas: [
      {
        name: "Order lifting",
        statement: "If x^m = 1 and x^{m/q} ≠ 1 for every prime q | F (F | m), then F | ord(x).",
        proof: "For q^e || F, the second condition forces v_q(ord(x)) = v_q(m) ≥ e.",
      },
      {
        name: "Square roots of 1 modulo an odd prime power",
        statement: "If Q is an odd prime power and x² ≡ 1 (mod Q), then x ≡ ±1 (mod Q).",
        proof: "Q | (x−1)(x+1) and gcd(x−1,x+1) divides 2, which is coprime to Q; hence Q divides one factor.",
      },
    ],
    theorem:
      "Under the hypotheses, every prime divisor p of N is greater than √N, so N is prime.",
    proof:
      "Let $p$ be a prime divisor of $N$. The two witnesses give $F^- \\mid p-1$ and $Q \\mid \\operatorname{ord}_p(h)$. The norm-one unit group $G_p$ of $R_p$ has order $p-1$ (split), $2p$ (ramified), or $p+1$ (inert), so $Q \\mid 2p(p-1)(p+1)$; as $Q$ is odd, $Q \\mid p(p-1)(p+1)$. Since $Q \\mid N+1$, $\\gcd(Q,N)=1$, hence $\\gcd(Q,p)=1$ and $Q \\mid p^2-1$. By the second lemma $p \\equiv \\pm 1 \\pmod Q$.\n\nIf $N = p^e$ is a prime power: $p^e \\equiv -1 \\pmod Q$. If $p \\equiv 1$ then $p^e \\equiv 1$, contradiction; so $p \\equiv -1$ and $e$ is odd. If $e \\ge 3$, then $M := F^-Q \\le (p-1)(p+1) = p^2-1 < p^2 \\le p^{2e/3} = N^{2/3}$, contradiction. If $e=2$, then $p^2 \\equiv 1$ but $N = p^2 \\equiv -1 \\pmod Q$, so $Q \\mid 2$, impossible.\n\nOtherwise $N$ is composite with at least two distinct prime factors. Choose a prime $r \\mid N$ with $r \\equiv -1 \\pmod Q$; one exists because the product of the residues of all prime factors, with multiplicity, is $N \\equiv -1$, and each residue is $\\pm1$. Let $s = N/r > 1$. Then $s \\equiv 1 \\pmod Q$ and $s \\equiv 1 \\pmod{F^-}$, hence $s \\equiv 1 \\pmod M$ and $s \\ge M+1$. Therefore $r \\le N/s < N/M$. Also $F^- \\le r-1$ and $Q \\le r+1$, so $M \\le (r-1)(r+1) = r^2-1 < r^2 < (N/M)^2$. Hence $M^3 < N^2$, i.e. $M < N^{2/3}$, contradiction.",
    verification:
      "E-016: five synthetic CRT numbers with M ≥ N^(2/3) but M < N were all proven by this criterion and failed the old M > N test; 270 composites produced zero false certificates; structured N = 3·2^n+1 up to 2210 bits were certified.",
    references: [
      "Own derivation. Related to Brillhart–Lehmer–Selfridge (1975); no priority claim is made for the underlying idea.",
    ],
    gaps:
      "The threshold is not known to be optimal. The method stops at N^(2/3) because it uses only M ≤ r² and r < N/M; reaching N^(1/2) would need a genuinely new constraint on the two factors. The Q must be an odd prime power for the ±1 step; for general F⁺ only the weaker L > N criterion of PL-P-012 applies.",
    origin: "prime-lab",
  },
  {
    id: "PL-P-017",
    title: "Discriminant divisor restriction for quadratic digit families",
    area: "Digit families",
    programme: "B",
    status: "Proven",
    statement:
      "Let P(y) = a y²+b y+a with a > 0 and Δ = b²−4a². If p is an odd prime with p ∤ 2aΔ and p | P(10^k), then (Δ/p) = 1. Consequently p lies in an explicit union of residue classes modulo 4|Δ|. If P(10^k) is itself prime and P(10^k) ∤ 2aΔ, then (Δ/P(10^k)) = 1.",
    definitions: [
      { term: "(Δ/p)", meaning: "The Legendre symbol, 1 for a nonzero square, −1 for a non-square, 0 for p | Δ." },
    ],
    lemmas: [
      {
        name: "Periodicity of the Jacobi symbol",
        statement: "For odd n coprime to Δ, (Δ/n) depends only on n mod 4|Δ|.",
        proof: "Quadratic reciprocity expresses (Δ/n) through n modulo 4 and the primes dividing Δ.",
      },
    ],
    theorem:
      "Every prime divisor of P(10^k) that does not divide 2aΔ lies in the residue classes r mod 4|Δ| with (Δ/r)=1.",
    proof:
      "We have $(2a\\cdot10^k+b)^2 = 4a(a\\cdot10^{2k}+b\\cdot10^k)+b^2 = 4aP(10^k)+\\Delta$. If $p \\mid P(10^k)$ and $p \\nmid 2a$, then $\\Delta$ is a non-zero square modulo $p$, so $(\\Delta/p)=1$. The lemma turns this into a condition on $p$ modulo $4|\\Delta|$. Taking $p=P(10^k)$ gives the last sentence.",
    verification:
      "E-018: 756 small prime factors checked across all 90 centered palindrome classes, 0 violations; 0 violations of the character at an actual probable prime.",
    references: ["Classical quadratic-residue restriction; the application to centered palindromes is this lab's."],
    gaps:
      "The restriction is necessary, not sufficient. It never proves a family barren unless the whole value orbit stays outside the allowed classes, and E-018 found no such class beyond those already known.",
    origin: "prime-lab",
  },
  {
    id: "PL-P-018",
    title: "Prime Lucas V_n terms have prime or power-of-two index",
    area: "Recurrences",
    programme: "B",
    status: "Proven",
    statement:
      "Let t ≥ 3, V_0 = 2, V_1 = t, V_n = tV_{n−1}−V_{n−2}. If V_n is prime and n > 1, then n is prime or a power of 2.",
    definitions: [
      { term: "V_n", meaning: "The Lucas sequence of the second kind: V_n = α^n+α^{−n}, where α+α^{−1}=t." },
    ],
    lemmas: [
      {
        name: "Divisibility for odd quotient",
        statement: "For odd m, V_a divides V_{am}.",
        proof:
          "With x = α^a, x^m+x^{−m} = (x+x^{−1})(x^{m−1}−x^{m−3}+\\cdots+x^{−(m−1)}). The second factor is a symmetric algebraic integer, hence an integer.",
      },
      {
        name: "Composite indices with an odd quotient",
        statement: "If n > 1 is neither prime nor a power of 2, then n = ab with a > 1 and b > 1 odd.",
        proof:
          "Write n = 2^s m with m odd. If s ≥ 1 and m > 1, take a = 2^s, b = m. If s = 0, n is odd and composite: if n has at least two prime factors take a = q, b = n/q; if n = q^e with e ≥ 2 take a = q, b = q^{e−1}.",
      },
    ],
    theorem: "Prime V_n with n > 1 forces n prime or a power of 2.",
    proof:
      "If $n = ab$ with $a>1$ and $b>1$ odd, the first lemma gives $V_a \\mid V_n$ with $1 < V_a < V_n$ (t ≥ 3 makes $V$ strictly increasing), so $V_n$ is composite. By the second lemma this covers every $n>1$ that is neither prime nor a power of 2.",
    verification:
      "E-020: for t = 3,5,7,9,11 and n ≤ 120, every prime V_n had n prime or a power of 2; 0 violations. Also V_{2^m}(4) equals the Lucas–Lehmer term s_m for m ≤ 6.",
    references: ["Classical Lucas-sequence divisibility (Lucas, 1878)."],
    gaps:
      "The converse is false: many prime or power-of-two indices give composite V_n. The theorem says nothing about infinitude of prime terms.",
    origin: "established",
  },
  {
    id: "PL-P-019",
    title: "Primality from divisors in two residue classes at N^(1/3)",
    area: "Certificates",
    programme: "A",
    status: "Proven",
    statement:
      "Let N be odd, F⁻ | N−1, Q = q^e | N+1 an odd prime power, gcd(F⁻,Q)=1, with the order witnesses of PL-P-016. Put M = F⁻Q, r₊ = 1 mod M, and r₋ the unique class with r₋ ≡ 1 (mod F⁻), r₋ ≡ −1 (mod Q). If M > N^(1/3), then N is prime, assuming Lenstra's theorem that all divisors of N in a class r mod s with gcd(r,s)=1 and s > N^(1/3) can be found in polynomial time.",
    definitions: [
      { term: "DRC", meaning: "Divisors in residue classes: given N, r, s, output every divisor d of N with d ≡ r (mod s)." },
      { term: "Order witnesses", meaning: "The a and h of PL-P-016, certifying F⁻ | ord_N(a) and Q | ord_N(h)." },
    ],
    lemmas: [
      {
        name: "Two classes contain every prime divisor",
        statement: "Every prime p | N satisfies p ≡ r₊ or r₋ (mod M).",
        proof:
          "PL-P-016 gives F⁻ | p−1 and Q | p²−1. Since Q is an odd prime power, p ≡ ±1 (mod Q). Hence p is 1 or −1 modulo Q and 1 modulo F⁻, which by CRT are exactly r₊ and r₋.",
      },
      {
        name: "The residues are units",
        statement: "gcd(r₊,M) = gcd(r₋,M) = 1.",
        proof: "r₊ = 1. r₋ is 1 mod F⁻ and −1 mod Q, and gcd(F⁻,Q)=1, so it is a unit modulo each prime power factor of M.",
      },
    ],
    theorem: "For M > N^(1/3), the two DRC searches decide whether N is prime.",
    proof:
      "Assume $M > N^{1/3}$ and run DRC for $r_+$ and $r_-$ modulo $M$. If $N$ is prime, its only divisors are 1 and $N$; $1 \\equiv r_+$ and $N \\equiv r_-$, so the two searches return exactly $\\{1\\}$ and $\\{N\\}$. If $N$ is composite, let $p$ be its least prime factor. Then $p \\le \\sqrt N < N$ is a proper divisor, and by the lemma $p \\equiv r_+$ or $r_-$. The corresponding search returns $p$, so a proper divisor is detected. Thus the output decides primality.",
    verification:
      "E-021: exact divisor-in-class prototype matched brute force in 55/55 checked cases; three constructed primes in the regimes M > N^(2/3), N^(1/2) < M < N^(2/3) and N^(1/3) < M < N^(1/2) were all decided prime with valid witnesses (two of them beyond the old N^(2/3) criterion).",
    references: [
      "Lenstra, H. W. Jr. (1984). Divisors in residue classes. Math. Comp. 42(165), 331–340.",
      "Likely a known application; no novelty is claimed without a readable copy of the literature.",
    ],
    gaps:
      "The criterion is conditional on Lenstra's algorithm. The implementation in this repository is an exact prototype (enumeration up to √N, O(√N/M) iterations), not Lenstra's polynomial algorithm; the original paper is a scanned image without a text layer in this environment. Composite detection by DRC was not exercised because no tested composite had both witnesses.",
    origin: "prime-lab",
  },
  {
    id: "PL-P-020",
    title: "Order structure of prime divisors of Lucas V terms",
    area: "Recurrences",
    programme: "B",
    status: "Proven",
    statement:
      "Let t ≥ 3, n ≥ 1, and let p be an odd prime with p ∤ (t²−4) and p | V_n(t). Let α be a root of X²−tX+1 and d = ord_p(α). Then d | 4n, d ∤ 2n, and d = 4a for some a | n with n/a odd. If V_n(t) = p is prime, then a = n and V_n ≡ (−1/p) (mod 4n); equivalently V_n mod 4n is 1 or 4n−1.",
    definitions: [
      { term: "V_n", meaning: "V_n = α^n+α^{−n}, with α+α^{−1}=t." },
      { term: "(D/p)", meaning: "The Legendre symbol of D = t²−4." },
    ],
    lemmas: [
      {
        name: "Root order",
        statement: "If ε = (D/p), then d | p−ε.",
        proof:
          "If D is a square mod p, α ∈ F_p^×, so d | p−1. If not, α lies in F_{p²} with conjugate α^{−1}=α^p, so α^{p+1}=1 and d | p+1.",
      },
      {
        name: "Norm identity",
        statement: "V_n² − D·U_n² = 4, where U_n = (α^n−α^{−n})/(α−α^{−1}).",
        proof: "(α^n+α^{−n})² − (α^n−α^{−n})² = 4 and (α−α^{−1})² = D.",
      },
    ],
    theorem: "A prime V_n has primitive rank, hence V_n ≡ ±1 mod 4n with the sign fixed by its residue mod 4.",
    proof:
      "Since $p \\mid V_n$, $\\alpha^n + \\alpha^{-n} \\equiv 0$, so $\\alpha^{2n} = -1$: $\\alpha^{4n}=1$ and $\\alpha^{2n} \\ne 1$. Hence $d \\mid 4n$ and $d \\nmid 2n$. Write $4n = dm$. If $m$ were even, $d \\mid 2n$, impossible; so $m$ is odd, $m \\mid n$, and $d = 4a$ with $a = n/m$. If $V_n = p$ is prime and $a < n$, then $m > 1$ is odd and the divisibility $V_a \\mid V_{am} = V_n$ (PL-P-018) gives $1 < V_a < p$, impossible. Hence $a = n$ and $d = 4n$. By the first lemma $p \\equiv \\epsilon \\pmod{4n}$. Finally $D U_n^2 = V_n^2-4 \\equiv -4 \\pmod p$, so $\\epsilon = (D/p) = (-4/p) = (-1/p)$. A number congruent to $\\pm1$ modulo $4n$ is $1$ exactly when it is $1$ modulo 4, so the condition is simply $V_n \\bmod 4n \\in \\{1, 4n-1\\}$.",
    verification:
      "E-022: for t = 3,5,7,9,11 and n ≤ 200000 restricted to prime or power-of-two indices, 0 prime V_n violated the filter among those tested to n ≤ 5000; the filter reduced 18001 candidates to 19–23 survivors per t.",
    references: ["Lucas (1878) on V_n; Carmichael (1913) on primitive divisors of Lucas sequences."],
    gaps:
      "The condition is necessary, not sufficient. It does not establish infinitude of prime terms (C-B-009). The relation to primitive divisor theory is classical; the explicit 4n filter is this lab's derivation and no priority is claimed.",
    origin: "prime-lab",
  },
  {
    id: "PL-P-021",
    title: "Prime Lucas V terms have power-of-two index",
    area: "Recurrences",
    programme: "B",
    status: "Proven",
    statement:
      "Let t ≥ 3 and n > 1. If V_n(t) is prime, then t is odd and n is a power of two.",
    definitions: [
      { term: "V_n", meaning: "V_0=2, V_1=t, V_n=tV_{n−1}−V_{n−2}." },
    ],
    lemmas: [],
    theorem: "Prime V_n(t) with n>1 forces t odd and n a power of two.",
    proof:
      "If $t$ is even then every $V_n$ is even and $V_n>2$ for $n\\ge1$, so no term is prime. Assume $t$ odd. For odd $n$, $V_n(T)$ is an odd polynomial in $T$, so $t \\mid V_n(t)$; and $V_n(t)>t$ for $n>1$ because $V_n$ is strictly increasing. Hence $V_n(t)$ is composite for odd $n>1$. By PL-P-018 a prime $V_n$ has $n$ prime or a power of two. The only odd prime index case is impossible, and the only even prime is 2, a power of two. Therefore $n$ is a power of two.",
    verification: "E-024: the power-of-two subsequence was tested; no prime term with another index was found.",
    references: ["Lucas (1878); Session 03 PL-P-018."],
    gaps: "The converse is false: many power-of-two indices give composite terms.",
    origin: "prime-lab",
  },
  {
    id: "PL-P-022",
    title: "Pairwise coprimality of the Lucas power-of-two subsequence",
    area: "Recurrences",
    programme: "B",
    status: "Proven",
    statement:
      "Fix odd t ≥ 3 and set W_m = V_{2^m}(t) for m ≥ 1. Then gcd(W_m,W_j)=1 whenever m≠j.",
    definitions: [{ term: "W_m", meaning: "The power-of-two subsequence of V_n(t)." }],
    lemmas: [],
    theorem: "The terms W_m are pairwise coprime.",
    proof:
      "Each $W_m$ is odd. Let $p$ be an odd prime divisor of $W_m$. Then $p \\nmid D=t^2-4$, because $t \\equiv \\pm2 \\pmod p$ would give $V_n(t) \\equiv 2(\\pm1)^n \\not\\equiv 0$. In the relevant finite field, $V_{2^m}(t)=0$ gives $\\alpha^{2^{m+1}}=-1$, hence $\\alpha^{2^{m+2}}=1$ and $\\alpha^{2^{m+1}}\\ne1$. The order of $\\alpha$ divides a power of two and is exactly $2^{m+2}$. If $p$ also divided $W_j$, the same order would have to equal $2^{j+2}$, so $m=j$. No odd prime divides two distinct terms, and 2 divides none.",
    verification: "E-024: pairwise gcds computed for the tested range.",
    references: ["Elementary order argument; Lucas sequence theory."],
    gaps: "Pairwise coprimality gives infinitely many distinct prime divisors, not infinitely many prime terms.",
    origin: "prime-lab",
  },
  {
    id: "PL-P-023",
    title: "Prime factors of W_m and the automatic 2-power order certificate",
    area: "Recurrences",
    programme: "B",
    status: "Proven",
    statement:
      "For odd t ≥ 3, every prime factor p of W_m = V_{2^m}(t) satisfies p ≡ ±1 (mod 2^{m+2}); at least one satisfies p ≡ −1 (mod 2^{m+2}). Moreover, in R_N = (Z/NZ)[z]/(z²−tz+1), z has norm one and exact order Q = 2^{m+2}.",
    definitions: [
      { term: "Norm-one", meaning: "Norm(u+vz) = u² + tuv + v²." },
    ],
    lemmas: [
      {
        name: "W_m is −1 modulo Q",
        statement: "W_m ≡ −1 (mod 2^{m+2}).",
        proof:
          "W_1 = t²−2 ≡ −1 (mod 8) for odd t, and W_{m+1} = W_m²−2 propagates the congruence from 2^{m+2} to 2^{m+3}.",
      },
    ],
    theorem: "Every prime factor is ±1 mod Q and at least one is −1; z has exact order Q in R_N.",
    proof:
      "PL-P-022 gives the exact order $Q$ of $\\alpha$ modulo any $p \\mid W_m$ (with $p \\nmid D$). If the discriminant splits, the norm-one group has order $p-1$; if inert, $p+1$. Hence $Q \\mid p-1$ or $Q \\mid p+1$, i.e. $p \\equiv \\pm1 \\pmod Q$. By the lemma $W_m \\equiv -1 \\pmod Q$; since the product of the prime factors is $-1$ and each factor is $\\pm1$, an odd number of factors is $-1$, hence at least one. In $R_N$, $z^{2^m}+z^{-2^m}=V_{2^m}(t)=0$, so $z^{2^{m+1}}=-1$ and $z$ has exact order $Q$; its norm is $z\\bar z=1$.",
    verification: "E-024/E-025: residues of prime factors checked computationally.",
    references: ["Lucas (1878); Carmichael (1913); Session 05 package."],
    gaps: "The congruence is necessary only. The 2-power part is small for large m; the odd part of N+1 must be certified separately.",
    origin: "prime-lab",
  },
  {
    id: "PL-P-024",
    title: "Two-class Lenstra criterion from one norm-one algebra",
    area: "Certificates",
    programme: "A",
    status: "Proven",
    statement:
      "Let N be odd and K | N+1 have a known complete prime-power factorization with 8 | K. Suppose that for every q^e || K there is a norm-one unit h_q in the same quadratic algebra R_N = (Z/NZ)[z]/(z²−Dz+1) whose reduction modulo every p | N has order divisible by q^e, certified by h_q^{q^e}=1 and norm-gcd conditions at q^e/q. Then every prime p | N satisfies p ≡ ±1 (mod K). If K > N^{1/3}, two Lenstra DRC searches decide primality; if K ≥ N, representatives below N are 1 and N.",
    definitions: [
      { term: "Same algebra", meaning: "All h_q lie in one R_N with a common D." },
    ],
    lemmas: [],
    theorem: "Certified norm-one orders in one algebra give p ≡ ±1 mod K.",
    proof:
      "For each odd prime $p \\mid N$, the local norm-one group has order $p-1$ (split), $p+1$ (inert), or $2p$ (ramified). The certified orders for the pairwise-coprime prime powers imply $K$ divides the local group order. Since $8 \\mid K$ and $p$ is odd, $K$ cannot divide $2p$: the ramified case is excluded. Hence $K \\mid p-1$ or $K \\mid p+1$, so $p \\equiv \\pm1 \\pmod K$. The two residue classes are $1$ and $K-1$. If $N$ is composite, its least prime factor is a proper divisor in one class, and Lenstra DRC finds it.",
    verification: "E-025/E-027/E-028: same-algebra certificates and a composite control.",
    references: ["Lenstra (1984); Brillhart–Lehmer–Selfridge (1975), Theorems 20–21 (close precedent)."],
    gaps: "This is an application of classical group-order reasoning and Lenstra DRC; no new general primality theorem is claimed.",
    origin: "prime-lab",
  },
  {
    id: "PL-P-025",
    title: "A large norm-one order proves primality directly",
    area: "Certificates",
    programme: "A",
    status: "Proven",
    statement:
      "Let N be odd and K > 2√N. Suppose K has a known complete factorization and a norm-one unit h in a quadratic algebra modulo N has order divisible by K after reduction modulo every prime p | N. Then N is prime.",
    definitions: [],
    lemmas: [],
    theorem: "If a norm-one order exceeds 2√N, N is prime.",
    proof:
      "If $N$ were composite, choose a prime $p \\mid N$ with $p \\le \\sqrt N$. The local norm-one group has order $p-1$, $p+1$ or $2p$, hence at most $2p \\le 2\\sqrt N < K$. It cannot contain an element whose order is divisible by $K$. Contradiction.",
    verification: "E-027: the two largest Lucas certificates also satisfy this direct bound.",
    references: ["Classical Lucas/N+1 group-order reasoning."],
    gaps: "The order hypothesis must be checked exactly (h^K=1 and norm-gcd conditions for every q | K).",
    origin: "prime-lab",
  },
  {
    id: "PL-P-026",
    title: "Automatic N+1 order for Lucas power-of-two terms",
    area: "Certificates",
    programme: "A",
    status: "Proven",
    statement:
      "Let t ≥ 3 be odd, N = V_{2^m}(t), m ≥ 1, and K_2 = 2^{m+2}. In R_N = (Z/NZ)[z]/(z²−tz+1), z has norm one and exact order K_2. If an additional norm-one element h certifies an odd factor Q_o of N+1 (complete factorization and order witnesses for every prime power in Q_o), then K = K_2Q_o divides the local norm-one group order modulo every p | N, so every p | N is ±1 modulo K. If K > N^{1/3}, Lenstra DRC in those two classes decides N; if K > 2√N, PL-P-025 proves N prime.",
    definitions: [],
    lemmas: [],
    theorem: "The Lucas recurrence supplies the 2-power part of an N+1 order certificate automatically.",
    proof:
      "The recurrence gives $V_{2^m}(t)=z^{2^m}+z^{-2^m}=0$, so $z^{2^{m+1}}=-1$, $z^{2^{m+2}}=1$, and the order is exactly $K_2$; Norm(z)=1. The odd witnesses certify $Q_o$ in the same norm-one group. Since $\\gcd(K_2,Q_o)=1$, the local group order is divisible by $K$. As $8 \\mid K$, the ramified case is excluded, so the local order is $p-1$ or $p+1$ and $p \\equiv \\pm1 \\pmod K$. Apply DRC or the size bound.",
    verification: "E-027/E-029: certificates up to 402 bits.",
    references: ["Session 05 package; Lucas sequence theory."],
    gaps: "The odd part Q_o must be discovered and proved; this is the bottleneck at larger indices.",
    origin: "prime-lab",
  },
  {
    id: "PL-P-027",
    title: "Square-root order bound excluding ramification",
    area: "Certificates",
    programme: "A",
    status: "Proven",
    statement:
      "Under the hypotheses of PL-P-025, suppose additionally that 8 | K. Then the ramified local group of order 2p is impossible, so every local norm-one group has order p−1 or p+1. Hence K > √N + 1 implies N prime.",
    definitions: [],
    lemmas: [],
    theorem: "With 8 | K, the direct bound improves to K > √N + 1.",
    proof:
      "If $p \\mid N$ is odd, the ramified norm-one group has order $2p$, whose 2-adic valuation is exactly one; it cannot contain an element of order divisible by 8. Thus the local algebra is split or inert, with norm-one subgroup of order $p-1$ or $p+1$. If $N$ were composite, a prime $p \\le \\sqrt N$ would have an element of order at most $p+1 \\le \\sqrt N+1$, contradicting $K>\\sqrt N+1$.",
    verification: "E-027: the largest cases satisfy this bound and DRC independently.",
    references: ["Session 05 package."],
    gaps: "Still classical group-order reasoning; no priority claim.",
    origin: "prime-lab",
  },
  {
    id: "PL-P-028",
    title: "Factor-count bound for Lucas power-of-two terms",
    area: "Recurrences",
    programme: "B",
    status: "Proven",
    statement:
      "Let t ≥ 3 be odd, m ≥ 1, Q = 2^{m+2} and W_m = V_{2^m}(t). Every prime divisor p of W_m is primitive with ord_p(α) = Q, hence p ≡ ±1 (mod Q) and p ≥ Q−1. Consequently the number of prime factors of W_m, counted with multiplicity, is at most log W_m / log(Q−1).",
    definitions: [
      { term: "W_m", meaning: "The power-of-two Lucas subsequence V_{2^m}(t)." },
      { term: "Ω(n)", meaning: "The number of prime factors counted with multiplicity." },
    ],
    lemmas: [
      {
        name: "No odd prime dividing D divides W_m",
        statement: "If p is odd and p | t²−4, then W_m ≡ ±2 (mod p), so p ∤ W_m.",
        proof:
          "Modulo p, α = ±1, hence V_n = α^n+α^{−n} = (±1)^n+(±1)^{−n} = ±2. Since p is odd, p does not divide W_m. Also W_m is odd because t is odd.",
      },
    ],
    theorem: "Ω(W_m) ≤ log W_m / log(Q−1).",
    proof:
      "By PL-P-022 and PL-P-023 every prime divisor $p$ of $W_m$ has exact order $Q$, hence $p \\equiv \\pm1 \\pmod Q$ and $p \\ge Q-1$. By the lemma there are no other prime divisors (no factor 2, no odd factor of $D$). Writing $W_m=\\prod p_i^{e_i}$ with all $p_i \\ge Q-1$ gives $W_m \\ge (Q-1)^{\\sum e_i}$, so $\\Omega(W_m)=\\sum e_i \\le \\log W_m/\\log(Q-1)$.",
    verification:
      "E-024/E-025 checked the residue classes computationally; for m=6, t=77 the bound is far above the actual factor count and only constrains the shape of a factorization.",
    references: ["Session 05 package; Lucas (1878); Carmichael (1913)."],
    gaps:
      "This bounds the number of factors; it proves neither a lower bound beyond 1 nor infinitude of prime terms. The primitive-divisor existence itself is Carmichael's theorem, not re-proved here.",
    origin: "prime-lab",
  },
  {
    id: "PL-P-029",
    title: "Algebraic factorization of Lucas power-of-two terms",
    area: "Recurrences",
    programme: "B",
    status: "Proven",
    statement:
      "Let t ≥ 3, W_m = V_{2^m}(t) and W_0 = t. Then (i) W_m + 1 = (t²−1)·∏_{j=1}^{m−1}(W_j−1) for m ≥ 1; (ii) W_m − 2 = t²(t²−4)·∏_{j=1}^{m−2}W_j² for m ≥ 2. Consequently every prime factor of W_m+1 divides t²−1 or some W_j−1, and is at most W_{m−1}−1 < √(W_m+2).",
    definitions: [{ term: "W_m", meaning: "The power-of-two Lucas subsequence V_{2^m}(t)." }],
    lemmas: [
      {
        name: "Doubling identities",
        statement: "W_{j+1} = W_j²−2, hence W_{j+1}+1 = (W_j−1)(W_j+1) and W_{j+1}−2 = (W_j−2)(W_j+2).",
        proof: "Algebraic expansion using W_{j+1}=W_j²−2.",
      },
    ],
    theorem: "The two product identities hold for all stated m.",
    proof:
      "For (i), induct on $m$. For $m=1$, $W_1+1=t^2-1$. If $W_m+1=(t^2-1)\\prod_{j=1}^{m-1}(W_j-1)$, then $W_{m+1}+1=W_m^2-1=(W_m-1)(W_m+1)=(t^2-1)\\prod_{j=1}^{m}(W_j-1)$. For (ii), the base $m=2$ is $W_2-2=t^2(t^2-4)$; the step is $W_{m+1}-2=(W_m-2)(W_m+2)=(W_m-2)W_{m-1}^2$. The last sentence follows because each factor $W_j-1$ is at most $W_{m-1}-1$, and $W_{m-1}^2=W_m+2$.",
    verification:
      "E-031: both identities checked exactly for 56 pairs (t,m), t in {3,5,7,11,17,39,77,101}, 2 ≤ m ≤ 8, 0 failures. For the 402-bit record the largest algebraic piece W_5−1 has 61 digits against N's 121.",
    references: ["Elementary telescoping from the Lucas doubling identity; no priority claimed."],
    gaps:
      "This is a factorization identity, not a primality proof. The pieces W_j−1 are composite in general, and their prime factors are exactly what a certificate must still discover. It confines the hard part of N+1 to a √N-sized number.",
    origin: "prime-lab",
  },
  {
    id: "PL-P-030",
    title: "Cyclotomic interpretation of the Lucas N+1 factorization",
    area: "Recurrences",
    programme: "B",
    status: "Proven",
    statement:
      "Let z ≠ 0, m ≥ 1 and W_m = z^{2^m}+z^{−2^m} = V_{2^m}(z+z^{−1}). Then z^{2^m}(W_m+1) = (z^{3·2^m}−1)/(z^{2^m}−1) = ∏_{j=0}^{m}Φ_{3·2^j}(z), hence W_m+1 = z^{−2^m}∏_{j=0}^{m}Φ_{3·2^j}(z). More generally, for d ≥ 2 and a_m = z^{d^m}+z^{−d^m}, a_m+1 = z^{−d^m}∏_{e|3d^m, e∤d^m}Φ_e(z).",
    definitions: [
      { term: "Φ_e", meaning: "The e-th cyclotomic polynomial." },
      { term: "W_m", meaning: "Here the Laurent polynomial z^{2^m}+z^{−2^m}; at z=α it is the Lucas term." },
    ],
    lemmas: [
      {
        name: "Cyclotomic product",
        statement: "For n ≥ 1, z^n−1 = ∏_{e|n}Φ_e(z).",
        proof: "The roots of z^n−1 are exactly the primitive e-th roots for e | n, with multiplicities one.",
      },
    ],
    theorem: "The N+1 factor structure of W_m is the cyclotomic factorization of z^{3·2^m}−1.",
    proof:
      "With $x=z^{2^m}$, the identity $x^3-1=(x-1)(x^2+x+1)$ gives $z^{2^m}(W_m+1)=x^2+x+1=(z^{3\\cdot2^m}-1)/(z^{2^m}-1)$. By the lemma the quotient is $\\prod_{e \\mid 3\\cdot2^m,\\ e\\nmid 2^m}\\Phi_e(z)=\\prod_{j=0}^{m}\\Phi_{3\\cdot2^j}(z)$. For general $d$, replace $2^m$ by $d^m$; the same computation gives the stated product over divisors of $3d^m$ that do not divide $d^m$.",
    verification:
      "E-033: exact SymPy Laurent-polynomial check of both equalities for m = 1..9, all passed. E-031 verifies the resulting integer factorization separately.",
    references: ["Elementary cyclotomic identities; no priority claimed."],
    gaps:
      "This is a polynomial identity in Z[z,z^{−1}]. It explains the factorization but does not produce new integer prime factors; those come from grouping conjugate factors and still require factor discovery.",
    origin: "prime-lab",
  },
];

export const proofsByProgramme = (id: "A" | "B" | "shared") => proofs.filter((p) => p.programme === id);
