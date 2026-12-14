#!/usr/bin/env python3
"""Recursive Pocklington primality-certificate builder and independent verifier.

SymPy is used only for factor discovery. Every accepted prime is justified by
trial division at the leaves or by a recursively verified Pocklington proof.
"""
from __future__ import annotations

from functools import lru_cache
from math import gcd, isqrt, prod
import random
from typing import Any

import sympy as sp

LEAF_LIMIT = 1_000_000
FACTOR_LIMIT = 2_000_000
WITNESS_LIMIT = 10_000


def trial_prime(n: int) -> bool:
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    if n % 3 == 0:
        return n == 3
    d = 5
    step = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += step
        step = 6 - step
    return True


def _find_witness(n: int, q: int, rng: random.Random) -> int | None:
    exp = (n - 1) // q
    # Deterministic low bases first, then reproducible random bases.
    for a in range(2, 1000):
        if gcd(a, n) > 1:
            continue
        if pow(a, n - 1, n) == 1 and gcd(pow(a, exp, n) - 1, n) == 1:
            return a
    for _ in range(WITNESS_LIMIT - 998):
        a = rng.randrange(2, n - 1)
        if gcd(a, n) > 1:
            continue
        if pow(a, n - 1, n) == 1 and gcd(pow(a, exp, n) - 1, n) == 1:
            return a
    return None


class RecursivePocklington:
    def __init__(self, seed: int = 0x504F434B):
        self.rng = random.Random(seed)
        self.cache: dict[int, dict[str, Any] | None] = {}
        self.active: set[int] = set()

    def certify(self, n: int, depth: int = 0) -> dict[str, Any] | None:
        if n in self.cache:
            return self.cache[n]
        if n in self.active or n < 2:
            return None
        if n <= LEAF_LIMIT:
            cert = {"n": str(n), "method": "trial_division", "trial_bound": isqrt(n), "prime": trial_prime(n)}
            self.cache[n] = cert if cert["prime"] else None
            return self.cache[n]
        # This is only a rejection filter. A positive result is never accepted
        # without a recursive proof object.
        if not bool(sp.isprime(n)):
            self.cache[n] = None
            return None

        self.active.add(n)
        try:
            try:
                raw = sp.factorint(n - 1, limit=FACTOR_LIMIT)
            except Exception:
                raw = sp.factorint(n - 1)
            if prod(int(p) ** int(e) for p, e in raw.items()) != n - 1:
                return None

            # Build a certified partial factor F of n-1 until F > sqrt(n).
            prime_factors: list[tuple[int, int, dict[str, Any]]] = []
            F = 1
            for p_sym, e_sym in sorted(raw.items(), key=lambda pe: int(pe[0])):
                p, e = int(p_sym), int(e_sym)
                if p <= 1 or not bool(sp.isprime(p)):
                    continue
                p_cert = self.certify(p, depth + 1)
                if p_cert is None:
                    continue
                prime_factors.append((p, e, p_cert))
                F *= p ** e
                if F * F > n:
                    break
            if F * F <= n:
                return None

            witnesses: dict[str, int] = {}
            for p, e, _ in prime_factors:
                a = _find_witness(n, p, self.rng)
                if a is None:
                    return None
                witnesses[str(p)] = a

            cert = {
                "n": str(n),
                "method": "pocklington",
                "F": str(F),
                "cofactor": str((n - 1) // F),
                "factors": [
                    {"q": str(p), "exponent": e, "certificate": p_cert}
                    for p, e, p_cert in prime_factors
                ],
                "witnesses": witnesses,
            }
            if not verify_certificate(cert):
                return None
            self.cache[n] = cert
            return cert
        finally:
            self.active.discard(n)


def verify_certificate(cert: dict[str, Any]) -> bool:
    n = int(cert["n"])
    if cert["method"] == "trial_division":
        return n >= 2 and cert.get("prime") is True and trial_prime(n) and int(cert["trial_bound"]) == isqrt(n)
    if cert["method"] != "pocklington" or n <= 1:
        return False
    factors = cert.get("factors", [])
    if not factors:
        return False
    F = 1
    factor_primes = []
    for row in factors:
        q = int(row["q"])
        e = int(row["exponent"])
        if e <= 0 or not verify_certificate(row["certificate"]):
            return False
        if int(row["certificate"]["n"]) != q:
            return False
        F *= q ** e
        factor_primes.append(q)
    if F != int(cert["F"]) or (n - 1) % F != 0:
        return False
    if F * F <= n:
        return False
    if int(cert["cofactor"]) != (n - 1) // F:
        return False
    witnesses = cert.get("witnesses", {})
    for q in factor_primes:
        a = int(witnesses[str(q)])
        if pow(a, n - 1, n) != 1:
            return False
        if gcd(pow(a, (n - 1) // q, n) - 1, n) != 1:
            return False
    return True


def main():
    import argparse, json
    parser = argparse.ArgumentParser()
    parser.add_argument("n", type=int)
    args = parser.parse_args()
    cert = RecursivePocklington().certify(args.n)
    print(json.dumps(cert, indent=2))
    if cert is None:
        raise SystemExit(2)
    print("VERIFIED", verify_certificate(cert))


if __name__ == "__main__":
    main()
