"""Search for cyclotomic factorisations of centered-palindrome families.

If A(x^l) factors over Q for some l, then every k multiple of l gives a
composite P(a,b,k) = A(10^k), because the factorisation specialises at
x = 10^(k/l). This is an exact structural obstruction, not evidence.

Run: python scripts/explore-digit-cyclotomic.py
Out: research/session-04/digit-cyclotomic.json
"""

import json
import pathlib
import sympy as sp

x = sp.symbols("x")
survivors = [
    (1, 0), (1, 3), (1, 5), (1, 6), (1, 8), (1, 9), (3, 1), (3, 2), (3, 4),
    (3, 5), (3, 7), (3, 8), (7, 2), (7, 3), (7, 5), (7, 6), (7, 8), (7, 9),
    (9, 1), (9, 2), (9, 5), (9, 7), (9, 8),
]

rows = []
for a, b in survivors:
    A = a * x**2 + b * x + a
    reducible = []
    for l in range(2, 17):
        poly = sp.Poly(sp.expand(A.subs(x, x**l)), x)
        coeff, factors = sp.factor_list(poly)
        if len(factors) > 1:
            reducible.append(
                {
                    "l": l,
                    "factorCount": len(factors),
                    "factors": [str(f.as_expr()) for f, _ in factors],
                    "degrees": [f.degree() for f, _ in factors],
                }
            )
    rows.append(
        {
            "a": a,
            "b": b,
            "A": str(A),
            "reducibleLengths": [r["l"] for r in reducible],
            "reductions": reducible,
        }
    )

out = pathlib.Path("research/session-04")
out.mkdir(parents=True, exist_ok=True)
(out / "digit-cyclotomic.json").write_text(json.dumps({"tool": f"sympy {sp.__version__}", "rows": rows}, indent=2))
print(json.dumps([{r["a"] * 10 + r["b"]: r["reducibleLengths"]} for r in rows], indent=0))
