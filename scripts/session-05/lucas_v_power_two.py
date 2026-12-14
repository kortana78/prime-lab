#!/usr/bin/env python3
"""Reproducible experiments for the Lucas V power-of-two subsequence.

The mathematical statements are proved in research/session-05/programme-b.md.
SymPy is used only for optional factorisation/primality labels in the data run.
"""
from __future__ import annotations
import json
from math import gcd
from pathlib import Path

import sympy as sp


def lucas_v(t: int, n: int) -> int:
    if t < 0 or n < 0:
        raise ValueError("t and n must be nonnegative")
    v0, v1 = 2, t
    if n == 0:
        return v0
    if n == 1:
        return v1
    for _ in range(2, n + 1):
        v0, v1 = v1, t * v1 - v0
    return v1


def power_two_terms(t: int, max_m: int) -> list[int]:
    # W_0=V_1=t and W_{m+1}=W_m^2-2.
    values = [t]
    for _ in range(max_m):
        values.append(values[-1] ** 2 - 2)
    return values


def main() -> None:
    rows = []
    for t in (3, 5, 7, 9, 11, 13, 17, 19):
        W = power_two_terms(t, 4)  # indices 1,2,4,8,16
        assert all(W[m] == lucas_v(t, 2**m) for m in range(5))
        gcd_pairs = []
        for i in range(1, len(W)):
            for j in range(i + 1, len(W)):
                g = gcd(W[i], W[j])
                assert g == 1, (t, i, j, g)
                gcd_pairs.append({"m1": i, "m2": j, "gcd": g})
        term_rows = []
        for m in range(1, len(W)):
            value = W[m]
            mod = 2 ** (m + 2)
            assert value % mod == mod - 1
            fac = sp.factorint(value)
            for p in fac:
                p = int(p)
                assert p % mod in (1, mod - 1), (t, m, p, mod)
                assert p % (t*t - 4) != 0 if (t*t - 4) else True
            term_rows.append({
                "m": m,
                "index_n": 2**m,
                "digits": len(str(value)),
                "value": str(value),
                "modulus": mod,
                "value_mod_modulus": value % mod,
                "factorization": {str(int(p)): int(e) for p, e in fac.items()},
                "sympy_is_prime": bool(sp.isprime(value)),
                "prime_factor_residues": {
                    str(int(p)): int(p) % mod for p in fac
                },
            })

        # For odd n, V_n(t) is divisible by t; verify sample quotients.
        odd_index_rows = []
        for n in (3, 5, 7, 9, 11, 13, 15, 17):
            val = lucas_v(t, n)
            assert val % t == 0
            odd_index_rows.append({"n": n, "V_n": str(val), "V_n_over_t": str(val // t)})

        rows.append({
            "t": t,
            "discriminant": t*t - 4,
            "W_m": term_rows,
            "pairwise_gcds": gcd_pairs,
            "odd_index_divisibility_samples": odd_index_rows,
        })

    result = {
        "experiment": "E-024",
        "definition": "V_0=2, V_1=t, V_n=t V_(n-1)-V_(n-2); W_m=V_(2^m)(t)",
        "identity": "W_(m+1)=W_m^2-2",
        "theorem_checks": {
            "odd_t_power_two_congruence": "W_m ≡ -1 mod 2^(m+2), checked for t=3,5,7,9,11,13,17,19 and m=1..4",
            "pairwise_gcd": "gcd(W_i,W_j)=1 for all tested i!=j and t above",
            "prime_factor_residue": "every tested prime factor p of W_m satisfies p ≡ ±1 mod 2^(m+2)",
            "odd_index_divisibility": "t | V_n(t) for tested odd n",
        },
        "rows": rows,
        "status_note": "Finite factorisations are experimental examples; theorem proofs are in programme-b.md.",
    }
    out = Path(__file__).resolve().parents[1] / "research" / "lucas-v-power-two.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(result, indent=2) + "\n")
    print(json.dumps({
        "experiment": result["experiment"],
        "t_values": len(rows),
        "power_two_terms": sum(len(r["W_m"]) for r in rows),
        "pairwise_gcd_checks": sum(len(r["pairwise_gcds"]) for r in rows),
        "all_gcds_one": True,
        "output": str(out),
    }, indent=2))


if __name__ == "__main__":
    main()
