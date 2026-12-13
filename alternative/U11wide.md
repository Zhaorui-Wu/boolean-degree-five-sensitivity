# Eleven unit negatives: six wide and four loose partitions

Use literature/unit11/outer.md and common.md in the normalized all-pair-true setting, with eleven negative units, residual half-cost three, and all fourteen labels supported by the negatives (literature/unit11/conn11.md, first section). Write J for adjacency of negatives by actual overlap four, δ for negative incidence at a point v, t for the number of components of J induced by its incident negatives, and m=δ−t. Here t is not a cubic coefficient. The component costs are actual minimum H-triple deletion counts as in common.md. We treat the following ten rows, all with total component cost nine.

* wiab: two components of sizes a,b costing a−1,b−1, respectively, plus full cycles of the lengths listed below.
* lok: one component of size k costing k−2 plus full cycles.

Our conclusion for each row is the existence of at least one of these selectors:

1. An ordinary point (no incident singleton, cubic or positive-quintic departure) with δ=4, m≥1; or δ=5, m≥3.
2. A point with just one incident residual departure, a doubled positive, with (δ,t)=(3,1),(3,2) or (4,1).

The conversion of selector 1 to an active triple is the four143, five43/fiveiso7 and sole-universal argument of structural/H10-select.md, using only ordinary incident coefficients. Conversion of 2 uses the corresponding positive-center tests. **No all-active exclusion is needed for this selector proof.**

## Removing singletons

Suppose neither selector occurs. Put M=∑m. A component of r rows contributes at least 4(r−1) by restricting a spanning tree to every point and counting its edges four times. Each full cycle contributes an additional one: its common triple contributes 3(r−1) and its r petals each one. Thus M≥27 for wi11, ≥30 for the other wi rows, ≥31 for the lo rows. All components here have size ≤5. At an ordinary point δ≥4 by the lower guards and ordinary three-negative unit ledger as in common.md. Thus δ+t≥8: this is the failure of selector 1 up to δ=5, and for δ=6 we have t≥2 by the component sizes. Define λ=8−δ−t. Then
\[
 \sum\lambda=112-2\cdot55+M=2+M\ge29.
\]

A point with just one cost-one departure has δ≥3. Use the single S, single B and single P local lower guards of structural/H10-select.md, with all four actual pair-overlap cases for two units in literature/pairdual/sole-b-unit.md and the corresponding singleton and positive tables there. Here and below S means exceptional singleton, B exceptional cubic, and P exceptional positive quintic. Thus λ≤4 with a sole cost-one S or B, λ≤2 with a sole cost-one P by failure of selector 2. Universally λ≤6 by coverage. A point on exactly two cost-one positives and no other departure has δ≥2 by literature/positive/twoD.md, so λ≤5 there.

A single cost-three S or B would give ∑λ≤18. A single tripled positive without other departures has δ≥2 on all its five points, giving ∑λ≤25. To check δ≥2 in this last case, a point of degree one would share that positive with a point outside its unique negative row. Through such a pair the only exceptional quintic is a tripled triangle xyz in the pair link, all cubics ordinary. The signed link graph at x has even degrees and total 0,1,4 or 5; its edge yz has weight three. Thus it has exactly two ordinary edges, a path y−w−z. The same argument at y,z forces the *same* fourth vertex w. At w there is then an ordinary triangle, and any extra edges form an even simple graph with at most two edges, hence none. Total three at w is impossible.

Now a cost-one S plus two further cost-one letters gives ∑λ≤28. Indeed add four for an S incidence, four per B incidence and two per P incidence. At a shared point this is enough by λ≤6 except possibly for just two P hits, requiring at most one more there. SBB thus gives at most 4+12+12=28, SBP at most 26, SPP at most 24+4=28 since the positives are distinct. More singletons cannot increase these bounds. So there are exactly three cost-one letters, all B or P; all singleton coefficients are ordinary.

## Point price

At each point define a lower bound c for its number of incident residual letters:

* δ=1: c=3.
* δ=2: c=2.
* A core point of a full C3 of degree exactly three: c=2.
* Other δ=3, or δ=4 with m≥1, or δ=5 with m≥3: c=1.
* Else c=0.

For degree one the cost-two BB case is excluded by the BBboth/BBsplit/BBexterior checks referenced in literature/unit10/d9one.md (ordinary singleton); BP and PP by posDB.md and literature/positive/twoD.md. At δ=2 use the above single-departure guards, not an assumption that the two negatives must overlap in four. At an exclusive C3 core use literature/unit9/c3one.md. The other rows follow from the ordinary guards and selector 1.

An exclusive point is either the core point just specified or a petal of a full cycle with degree exactly two. Let β=1 if exclusive, or if c=1 and δ+t≤5; otherwise β=0. With b,p the incident counts of B and P,
\[
 \pi=3c+2\beta \ \le\ 5b+3p,\qquad \sum_v\pi_v\le45.
\]
Indeed, if β=1, achieving exactly c letters with P alone is impossible. For the exclusive case this is literature/unit10/fullpp.md. For the c=1 case it is selector 2. Thus there is either a B or an extra letter. The total bound holds since each B has three labels and each P five. The price does not require assigning the residual supports.

## Component preparation

