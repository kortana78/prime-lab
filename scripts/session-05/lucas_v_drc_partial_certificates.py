#!/usr/bin/env python3
"""Use only a selected N+1 factor to place Lucas candidates in DRC's window.

For each prime candidate N=V_(2^m)(t), the recurrence provides an automatic
2^(m+2) norm-one order witness. We recursively certify enough odd prime powers
of N+1 to make Q^3>N while keeping Q^2<N. The genuine Lenstra DRC algorithm
then runs in the two classes +/-1 mod Q. This deliberately demonstrates the
N^(1/3)<Q<sqrt(N) regime, where neither direct representative checking nor the
simple local-group-size argument suffices.
"""
from __future__ import annotations

import itertools
import json
import math
from pathlib import Path
import sys

import sympy as sp

HERE=Path(__file__).resolve().parent
sys.path.insert(0,str(HERE))
from lenstra_drc import divisors_in_residue_class, ring_norm, ring_pow, ring_sub_one  # noqa:E402
from lucas_v_plus1_certificates import lucas_v, random_norm_one_element, find_product_order_witness  # noqa:E402
from recursive_pocklington import RecursivePocklington, verify_certificate  # noqa:E402


def factor_nplus_and_certify(N:int, seed:int):
    raw={int(p):int(e) for p,e in sp.factorint(N+1).items()}
    if math.prod(p**e for p,e in raw.items())!=N+1:
        raise AssertionError('N+1 factorization product mismatch')
    prover=RecursivePocklington(seed)
    certs={}
    for p in sorted(raw):
        cert=prover.certify(p)
        if cert is None or not verify_certificate(cert):
            raise RuntimeError(f'could not prove N+1 factor {p}')
        certs[str(p)]=cert
    return raw,certs


def choose_odd_subset(N:int,Q2:int,odd_factors:dict[int,int]):
    items=list(sorted(odd_factors.items()))
    choices=[]
    for mask in range(1<<len(items)):
        qdict={}
        Qodd=1
        for i,(q,e) in enumerate(items):
            if mask>>i&1:
                qdict[q]=e
                Qodd*=q**e
        if not qdict:
            continue
        Q=Q2*Qodd
        if Q**3>N and Q**2<N:
            choices.append((Q,len(qdict),qdict,Qodd))
    if not choices:
        return None
    # Smallest Q above N^(1/3), then fewest prime-power factors.
    return min(choices,key=lambda z:(z[0],z[1]))


