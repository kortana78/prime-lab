#!/usr/bin/env python3
"""N+1-only certificates for Lucas V_{2^m}(t) candidates.

The candidate has an automatic 2-power norm-one order witness. Additional
odd prime-power factors of N+1 are certified by a random norm-one element in
the same quadratic algebra. The combined known factor Q divides the local
norm-one group order at every prime divisor p|N. Since the norm-one group is
cyclic of order p-1, p+1, or 2p (ramified), and the 2-power order is at least
8, the ramified case is excluded and p == +/-1 mod Q. If Q >= N, direct
residue representatives decide primality; if N^(1/3)<Q<N, Lenstra DRC
decides using two classes.

SymPy is used only to discover a candidate factorization of N+1. Every factor
is then proved either by exact trial division or by a recursively verified
Pocklington certificate before the proof object is emitted.
"""
from __future__ import annotations

import json
import math
import random
import sys
from pathlib import Path

import sympy as sp

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from lenstra_drc import (  # noqa: E402
    crt_pair,
    divisors_in_residue_class,
    ring_mul,
    ring_norm,
    ring_pow,
    ring_sub_one,
)
from recursive_pocklington import RecursivePocklington, verify_certificate  # noqa: E402


def lucas_v(t: int, n: int) -> int:
    if n == 0:
        return 2
    if n == 1:
        return t
    a, b = 2, t
    for _ in range(2, n + 1):
        a, b = b, t * b - a
    return b


