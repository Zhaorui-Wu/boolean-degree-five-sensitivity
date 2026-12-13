"""Independent SAT projection. The only inputs from the paper are the four raw link pairs."""
import json
from itertools import combinations, count
from pathlib import Path
import sys
from pysat.solvers import Solver


rows=json.loads((Path(__file__).resolve().parents[1]/'spectral/pure14-triangle-anyunit.json').read_text())['delta5']
def masks(k): return [sum(1<<i for i in comb) for comb in combinations(range(11),k)]
E,T,Q=masks(2),masks(3),masks(4)
def check(row):
    v=count(2)
    new=lambda:next(v)
    cnf=[[1]]
    def thresholds(bits,lim):
        # out[j] iff >=j true, up to lim
        out=[1]+[-1]*lim
        for b in bits:
            old=out
            out=[1]
            for i in range(1,lim+1):
                x,y=old[i],old[i-1]
                if y==-1: out.append(-1);continue
                z=new()
                cnf.extend([[-x,z],[-y,-b,z],[-z,x,y],[-z,x,b]])
                out.append(z)
        return out
    B,C=2048,4096
    fixed={e|B|C:-1 for e in row['neg']+[768,1280,1536]}
    fixed.update({e|B|C:1 for e in row['pos']})
    for side,key in [(B,'T'),(C,'U')]:
        fixed.update({u|side:1 for u in row[key]})
    pos={q:new() for q in Q}
    neg={q:new() for q in Q}
    a={e:new() for e in E}
    cnf.extend([[-pos[q],-neg[q]] for q in Q])
    cnf.append(list(neg.values()))
    for q,r in combinations(Q,2):cnf.append([-neg[q],-neg[r]])
    def sub(e,q):return e&q==e
    def known(e):return sum(z for f,z in fixed.items() if sub(e,f))
    def inc(e):
        ids=[q for q in Q if sub(e,q)]
        n=new()
        cnf.append([-n]+[neg[q] for q in ids])
        cnf.extend([[n,-neg[q]] for q in ids])
        return [pos[q] for q in ids]+[-n]
    # each pair sees signed sum 4a or 4a+1
    for e in E:
        target=5-known(e)
        assert target>=-1
        t=thresholds(inc(e)+[-a[e]]*4,target+2)
        cnf.extend([[t[max(0,target)]],[-t[target+2]]])
    # p(X) on sets of size 2 and 3, with either or both b,c present.
    # 2p(X)=2-2|X|+2 sum a - sum(incident quintic coefficients for triples) + 2 sum q.
    # No unknown exterior quartet is contained in X, even when b,c are added.
    assert all(known(d|u) in (0,1,4,5) for d in (B,C) for u in masks(1))
    assert known(B|C)==4
    for X in E+T:
        bits=([-a[e] for e in E if sub(e,X)])*2
        base=2-2*X.bit_count()+len(bits)
        if X in T:
            bits+=inc(X)
            base+=1-known(X)
        shifts=[]
        for side in (0,B,C,B|C):
            A=X|side
            pair=sum(known(e)//4 for e in [u|d for u in masks(1) if u&X for d in (B,C) if d&side]+([B|C] if side==B|C else []))
            tri=sum(known(t) for t in (sum(z) for z in combinations([1<<i for i in range(13) if A>>i&1],3)) if t&(B|C))
            shifts.append(-2*side.bit_count()+2*pair-tri+2*sum(w for q,w in fixed.items() if sub(q,A)))
        for idx,side in enumerate((0,B,C,B|C)):
            plus=0
            for d in (B,C):
                if d&side:
                    plus+=-2+2*(X&255).bit_count()
                    for tr,qv in fixed.items():
                        if d&tr: plus+=qv*(2*int(sub(tr^d,X))-sum(1 for e in E if sub(e,X) and sub(e,tr)))
            if side==B|C:
                plus+=2+2*(X&1792).bit_count()-2*(X&254).bit_count()+2*sum(qv for tr,qv in fixed.items() if sub(B|C,tr) and sub(tr^(B|C),X))
            assert plus==shifts[idx]
        t=thresholds(bits,len(bits)+1)
        for i in range(len(bits)+1):
            if (base-i)%2 or any(abs(base-i+d)>2 for d in shifts):
                cnf.append([-t[i],t[i+1]])
    with Solver(name=sys.argv[1] if len(sys.argv)>1 else "cadical195",bootstrap_with=cnf) as sol:
        yes=sol.solve()
        print('clauses',len(cnf),'feasible',yes,flush=True)
        if yes: raise RuntimeError("Feasible projection: inspect surviving candidates")
if len(rows)!=4:raise ValueError("Expected exactly four inputs")
for row in rows:check(row)
