# PRIME LAB · Session 05 · Programme A

## 1. The missing implementation is now reconstructed

Session 04 had the correct mathematical observation but its code enumerated multiples of a residue class up to \(\sqrt N\). That is an exact prototype, not the polynomial-time algorithm promised by Lenstra's theorem.

This session implements Lenstra's actual Section 1 Algorithm (1.2), based on the Euclidean recurrence and a quadratic reconstruction step.

### Lenstra DRC input

Given integers \(n,r,s\) satisfying
\[
0<r<s<n,\qquad \gcd(r,s)=1,\qquad s^3>n,
\]
the algorithm returns every positive divisor \(d\mid n\) with \(d\equiv r\pmod s\). Lenstra proves that there are at most 11 such divisors and that the algorithm takes \(O((\log n)^3)\) bit operations with schoolbook multiplication. The exact paper is *Divisors in Residue Classes*, Math. Comp. 42 (1984), 331–340.

Our implementation additionally requires \(\gcd(n,s)=1\). This is automatic in the PRIME LAB applications because \(s\) divides a product of factors of \(N-1\) and \(N+1\).

### Algorithm implemented

Set \(r^*\equiv r^{-1}\pmod s\) and \(r'\equiv r^*n\pmod s\), with \(0<r'<s\). Start with
\[
(a_0,b_0,c_0)=(s,0,0),
\]
\[
a_1\equiv rr^*\pmod s,\quad 0<a_1\le s,\qquad b_1=1,
\]
\[
c_1\equiv ((n-rr')/s)r^*\pmod s.
\]
For \(i\ge2\), choose the unique quotient \(q_i\) giving the alternating Euclidean remainders
\[
a_i=a_{i-2}-q_i a_{i-1},\quad
b_i=b_{i-2}-q_i b_{i-1},\quad
c_i\equiv c_{i-2}-q_i c_{i-1}\pmod s,
\]
with \(0\le a_i<a_{i-1}\) for even \(i\), and \(0<a_i\le a_{i-1}\) for odd \(i\).

For each \(c\equiv c_i\pmod s\), test
\[
|c|<s\quad(i\text{ even}),
\]
or
\[
2a_ib_i\le c\le n/s^2+a_ib_i\quad(i\text{ odd}).
\]
The candidate equations are
\[
xa_i+yb_i=c,\qquad (xs+r)(ys+r')=n.
\]
Writing \(u=a_i(xs+r)\), \(v=b_i(ys+r')\), one obtains
\[
uv=a_ib_in,\qquad u+v=cs+a_ir+b_ir',
\]
so \(u,v\) are the roots of an explicit quadratic. Every recovered factor is checked by exact division and exact residue reduction.

**Boundary detail:** the terminal Euclidean index with \(a_i=0\) must be processed before stopping. The implementation handles this case directly by recovering \(y\) from \(c=yb_i\), then checking the complementary factor \(ys+r'\). It also checks the \(y=0\) boundary. Omitting the terminal index would not faithfully implement the paper's proof.

The code is in `scripts/lenstra_drc.py`.

## 2. Validation of the algorithm

The DRC implementation was compared against an independent factor-pair enumeration:

| Validation | Cases | Mismatches |
|---|---:|---:|
| Exhaustive admissible triples, \(n\le250\) | 1,117,533 | 0 |
| Additional deterministic random cases up to 10 digits | 500 | 0 |
| Earlier small random and edge cases | 400 + 4 | 0 |
| **Total** | **1,118,433 + 4 edge cases** | **0** |

The reference checker enumerates factor pairs only up to \(\sqrt n\). The DRC implementation does not enumerate the residue class up to \(\sqrt n\); it follows the Euclidean recurrence and tests a bounded number of quadratic candidates per step.

The optional size benchmark (`scripts/benchmark_lenstra_drc.py`) exercised prime inputs and known-factor semiprimes at 128, 256, 512 and 1024 bits. On this execution environment the individual DRC calls took approximately 0.1–1.5 ms. These are Python prototype timings, not a universal performance claim. The input generator uses SymPy; the DRC implementation itself is standard-library only.

Raw results: `research/session-05-experiments.json` and `research/lenstra-benchmark.json`.

## 3. The two-class N−1/N+1 certificate now has its real algorithm

Suppose an odd integer \(N\) has:

- a completely factored \(F\mid N-1\), with scalar order witnesses proving \(F\mid\operatorname{ord}_p(a)\) for every prime \(p\mid N\);
- an odd prime power \(Q=q^e\mid N+1\), with a norm-one order witness proving \(Q\mid\operatorname{ord}_p(h)\) for every \(p\mid N\);
- \(\gcd(F,Q)=1\).

The norm-one group modulo an odd prime \(p\) has order \(p-1\) in the split case, \(p+1\) in the inert case, and \(2p\) in the ramified case. Since \(Q\) is an odd prime power coprime to \(N\), the ramified case cannot contain an element of order \(Q\). Thus \(Q\mid p-1\) or \(Q\mid p+1\), giving \(p\equiv\pm1\pmod Q\). Together with \(p\equiv1\pmod F\), every prime factor lies in one of two CRT classes modulo \(M=FQ\).

If \(M>N^{1/3}\), Lenstra DRC is applied to both classes. If the divisor lists contain only 1 and N, N is prime; any proper divisor found proves compositeness. If \(M\ge N\), the small representatives can be checked directly; otherwise the DRC hypotheses apply because \(M<N\), \(\gcd(N,M)=1\), and \(M^3>N\).

This completes the missing algorithmic part of Session 04 for the two-class case. The mathematical criterion is a direct application of Lenstra's classical theorem, not a new asymptotic primality theorem.

## 4. A composite that passes both order-witness stages

Session 04 had not tested a composite satisfying both the scalar \(N-1\) and norm-one \(N+1\) witness conditions. We constructed one:
\[
N=9,979,390,346,943,826,638,007
\]
with proven prime factors
\[
p_+=60,013,200,343,\qquad p_-=166,286,588,449.
\]
The factor certificates for both factors are complete Pocklington certificates and are checked by `scripts/run_session_05.py`.

For \(F=100003\), \(Q=100019\), \(M=FQ\), the composite has a scalar witness and a norm-one witness satisfying the full order conditions. Its two CRT divisor classes return:

- class \(1\pmod M\): \(\{1,p_+\}\);
- class \(r_-=6,251,387,537\pmod M\): \(\{p_-,N\}\).

This is the first explicit composite in this research line that survives the complete order-witness filters and is then factored by DRC. It validates the composite branch, not just prime examples.

## 5. Several independent odd prime powers

The same argument extends to distinct odd prime powers \(Q_i=q_i^{e_i}\mid N+1\), using a separate norm-one algebra and witness for each \(Q_i\). Each prime divisor then has an independent sign \(\pm1\) modulo each \(Q_i\), and hence belongs to one of \(2^w\) CRT classes modulo
\[
M=F\prod_{i=1}^w Q_i.
\]

A two-Q composite was constructed with four distinct sign patterns. The four DRC classes returned its two proper prime factors separately. The explicit 110-bit example, scalar witness, both ring witnesses, discriminant splitting checks, Pocklington certificates for its factors, and all four DRC outputs are in `research/session-05-experiments.json`.

The number of residue classes is \(2^w\), so this is polynomial in the input bitlength when \(w=O(\log\log N)\), and is especially practical for fixed small \(w\). It is not a polynomial-time claim for unrestricted growing \(w\).

Related multiple-factor N−1/N+1 criteria are classical; see the BLS Theorem 21 comparison in `literature-comparison.md`. No novelty claim is made for the underlying order argument.

## 6. A stronger same-algebra rule: two classes, not four

The earlier four-root argument used only \(p^2\equiv1\pmod{2^e}\). It discards information: an order witness lives in the norm-one subgroup, whose order in the unramified cases is exactly \(p-1\) or \(p+1\). Since the ramified group has order \(2p\) and cannot contain an element of order divisible by 8, an order witness for \(2^e\), \(e\ge3\), forces
\[
p\equiv 1\quad\text{or}\quad -1\pmod{2^e}.
\]

More generally, if several pairwise-coprime prime powers \(q_i^{e_i}\) are certified by elements in the **same** quadratic algebra, their product \(Q\) divides the same local norm-one group order. All signs are then correlated: every prime divisor lies in just two classes, \(\pm1\pmod Q\). Separate quadratic algebras can produce independent signs and up to \(2^w\) classes, as in the earlier multi-Q experiment.

This same-algebra aggregation is used in E-027 for Lucas candidates and in E-028 for a composite that passes two odd prime-power order tests. See `research/session-05/proofs.md` (PL-P-024..027).

A stronger direct consequence is available when 8|Q. The ramified group of order 2p is then excluded, so every local group has order p−1 or p+1. If Q>√N+1, a proper prime factor p≤√N cannot have an order divisible by Q. This gives a direct norm-one primality certificate without running DRC (PL-P-027).

## 7. Same-algebra aggregation: large Lucas candidates and a composite control

For \(N=V_{2^m}(t)\), the recurrence supplies an automatic norm-one element of order \(2^{m+2}\) in the quadratic algebra with parameter t. Factor \(N+1\), prove the factors, and find one additional norm-one element whose order contains the product of the odd prime powers. All witnesses live in the same local norm-one group, so the combined modulus Q gives only two possible prime-factor classes, \(\pm1\pmod Q\).

**E-027:** five candidates were proven prime. The strongest were:

- t=17, m=5: a 40-digit, 131-bit prime; Q has 129 bits and Lenstra DRC returned only 1 and N.
- t=39, m=5: a 51-digit, 170-bit prime; Q has 169 bits and Lenstra DRC returned only 1 and N.

All prime factors in the displayed N+1 factorizations now carry recursive Pocklington certificates (with exact trial division at small leaves); every order/gcd condition was independently checked. The automatic 2-power witness and all odd prime-power witnesses live in the same algebra. The two largest Q values also exceed √N+1, so PL-P-027 already proves them directly; DRC was additionally run and returned only {1,N}. The script is `scripts/lucas_v_plus1_certificates.py`; raw witnesses and recursive proof trees are in `research/lucas-v-plus1-certificates.json`.

### Projected norm-one witness discovery (E-030)

For a prime Lucas candidate N, the quadratic discriminant D=t²−4 is a non-square modulo N: the identity \(D U_n(t)^2=V_n(t)^2-4\equiv-4\pmod N\), together with \(N\equiv-1\pmod8\), gives \((D/N)=-1\). Thus the norm-one group in the quadratic field has order N+1. The map \(w\mapsto w/ar w\) is onto this group. Instead of sampling h and hoping \(h^{Q_o}=1\), sample g and project
\[
h=g^{(N+1)/Q_o}.
\]
For a true prime candidate this automatically lands in the Q_o-torsion subgroup. The proof verifier still checks \(h^{Q_o}=1\) and every norm-gcd condition exactly; projection is only a witness-discovery optimization. With the same deterministic seeds, the t=17 and t=39 cases dropped from 421 and 660 raw trials to 2 and 1 projected trials. This is E-030, not a change to the certificate's logical assumptions.

**E-028:** a 61-bit composite with two Pocklington-proven prime factors satisfies a product-Q norm-one order certificate in one algebra for Q=10007·10009. Lenstra DRC finds both proper factors in its two classes. Raw data: `research/norm-one-multiq-composite.json`; script: `scripts/norm_one_multiq_composite.py`.

**E-029:** four larger Lucas candidates were certified using only a *selected partial factor* of N+1, chosen so that
\[
N^{1/3}<Q<\sqrt N.
\]
The selected Q sizes were 44 bits for a 131-bit prime, 57 bits for a 170-bit prime, 84 bits for a 250-bit (76-digit) prime, and 134 bits for a 402-bit (121-digit) prime. For each, all selected odd prime powers were recursively Pocklington-certified, the 2-power order was automatic, and the actual Lenstra DRC searches returned exactly {1} and {N}. This deliberately enters the regime where neither direct representative inspection nor PL-P-027's stronger square-root bound suffices. Code: `scripts/lucas-v-drc-partial-certificates.py`; raw certificates: `research/lucas-v-drc-partial-certificates.json`.
