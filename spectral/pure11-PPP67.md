# U11 PPP: independent selector for e≤8, also e=10

Assume the normalized all-pairs-true instance with eleven distinct negative quintics (unit rows), three distinct doubled positives $P_1,P_2,P_3$, no other departures. Let $J$ use actual four-overlap adjacency on negative rows. Write $e=11-$number of its components. This proves existence of selector O or P-only in pure12-common.md except possibly at $e=9$. It is independent of the other PPP placement checks. No interpretation as a separate proof of the underlying local exclusions is intended.

## 1. Input bounds

Use the ambient repair and degree facts of pure12-common.md, with the same justification: $d\ge9$, $d_H(v)\le28$, at $d=9$ every optimal repair has at most four hits per point by the 121-graph degree theorem, each quartet $Q$ requires at most $\min(2,\lfloor\mu_Q/2\rfloor)$ deletions where $\mu_Q$ is its number of negative cofaces. A connected component of $r\le8$ rows costs at most $r$, and equality means a full cycle of $r\ge3$ about a true triple $T$, with negatives $T+xy$ for consecutive petals and $h(T+x)=3$. Components of nine cost at most eight (../literature/unit11/nineSmall.md plus ../literature/unit10/d9pieces.md). Full cycles have length at most five: all three pairs of $T$ have H-codegree at least $r$, whereas the true-triple bound in ../structural/z0-122.md gives cubic coefficient at least $3r-15$, impossible at $r\ge6$. None of these bounds requires a bound of two on the global number of positive departures. In a full cycle a doubled positive cannot meet a negative in at least four labels. Indeed $T+x$ has signed sum exactly $-2$ exhausted by two units, while other quartets in a row contain two core points and a consecutive pair of petals so have at least two H-triples, and have just one negative coface. See ../literature/unit10/fullpp.md.

Write $\delta$ for negative degree, $t$ for the number of components of the induced Johnson graph on a point's incident rows. The merger count $M=\sum(\delta-t)=55-\sum t$ is at least $4e$ by using a spanning forest and counting the four shared-label edge copies per edge. Each full cycle adds one to this lower bound. For $e\le8$ all components have at most nine rows, so if $c$ are full then
$$9\le d\le e+c,\qquad M\ge4e+c,\qquad 2c\le e.$$
If $e+c=9$, every component realizes its local repair bound, and any combination of optimal repairs is disjoint and optimal. Thus the sum of local maximum hits at each point is at most four. In particular full cycles have length at most four then, since every core label can be hit at every petal quartet.

Suppose both selectors fail. The number of incident P's is called mark count. Apply the pointwise bounds of pure12-common.md and pure11-wiC4.md; off-center positive departures do not affect the incident bounds:
* Zero marks: $\delta\ge4$; $\delta=4$ forces $t=4$ and $\delta=5$ forces $t\ge3$ by failure of O together with the indicated union and overlap lemmas. Thus $\delta+t\ge8$ except when $(\delta,t)=(6,1)$; write $b_*$ for the number of these concentrated points.
* One mark: $\delta\ge3$; failure of P-only forces $\delta+t\ge6$.
* Two marks: $\delta\ge2$ (../literature/positive/twoD.md for the one-row case). A point whose only incident rows are its two occurrences as a petal or its three as a C3 core is excluded by ../literature/unit10/fullpp.md. **No such exclusion is made for a sole C4 core.**
* Three marks: $\delta\ge1$ by ../literature/unit11/conn11.md, first section.

Any pair of points jointly in exactly one P must occur together in a negative row, by the private-tip lemma (../literature/positive/twoD.md). So at a point on exactly $P_i,P_j$ all $10-2|P_i\cap P_j|$ members of their symmetric difference must be met. When $|P_i\cap P_j|\le2$ this precludes $\delta=2,t=1$, since the adjacent negatives provide only five neighbors. Therefore $\delta+t\ge4$ at these points; use $\delta+t\ge3$ for the other two-mark points.