def run_case(t:int,m:int,seed:int):
    N=lucas_v(t,1<<m)
    Q2=1<<(m+2)
    raw,all_certs=factor_nplus_and_certify(N,seed)
    e2=raw.get(2,0)
    if e2<m+2:
        raise AssertionError('insufficient 2-adic valuation of N+1')
    odd={q:e for q,e in raw.items() if q!=2}
    selected=choose_odd_subset(N,Q2,odd)
    if selected is None:
        return {'t':t,'m':m,'N':str(N),'status':'no subset in N^(1/3)<Q<sqrt(N)'}
    Q,_,chosen,Qodd=selected
    # Build an exact norm-one order witness for the selected odd prime powers.
    Qcheck,h,tries,checks=find_product_order_witness(
        N,t,chosen,seed=seed^0x5A5A5A,max_tries=10000
    )
    if h is None or Qcheck!=Qodd:
        return {'t':t,'m':m,'N':str(N),'Q':str(Q),'status':'no odd norm-one order witness','tries':tries}
    # The recurrence's z witness has exact order Q2.
    z=(0,1)
    zQ=ring_pow(z,Q2,t,N)
    zHalf=ring_pow(z,Q2//2,t,N)
    zGcd=math.gcd(ring_norm(ring_sub_one(zHalf,N),t,N),N)
    if zQ!=(1,0) or zHalf!=(N-1,0) or zGcd!=1:
        raise AssertionError('automatic 2-power order witness failed')
    if math.gcd(Q2,Qodd)!=1 or (N+1)%Q:
        raise AssertionError('invalid combined modulus')
    if not (Q**3>N and Q**2<N):
        raise AssertionError('Q is not in the intended DRC window')
    plus=divisors_in_residue_class(N,1,Q)
    minus=divisors_in_residue_class(N,Q-1,Q)
    decision='prime' if plus.divisors==(1,) and minus.divisors==(N,) else 'composite'
    return {
        't':t,'m':m,'index':1<<m,'N':str(N),'digits':len(str(N)),'bits':N.bit_length(),
        'N_plus_1_factorization':{str(q):e for q,e in sorted(raw.items())},
        'N_plus_1_prime_certificates':all_certs,
        'selected_odd_prime_powers':{str(q):e for q,e in sorted(chosen.items())},
        'selected_prime_certificates':{str(q):all_certs[str(q)] for q in chosen},
        'Q2':str(Q2),'Qodd':str(Qodd),'Q':str(Q),
        'Q_cubed_gt_N':Q**3>N,'Q_squared_lt_N':Q**2<N,
        'automatic_z':{'norm':ring_norm(z,t,N),'z_Q2':list(zQ),'z_Q2_over_2':list(zHalf),'gcd_norm':str(zGcd)},
        'odd_order_witness':{'h':[str(h[0]),str(h[1])],'norm':ring_norm(h,t,N),
                             'h_Qodd':list(ring_pow(h,Qodd,t,N)),'checks':checks,'trials':tries},
        'drc_plus':list(map(str,plus.divisors)),'drc_minus':list(map(str,minus.divisors)),
        'drc_steps':plus.euclidean_steps+minus.euclidean_steps,
        'quadratic_tests':plus.quadratic_tests+minus.quadratic_tests,
        'decision':decision,
        'proof_status':'deterministic proof by norm-one order restrictions plus Lenstra DRC' if decision=='prime' else 'proper factor found by Lenstra DRC'
    }



def run_case_partial_factorization(t:int,m:int,seed:int):
    """For larger N+1, prove only enough discovered prime powers for DRC."""
    N=lucas_v(t,1<<m)
    Q2=1<<(m+2)
    raw={int(p):int(e) for p,e in sp.factorint(N+1,limit=2_000_000).items()}
    if math.prod(p**e for p,e in raw.items())!=N+1:
        raise AssertionError('N+1 factor discovery product mismatch')
    if raw.get(2,0)<m+2:
        raise AssertionError('insufficient automatic 2-power in N+1')
    # Candidate factor labels from SymPy are merely discoveries. Every selected
    # prime is recursively certified before it enters the proof object.
    candidates={q:e for q,e in raw.items() if q!=2 and bool(sp.isprime(q))}
    prover=RecursivePocklington(seed=seed)
    certified={}; certs={}
    selected=None
    for q,e in sorted(candidates.items()):
        cert=prover.certify(q)
        if cert is None or not verify_certificate(cert):
            continue
        certified[q]=e; certs[str(q)]=cert
        selected=choose_odd_subset(N,Q2,certified)
        if selected is not None:
            # Continue through smaller discovered factors only if that could
            # lower Q; here sorted order ensures all smaller q are already seen.
            break
    if selected is None:
        return {'t':t,'m':m,'N':str(N),'status':'not enough recursively certifiable factors'}
    Q,_,chosen,Qodd=selected
    chosen_certs={str(q):certs[str(q)] for q in chosen}
    Qcheck,h,tries,checks=find_product_order_witness(
        N,t,chosen,seed=seed^0x77AA77,max_tries=10000
    )
    if h is None or Qcheck!=Qodd:
        return {'t':t,'m':m,'N':str(N),'Q':str(Q),'status':'no norm-one witness','tries':tries}
    z=(0,1)
    zQ=ring_pow(z,Q2,t,N); zHalf=ring_pow(z,Q2//2,t,N)
    zGcd=math.gcd(ring_norm(ring_sub_one(zHalf,N),t,N),N)
    if zQ!=(1,0) or zHalf!=(N-1,0) or zGcd!=1:
        raise AssertionError('automatic 2-power witness failed')
    if Q**3<=N or Q**2>=N or (N+1)%Q:
        raise AssertionError('selected modulus is not in strict Lenstra window')
    plus=divisors_in_residue_class(N,1,Q)
    minus=divisors_in_residue_class(N,Q-1,Q)
    decision='prime' if plus.divisors==(1,) and minus.divisors==(N,) else 'composite'
    return {
        't':t,'m':m,'index':1<<m,'N':str(N),'digits':len(str(N)),'bits':N.bit_length(),
        'N_plus_1_factor_discovery':{str(q):e for q,e in sorted(raw.items())},
        'selected_odd_prime_powers':{str(q):e for q,e in sorted(chosen.items())},
        'selected_prime_certificates':chosen_certs,
        'unfactored_remainder_after_selected_Q':str((N+1)//Q),
        'Q2':str(Q2),'Qodd':str(Qodd),'Q':str(Q),
        'Q_cubed_gt_N':Q**3>N,'Q_squared_lt_N':Q**2<N,
        'automatic_z':{'z_order':str(Q2),'z_to_Q2':list(zQ),'z_to_half':list(zHalf),'gcd_norm':str(zGcd)},
        'odd_order_witness':{'h':[str(h[0]),str(h[1])],'h_norm':ring_norm(h,t,N),
                             'h_to_Qodd':list(ring_pow(h,Qodd,t,N)),'checks':checks,'trials':tries},
        'drc_plus':list(map(str,plus.divisors)),'drc_minus':list(map(str,minus.divisors)),
        'drc_steps':plus.euclidean_steps+minus.euclidean_steps,
        'quadratic_tests':plus.quadratic_tests+minus.quadratic_tests,
        'decision':decision,
        'proof_status':'deterministic proof by recursively certified norm-one orders plus Lenstra DRC' if decision=='prime' else 'proper factor found by Lenstra DRC'
    }

def main():
    rows=[]
    for i,(t,m) in enumerate([(17,5),(39,5),(15,6)]):
        print('certifying',t,m,flush=True)
        rows.append(run_case(t,m,seed=0xA12B00+i*997))
        print(rows[-1].get('decision'),rows[-1].get('Q'),rows[-1].get('drc_steps'),flush=True)
    print('certifying partial-factor case',77,6,flush=True)
    rows.append(run_case_partial_factorization(77,6,seed=0x778866))
    print(rows[-1].get('decision'),rows[-1].get('Q'),rows[-1].get('drc_steps'),flush=True)
    out={'experiment':'E-029','method':'Partial N+1 factor selection in the Lenstra DRC window',
         'window':'N^(1/3) < Q < sqrt(N)', 'rows':rows,
         'interpretation':'Each chosen odd prime power is recursively Pocklington-certified. The 2-power witness is automatic from the Lucas recurrence. All order witnesses live in the same norm-one algebra, so every prime divisor is in exactly the two classes +/-1 modulo Q. Genuine Lenstra DRC decides the candidate.'}
    path=HERE.parent/'research'/'lucas-v-drc-partial-certificates.json'
    path.write_text(json.dumps(out,indent=2)+'\n')
    print('wrote',path)

if __name__=='__main__':
    main()
