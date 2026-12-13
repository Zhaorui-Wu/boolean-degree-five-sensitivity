# U11 BPP: selector

Assume all pairs true, eleven negative unit quintics, two positive doubles D,E and one exceptional cubic B (+1 or −2), no other departures. Some point satisfies O or P-only of pure12-common.md. This is a selector, conditional on the named local and repair inputs; in particular it does not itself prove the active-star exclusions.

## Bounds

Apply pure11-wiC4.md with its notation u (three marks), y (exactly BP), z (exactly PP), j=z+u=|D∩E|≤4 and z'=z if j≥3, otherwise 0. Counts of ordinary, B-only, P-only points respectively are
\[
 O=1+y+z+2u,\qquad B_0=3-y-u,\qquad P_0=10-y-2z-2u .
\]
In this note O in a formula is a count. Under failure of both selectors,
\[
 4e\le M\le M_0+b,\qquad M_0=30-y+z'-2u\le34,
\]
from (2). Define \(L=M_0+b-M\), the sum of individual losses in that inequality. As always e counts global nonanchors, b concentrated ordinary labels (δ,t)=(6,1).

Let A count low labels, meaning ordinary of degree four or P-only of degree three. Each has t=δ. The modified matching in low-capacity.md gives \(n_1+2m\le4\), since there are eleven unit rows and d≥9. Thus A≤1: if at least two, each of the n_1 single-low rows contributes one incidence and each of the m other rows at most A, so \(3A\le n_1+Am\le2A\). Relative to degree baselines 5,3,4 at ordinary, B-only and P-only points respectively, 2 at double marks and 1 at triple marks, reduced by one at each low, the incidence excess equals
\[
 55-[5O+3B_0+4P_0+2(y+z)+u-A]=1+z+A .
\]
In particular b≤2+z and also b≤O. Thus M≤39 since the two bounds together give \(M\le31+2z\). For BPP the δ≥1 assertion at a triple-mark point o can be seen without the general no-unsupported lemma. Otherwise each x in D△E sees a sole doubled positive through the pair ox and no negative. The private-tip argument forces every such x into B, so D△E={x,y}, B=oxy. But at the pair ox the single exceptional cubic neighbor y lies outside the doubled positive containing x. This is impossible by the pair-local “Restriction on H” of alternative/posDB.md: its triangle-system argument at x requires no negative at ox, a single doubled positive there and at most one exceptional cubic, with no assumptions about coefficients missing ox.

We have e≤9. At e≤8 the repair input of pure12-common.md applies because the largest component has size at most nine: \(9\le d\le e+c,\ 4e+c\le M,\ 2c\le e\). Use actual Johnson adjacency throughout. A full cycle with length ≥6 is impossible by the pair degrees on its true core and ../structural/z0-122.md (at least 18 in sum forces cubic ≥3).

## e=9

If M=36 the j=0 argument of pure12-common.md (j there is a growth count) gives a contradiction since b>0. Therefore M≥37. Using \(M\le32-y+2z-2u\) and z+u≤4 gives u=0, z≥3. We have \(b\ge7+y-z\ge3\). All concentrated labels lie in a single component U of size r≥6. Let V be the other component.

If V is a full cycle or a singleton, its labels are among the following: nonconcentrated ordinary, P-only, BP or labels spending at least one unit of loss. Indeed no lossless B-only point (δ=3,t=1) can occur in V, by ../literature/unit9/c3one.md and the local multiplicities of full cycles. Likewise no lossless PP point (δ=2,t=1) can occur, by ../literature/unit10/fullpp.md. A concentrated label has no occurrences in V. Hence the number of labels available to V is at most
\[
 O-b+P_0+y+L=41-M\le4 ,
\]
impossible. In particular r≤9. Both components are nonfull and cost at most their sizes minus one. Thus d=9 and both attain those bounds. Every optimal hit maximum is at most four.

For r=6 or 7 use pure12-near.json with the proof in pure12-common.md. At six there is no concentration, and at seven b≥3 forces M_U=28 and b=3. Four further rows give \(M\ge28+12=40\), impossible. The remaining 8+3 and 9+2 cases are excluded directly by pure11-BPP9.md, pure11-BPP9.js and pure11-BPP9.json. **Alternative**: one may instead use only the local near-eight and near-nine price conclusions in ../literature/unit11/near83.md and large9.md respectively. In both every permitted near board of the large component has some optimal repair hitting a point at least five times. The eight-row component covers at least seven labels since the other three span at most seven. The nine-row component covers at least nine since a six-label complement disjoint from it would give degree-one points on the two private tips of V, impossible with u=0; also see the union argument of large9.md. This completes e=9.

## e=8

