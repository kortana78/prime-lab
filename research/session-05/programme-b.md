# PRIME LAB · Session 05 · Programme B

## 1. Prime Lucas V terms can occur only at power-of-two indices

Let
\[
V_0(t)=2,\qquad V_1(t)=t,\qquad
V_n(t)=tV_{n-1}(t)-V_{n-2}(t),\qquad t\ge3.
\]
Session 03 proved that if \(V_n(t)\) is prime and \(n>1\), then n is prime or a power of two (PL-P-018). We can remove the odd-prime case entirely.

**Theorem.** If \(t\ge3\) is even, then every \(V_n(t)\), \(n\ge1\), is even and greater than 2, hence composite. If t is odd and n is odd with n>1, then t divides \(V_n(t)\), and \(V_n(t)>t\), so \(V_n(t)\) is composite. Consequently, for odd t, every prime term with n>1 has
\[
\boxed{n=2^m\quad(m\ge1).}
\]

**Proof.** The recurrence shows inductively that the polynomial \(V_n(X)\in\mathbb Z[X]\) has the parity of n: it is even as a polynomial when n is even and odd when n is odd. Thus t divides \(V_n(t)\) for every odd n. Also \(V_2(t)=t^2-2>t\) for t≥3, and the recurrence makes \(V_n(t)\) strictly increasing and positive, so the quotient by t exceeds 1. If t is even, the recurrence makes every term even, and \(V_n(t)>2\) for n≥1. Finally apply PL-P-018 to eliminate all composite indices that are not powers of two. \(\square\)

This sharpens the open conjecture C-B-009. For fixed odd t, the only unresolved prime-valued subsequence is
\[
W_m(t)=V_{2^m}(t),\qquad m\ge1.
\]
It does not prove that infinitely many of these terms are prime.

## 2. The power-of-two subsequence is pairwise coprime

Set \(W_m(t)=V_{2^m}(t)\) for odd t≥3 and m≥1. The doubling identity gives
\[
W_{m+1}=W_m^2-2.
\]
Also,
\[
\boxed{W_m(t)\equiv-1\pmod{2^{m+2}}.}
\]
The base case is \(W_1=t^2-2\equiv-1\pmod8\), and squaring proves the induction step.

**Theorem.** For every fixed odd t≥3 and distinct m,j≥1,
\[
\boxed{\gcd(W_m(t),W_j(t))=1.}
\]

**Proof.** Wm is odd by the recurrence. Let p be an odd prime dividing Wm and put \(D=t^2-4\). If p divided D, then t≡±2 (mod p), and the recurrence gives \(V_n(t)\equiv2(\pm1)^n\pmod p\), which is nonzero. Hence p∤D.

Let α be a root of \(X^2-tX+1\) over \(\mathbb F_p\) or \(\mathbb F_{p^2}\). Since \(V_{2^m}(t)=0\pmod p\),
\[
\alpha^{2^{m+1}}=-1,
\qquad \alpha^{2^{m+2}}=1.
\]
Thus the multiplicative order of α divides \(2^{m+2}\) but not \(2^{m+1}\). As it is a divisor of a power of two, its order is exactly \(2^{m+2}\). If p also divided Wj, the same argument would force its order to be \(2^{j+2}\); hence m=j. No odd prime divides two distinct W terms, and 2 divides none. Therefore the terms are pairwise coprime. \(\square\)

### Consequence: an explicit source of new prime factors

For every prime factor p of Wm, the root α lies in the split or inert quadratic algebra, so its order divides p−1 or p+1. Therefore
\[
p\equiv\pm1\pmod{2^{m+2}}.
\]
But the product of all prime factors, counted with multiplicity, is \(W_m\equiv-1\pmod{2^{m+2}}\). Hence at least one prime factor of each Wm satisfies
\[
p_m\equiv-1\pmod{2^{m+2}}.
\]
Since the Wm are pairwise coprime, these selected prime factors are all distinct. This proves an infinite supply of distinct prime divisors with increasingly strong 2-adic congruence, although it does not prove that the Wm themselves are prime.

## 3. The 2-power order gives an automatic N+1 witness

This connects Programme B directly to the Lenstra certificate work.

Take
\[
N=W_m(t)=V_n(t),\qquad n=2^m,\qquad Q=4n=2^{m+2}.
\]
We already proved \(Q\mid N+1\). In the quadratic algebra
\[
R_N=(\mathbb Z/N\mathbb Z)[z]/(z^2-tz+1),
\]
the element z has norm 1. Since \(V_n(t)=z^n+z^{-n}=0\pmod N\),
\[
z^{2n}=-1,
\qquad z^{4n}=1.
\]
Thus z has exact order Q. Moreover
\[
\gcd\big(\operatorname{Norm}(z^{Q/2}-1),N\big)
=\gcd(4,N)=1,
\]
because N is odd. So the N+1-side order witness is supplied by the sequence definition itself; it is not discovered by a search.

For any odd prime p dividing N, the ramified case is impossible: its norm-one group has order 2p, which cannot contain an element of order divisible by 8. In the split and inert cases, the norm-one group has order p−1 or p+1. Therefore the stronger conclusion is
\[
p\equiv1\quad\text{or}\quad-1\pmod Q,
\]
not merely one of the four roots of \(x^2\equiv1\pmod Q\). If \(Q>N^{1/3}\), two Lenstra DRC searches decide primality of N. If Q alone is too small, a certified odd factor \(F\mid N-1\) can be combined by CRT; when the N−1 and N+1 order data live in the same norm-one algebra, the signs remain correlated and there are still only two classes.

