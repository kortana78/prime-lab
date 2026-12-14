#!/usr/bin/env python3
"""Independent exact checks for the Session 05 certificate datasets.

No factor discovery and no probable-prime calls occur in this verifier.
It checks the supplied recursive Pocklington trees, ring-order witnesses,
CRT moduli, and reproduces the Lenstra DRC divisor lists.
"""
from __future__ import annotations

import json
import math
from pathlib import Path

from lenstra_drc import divisors_in_residue_class, ring_norm, ring_pow, ring_sub_one
from recursive_pocklington import verify_certificate
from lucas_v_plus1_certificates import lucas_v

ROOT=Path(__file__).resolve().parent.parent
R=ROOT/'research'


def verify_factorization(n:int, factors:dict, certs:dict):
    if math.prod(int(p)**int(e) for p,e in factors.items()) != n:
        return False
    for p in factors:
        cert=certs.get(str(p))
        if cert is None or int(cert['n'])!=int(p) or not verify_certificate(cert):
            return False
    return True


def check_lucas_row(row:dict, require_drc:bool=False):
    t,m=int(row['t']),int(row['m'])
    N=lucas_v(t,1<<m)
    assert str(N)==row['N']
    fac=row['N_plus_1_factorization']
    certs=row['N_plus_1_prime_certificates']
    assert verify_factorization(N+1,fac,certs)
    Q2=int(row['Q2']); Qodd=int(row['Qodd']); Q=int(row['Q'])
    assert Q2==1<<(m+2)
    assert math.prod(int(q)**int(e) for q,e in fac.items() if int(q)!=2)==Qodd
    assert Q==Q2*Qodd and (N+1)%Q==0
    # The recurrence-supplied norm-one element z=(0,1).
    z=(0,1)
    assert ring_norm(z,t,N)==1
    assert ring_pow(z,Q2,t,N)==(1,0)
    assert ring_pow(z,Q2//2,t,N)==(N-1,0)
    assert math.gcd(ring_norm(ring_sub_one(ring_pow(z,Q2//2,t,N),N),t,N),N)==1
    # The extra odd order witness.
    h=tuple(map(int,row['odd_product_witness']['h']))
    assert ring_norm(h,t,N)==1
    assert ring_pow(h,Qodd,t,N)==(1,0)
    for q,e in fac.items():
        q=int(q)
        if q==2:
            continue
        x=ring_pow(h,Qodd//q,t,N)
        assert math.gcd(ring_norm(ring_sub_one(x,N),t,N),N)==1
    # The two local norm-one group possibilities imply exactly these classes.
    if Q>=N:
        # Since Q|N+1 and Q>N, necessarily Q=N+1; the only positive
        # representatives <=N are 1 and Q-1=N.
        assert Q==N+1
        got_plus=[1]; got_minus=[N]
    else:
        plus=divisors_in_residue_class(N,1,Q)
        minus=divisors_in_residue_class(N,Q-1,Q)
        got_plus=list(plus.divisors); got_minus=list(minus.divisors)
        assert got_plus==list(map(int,row['divisors_class_plus']))
        assert got_minus==list(map(int,row['divisors_class_minus']))
    assert got_plus==list(map(int,row['divisors_class_plus']))
    assert got_minus==list(map(int,row['divisors_class_minus']))
    assert row['decision']=='prime'
    assert got_plus==[1] and got_minus==[N]
    if require_drc:
        assert Q**3>N
        assert row['method'].startswith('Lenstra DRC')
    return True


def verify_e027():
    d=json.loads((R/'lucas-v-plus1-certificates.json').read_text())
    assert d['experiment']=='E-027'
    assert len(d['rows'])==5
    for row in d['rows']:
        check_lucas_row(row,require_drc=row['method'].startswith('Lenstra DRC'))
    return len(d['rows'])


def verify_e029():
    d=json.loads((R/'lucas-v-drc-partial-certificates.json').read_text())
    assert d['experiment']=='E-029'
    count=0
    for row in d['rows']:
        t,m=int(row['t']),int(row['m']); N=lucas_v(t,1<<m)
        assert str(N)==row['N']
        chosen=row['selected_odd_prime_powers']
        if 'N_plus_1_prime_certificates' in row:
            fac=row['N_plus_1_factorization']; certs=row['N_plus_1_prime_certificates']
            assert verify_factorization(N+1,fac,certs)
        else:
            discovered=row['N_plus_1_factor_discovery']
            assert math.prod(int(q)**int(e) for q,e in discovered.items())==N+1
            for q,e in chosen.items():
                assert int(q) in {int(x) for x in discovered}
                assert int(e)<=int(discovered[q])
        assert verify_factorization(math.prod(int(q)**int(e) for q,e in chosen.items()),
                                    chosen,row['selected_prime_certificates'])
        Q2,Qodd,Q=map(int,(row['Q2'],row['Qodd'],row['Q']))
        assert Q2==1<<(m+2)
        assert Qodd==math.prod(int(q)**int(e) for q,e in chosen.items())
        assert Q==Q2*Qodd and (N+1)%Q==0
        assert Q**3>N and Q**2<N
        tval=int(row['t']); h=tuple(map(int,row['odd_order_witness']['h']))
        assert ring_norm((0,1),tval,N)==1
        assert ring_pow((0,1),Q2,tval,N)==(1,0)
        assert ring_pow((0,1),Q2//2,tval,N)==(N-1,0)
        assert math.gcd(ring_norm(ring_sub_one(ring_pow((0,1),Q2//2,tval,N),N),tval,N),N)==1
        assert ring_norm(h,tval,N)==1 and ring_pow(h,Qodd,tval,N)==(1,0)
        for q in chosen:
            q=int(q)
            x=ring_pow(h,Qodd//q,tval,N)
            assert math.gcd(ring_norm(ring_sub_one(x,N),tval,N),N)==1
        p=divisors_in_residue_class(N,1,Q)
        mres=divisors_in_residue_class(N,Q-1,Q)
        assert list(p.divisors)==list(map(int,row['drc_plus']))
        assert list(mres.divisors)==list(map(int,row['drc_minus']))
        assert p.divisors==(1,) and mres.divisors==(N,)
        assert row['decision']=='prime'
        count+=1
    return count


def trial_prime(n:int)->bool:
    if n<2:return False
    if n%2==0:return n==2
    d=3
    while d*d<=n:
        if n%d==0:return False
        d+=2
    return True


def verify_e028():
    d=json.loads((R/'norm-one-multiq-composite.json').read_text())
    N=int(d['N']); Q=int(d['Q']); pplus=int(d['p_plus']); pminus=int(d['p_minus'])
    assert pplus*pminus==N and trial_prime(pplus) and trial_prime(pminus)
    assert math.prod(int(q)**int(e) for q,e in d['Q_factorization'].items())==Q
    assert all(trial_prime(int(q)) for q in d['Q_factorization'])
    t=int(d['ring_parameter_t']); h=tuple(map(int,d['h']))
    assert ring_norm(h,t,N)==1 and ring_pow(h,Q,t,N)==(1,0)
    for q in d['Q_factorization']:
        q=int(q); x=ring_pow(h,Q//q,t,N)
        assert math.gcd(ring_norm(ring_sub_one(x,N),t,N),N)==1
    plus=divisors_in_residue_class(N,1,Q)
    minus=divisors_in_residue_class(N,Q-1,Q)
    assert list(plus.divisors)==list(map(int,d['drc_plus']))
    assert list(minus.divisors)==list(map(int,d['drc_minus']))
    assert plus.divisors==(1,pplus) and minus.divisors==(pminus,N)
    return N



def verify_e026():
    d=json.loads((R/'digit-family-certificates.json').read_text())
    assert d['experiment']=='E-026'
    count=0
    for row in d['verified_prime_certificates']:
        N=int(row['N'])
        fac={int(q):int(e) for q,e in row['N_minus_1_factorization'].items()}
        assert math.prod(q**e for q,e in fac.items())==N-1
        assert math.prod(fac.keys()) > 0
        F=N-1
        assert F*F>N
        witnesses={int(q):v for q,v in row['witness_checks'].items()}
        assert set(witnesses)==set(fac)
        for q,a_data in witnesses.items():
            assert trial_prime(q)
            a=int(a_data['witness'])
            assert pow(a,N-1,N)==1
            assert math.gcd(pow(a,(N-1)//q,N)-1,N)==1
            assert int(a_data['fermat_residue'])==1 and int(a_data['gcd'])==1
        count+=1
    return count


def verify_e030():
    d=json.loads((R/'projected-norm-one-witness-search.json').read_text())
    assert d['experiment']=='E-030'
    assert 'g^' in d['formula'] and 'Q_odd' in d['formula']
    rows={(int(x['t']),int(x['m'])):x for x in d['fixed_seed_trial_counts']}
    assert rows[(17,5)]['old_raw_sampling_trials']==421
    assert rows[(17,5)]['projected_trials']==2
    assert rows[(39,5)]['old_raw_sampling_trials']==660
    assert rows[(39,5)]['projected_trials']==1
    assert all(int(x['projected_trials'])>=1 for x in d['additional_partial_factor_cases'])
    return len(rows)+len(d['additional_partial_factor_cases'])

def main():
    e26=verify_e026(); e27=verify_e027(); e29=verify_e029(); e28=verify_e028(); e30=verify_e030()
    print(json.dumps({
      'E-026 digit-family Pocklington certificates verified':e26,
      'E-027 Lucas N+1 recursive certificates verified':e27,
      'E-029 partial N+1/Lenstra DRC certificates verified':e29,
      'E-028 composite recovered exactly':str(e28),
      'E-030 projected-witness records checked':e30,
      'status':'ALL CHECKS PASSED'
    },indent=2))

if __name__=='__main__':
    main()