The global deletion distance is nine by d≥9 and the sum of individual costs. The maximum number of hits at each point in component-optimal repairs can be added across components: any duplicate deletion would lower the total below nine. By minimum free degree 24 at size 121 as in common.md, original point degrees 29−s_v and s_v≥1, the sum of maxima is ≤4 at each point. A full cycle contributes its length on the core and one on each petal. Its mandatory H faces are all triples of a core pair and one petal. The core and any triple of one core point and two petals are true (literature/unit10/fullpp.md). Each mandatory face is usable in some minimum repair, so none can occur in two full cycles.

In U11wide.js prepare components at cost j−def for j up to five, def=1 or 2. A singleton uses its five equal incidence columns. An adjacent pair has four common points and two interchangeable tips, each common point contributing one possible hit for def=1, zero for def=2. For larger sizes CC starts at the set 31, extends along an adjacency by replacing one label with an old or first fresh label and folds by equal sorted incidence columns after permuting rows (H10selector.md). This covers all connected families. Only within a component, consider its repeated quartets, multiplicity μ≥2. At each, enumerate either at most two H faces, all but a designated one, or all four when μ≥4. The last two options specify every face status by marking present faces and forbidding the absent face. For the first option cap the total forced present faces there by two. Keep these conditions consistent, using the cap 2+floor(μ/2) at every covered quartet, including nonrepeated ones, and at most seven forced H faces in a negative unit.

The routine exact(...,true) does not enforce any restriction on quartets external to the component. Its score is the minimum repair count of already selected bad quartets, truncated at target j−def. Recursively choose any unsatisfied quartet and try deleting each still-present face. A maximum current excess gives a lower bound on further deletions. The remaining total possible demands rem bound how much extra cost later quartets can require, so reject if score+rem is below target. At completion, the same pivot search also keeps the maximum hits through each label over optimal repairs. It explores all minimum choices since any unsatisfied quartet must lose a face in any extension. Keep assignments of actual cost exactly j−def, taking the minimum of those maxima separately at each point. This gives a lower bound safe under all overlays. Equal local incidence columns have equal such minima by symmetry. All membership signs in nonbad quartets are immaterial to the component repair, so this overcover includes the actual projection.

## Transposed join

Each component has a list of local roles with multiplicities. For a full cycle these are its three core points as one role and all its petals as another (cyclic orders are filled later); their local (δ,m) are (r,r−1) and (2,1). Else use its columns as above and count induced components directly. A global column picks one role or none in each component, at least one overall. Its δ and m are sums of the local values because components do not have cross-edges in J. Carry its sum of hit lower bounds (reject above four), and its point price.

Each local role has a remaining count. Order the roles once as in roleTable; sort each candidate global column into the list of its first role. At each step with unfilled roles choose the earliest one and extend by any such global column, decrementing every role used. This covers every overlay since the fourteen global labels are interchangeable. Within the same earliest-role list use nondecreasing indices, allowing repetitions. Conversely, after each role is paid for and fourteen columns are chosen, their masks reconstruct all negative supports, except for the petal orders and the immaterial name order of a two-row component. Any missing local or global label is disallowed.

Prune by price 45. The auxiliary recursion lower computes the minimum possible remaining price by the same role-count recurrence but with **no** order restriction among equal earliest-role columns. The mixed-radix key uses initial multiplicity plus one for each role; key times 16 plus the number of remaining labels is unique (all these integers are exact in double precision). The earliest unfilled role is determined by the key; a remaining component cannot require more points than the number of labels left. The sentinel 9999 is larger than any affordable price.

## Board gates

Codes 1–4 require all cross-component overlaps to have size ≤3, disjoint mandatory deletions and no forced false triple among a full cycle's known true triples. For a C3 there is one order, for a C4 three orders up to rotation and reversal. Survivors in **any** order are retained; a positive code in the outer loop may record the maximum rejection code across the orders. Codes 5,6 check the seven-face and repeated-quartet requirements on the mandatory H faces alone.

Code 7 uses a ten-set U that is the disjoint union of two negatives. The complementary product sum vanishes by the degree-ten Fourier coefficient of the square of the sign function. Each complementary negative pair contributes one, and other same-sign products cannot help cancel it. A negative in U with complement outside the negative list pays at most one ordinary unit plus at most one extra if that complement is doubled positive. A complement containing a full bad quartet is forbidden because its signed total −2 is exhausted by the two negatives. Hence with v negative pairs and u eligible unmatched negatives we need v≤u+min(3,u).

Code 8 has ∑c=15, a degree-one point x and more than four labels with c=1. The price or incidence sum forces PPP, with all c counts saturated, so x is on all three positives. One of the c=1 labels lies outside x's sole incident negative, giving a pair with just one doubled positive and no negatives. This is impossible by the private-tip lemma (structural/z1-two.md).

## Replay

Evaluate the JS source with ';whole()' appended and compare U11wide.json. Rows are in the order below. Counts are global-column multisets before board gates, not asserted isomorphism-class counts.

    case   full cycles   masks   code4   code7   code8   live
    wi11     333         1650     264    1386       0      0
    wi21     44             0
    wi31     34            36      34       2       0      0
    wi22     34             0
    wi41     33           208      20     182       6      0
    wi32     33             0
    lo2      333            0
    lo3      44             0
    lo4      34             0
    lo5      33             0

All ten rows force a selector under the stated local and graph inputs. The link from either selector to globally incompatible spectra is a separate result.