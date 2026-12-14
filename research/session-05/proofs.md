# Session 05 · Proof records proposed for PRIME LAB

## PL-P-021 · Only power-of-two indices can give prime Lucas V terms

**Statement.** For t≥3 and n>1, if \(V_n(t)\) is prime, then t is odd and n is a power of two.

**Proof.** If t is even, all V_n are even and V_n>2 for n≥1. If t is odd and n is odd, the polynomial V_n(T) has odd parity, so t divides V_n(t); for n>1, V_n(t)>t, hence composite. The Session 03 theorem PL-P-018 says prime V_n has n prime or a power of two. The only even prime is 2, itself a power of two; every odd prime index has already been eliminated. Therefore n must be a power of two. □

## PL-P-022 · Pairwise coprimality of the Lucas power-of-two subsequence

**Statement.** For fixed odd t≥3, set \(W_m=V_{2^m}(t)\), m≥1. Then \(\gcd(W_m,W_j)=1\) whenever m≠j.

**Proof.** Each W_m is odd. If an odd prime p divides \(W_m\), it cannot divide \(D=t^2-4\), because t≡±2 mod p would force \(V_n(t)\equiv2(\pm1)^n\not\equiv0\). Let α be a root of \(X^2-tX+1\) in the relevant finite field. The congruence \(V_{2^m}(t)=0\pmod p\) gives \(\alpha^{2^{m+1}}=-1\), hence \(\alpha^{2^{m+2}}=1\), while \(\alpha^{2^{m+1}}\ne1\). Its order, a divisor of a power of two, is exactly \(2^{m+2}\). If p divides W_j too, the same order must equal \(2^{j+2}\), forcing m=j. Thus no odd prime divides two distinct terms; 2 divides none. □

## PL-P-023 · Prime factors and automatic 2-power order certificate

**Statement.** For odd t≥3, every prime factor p of \(W_m=V_{2^m}(t)\) satisfies \(p\equiv\pm1\pmod{2^{m+2}}\); at least one prime factor satisfies \(p\equiv-1\pmod{2^{m+2}}\). Moreover, if \(N=W_m\), then in \(R_N=(\mathbb Z/N\mathbb Z)[z]/(z^2-tz+1)\), z has norm one and exact order \(Q=2^{m+2}\).

**Proof.** The order argument in PL-P-022 gives order Q for the reduction of z modulo any p|N. The discriminant is nonzero modulo p. If it splits, the norm-one group has order p−1; if inert, it has order p+1. Thus Q divides p−1 or p+1. Also \(W_m\equiv-1\pmod Q\): it holds for \(W_1=t^2-2\equiv-1\pmod8\), and \(W_{m+1}=W_m^2-2\) propagates it. Since the product of prime factors is −1 modulo Q and each factor is ±1, at least one factor is −1. In the ring modulo N, \(z^{2^{m+1}}=-1\) follows from \(V_{2^m}(t)=z^{2^m}+z^{-2^m}=0\), so z has exact order Q and \(\operatorname{Norm}(z)=1\). □

## PL-P-024 · Two-class Lenstra criterion from one norm-one algebra

**Statement.** Let N be odd. Let K divide N+1 and have a known complete prime-power factorization, with 8|K. Suppose that for every prime power q^e exactly dividing K there is a norm-one unit h_q in the same quadratic algebra
\[
R_N=(\mathbb Z/N\mathbb Z)[z]/(z^2-Dz+1)
\]
whose reduction modulo every prime p|N has order divisible by q^e. The order condition is certified by h_q^{q^e}=1 and the norm-gcd condition at q^e/q. Then every prime divisor p|N satisfies
\[
p\equiv 1\quad\text{or}\quad -1\pmod K.
\]
If K>N^{1/3}, the two Lenstra DRC searches decide primality. If K≥N, the only possible positive representatives below or equal to N are 1 and N.

**Proof.** For each odd prime p|N, the norm-one group of the local quadratic algebra has order p−1 (split), p+1 (inert), or 2p (ramified). The certified orders for the pairwise-coprime prime powers q^e imply K divides the group order. Since 8|K and p is odd, K cannot divide 2p, so the ramified case is excluded. The local group order is therefore p−1 or p+1, which proves p≡±1 mod K. The two residue classes are 1 and K−1. If N is composite, its least prime factor is a proper divisor in one of the two classes, and Lenstra DRC finds it. □

