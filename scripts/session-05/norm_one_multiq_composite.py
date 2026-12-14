#!/usr/bin/env python3
"""Composite test for a product of odd prime-power orders in one norm-one algebra."""
from __future__ import annotations
import json, math, random, sys
from pathlib import Path
HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE))
from lenstra_drc import ring_norm,ring_mul,ring_pow,ring_sub_one,divisors_in_residue_class


def is_prime_trial(n):
    if n<2:return False
    if n%2==0:return n==2
    d=3
    while d*d<=n:
        if n%d==0:return False
        d+=2
    return True


def norm_one_from_w(t,N,u,v):
    norm=ring_norm((u,v),t,N)
    if math.gcd(norm,N)!=1:return None
    w2=ring_mul((u,v),(u,v),t,N)
    inv=pow(norm,-1,N)
    return (w2[0]*inv%N,w2[1]*inv%N)


def main():
    q1,q2=10007,10009
    Q=q1*q2
    p_plus=600960379
    p_minus=2804481763
    N=p_plus*p_minus
    t=3
    h=(74985605789070049,264386208722675280)
    assert is_prime_trial(q1) and is_prime_trial(q2)
    assert is_prime_trial(p_plus) and is_prime_trial(p_minus)
    assert p_plus%Q==1 and p_minus%Q==Q-1
    assert Q**3>N and math.gcd(N,Q)==1
    assert pow(t*t-4,(p_plus-1)//2,p_plus)==1
    assert pow(t*t-4,(p_minus-1)//2,p_minus)==p_minus-1
    assert ring_norm(h,t,N)==1
    assert ring_pow(h,Q,t,N)==(1,0)
    checks={}
    for q in (q1,q2):
        hp=ring_pow(h,Q//q,t,N)
        g=math.gcd(ring_norm(ring_sub_one(hp,N),t,N),N)
        checks[str(q)]=str(g)
        assert g==1
    plus=divisors_in_residue_class(N,1,Q)
    minus=divisors_in_residue_class(N,Q-1,Q)
    assert plus.divisors==(1,p_plus)
    assert minus.divisors==(p_minus,N)
    out={
        "experiment":"E-028",
        "N":str(N),"N_bits":N.bit_length(),"Q":Q,"Q_bits":Q.bit_length(),
        "Q_factorization":{str(q1):1,str(q2):1},
        "ring_parameter_t":t,"discriminant":t*t-4,
        "p_plus":str(p_plus),"p_minus":str(p_minus),
        "factor_primality":"Both factors and q factors proved prime by exact trial division.",
        "local_splitting":{"p_plus":"split; group order p_plus-1 divisible by Q","p_minus":"inert; group order p_minus+1 divisible by Q"},
        "h":[str(h[0]),str(h[1])],"norm_h":ring_norm(h,t,N),
        "h_pow_Q":[str(x) for x in ring_pow(h,Q,t,N)],
        "gcd_norm_h_Q_over_q_minus_1":checks,
        "drc_plus":[str(x) for x in plus.divisors],
        "drc_minus":[str(x) for x in minus.divisors],
        "euclidean_steps":plus.euclidean_steps+minus.euclidean_steps,
        "quadratic_tests":plus.quadratic_tests+minus.quadratic_tests,
        "interpretation":"This composite satisfies a product-Q norm-one order certificate in one quadratic algebra; the two-class Lenstra search recovers both factors.",
    }
    path=HERE.parent/"research"/"norm-one-multiq-composite.json"
    path.write_text(json.dumps(out,indent=2)+"\n")
    print(json.dumps({"N":str(N),"Q":Q,"drc_plus":out["drc_plus"],"drc_minus":out["drc_minus"],"output":str(path)},indent=2))

if __name__=="__main__":main()
