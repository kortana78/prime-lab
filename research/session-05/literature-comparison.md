# Session 05 · Literature comparison

## 1. Lenstra (1984): Divisors in Residue Classes

H. W. Lenstra Jr., “Divisors in Residue Classes,” *Mathematics of Computation* 42 (1984), 331–340.

The theorem assumes
\[
0<r<s<n,\qquad s>n^{1/3},\qquad \gcd(r,s)=1,
\]
and proves that there are at most 11 positive divisors of n in the class r mod s, with a polynomial-time algorithm to determine all of them. The paper gives an \(O((\log n)^3)\) bit-operation bound for schoolbook arithmetic.

The implementation in this package follows Section 1, Algorithm (1.2): Euclidean sequences \((a_i,b_i,c_i)\), the bounded interval for \(c\), and reconstruction from a quadratic equation. It is not the square-root sweep used in the Session 04 prototype.

The paper also remarks that its divisor-count bound extends to every exponent \(\alpha>1/4\). This is **not** the same as an efficient algorithm at that threshold. The algorithmic remark in Section 1.9(c) says the quadratic-search count can be bounded for \(s>n^\alpha\) when \(\alpha>1/3\). It does not supply a polynomial-time algorithm below the one-third exponent. We therefore make no N^(1/4) primality claim.

## 2. Brillhart–Lehmer–Selfridge (1975)

J. Brillhart, D. H. Lehmer and J. L. Selfridge, “New Primality Criteria and Factorizations of \(2^m\pm1\),” *Mathematics of Computation* 29 (1975), 620–647.

Their Section 7 already develops combined information from N−1 and N+1. Theorem 20 gives a combined criterion. Theorem 21 treats multiple pairwise-coprime algebraic factors on each side and proves a product inequality that forces primality. It allows different Fermat bases and Lucas sequences for different factors. The Lucas side is built from sequences with a common discriminant D satisfying the required quadratic-character condition; the associated sign \(\epsilon_n\) is therefore common to the certified prime-factor restrictions. This is important precedent for the common-sign/two-residue-class phenomenon used here.

Theorem 21 is stronger in a different direction than the DRC formulation: it incorporates lower bounds on the prime factors remaining in the algebraic pieces and yields a direct inequality involving those lower bounds and the factored parts. Lenstra DRC instead enumerates all divisors in the forced residue classes once the modulus exceeds \(N^{1/3}\). These are complementary ways of exploiting essentially the same order restrictions; the project should compare them on identical factorization data rather than present one as a replacement for the other.

Therefore:
- Combined use of N−1 and N+1 is classical.
- Multiple coprime factors with separate order/Lucas witnesses are classical in substance.
- Common-sign restrictions from a common Lucas discriminant have direct precedent in BLS Theorems 16 and 21.
- PRIME LAB's concrete implementation contribution is the actual Lenstra Algorithm 1.2 integrated with a same-algebra certificate pipeline and independently checked prime/composite examples.
- The four-root 2-power specialization remains a valid weaker approach when only \(p^2\equiv1\pmod{2^e}\) is used; the norm-one group structure sharpens it to two signs in the unramified case.

No priority claim is made for the underlying order criteria or the N^(1/3) threshold.

The present work should be positioned as an implementation and an application, not as a new general primality theorem.

## 3. Lucas sequences

The order and divisibility arguments are classical Lucas-sequence phenomena (Lucas, 1878; Carmichael, 1913, primitive divisors). The Session 05 contribution is a self-contained derivation specialized to \(V_{2^m}(t)\), together with the pairwise-coprimality and automatic 2-power norm-one certificate application.

A targeted literature comparison is still required before any novelty claim. The mathematical statements stand independently of novelty.
