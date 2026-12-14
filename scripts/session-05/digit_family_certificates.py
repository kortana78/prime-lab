#!/usr/bin/env python3
"""Verify Pocklington certificates for selected centered-digit families.
Standard-library only.
"""
from __future__ import annotations
from math import gcd, prod
import json
from pathlib import Path


def is_prime_trial(n: int) -> bool:
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def check_pocklington(n: int, factors: dict[int, int], witnesses: dict[int, int]) -> dict:
    assert prod(q**e for q, e in factors.items()) == n - 1
    checks = {}
    for q, exponent in factors.items():
        assert is_prime_trial(q), f"factor base {q} not trial-prime"
        a = witnesses[q]
        fermat = pow(a, n - 1, n)
        g = gcd(pow(a, (n - 1) // q, n) - 1, n)
        assert fermat == 1 and g == 1, (n, q, fermat, g)
        checks[str(q)] = {"exponent": exponent, "witness": a,
                          "fermat_residue": fermat, "gcd": g}
    return {"N": str(n), "digits": len(str(n)),
            "N_minus_1_factorization": {str(q): e for q, e in factors.items()},
            "witness_checks": checks, "status": "Pocklington certificate verified"}


def main() -> None:
    certificates = [
        check_pocklington(101, {2: 2, 5: 2}, {2: 2, 5: 2}),
        check_pocklington(929, {2: 5, 29: 1}, {2: 3, 29: 2}),
        check_pocklington(9002009, {2: 3, 379: 1, 2969: 1},
                          {2: 3, 379: 2, 2969: 2}),
        check_pocklington(90000200009, {2: 3, 19: 1, 647: 1, 915157: 1},
                          {2: 3, 19: 2, 647: 2, 915157: 2}),
    ]
    data = {
        "experiment": "E-026",
        "families": {
            "P(1,0,k)": "10^(2k)+1 = 100^k+1; prime values require k a power of two",
            "P(9,2,k)": "9*10^(2k)+2*10^k+9; even k composite by the session-04 factorization",
        },
        "verified_prime_certificates": certificates,
        "exact_composite_examples": [
            {"family": "P(1,0,k)", "k": 2, "N": "10001", "factorization": "73*137"},
            {"family": "P(1,0,k)", "k": 4, "N": "100000001", "factorization": "17*5882353"},
            {"family": "P(9,2,k)", "k": 2, "factorization": "(3*10^2+4*10+3)*(3*10^2-4*10+3)"},
            {"family": "P(9,2,k)", "k": 7, "N": "900000020000009",
             "factorization": "89*107*10289*9185347"},
        ],
        "interpretation": "The individual primes are deterministic Pocklington proofs. Finite examples do not imply infinitely many prime terms.",
    }
    out = Path(__file__).resolve().parents[1] / "research" / "digit-family-certificates.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(data, indent=2) + "\n")
    print(json.dumps({"certificates_verified": len(certificates),
                      "prime_digits": [x["digits"] for x in certificates],
                      "output": str(out)}, indent=2))


if __name__ == "__main__":
    main()
