"""Session 08 · attempt a 499-bit Lucas certificate for N = W_6(221).

Uses the algebraic factorization W_m+1 = (t^2-1) * prod (W_j-1) (PL-P-029),
recursively Pocklington-certifies the odd prime factors, builds a norm-one
witness in R_N = (Z/NZ)[z]/(z^2 - t z + 1), and either applies the direct
square-root bound (PL-P-027) or Lenstra DRC in the two classes.

Every proof-critical step is checked exactly. Factor *discovery* was done once
by SymPy; the factors below are hard-coded from that run and their product is
re-verified here.
"""
import json
import math
import random
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "session-05"))
from recursive_pocklington import RecursivePocklington, verify_certificate  # noqa: E402
from lenstra_drc import divisors_in_residue_class  # noqa: E402

T = 221
M = 6
SEED = 0x5EED221


def W(j):
    v = T
    for _ in range(j):
        v = v * v - 2
    return v


N = W(M)
Q2 = 1 << (M + 2)

# Odd parts (W_j-1)/2 as found by SymPy factorint in the recorded run.
PIECES = {
    5: [193, 6529, 1631036294019071, 254900452589525104559905659745484604020729088269828737],
    4: [2591, 6246499274076413319673994616712129],
    3: [28559, 3475489, 28660129],
    2: [409, 2915951],
    1: [24419],
}

# Re-verify the factorization identity and the recorded prime factor products.
assert N + 1 == (T * T - 1) * math.prod(2 * math.prod(ps) for ps in PIECES.values()), "identity mismatch"
for j, ps in PIECES.items():
    assert math.prod(ps) == (W(j) - 1) // 2, f"piece {j} mismatch"

all_factors = sorted({q for ps in PIECES.values() for q in ps})
print("N bits", N.bit_length(), "N^(1/3) bits", (N.bit_length() + 2) // 3, "sqrt bits", (N.bit_length() + 1) // 2)
print("odd factors:", [(q, q.bit_length()) for q in all_factors], flush=True)

# Recursively certify each odd factor. A factor is used only if its certificate verifies.
prover = RecursivePocklington(SEED)
certified = []
certs = {}
for q in all_factors:
    cert = prover.certify(q)
    ok = cert is not None and verify_certificate(cert)
    print("  certify", q, q.bit_length(), "->", ok, flush=True)
    if ok:
        certified.append(q)
        certs[str(q)] = cert

Qodd = math.prod(certified)
Q = Q2 * Qodd
print("certified odd factors", len(certified), "Qodd bits", Qodd.bit_length(), "Q bits", Q.bit_length(), flush=True)


# Exact ring arithmetic in R_N.
def mul(x, y):
    u, v = x
    u2, v2 = y
    return ((u * u2 - v * v2) % N, (u * v2 + v * u2 + T * v * v2) % N)


def power(x, e):
    r = (1, 0)
    while e:
        if e & 1:
            r = mul(r, x)
        x = mul(x, x)
        e >>= 1
    return r


def norm(x):
    u, v = x
    return (u * u + T * u * v + v * v) % N


def conj(x):
    u, v = x
    return ((u + T * v) % N, (-v) % N)


def random_norm_one(rng):
    while True:
        w = (rng.randrange(N), rng.randrange(N))
        nw = norm(w)
        if nw == 0 or math.gcd(nw, N) != 1:
            continue
        inv = pow(nw, -1, N)
        w2 = mul(w, w)
        return ((w2[0] * inv) % N, (w2[1] * inv) % N)


z = (0, 1)
assert power(z, Q2) == (1, 0) and power(z, Q2 // 2) != (1, 0)

rng = random.Random(SEED)
h = None
trials = 0
for trials in range(1, 200):
    g = random_norm_one(rng)
    cand = power(g, (N + 1) // Qodd)
    if power(cand, Qodd) != (1, 0):
        continue
    if all(math.gcd(norm(((power(cand, Qodd // q)[0] - 1) % N, power(cand, Qodd // q)[1])), N) == 1 for q in certified):
        h = cand
        break

print("witness trials", trials, "found", h is not None, flush=True)
product_check = None
if h is not None:
    w = mul(z, h)
    qprimes = [2] + certified
    product_check = power(w, Q) == (1, 0) and all(
        math.gcd(norm(((power(w, Q // q)[0] - 1) % N, power(w, Q // q)[1])), N) == 1 for q in qprimes
    )
    print("single element of order Q verified:", product_check, flush=True)
result = {
    "N": str(N),
    "bits": N.bit_length(),
    "digits": len(str(N)),
    "Q2": Q2,
    "Qodd": str(Qodd),
    "Q": str(Q),
    "Q_bits": Q.bit_length(),
    "certified_odd_factors": certified,
    "witness_trials": trials,
    "product_element_order_Q_verified": product_check,
    "direct_bound": Q > math.isqrt(N) + 1,
}
if h is not None:
    if result["direct_bound"]:
        result["decision"] = "prime"
        result["proof"] = "PL-P-027 direct norm-one square-root bound"
    else:
        plus = divisors_in_residue_class(N, 1, Q)
        minus = divisors_in_residue_class(N, Q - 1, Q)
        result["drc_plus"] = [str(d) for d in plus.divisors]
        result["drc_minus"] = [str(d) for d in minus.divisors]
        result["decision"] = "prime" if list(plus.divisors) == [1] and list(minus.divisors) == [N] else "composite"
        result["proof"] = "PL-P-024/026 norm-one order + Lenstra DRC"
    result["h"] = [str(h[0]), str(h[1])]
    result["h_norm"] = str(norm(h))

out = HERE.parent.parent / "research" / "session-08" / "w6-221-certificate.json"
out.write_text(json.dumps(result, indent=2) + "\n")
print(json.dumps({k: result[k] for k in ("bits", "digits", "Q_bits", "direct_bound", "decision", "proof")}, indent=2))
print("wrote", out)