This is stronger than the four-root consequence of p²≡1 mod 2^e: the norm-one group order supplies the sign, so only two classes are needed. The four-root statement remains a valid but weaker consequence if one discards the split/inert group-order distinction.

## PL-P-025 · Large norm-one order proves primality

**Statement.** Let N be odd and let K>2√N. Suppose K has a known complete prime-power factorization and a norm-one unit h in a quadratic algebra modulo N has order divisible by K after reduction modulo every prime divisor p|N. Then N is prime.

**Proof.** If N were composite, choose a prime p|N with p≤√N. The local norm-one group has order p−1, p+1, or 2p, and hence has order at most 2p≤2√N<K. It cannot contain an element whose order is divisible by K. Contradiction. □

The order hypothesis is checkable using h^K=1 and, for every prime q|K, gcd(N, Norm(h^{K/q}−1))=1. This is a direct Lucas/N+1-style certificate; it is classical group-order reasoning, not a new general primality theorem.

## PL-P-027 · Sharper direct bound when the order modulus excludes ramification

**Statement.** Under the hypotheses of PL-P-025, suppose additionally that 8|K. Then the ramified local norm-one group of order 2p is impossible for every odd prime p|N. Consequently, every such local group has order p−1 or p+1. Therefore
\[
K>\sqrt N+1\quad\Longrightarrow\quad N	ext{ is prime}.
\]

**Proof.** If p|N and p is odd, the ramified norm-one group has order 2p, whose 2-adic valuation is exactly one. It cannot contain an element whose order is divisible by 8. Thus the local algebra is split or inert, and its norm-one subgroup has order p−1 or p+1. If N were composite, choose a prime p|N with p≤√N. The order of the reduction of h is at most p+1≤√N+1, contradicting that it is divisible by K>√N+1. □

For the Lucas power-of-two family, K contains 2^{m+2}≥8 automatically. This sharpened bound means that some Session 05 Lucas certificates are already direct norm-one primality proofs; the deliberately partial E-029 moduli are chosen below √N to exercise Lenstra DRC itself.

## PL-P-026 · Automatic N+1 order for Lucas power-of-two terms

**Statement.** Let t≥3 be odd and N=V_{2^m}(t), m≥1. Put K_2=2^{m+2}. In
\[
R_N=(\mathbb Z/N\mathbb Z)[z]/(z^2-tz+1),
\]
the element z has norm one and exact order K_2. If an additional norm-one element h certifies an odd factor Q_o of N+1 (with a complete factorization and order witnesses for every prime power in Q_o), then K=K_2Q_o divides the norm-one group order modulo every p|N. Consequently every prime divisor p|N lies in exactly one of the two classes ±1 modulo K. If K>N^{1/3}, actual Lenstra DRC in those two classes decides N; if K>2√N, PL-P-025 proves N prime directly.

**Proof.** The recurrence identity gives V_{2^m}(t)=z^{2^m}+z^{-2^m}=0, so z^{2^{m+1}}=−1 and z^{2^{m+2}}=1. Thus its order is exactly K_2, and Norm(z)=1. The odd order witnesses certify Q_o in the same norm-one group. Since gcd(K_2,Q_o)=1, the local group order at every p|N is divisible by K. As 8|K, the ramified case of order 2p is excluded; the local order is p−1 or p+1. Hence p≡±1 modK. Apply Lenstra DRC or the size bound. □

**Experiment E-027.** Five Lucas candidates were proven prime, including a 40-digit, 131-bit value and a 51-digit, 170-bit value. The two largest cases were checked by actual Lenstra DRC in two classes and also satisfy PL-P-027's direct square-root order bound. Every prime factor in the displayed N+1 factorizations has a recursively verified Pocklington certificate or a trial-division leaf; every norm-one order witness was checked exactly.

**Experiment E-029.** Four candidates were proven in the strict range N^(1/3)<Q<√N, with Q=44, 57, 84 and 134 bits for 131-, 170-, 250- and 402-bit N respectively. These are the cases where Lenstra DRC, rather than the direct PL-P-027 bound, is essential.

## Classical basis and novelty status

PL-P-024 is an application of Lenstra's classical DRC theorem, and the use of combined order data is related to BLS Theorems 20–21. PL-P-021..023 are elementary/Lucas-order results; no priority claim is made without a broader literature check.
