# Unified framework: generate → restrict → certify

## The pipeline

```
structure  →  candidate family  →  divisibility analysis  →  certificate
   |                |                     |                      |
 digit/algebraic   N(k)               fixed divisors        N−1, N+1 or
 recurrence        domain             covering systems       elliptic order
```

The two programmes meet when the structure itself supplies factorization information about N−1 or N+1.

## Three worked instances

### 1. Smooth-shift families: N = c·2^n + 1

- Generation: one parameter, explicit.
- Divisibility: periodic sieve in n modulo ord_p(2).
- Certificate: N−1 = c·2^n is fully factored if c is. Pocklington/Proth applies with one witness.
- Status: individual primes proven (E-009, E-013); infinitude open.

### 2. Cunningham chains: N = 2p+1

- Generation: extend a prime by doubling plus one.
- Divisibility: p must be 5 mod 6 and avoid further residue classes (admissibility 0.0989 for length 2).
- Certificate: N−1 = 2p, recursively certified from p. The chain 89 → ... → 2879 was proven term by term (E-019).
- Status: the purest recursive certificate; infinitude is Hypothesis H.

### 3. Centered palindromes: N = a·10^(2k) + b·10^k + a

- Generation: digit structure.
- Divisibility: last digit, 3, 11, algebraic factors, and a covering system for (9,4); the quadratic character adds no new exclusion (E-018).
- Certificate: none from structure; 23 classes have probable primes only.
- Status: 67/90 proven barren; infinitude open.

## The certificate budget

A certificate for N costs about log2 N modular squarings, plus one exponentiation per distinct prime in the certified part. Generation supplies the factorization that determines how many of those exponentiations are needed. With the N^(2/3) criterion (PL-P-016), a verifier needs F−Q ≥ N^(2/3), where F− | N−1 and Q is an odd prime power dividing N+1. Structure is valuable exactly to the extent that it makes F− and Q large and known.

## Design principles extracted

1. Prefer families where one of N±1 is fully factored by construction (Proth, Mersenne, Cunningham).
2. If both sides are partial, use the N^(2/3) criterion rather than the N threshold.
3. Recurse when the next member's N−1 is the previous member times a small factor.
4. Treat a passing probable-prime test as a candidate, never as a certificate.
5. Measure the exponent length, not the constant factors: at 10^9 digits it dominates everything.

## What the framework does not do

It does not produce primes from nothing. Every certificate presupposes a candidate that survived a search or a construction. It does not prove infinitude. And it does not remove the b squarings at b = 3.32·10^9 bits; the billion-digit pathway remains a resource problem unless a structural theorem makes the exponentiation chain shorter.