def prime_sieve(limit: int) -> list[int]:
    flag = bytearray(b"\x01") * (limit + 1)
    if limit >= 0:
        flag[0] = 0
    if limit >= 1:
        flag[1] = 0
    for p in range(2, math.isqrt(limit) + 1):
        if flag[p]:
            start = p * p
            flag[start:limit + 1:p] = b"\x00" * (((limit - start) // p) + 1)
    return [i for i, v in enumerate(flag) if v]


def factor_and_prove(n: int, seed: int = 0x505000) -> tuple[dict[int, int], dict[str, dict]]:
    """Discover a complete factorization and recursively prove every factor prime.

    SymPy is used for factor discovery only. Every accepted factor receives
    either a trial-division leaf proof or a recursively verified Pocklington
    certificate.
    """
    factors = {int(p): int(e) for p, e in sp.factorint(n).items()}
    if math.prod(p ** e for p, e in factors.items()) != n:
        raise AssertionError("factorization product mismatch")
    prover = RecursivePocklington(seed=seed)
    certificates = {}
    for p in sorted(factors):
        cert = prover.certify(p)
        if cert is None or not verify_certificate(cert):
            raise RuntimeError(f"could not recursively certify prime factor {p}")
        certificates[str(p)] = cert
    return dict(sorted(factors.items())), certificates


def random_norm_one_element(t: int, N: int, rng: random.Random):
    """Return h=w/conj(w)=w^2/Norm(w), norm(h)=1, or None."""
    u = rng.randrange(N)
    v = rng.randrange(N)
    w = (u, v)
    norm_w = ring_norm(w, t, N)
    if math.gcd(norm_w, N) != 1:
        return None
    ww = ring_mul(w, w, t, N)
    inv_norm = pow(norm_w, -1, N)
    return ((ww[0] * inv_norm) % N, (ww[1] * inv_norm) % N)


def find_product_order_witness(N: int, t: int, odd_factors: dict[int, int],
                               seed: int, max_tries: int = 10000):
    Q = math.prod(q ** e for q, e in odd_factors.items())
    if Q == 1:
        return Q, (1, 0), 0, {}
    rng = random.Random(seed)
    # For a prime candidate in the inert case, the norm-one group has order
    # N+1. Projecting a random group element by (N+1)/Q lands in its Q-torsion
    # subgroup. This removes the often tiny probability Q/(N+1) of a raw random
    # element already having order dividing Q. The proof still uses only the
    # exact checks below; projection is a witness-discovery optimization.
    if (N + 1) % Q:
        raise ValueError("Q must divide N+1")
    projection_exponent = (N + 1) // Q
    for tries in range(1, max_tries + 1):
        seed_element = random_norm_one_element(t, N, rng)
        if seed_element is None:
            continue
        h = ring_pow(seed_element, projection_exponent, t, N)
        if ring_pow(h, Q, t, N) != (1, 0):
            continue
        checks = {}
        good = True
        for q, e in odd_factors.items():
            smaller = ring_pow(h, Q // q, t, N)
            norm_diff = ring_norm(ring_sub_one(smaller, N), t, N)
            g = math.gcd(norm_diff, N)
            checks[str(q)] = {"exponent": Q // q, "gcd": str(g)}
            if g != 1:
                good = False
                break
        if good:
            return Q, h, tries, checks
    return Q, None, max_tries, {}


def two_residue_classes(Q: int) -> tuple[int, int]:
    # The allowed divisors are 1 (all split signs) or -1 modulo Q.
    return 1, Q - 1


def run_case(t: int, m: int, max_tries: int = 10000) -> dict:
    if t < 3 or t % 2 == 0 or m < 1:
        raise ValueError("Require odd t>=3 and m>=1")
    n_index = 1 << m
    N = lucas_v(t, n_index)
    Nplus = N + 1
    factorization, factor_certificates = factor_and_prove(
        Nplus, seed=0x505000 + 997 * t + m
    )
    factorization = dict(factorization)
    e2 = factorization.pop(2, 0)
    if e2 < 2:
        raise AssertionError("Lucas power-of-two term should give 2-adic valuation >= 3")
    odd_factors = factorization
    Qodd = math.prod(q ** e for q, e in odd_factors.items())
    auto_e2 = m + 2
    if e2 < auto_e2:
        raise AssertionError("N+1 has too little 2-adic valuation for the Lucas identity")
    Q2 = 1 << auto_e2
    Q = Q2 * Qodd
    if Nplus % Q != 0:
        raise AssertionError("certified modulus Q must divide N+1")

    # Automatic witness z in R_N: z^2 - t z + 1 = 0.
    z = (0, 1)
    zQ = ring_pow(z, Q2, t, N)
    zHalf = ring_pow(z, Q2 // 2, t, N)
    auto_norm = ring_norm(z, t, N)
    auto_gcd = math.gcd(ring_norm(ring_sub_one(zHalf, N), t, N), N)
    if auto_norm != 1 or zQ != (1, 0) or zHalf != (N - 1, 0) or auto_gcd != 1:
        raise AssertionError("automatic 2-power order witness failed")

    # The automatic z witness handles 2^(m+2); one random norm-one element
    # certifies the product of the odd prime powers in the known N+1 factorization.
    Q_odd, h, tries, odd_checks = find_product_order_witness(
        N, t, odd_factors, seed=0x505000 + 1009 * t + m, max_tries=max_tries
    )
    if h is None:
        return {
            "t": t, "m": m, "index": n_index, "N": str(N),
            "digits": len(str(N)), "bits": N.bit_length(),
            "N_plus_1_factorization": {str(q): e for q, e in sorted({2: e2, **odd_factors}.items())},
            "N_plus_1_prime_certificates": factor_certificates,
            "Q": str(Q), "status": "no odd norm-one witness found in bounded search",
            "witness_search_tries": tries,
        }

    # All order witnesses live in the same norm-one group. For each p|N,
    # Q | |H_p|. Since v_2(Q)>=2, the ramified order 2p is impossible;
    # therefore |H_p| is p-1 or p+1 and p == +/-1 mod Q.
    if Q_odd != Qodd:
        raise AssertionError("odd norm-one witness factor mismatch")
    r_plus, r_minus = two_residue_classes(Q)
    result = {
        "t": t, "m": m, "index": n_index, "N": str(N),
        "digits": len(str(N)), "bits": N.bit_length(),
        "N_plus_1_factorization": {str(q): e for q, e in sorted({2: e2, **odd_factors}.items())},
        "N_plus_1_prime_certificates": factor_certificates,
        "Q2": str(Q2), "Qodd": str(Qodd), "Q": str(Q),
        "Q_divides_N_plus_1": Nplus % Q == 0,
        "automatic_z_witness": {
            "ring_parameter_t": t,
            "z": [0, 1], "norm": auto_norm,
            "z_to_Q2": list(zQ), "z_to_Q2_over_2": list(zHalf),
            "gcd_norm(z^(Q2/2)-1,N)": str(auto_gcd),
        },
        "odd_product_witness": {
            "h": [str(h[0]), str(h[1])],
            "h_norm": ring_norm(h, t, N),
            "h_to_Qodd": list(ring_pow(h, Qodd, t, N)),
            "gcd_checks": odd_checks,
            "random_trials": tries,
        },
        "residues": [r_plus, r_minus],
        "M_cubed_gt_N": Q ** 3 > N,
    }

    if Q >= N:
        # Since every divisor d of N has 1<=d<N<Q, a residue class contains
        # at most one positive representative below N.
        dplus = [r for r in (r_plus,) if 0 < r < N and N % r == 0]
        dminus = [r for r in (r_minus,) if 0 < r <= N and N % r == 0]
        result.update({
            "method": "direct residue representatives (Q>=N)",
            "divisors_class_plus": [str(x) for x in dplus],
            "divisors_class_minus": [str(x) for x in dminus],
            "proper_divisors": [str(x) for x in dplus + dminus if 1 < x < N],
            "decision": "prime" if dplus == [1] and dminus == [N] else "composite",
        })
    elif Q ** 3 > N:
        plus = divisors_in_residue_class(N, r_plus, Q)
        minus = divisors_in_residue_class(N, r_minus, Q)
        result.update({
            "method": "Lenstra DRC (two classes)",
            "divisors_class_plus": [str(x) for x in plus.divisors],
            "divisors_class_minus": [str(x) for x in minus.divisors],
            "proper_divisors": [str(x) for x in (*plus.divisors, *minus.divisors) if 1 < x < N],
            "euclidean_steps": plus.euclidean_steps + minus.euclidean_steps,
            "quadratic_tests": plus.quadratic_tests + minus.quadratic_tests,
            "decision": "prime" if plus.divisors == (1,) and minus.divisors == (N,) else "composite",
        })
    else:
        result.update({"method": "below DRC threshold", "decision": "inconclusive"})
    if result["decision"] == "prime":
        assert result["divisors_class_plus"] == ["1"]
        assert result["divisors_class_minus"] == [str(N)]
    return result


def main():
    cases = [(3, 3), (5, 4), (13, 3), (17, 5), (39, 5)]
    rows = [run_case(t, m) for t, m in cases]
    output = {
        "experiment": "E-027",
        "method": "Same-algebra N+1 norm-one order aggregation and two-class primality decision",
        "rows": rows,
        "interpretation": (
            "All prime factors of N lie in only two classes modulo Q because all certified orders live in one norm-one group. "
            "The q-factorization search is not itself the proof: every selected q factor carries a recursively verified Pocklington proof or an exact trial-division leaf, and every order witness is checked exactly. All order witnesses are in the same norm-one algebra, so all p|N share one sign modulo Q."
        ),
    }
    out = HERE.parent / "research" / "lucas-v-plus1-certificates.json"
    out.write_text(json.dumps(output, indent=2) + "\n")
    print(json.dumps({
        "cases": len(rows),
        "proved_prime": sum(r.get("decision") == "prime" for r in rows),
        "proved_composite": sum(r.get("decision") == "composite" for r in rows),
        "inconclusive": sum(r.get("decision") not in ("prime", "composite") for r in rows),
        "examples": [{"t":r["t"],"m":r["m"],"digits":r["digits"],"bits":r["bits"],"decision":r.get("decision"),"Qbits":int(r["Q"]).bit_length()} for r in rows],
        "output": str(out),
    }, indent=2))


if __name__ == "__main__":
    main()