First suppose b>0. The concentrated points are in one component U of size r≥6, which cannot be full. A full cycle is required elsewhere, leaving r≤7. Just one cycle is full, d=9 and U is near. At r=6 the near table excludes any concentration. At r=7, \(M_U\ge26\) and \(b\le3\), the other components being a full C3 and a singleton. Consequently \(M\ge35\) and \(M_0\ge32\), forcing u=0 and j≥3. As in e=9, the available label count for the **union** of the full C3 and the singleton is at most \(41-M\le6\). The singleton cannot lie inside the six labels of the C3, since any two five-sets in six labels meet in at least four.

Suppose b=0. Then M≤34, so at most two components are full. If two, equality forces M=34, z=4, y=u=0 and no losses. The three B-only labels and four PP labels then all occur exclusively in the one nonfull component by the same local bounds. Each PP label also needs to meet the two tips of D△E in that component, by the private-tip bound. Thus the component has at least nine distinct labels and at least five rows by connected growth. It has exactly five rows, uses just those nine labels, and both other components are full triangles. The five ordinary points have only these two triangles available. They need t≥3 or degree ≥6. They therefore would all have to be core labels in **both** triangles, impossible.

If only one component is full, d=9 and the cycle has length three or four. If the other sizes are 7+1 or 6+2 or 6+1, apply the near ledger again. A near six has M_U=24, giving M≥37 with the remaining full C3 plus pair or full C4 plus singleton. A near seven has M_U≥26 giving M≥35. The C4 cases with smaller components are pure11-wiC4.md, and the full C3 cases 5+3 and 4+4 are included in the role check below.

## e=7 and e=6

At e=7 a concentrated point would require a component of size ≥6, leaving at most two nonanchors for a full cycle. Two full cycles are required, so the large component would have to be full, impossible. Hence b=0. With two full cycles, d=9 forces their sizes at most four, and the remaining two components are near. With three full cycles the only possibilities are C3+C3+C3+2 or C3+C3+C4+1. These are included in the role check.

At e=6 the only case is three full triangles and two singletons, d=9. Thus Σt=28. An ordinary point needs t≥3 since otherwise six rows require two core roles, impossible by the simultaneous-hit bound. A B-only or P-only point needs t≥2 by the exclusive C3 core guard and the P-only selector, respectively. A PP point also needs t≥2 by fullpp and degree at least two. Hence
\[
 \sum t\ge3O+2B_0+2P_0+2z+y+u=29+z+u,
\]
a contradiction. Fewer nonanchors cannot give d≥9.

## Role check

Run eval(source)(eval(pieceSource).near()) with pure11-BPP.js and ../literature/unit10/d9pieces.js and compare pure11-BPP.json. The proof of the input profiles is pure12-common.md. The DFS generalizes the e=6,7 section of pure12-PP.md; the following specifies the whole check.

Each component has a profile, the multiset of nonzero local roles (degree d, component count t, maximum optimum hits h), encoded as 100d+10t+h. Every near marking of the required sizes is included, merging identical profiles only. For a full Cj each of three core roles is (j,1,j), each of j petals (2,1,1). A possible nonfull pair of cost zero in a three-full partition has the same degree and local t roles as a near pair; h is ignored unless the sum of the component upper bounds is nine.

The nine partition lists G use negative signs for the full components. Enumerate the Venn shapes [u,z,a,b′] where a,b′ count BD-only and BE-only labels respectively; exchange D,E to have a≤b′. For each point the bit values 1,2,4 denote membership in D,E,B. The exact counts in type order 3,7,5,6,1,2,4,0 are
\(z,u,a,b',5-j-a,5-j-b',3-u-a-b',O\).
The loops enforce nonnegative counts and distinct D,E. Use each profile tuple and each Venn shape with L≥0. The ledger may have repeated rows because it keeps an entry per profile tuple without additional identifications.

At each label try a zero or an available role in each component. Sum degrees and local t, and when d=9 is forced by the upper bounds require the sum of h at most four. Check the degree thresholds of pure11-wiC4.md, the ordinary δ=4,5 restrictions and all δ+t bounds. Impose also the ordinary full-core degree ≥6 from pure12-common.md, single-mark full-core degree ≥4 from c3one, and no PP-exclusive full petal or C3 core by fullpp (a sole C4 core is allowed). The computed loss δ+t minus the corresponding bound is charged to L. Enforce all role multiplicities as capacities. Role-tuple indices may be sorted weakly within identical label types by relabeling. Pairs belonging together to exactly one P and no B must share a component by the private-tip lemma. Finally D,E cannot be a negative row and cannot intersect a full negative in four labels: apply the relaxed singleton, pair, C3, C4 tests as detailed in pure12-PP.md. All tests are necessary; common-component presence need not imply a common row.

The 154 nonnegative-budget entries have total counters **85854, 9728, 5375, 0** for visits, D∪E assigned, all marked labels assigned, and all labels assigned. No case survives.
