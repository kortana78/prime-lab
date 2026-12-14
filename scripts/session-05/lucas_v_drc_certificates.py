#!/usr/bin/env python3
"""Use the automatic 2-power N+1 structure of Lucas V_{2^m}(t) with Lenstra DRC.
Standard library only; this script verifies the order witness and all DRC classes.
"""
from __future__ import annotations
import json
import math
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from lenstra_drc import (  # noqa: E402
    ring_norm, ring_pow, ring_sub_one,
    square_root_one_classes_power_two,
    two_power_divisor_class_search,
)


def lucas_v(t: int, n: int) -> int:
    a, b = 2, t
    if n == 0:
        return 2
    if n == 1:
        return t
    for _ in range(2, n + 1):
        a, b = b, t * b - a
    return b


def trial_prime(n: int) -> bool:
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


def run_case(t: int, m: int) -> dict:
    if t < 3 or t % 2 == 0 or m < 1:
        raise ValueError("Require odd t>=3 and m>=1")
    n_index = 1 << m
    N = lucas_v(t, n_index)
    exponent = m + 2
    Q = 1 << exponent
    assert N % Q == Q - 1, (t, m, N % Q, Q)
    assert math.gcd(N, Q) == 1

    # In R_N=(Z/NZ)[z]/(z^2-tz+1), z has norm one.
    h = (0, 1)
    assert ring_norm(h, t, N) == 1
    hQ = ring_pow(h, Q, t, N)
    hHalf = ring_pow(h, Q // 2, t, N)
    assert hQ == (1, 0)
    assert hHalf == (N - 1, 0)  # -1 in the ring
    norm_difference = ring_norm(ring_sub_one(hHalf, N), t, N)
    assert norm_difference == 4
    assert math.gcd(norm_difference, N) == 1

    roots = square_root_one_classes_power_two(exponent)
    result = {
        "t": t,
        "m": m,
        "index_n": n_index,
        "N": str(N),
        "digits": len(str(N)),
        "Q": Q,
        "N_mod_Q": N % Q,
        "norm_h": 1,
        "h_to_Q": [str(x) for x in hQ],
        "h_to_Q_over_2": [str(x) for x in hHalf],
        "gcd_norm_hQover2_minus1_N": math.gcd(norm_difference, N),
        "four_roots": list(roots),
        "condition_Q_cubed_gt_N": Q**3 > N,
    }

    if Q < N and Q**3 > N:
        M, crt_classes, searches = two_power_divisor_class_search(N, 1, exponent)
        divisors = {str(root): [str(d) for d in search.divisors]
                    for root, search in searches.items()}
        proper = sorted({d for search in searches.values()
                         for d in search.divisors if 1 < d < N})
        result.update({
            "DRC_applied": True,
            "M": M,
            "CRT_classes": {str(root): residue for root, residue in crt_classes.items()},
            "divisors_by_class": divisors,
            "proper_divisors_found": [str(x) for x in proper],
            "decision": "composite" if proper else "prime",
            "euclidean_steps": sum(s.euclidean_steps for s in searches.values()),
            "quadratic_tests": sum(s.quadratic_tests for s in searches.values()),
        })
        if not proper:
            assert divisors[str(1)] == ["1"]
            assert divisors[str(Q - 1)] == [str(N)]
            assert all(not values for key, values in divisors.items()
                       if int(key) not in (1, Q - 1))
        else:
            assert all(N % int(d) == 0 for d in proper)
    else:
        result.update({"DRC_applied": False, "decision": "outside DRC range"})
    return result


def main() -> None:
    cases = [(3, 1), (3, 2), (3, 3), (5, 1), (5, 2),
             (7, 1), (7, 2), (9, 1), (9, 2), (11, 1)]
    rows = [run_case(t, m) for t, m in cases]
    output = {
        "experiment": "E-025",
        "method": "Automatic norm-one order 2^(m+2) plus four-root Lenstra DRC",
        "rows": rows,
        "note": "DRC decisions are unconditional for rows where Q^3>N and Q<N; other rows are reported as outside range.",
    }
    out = HERE.parent / "research" / "lucas-v-drc-certificates.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(output, indent=2) + "\n")
    print(json.dumps({
        "cases": len(rows),
        "DRC_cases": sum(r["DRC_applied"] for r in rows),
        "prime_decisions": sum(r.get("decision") == "prime" for r in rows),
        "composite_decisions": sum(r.get("decision") == "composite" for r in rows),
        "outside_range": sum(not r["DRC_applied"] for r in rows),
        "output": str(out),
    }, indent=2))


if __name__ == "__main__":
    main()
