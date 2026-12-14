"""Session 09 · exact check of the cyclotomic interpretation of W_m+1.

In Z[z, z^-1], with W_m = z^(2^m) + z^(-2^m):

    z^(2^m) * (W_m(z + z^-1) + 1)
      = z^(2^(m+1)) + z^(2^m) + 1
      = (z^(3*2^m) - 1) / (z^(2^m) - 1)
      = prod_{j=0}^{m} Phi_{3*2^j}(z).

Checked as an exact Laurent-polynomial identity for m = 1..9 with SymPy.
"""
import json
import pathlib
import sympy as sp

z = sp.symbols("z")


def W(m):
    v = z + 1 / z
    for _ in range(m):
        v = sp.expand(v * v - 2)
    return sp.expand(v)


rows = []
ok = True
for m in range(1, 10):
    left = sp.expand(z ** (2**m) * (W(m) + 1))
    right = sp.cancel((z ** (3 * 2**m) - 1) / (z ** (2**m) - 1))
    cyc = sp.expand(sp.prod([sp.cyclotomic_poly(3 * 2**j, z) for j in range(m + 1)]))
    row = {
        "m": m,
        "left_equals_quotient": sp.simplify(left - right) == 0,
        "quotient_equals_cyclotomic_product": sp.simplify(right - cyc) == 0,
    }
    ok = ok and row["left_equals_quotient"] and row["quotient_equals_cyclotomic_product"]
    rows.append(row)

out = pathlib.Path("research/session-09")
out.mkdir(parents=True, exist_ok=True)
(out / "cyclotomic-identity.json").write_text(
    json.dumps({"tool": f"sympy {sp.__version__}", "allPassed": ok, "rows": rows}, indent=2)
)
print(json.dumps({"allPassed": ok, "rows": rows}, indent=2))