## 4. Actual DRC decisions for Lucas candidates (E-025)

The initial prototype conservatively used all four roots of x²=1 modulo 2^e. The norm-one group-order argument above sharpens this to two classes; the later E-027 implementation uses the sharper result. E-025 remains a useful independent cross-check of the original four-class search.

| t | m | n=2^m | N=V_n(t) | DRC outcome |
|---:|---:|---:|---:|---|
| 3 | 2 | 4 | 47 | prime |
| 3 | 3 | 8 | 2207 | prime |
| 5 | 1 | 2 | 23 | prime |
| 5 | 2 | 4 | 527 | composite: 17·31 |
| 7 | 1 | 2 | 47 | prime |
| 7 | 2 | 4 | 2207 | prime |
| 9 | 1 | 2 | 79 | prime |
| 11 | 1 | 2 | 119 | composite: 7·17 |

The examples outside the DRC threshold are marked as such in the raw file, rather than being counted as successful tests. In the eight applicable cases, DRC made six prime decisions and recovered factors for two composites.

Raw data: `research/lucas-v-drc-certificates.json`. Script: `scripts/lucas_v_drc_certificates.py`.

## 5. Additional digit-family certificates

The digit-family results from Session 04 remain useful as a candidate-generation/certification link:

- \(P(1,0,k)=10^{2k}+1=100^k+1\) can be prime only if k is a power of two. The value at k=1 is 101, with a complete Pocklington certificate.
- For \(P(9,2,k)=9\cdot10^{2k}+2\cdot10^k+9\), every even k is composite by the factorization from Session 04. The odd-k values at k=1,3,5 are certified primes: 929, 9,002,009 and 90,000,200,009.

These finite certificates do not establish an infinite prime family. Full witness checks are in `research/digit-family-certificates.json` and are reproduced by `scripts/digit_family_certificates.py`.

## 6. What remains open

The pairwise-coprime result rules out a fixed prime divisor recurring through the entire \(W_m\) sequence. It does not rule out each Wm being composite with entirely new prime factors. The central remaining question is still whether, for fixed odd t≥3, infinitely many terms of
\[
W_{m+1}=W_m^2-2,
\qquad W_1=t^2-2,
\]
are prime. No proof is claimed.

## 7. Stronger Lucas N+1 certificates (E-027)

The automatic 2-power order from \(V_{2^m}(t)\) can be combined with a random norm-one witness for the odd part of \(N+1\), all in the same quadratic algebra. The product Q divides the local norm-one group order at every prime p|N. Because the group has size p−1 or p+1 (the ramified case is excluded by the 2-power order), every p lies in just two classes modulo Q.

Five Lucas values were deterministically proven prime this way. The largest was
\[
V_{32}(39)=803380655613883946015917067701730321157877156120319,
\]
a 51-digit, 170-bit prime. Its known modulus Q has 169 bits. The actual Lenstra DRC algorithm returned only 1 and N in the two classes. A second 40-digit prime, \(V_{32}(17)\), was certified similarly. Exact data and all norm/gcd witnesses are in `research/lucas-v-plus1-certificates.json`.

This does not prove infinitely many prime Lucas values. It shows that the recurrence can supply part of a proof object and that the remaining odd part can be filled by a compact norm-one order witness.

## 8. One-algebra multi-Q composite control (E-028)

A 61-bit composite was constructed with proven prime factors 600960379 and 2804481763. In the algebra \(z^2-3z+1\), one norm-one element certifies order divisible by \(Q=10007\cdot10009\) at both factors. The factors have opposite local splitting signs, so they occupy the two classes modulo Q. Lenstra DRC returns both factors. This validates the composite branch for the same-algebra, product-Q construction.

## 9. Partial-factor Lucas certificates in the genuine Lenstra window (E-029)

To demonstrate that the DRC algorithm is doing indispensable work, we deliberately withheld most of the known N+1 factorization. For each of four candidates, we selected only enough recursively proven odd prime powers so that
\[
N^{1/3}<Q<\sqrt N.
\]
The automatic Lucas order contributes the factor \(2^{m+2}\). The selected odd factors contribute the rest of Q, with their recursive Pocklington trees. All witnesses are in the same norm-one algebra, so the only classes are ±1 modulo Q.

| t | m | N (bits) | Q (bits) | Outcome |
|---:|---:|---:|---:|---|
| 17 | 5 | 131 | 44 | Prime; DRC classes {1}, {N} |
| 39 | 5 | 170 | 57 | Prime; DRC classes {1}, {N} |
| 15 | 6 | 250 | 84 | Prime; DRC classes {1}, {N} |
| 77 | 6 | 402 | 134 | Prime; DRC classes {1}, {N} |

The largest number is a 121-digit prime:
\[
V_{64}(77)=5379194850889025375225257592421735500099248499736697765386815105183406532850234975945250266288415825354950051985876035327.
\]
The 76-digit example is \(V_{64}(15)=1397900132187354072277893447262130458103579955456913220674129437430176457727\).
This is a stronger demonstration than using the full N+1 factorization: Q is below the square root, so the direct norm-one size bound does not settle primality; the polynomial-time Lenstra divisor-in-residue-class algorithm is the deciding step. The independent verifier replays the recursive prime certificates, all ring-order gcd checks, and both DRC calls. In the 121-digit case only the selected N+1 prime powers are proved and used; the remaining cofactor is not assumed prime or fully factored.