Let $u$ be the triple intersection and $a,b,c'$ the three pair-only counts. Put $z=a+b+c'$, and $g=\sum_{x\in(a,b,c')}x[\,u+x\ge3\,]$ with multiplicity. The counts of points with $0,1,2,3$ marks are $z+2u-1,15-2z-3u,z,u$. The above bounds give
$$M\le28+g+b_* .$$
The gap is the sum of the pointwise losses. By permuting the three P's take $0\le a\le b\le c'$, $u+c'\le4$, $u+b+c'\le5$. If $u=0$ at most one pair has size at least three. If $u\ge2$, then $z\le4$. For $u=1$ at most four pair-only points count towards $g$ unless $a=b=c'=2$. Thus $g\le4$ except for $(u,a,b,c')=(1,2,2,2)$, where $g=6$ and there are seven ordinary points.

## 2. Adjacent edge constraint

Call a point tight if it has exactly two marks and $(\delta,t)=(2,1)$. Its two rows form an edge of $J$. In a component of at least three rows, two tight points cannot use the identical edge: no third row adjacent to either endpoint could omit both points. Each row contains at most two tight points: their different edges represent different other rows; a neighbor through one of them must drop all the others. Thus those edges form a graph of maximum degree two. Each tight point in such a component can meet at most two other tight points.

A group means an exact pair of marks. Tight points from different groups must meet by the private-tip rule. If at least five tight points occur in at least two groups, all belong to a single component. A two-row component accommodates only four common points, while in a larger one a point in a smallest group would need at least three meetings. This is impossible. In particular if $g=6$, at least two of the six pair-only points must incur a loss. Hence globally $M\le32+b_*$. Except when $u=3, a=b=c'=1$, the constraints give $z+2u-1\le7$, hence $M\le39$. In that exception there are eight ordinary labels and $g=3$, again $M\le39$. This excludes $e=10$.

We use a second consequence. In a component of at least three rows containing $n\ge2$ tight points of one group, let $w$ be the number of labels occurring just once **in this component** and sharing exactly one P with the group. Each must lie in the common intersection of the tight points' edges. If $n\ge3$ there is no such row. If $n=2$ there is at most one such row, with at most one private label (it has a neighbor). Thus $w>0$ forces $n+w\le3$.

## 3. The e=8 case

A full cycle is necessary. Then $M\ge33$ forces $b_*>0$. All concentrated points are in the same component: each requires six rows and there are only eleven. This component cannot be full, hence has size six or seven; there is just one full cycle and $e+c=9$. Apply the already verified pure12-near.{js,json} ledger as justified in pure12-common.md. It uses only quartet, pair, row, hit and true-triple caps unchanged here. The six-row case allows no concentration. At seven the concentrated component has $(M_U,b_*)=(26,\le2)$ or $(28,\le3)$; the others are a full C3 and a singleton. Then $M=M_U+9>32+b_*$, impossible.

## 4. The e≤7 case: short standalone transposed check

No concentrated point is possible: at $e\le7$ a component of at least six would use five nonanchors while two full cycles are required. Thus $M\le28+g$. At $e=6$ necessarily three full C3 and two singleton rows remain. At $e=7$ there are four components and either (i) three full cycles giving sizes $(3,3,3,2)$ or $(3,3,4,1)$, or (ii) two full cycles both of lengths three or four, since $e+c=9$. In (ii) the other components are near (cost one less than their size), of sizes at most four. Smaller e cannot attain $d=9$.

Run **eval(source)()** with pure11-PPP67.js and compare pure11-PPP67.json. This does not need the near catalogs, a bound on the number of low labels, nor an ordinary full-core degree exclusion. The integer masks have at most eight bits for each component.

For each nonfull component of size k≤4 build every support family up to available relabeling by starting at row 31, then appending an unused row meeting an earlier one in four labels. Such an order exists by connectivity. For extensions take any old label not in the selected row or the first new label, since at most one new label can occur. The union masks are consecutive by construction. Require only that $\sum_Q\lfloor\mu_Q/2\rfloor\ge k-1$, necessary for near cost. This is automatic for singletons and pairs, including the possible non-near pair in (i). For each label compute local degree D, number T of components among its incident rows, and a lower bound W on its maximum hits in an optimal repair. Use W=0 except for labels shared by a near pair, where W=1: its unique repeated face must have three H-triples, and every point occurs in some such triple. Encode $100D+10T+W$ and deduplicate role multisets, yielding respectively 1,1,2,8 profiles for k=1..4. For full cycles of length j take three roles $(j,1,j)$ and j roles $(2,1,1)$. W is ignored altogether unless $e+c=9$.

Enumerate all eight component lists G (negative means full), all profile tuples, and all Venn parameters with nonnegative counts. The label types are membership masks in $P_1,P_2,P_3$ in order $3,5,6,7,1,2,4,0$. At each label choose one available role or zero in each component, summing degrees, component counts, and W where applicable. Respect the bounds of §1 and the aggregate budget $28+g-M$ for losses. Check private-tip by requiring each relevant pair to occur at least in one common component. When a P is complete, it cannot equal a singleton row, or take four shared and one private role in a component of size two. In a full C3, the number of its selected core labels plus min(2, its selected petals) must be at most three by the no-four-overlap bound in §1. In a C4 we check only the necessary weaker test that it cannot take all three core labels and any petal. No near contacts of other shapes are tested. Within equal types sort option indices weakly since their labels are exchangeable. Require consumption of all role capacities, and finally apply the second edge constraint of §2.

|G|nonnegative entries|prefixes|all multi-marks placed|all marked placed|complete before edge rule|after|
|---|---:|---:|---:|---:|---:|---:|
|−3,−3,−3,1,1|43|31493|800|107|0|0|
|−3,−3,−3,2|19|739|12|3|0|0|
|−3,−3,−4,1|19|40|0|0|0|0|
|−3,−3,3,2|44|61511|904|1418|0|0|
|−3,−3,4,1|164|15223|513|146|4|0|
|−3,−4,2,2|25|34889|1049|1090|0|0|
|−3,−4,3,1|44|3762|282|125|0|0|
|−4,−4,2,1|25|2725|342|148|0|0|
|Total|383|150382|3902|3037|4|0|

Prefixes are DFS calls; the next two columns count calls at the indicated depth, not nested filters on a fixed tuple list. In particular several completions of singly marked labels may use one multi-mark prefix. This completes the claimed e ranges.
