# Unified framework · Session 04

## Structure → residue classes → divisor search → primality

The session's main conceptual result is that a primality certificate can be converted into a *divisor search*:

```
structure of N±1  →  orders mod N  →  two classes modulo M = F−Q
                  →  DRC(N, r+, M), DRC(N, r−, M)  →  prime / composite
```

Why it works: the witnesses force every prime factor p of N into one of two CRT classes modulo M (p ≡ 1 mod F−, p ≡ ±1 mod Q). If M > N^(1/3), Lenstra's theorem finds all divisors in each class. A prime has only 1 and N; a composite has its least prime factor in a class. The decision is therefore deterministic.

## What changed with respect to session 03

Session 03 proved M ≥ N^(2/3) ⇒ prime using only the fact that p ≡ ±1 mod Q and p ≡ 1 mod F−, with an elementary inequality. Session 04 replaces the inequality by an algorithmic theorem about divisors in residue classes, lowering the threshold to N^(1/3). The price is a dependency on DRC: the proof is conditional on Lenstra's algorithm, and this repository implements only an exact prototype.

## Recursive certificates

Cunningham chains remain the cleanest recursive instance: N = 2p+1 has N−1 = 2p fully factored once p is proven, so each step is a Pocklington certificate. The chain 89 → 179 → 359 → 719 → 1439 → 2879 was certified term by term (E-019).

## Certificate-aware generation

A family is certificate-friendly when its formula exposes F− and Q. Three examples:

1. **c·2^n + 1:** N−1 fully factored; M ≥ N−1.
2. **c·2^n − 1:** N+1 fully factored; Q can be N+1.
3. **Cunningham chains:** N−1 = 2p with p the previous term.

The N^(1/3) criterion makes partially factored families more valuable: the product F−Q, not each side separately, is what must be large.

## Honest boundaries

- The framework does not generate primes; it certifies given candidates.
- It does not prove infinitude.
- The 10^9-digit target still costs about b squarings per candidate at b = 3.32·10^9 bits; no threshold improvement changes that.
- Lenstra's algorithm is a black box in the proof and is not implemented faithfully here.
