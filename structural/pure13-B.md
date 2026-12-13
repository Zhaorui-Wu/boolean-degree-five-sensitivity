# Thirteen negative units and one exceptional cubic: forced ordinary low center

Assume normalized all pairs true, thirteen coefficients q=−1, one cubic t∈{+1,−2} on E of size three, all other t in {0,−1}, other q in {0,1}, all singleton coefficients in {1,2}. Then some a **outside E** has δ_a=4 or 5, at least three uncharged neighbors, and is on an actual bad quartet. More precisely δ=4 has at least one bad overlap among its incident rows; δ=5 has t_a^comp≤2, so at least three bad row-pairs. Below t_v denotes only component count, not a cubic coefficient.

## Inputs and vocabulary

Use the bad-quartet adjacency graph of pure14-bad.md on the thirteen rows (negative quintics). Let δ_v count incident rows, t_v the number of components of the induced graph on those rows, m_v=δ_v−t_v. Every actual bad quartet has h≥3 and at least 2(h−2) negative rows, all in a single component. Other quartets already satisfy the componentwise cap. Write e=13 minus the number of row components. Use:

* d≥9 (near26.md, g97-proof and z0-shadow) and d=9 ⇒ every optimal free 121-edge graph has minimum degree ≥24 (G121low + g121-k23). Since all s≥1, degrees in H are ≤28. Thus **no optimal nine-deletion repair can make five hits at any vertex**.
* Ordinary vertices v∉E have δ_v≥4 by the local three-unit ledger. Exceptional v∈E have δ_v≥3: δ=0,1 are excluded by literature/pair/specialpair and specialunit, and δ=2 by literature/pairdual/sole-b-unit, all with one exceptional b, ordinary singleton and no other local departure. The four actual intersection cases are needed for the latter.
* Each component of size r≤8 costs ≤r−1 to repair unless a full cycle of cost r (z1-four). A size-nine component costs at most eight (literature/unit10/d9pieces and unit11/nineSmall). A full r-cycle has rows equal to a common triple T plus the edges of a cycle on r petals. Its r bad faces T+x each have h=3, with T the unique absent H-triple (otherwise one deletion repairs all). In particular every core label can receive all r hits and each petal one. In a full C3 no core point can have just these three incident negative rows by literature/unit9/c3one: the core is true, all three bad faces have the required three H-triples, the three negative quintics are ordinary units, and the sole cubic E gives at most one unit of incident cubic/positive residual cost. No nonincident coefficient assumption is needed there.
* When upper bounds on costs of components sum to d, the bounds are attained in every component. Any chosen optimal repairs combine without duplicate deletions (else they would beat d). This permits concentrating hits at a specified point independently.

## Incidence inequalities

Suppose the conclusion fails. As in pure14-core, an ordinary vertex of δ=4 cannot be on any bad adjacency by four143. At δ=5 it has t≥3 since t≤2 guarantees three uncharged neighbors (the only potential eleven-neighbor equality is excluded by five43/fiveiso7). Thus
    m_v ≤ 2δ_v−8 + b_v   (v∉E)
where b_v=1 for δ_v=6,t_v=1 and zero otherwise. Call such vertices concentrated, and let b count them. Put Λ=∑_{v∈E}(8−δ_v−t_v)≤12. Then
    5b ≤ ∑_{v∉E}m_v ≤ 24+b,   b≤6,
    4e ≤ M:=∑m_v = 65−∑t_v ≤ 18+b+Λ ≤30+b.
In particular e≤9. A full cycle contributes one more to M than four per nonanchor. Whenever e≤8 the component upper bounds give d≤e+c where c counts full cycles, and c≤e/2.

In a connected growth order count for each added row the number z≥1 of distinct bad faces already seen on earlier rows. If j steps have z≥2, then M≥4e+j. The sum K of h−2 over bad faces is at most the sum of the z's, by charging each face to its later occurrences. Thus where j=0 the component costs at most e in total, and equality in cost forces one distinct, multiplicity-two bad face at every step: indeed h−2≤floor(μ/2)≤μ−1 with the second inequality strict when μ≥3. Equality also means the deletion choices are independent. These statements apply componentwise. In particular a connected six-row induced subgraph at a point gives at least five distinct potential hits in this equality case (each of its spanning-tree edges gives a different h=3 bad face through that point, with at least two available H-triples containing the point).

