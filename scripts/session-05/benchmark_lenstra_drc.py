#!/usr/bin/env python3
"""Optional size benchmark for the Lenstra DRC implementation.

Requires SymPy only to generate known prime inputs. The algorithm itself in
lenstra_drc.py uses only Python's standard library.
"""
from __future__ import annotations
import json
import math
import random
import sys
import time
from pathlib import Path

import sympy as sp

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from lenstra_drc import divisors_in_residue_class  # noqa: E402

rng = random.Random(20261214)
rows = []
for target_bits in (128, 256, 512, 1024):
    # Prime case: r=1 gives the divisor 1 and no other divisor.
    seed = (1 << (target_bits - 1)) + rng.getrandbits(target_bits - 5) | 1
    prime_n = int(sp.nextprime(seed))
    b = prime_n.bit_length()
    s = 1 << ((b + 2) // 3)
    start = time.perf_counter()
    result = divisors_in_residue_class(prime_n, 1, s)
    prime_ms = (time.perf_counter() - start) * 1000
    assert result.divisors == (1,)
    rows.append({
        "target_bits": target_bits,
        "actual_bits": b,
        "kind": "prime / residue 1",
        "s_bits": s.bit_length(),
        "s_cubed_gt_n": s**3 > prime_n,
        "divisors": [str(x) for x in result.divisors],
        "euclidean_steps": result.euclidean_steps,
        "candidate_values": result.candidate_values,
        "quadratic_tests": result.quadratic_tests,
        "runtime_ms": round(prime_ms, 3),
    })

    # Composite case: p<q, choose r=p mod s, so the DRC output must include p.
    p_bits = target_bits // 2 - 2
    q_bits = target_bits - p_bits
    p_seed = (1 << (p_bits - 1)) + rng.getrandbits(max(1, p_bits - 5)) | 1
    q_seed = (1 << (q_bits - 1)) + rng.getrandbits(max(1, q_bits - 5)) | 1
    p = int(sp.nextprime(p_seed))
    q = int(sp.nextprime(q_seed))
    if p > q:
        p, q = q, p
    n = p * q
    b = n.bit_length()
    s = 1 << ((b + 2) // 3)
    r = p % s
    if r == 0:
        raise AssertionError("odd p should be a unit modulo the power-of-two s")
    start = time.perf_counter()
    comp_result = divisors_in_residue_class(n, r, s)
    comp_ms = (time.perf_counter() - start) * 1000
    assert p in comp_result.divisors and n % p == 0
    rows.append({
        "target_bits": target_bits,
        "actual_bits": b,
        "kind": "semiprime / known smaller factor residue",
        "p": str(p),
        "q": str(q),
        "s_bits": s.bit_length(),
        "s_cubed_gt_n": s**3 > n,
        "residue": r,
        "divisors": [str(x) for x in comp_result.divisors],
        "euclidean_steps": comp_result.euclidean_steps,
        "candidate_values": comp_result.candidate_values,
        "quadratic_tests": comp_result.quadratic_tests,
        "runtime_ms": round(comp_ms, 3),
    })

out = HERE.parent / "research" / "lenstra-benchmark.json"
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps({
    "algorithm": "Lenstra 1984, Section 1, Algorithm (1.2)",
    "note": "SymPy is used only for benchmark input generation; DRC itself is standard-library only.",
    "rows": rows,
}, indent=2) + "\n")
print(json.dumps(rows, indent=2))
print(f"Wrote {out}")
