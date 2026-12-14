# Session 05 · Unified candidate generation and certification

Session 05 produced two particularly clear candidate-to-proof pipelines.

## 1. Combined N−1/N+1 orders → CRT classes → Lenstra DRC

A scalar order witness on a fully factored part of N−1 gives
\[
F\mid p-1
\]
for every prime divisor p of N. A norm-one order witness for an odd prime power Q|N+1 gives
\[
Q\mid p^2-1,
\]
so p lies in one of two CRT classes modulo FQ. The actual Lenstra DRC algorithm finds every divisor in each class in polynomial time when FQ>N^(1/3).

If all certified prime-power orders are in the same norm-one algebra, the local group order is p−1 or p+1 (ramification is excluded by an order factor divisible by 8). The signs are correlated: there are only two classes, ±1 modulo the full product Q. If independent order witnesses live in different quadratic algebras, their signs can vary independently and up to 2^w CRT classes may be required.

The crucial distinction from Session 04 is that this session contains the real Euclidean/quadratic DRC algorithm, including terminal-index handling, rather than a square-root enumeration.

## 2. Lucas V power-of-two values → automatic N+1 order witness → DRC

For odd t and n=2^m,
\[
N=V_n(t),\qquad N\equiv-1\pmod{4n}.
\]
The element z in \((\mathbb Z/N\mathbb Z)[z]/(z^2-tz+1)\) has norm one and exact order 4n because \(V_n(t)=0\pmod N\). Thus the sequence itself supplies the N+1-side order witness. Once additional odd factors of N+1 are certified in the same algebra, every prime factor of N lies in just two classes modulo the product Q. If Q>N^(1/3), Lenstra DRC decides N. If Q>√N+1 and 8|Q, the group-order bound already proves primality directly; otherwise DRC is essential in the interval N^(1/3)<Q<√N.

This proves several small Lucas values prime and exposes factors of two composite examples, with no search for the N+1 witness.

## 3. Why the connection matters

The structural family supplies algebraic order information before any factoring. The primality algorithm turns this information into a deterministic divisor search. Conversely, the DRC criterion suggests how to prioritize families: prefer those where N+1 or N−1 has a large factor whose order can be certified directly from the defining recurrence.

The method does not solve the infinitude of prime Lucas terms or centered-palindrome terms. It creates an executable bridge from family structure to deterministic proof for individual candidates.

## 3. Lucas recurrence → partial factor of N+1 → same-algebra order → two-class DRC

For \(N=V_{2^m}(t)\), the element z automatically has order \(2^{m+2}\) in the norm-one algebra. A second element h can certify the odd prime powers of a known factor of \(N+1\). Since the witnesses are in the same algebra, every prime divisor p|N has \(p\equiv\pm1\pmod Q\), where Q is the product of the certified powers. If Q>N^{1/3}, Lenstra DRC decides N in two classes. This produced a 51-digit proven prime.

The same machinery was tested on a composite passing the product-Q order conditions; DRC recovered both proper factors.

## 4. Demonstration in the strict Lenstra window

E-029 selected only enough N+1 prime powers to keep Q below √N but above N^(1/3). Four Lucas candidates (131-, 170-, 250-, and 402-bit) were then decided by the actual Lenstra algorithm in two classes. The 250-bit example is a 76-digit proven prime. This separates the role of the DRC algorithm from the stronger direct norm-one bound.