## e=9

Here b=6, M=36, j=0. Since d≥9 this forces d=9 with the just described equality. A concentrated point then gets five hits, impossible.

## e=8

At least one component is full, so b≥3 since M≥33. All concentrated points belong to a single component U of size r≥6; two such components would require e≥10. If r=9 there is no full component. If r=8, U is not full (a concentrated point has internal multiplicity six, not two or eight), and there is only one other nonanchor.

For r=7, U again cannot be full, and the remaining two nonanchors must make a full C3. Hence d=9 and U costs six. If its merger sum is 24, then its j is zero and five hits through a concentrated point are possible. Otherwise M≥25+9=34, so b≥4. Five concentrated points in U would use 30 of 35 incidences while at least six of its seven distinct five-sets need labels outside those five, impossible. Thus b=4, M=34, Λ=12. All three exceptional points have δ=3,t=1. They cannot be isolated C3 cores, so all their rows also lie in U. Inside U the four concentrated points and three exceptional points contribute seven local components, using 24+9=33 of the 35 incidences. The total local component count in U is therefore at most nine, whereas its merger sum 25 requires 35−25=10. Contradiction.

For r=6, all six rows contain the b≥3 concentrated points. If b≥4 the only repeated face is their common four-set, so U costs at most two; the remaining three nonanchors can supply at most four. Thus b=3 and M≤33. A full U would have to be the sole full cycle, force d=9 and allow six hits. Otherwise the other three nonanchors must include exactly one full cycle, and d=9 forces U to cost five. Every repeated face in U contains the concentrated triple Z. Its multiplicity is the number of two-point supplements of Z in the six rows using the extra label; the sum of all such multiplicities is at most 12. If Z∈H, delete Z and at most three other triples for count-four faces, since each such face requires multiplicity at least four. If Z∉H, every bad face has h=3 and its deletion can be chosen through any fixed label of Z. Cost five again permits five hits.

## e=7

At least two components are full. If b>0, a size ≥6 component leaves at most two more nonanchors, forcing a full C6 plus full C3 and d=9, impossible by six hits. Thus b=0 and equality holds in
    30 ≤ 4e+c ≤ M ≤ 18+Λ ≤30.
All three exceptional points have δ=3,t=1, all ordinary points satisfy δ+t=8, and there are just two full cycles. They force d=9, so neither full cycle can have size ≥5. The exceptional points cannot be isolated C3 cores, and size four cycles have no local multiplicity three. Thus all exceptional points are in the same nonfull component U of size 3 or 4, since at most three nonanchors remain. U has the minimum merger sum 4(r−1), thus j_U=0 and its repair cost r−1 is attained. Its repeated bad faces correspond to a tree on r rows, all h=3, with independent deletion choices. In fact the tree is a path: three different bad faces of one five-set would have to meet pairwise in absent H-triples to avoid a shared repair. But each h=3 face has just one absent triple and intersects the two others in different triples.

For r=4 the middle face of the path meets the two other bad faces in the same absent triple Z. Thus Z is in all four rows. Each exceptional point lies on three consecutive rows (t=1), so lies in both middle rows and therefore in the middle bad face; none is in Z because it has δ=3. There is only one position outside Z in this face, impossible.

For r=3, every ordinary label occurs in at most two U rows, else a common four-set with E would prevent two distinct bad faces. No ordinary point can have t≤2: it would have δ≥6 and must belong to at most two components. It has to belong to exactly two components, with the local rows connected in each: no single component has more than four rows and each component used consumes at least one unit of t. A C4 core with any other contribution of multiplicity ≥2 would allow at least five hits, as every such other contribution with t=1 has a bad face through the point and has independent repair choices. Without a C4 core only two C3 core roles can reach six, again allowing six hits. Hence ∑t_v≥11·3+3=36, contradicting 65−30=35.

## e≤6

To attain d≥9 requires e=6 with exactly three full C3 components and four isolated rows. Here ∑t_v=3·6+4·5=38 since each C3 has just one local incident component at every one of its six points. Every ordinary point has t≥3: t≤2 would require at least six rows there, necessarily two core roles, giving six hits. Every exceptional point has t≥2 by δ≥3 and the isolated-core exclusion. This gives at least 39, impossible.
