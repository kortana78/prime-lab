#!/usr/bin/env python3
"""Lenstra's divisors-in-residue-classes algorithm (1984).

This implementation follows H. W. Lenstra Jr., "Divisors in Residue Classes",
Mathematics of Computation 42 (1984), pp. 331-340, Section 1, Algorithm (1.2).

Application-specific preconditions used here:
    0 < r < s < n,
    s**3 > n,
    gcd(r,s) = gcd(n,s) = 1.

The extra condition gcd(n,s)=1 is automatic in the PRIME LAB applications,
because s divides a product of divisors of N-1 and N+1. This avoids the
separate zero-complement case in the paper's general algorithm.

The algorithm returns every positive divisor d of n satisfying d == r (mod s).
It uses O(log s) Euclidean steps and O(1) candidate quadratic equations per
step when s**3 > n, giving O((log n)^3) bit operations with schoolbook integer
arithmetic, as in Lenstra's paper.
"""
from __future__ import annotations

from dataclasses import dataclass
from itertools import product
from math import gcd, isqrt
from typing import Iterable


@dataclass(frozen=True)
class DRCResult:
    divisors: tuple[int, ...]
    euclidean_steps: int
    candidate_values: int
    quadratic_tests: int


def _ceil_div(a: int, b: int) -> int:
    if b <= 0:
        raise ValueError("b must be positive")
    return -((-a) // b)


def divisors_in_residue_class(n: int, r: int, s: int) -> DRCResult:
    """Return all positive divisors d|n with d ≡ r (mod s).

    It is essential to use exact integer arithmetic throughout. The routine
    raises ValueError when its Lenstra-theorem preconditions are not met.
    """
    if n <= 1 or not (0 < r < s < n):
        raise ValueError("Require n>1 and 0<r<s<n")
    if s * s * s <= n:
        raise ValueError("Require s^3 > n")
    if gcd(r, s) != 1:
        raise ValueError("Require gcd(r,s)=1")
    if gcd(n, s) != 1:
        raise ValueError("This implementation requires gcd(n,s)=1")

    r_star = pow(r, -1, s)
    r_prime = (r_star * n) % s
    if r_prime == 0:
        raise AssertionError("gcd(n,s)=1 must imply r_prime != 0")

    # Lenstra's Euclidean sequences a_i,b_i,c_i (paper, pp. 332-333).
    a = [s]
    b = [0]
    c = [0]

    a1 = (r_prime * r_star) % s
    if a1 == 0:
        a1 = s  # choose the positive representative 0 < a_1 <= s
    b1 = 1
    c1 = (((n - r * r_prime) // s) * r_star) % s
    a.append(a1)
    b.append(b1)
    c.append(c1)

    found: set[int] = set()
    candidate_values = 0
    quadratic_tests = 0
    i = 0

    while True:
        if i >= 2:
            # For even i use the ordinary Euclidean remainder in [0,a_{i-1});
            # for odd i use the positive remainder in (0,a_{i-1}].
            if i % 2 == 0:
                q_i = a[i - 2] // a[i - 1]
            else:
                q_i = (a[i - 2] - 1) // a[i - 1]
            a.append(a[i - 2] - q_i * a[i - 1])
            b.append(b[i - 2] - q_i * b[i - 1])
            c.append((c[i - 2] - q_i * c[i - 1]) % s)

        A, B, C = a[i], b[i], c[i]
        if A == 0:
            # The terminal Euclidean index is included in Lenstra's search.
            # Here c = y*B and -s < c < s, so there are at most two
            # representatives of C modulo s to test. Recover the complementary
            # factor ys+r' directly; x is not determined when A=0.
            if B == 0:
                raise AssertionError("terminal Euclidean pair cannot be (0,0)")
            terminal_cs = [C] if C == 0 else [C, C - s]
            for cc in terminal_cs:
                candidate_values += 1
                if cc % B != 0:
                    continue
                y = cc // B
                if y < 0:
                    continue
                e = y * s + r_prime
                if e > 0 and n % e == 0:
                    d = n // e
                    if d > 0 and d % s == r:
                        found.add(d)
            break

        # c ≡ c_i (mod s), with the interval from Lenstra's (1.3).
        if i % 2 == 0:
            low, high = -s + 1, s - 1
        else:
            low = 2 * A * B
            high = (n + A * B * s * s) // (s * s)

        k_min = _ceil_div(low - C, s)
        k_max = (high - C) // s
        for k in range(k_min, k_max + 1):
            cc = C + k * s
            candidate_values += 1

            # Solve x*A+y*B=cc and (x*s+r)(y*s+r_prime)=n.
            # With u=A(xs+r), v=B(ys+r_prime), u,v are roots of
            # T^2 - (cc*s + A*r + B*r_prime)T + A*B*n = 0.
            T = cc * s + A * r + B * r_prime
            discriminant = T * T - 4 * A * B * n
            quadratic_tests += 1
            if discriminant < 0:
                continue
            root = isqrt(discriminant)
            if root * root != discriminant or (T + root) % 2:
                continue
            roots = ((T + root) // 2, (T - root) // 2)

            if B == 0:
                # i=0: x is fixed by A*x=cc. Check the complementary factor.
                if cc % A:
                    continue
                x = cc // A
                d = x * s + r
                if d > 0 and n % d == 0:
                    e = n // d
                    if e >= r_prime and (e - r_prime) % s == 0:
                        found.add(d)
                continue

            for u, v in (roots, roots[::-1]):
                if u % A or v % B:
                    continue
                X = u // A - r
                Y = v // B - r_prime
                if X % s or Y % s:
                    continue
                x = X // s
                y = Y // s
                if x < 0 or y < 0:
                    continue
                d = x * s + r
                e = y * s + r_prime
                if d > 0 and e > 0 and d * e == n:
                    found.add(d)

        i += 1
        if i > 4 * (s.bit_length() + 1) + 20:
            raise RuntimeError("Euclidean recurrence did not terminate as expected")

    # The lemma in Lenstra's proof is applied with y>0. The omitted boundary
    # y=0 means the complementary factor equals r_prime; handle it explicitly.
    if n % r_prime == 0:
        d = n // r_prime
        if d > 0 and d % s == r:
            found.add(d)

    # Defensive final checks: every returned value is a genuine divisor in class.
    for d in found:
        if d <= 0 or n % d != 0 or d % s != r:
            raise AssertionError("internal DRC candidate failed exact verification")

    return DRCResult(tuple(sorted(found)), i + 1, candidate_values, quadratic_tests)


def crt_pair(a: int, m: int, b: int, n: int) -> tuple[int, int]:
    """CRT for coprime positive moduli. Returns (least residue, product)."""
    if m <= 0 or n <= 0 or gcd(m, n) != 1:
        raise ValueError("CRT moduli must be positive and coprime")
    t = ((b - a) * pow(m, -1, n)) % n
    modulus = m * n
    return (a + m * t) % modulus, modulus


def crt_many(residues: Iterable[int], moduli: Iterable[int]) -> tuple[int, int]:
    residues = list(residues)
    moduli = list(moduli)
    if len(residues) != len(moduli) or not residues:
        raise ValueError("residues and moduli must have same nonzero length")
    x, modulus = residues[0] % moduli[0], moduli[0]
    for residue, next_modulus in zip(residues[1:], moduli[1:]):
        x, modulus = crt_pair(x, modulus, residue % next_modulus, next_modulus)
    return x, modulus


def signed_residue_classes(F: int, Q_prime_powers: Iterable[tuple[int, int]]):
    """Return CRT residues r_epsilon modulo M=F*prod(q_i**e_i).

    Each entry in Q_prime_powers is (q_i,e_i), with distinct odd primes q_i.
    The sign vector epsilon ranges independently over {+1,-1}^w.
    """
    factors = list(Q_prime_powers)
    moduli = [F] + [q**e for q, e in factors]
    if F <= 0 or not factors:
        raise ValueError("Need F>0 and at least one odd prime-power factor")
    if any(q <= 2 or e <= 0 for q, e in factors):
        raise ValueError("Each q_i must be an odd prime and e_i positive")
    for i in range(len(moduli)):
        for j in range(i):
            if gcd(moduli[i], moduli[j]) != 1:
                raise ValueError("F and Q_i factors must be pairwise coprime")
    out = {}
    for signs in product((1, -1), repeat=len(factors)):
        r, M = crt_many([1, *signs], moduli)
        if gcd(r, M) != 1:
            raise AssertionError("a signed CRT residue must be a unit")
        out[signs] = r
    return out, math_product(moduli)


def math_product(values: Iterable[int]) -> int:
    out = 1
    for value in values:
        out *= value
    return out


def multi_class_divisor_search(n: int, F: int, Q_prime_powers: Iterable[tuple[int, int]]):
    """Run Lenstra DRC in all 2^w sign classes.

    This decides primality only when the separate order witnesses establishing
    the residue restrictions are also supplied and verified by the caller.
    """
    factors = list(Q_prime_powers)
    classes, M = signed_residue_classes(F, factors)
    if not (M < n and M**3 > n and gcd(n, M) == 1):
        raise ValueError("Require M<n, M^3>n, and gcd(n,M)=1")
    results = {}
    for signs, residue in classes.items():
        results[signs] = divisors_in_residue_class(n, residue, M)
    all_plus = (1,) * len(factors)
    all_minus = (-1,) * len(factors)
    prime_pattern = (
        results[all_plus].divisors == (1,)
        and results[all_minus].divisors == (n,)
        and all(result.divisors == () for signs, result in results.items()
                if signs not in (all_plus, all_minus))
    )
    return M, results, prime_pattern


def ring_mul(x: tuple[int, int], y: tuple[int, int], D: int, N: int) -> tuple[int, int]:
    """Multiply in (Z/NZ)[t]/(t^2-D*t+1)."""
    u, v = x
    U, V = y
    return ((u * U - v * V) % N, (u * V + v * U + D * v * V) % N)


def ring_pow(x: tuple[int, int], exponent: int, D: int, N: int) -> tuple[int, int]:
    out = (1, 0)
    base = (x[0] % N, x[1] % N)
    e = exponent
    while e:
        if e & 1:
            out = ring_mul(out, base, D, N)
        base = ring_mul(base, base, D, N)
        e >>= 1
    return out


def ring_norm(x: tuple[int, int], D: int, N: int) -> int:
    u, v = x
    return (u * u + D * u * v + v * v) % N


def ring_sub_one(x: tuple[int, int], N: int) -> tuple[int, int]:
    return ((x[0] - 1) % N, x[1] % N)


def verify_scalar_order_witness(N: int, F: int, prime_divisors_F: Iterable[int], a: int) -> bool:
    if pow(a, N - 1, N) != 1:
        return False
    return all(gcd(pow(a, (N - 1) // q, N) - 1, N) == 1
               for q in prime_divisors_F)


def verify_norm_one_order_witness(
    N: int, Q: int, q: int, D: int, h: tuple[int, int]
) -> bool:
    if Q <= 1 or Q % q != 0:
        return False
    if ring_norm(h, D, N) != 1:
        return False
    if ring_pow(h, Q, D, N) != (1, 0):
        return False
    shorter = ring_pow(h, Q // q, D, N)
    norm_difference = ring_norm(ring_sub_one(shorter, N), D, N)
    return gcd(norm_difference, N) == 1


def square_root_one_classes_power_two(exponent: int) -> tuple[int, ...]:
    """All solutions of x^2 = 1 modulo 2^exponent, for exponent >= 3."""
    if exponent < 3:
        raise ValueError("exponent must be at least 3")
    modulus = 1 << exponent
    return (1, modulus - 1, 1 + (modulus >> 1), (modulus >> 1) - 1)


def two_power_order_residue_classes(F: int, exponent: int):
    """CRT classes for F | p-1 and 2^exponent | p^2-1.

    F must be odd and coprime to 2^exponent. Returns residues modulo
    M=F*2^exponent. The four 2-adic roots are exact for exponent >= 3.
    """
    Q = 1 << exponent
    if F <= 0 or F % 2 == 0 or gcd(F, Q) != 1:
        raise ValueError("F must be a positive odd integer coprime to 2^exponent")
    out = {}
    for residue in square_root_one_classes_power_two(exponent):
        r, M = crt_many([1, residue], [F, Q])
        if gcd(r, M) != 1:
            raise AssertionError("a square-root residue must be a unit")
        out[residue] = r
    return out, F * Q


def two_power_divisor_class_search(n: int, F: int, exponent: int):
    """Run Lenstra DRC in all four classes from F|p-1 and 2^e|p^2-1.

    The caller must separately verify the scalar and norm-one order witnesses
    which establish those restrictions for every prime p|n.
    """
    classes, M = two_power_order_residue_classes(F, exponent)
    if not (M < n and M**3 > n and gcd(n, M) == 1):
        raise ValueError("Require M<n, M^3>n, and gcd(n,M)=1")
    results = {root: divisors_in_residue_class(n, residue, M)
               for root, residue in classes.items()}
    return M, classes, results
