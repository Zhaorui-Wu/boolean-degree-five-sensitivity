# Selector for one negative double and ten negative units (H10)

## Statement

Let A be the sole negative double, alongside exactly ten negative unit quintics. Assume the normalized all-pair-true case. Remaining half-defect one permits either an exceptional singleton S (coefficient 0 or 3), cubic B (+1 or −2), or doubled positive P. Write X for its support. Then one of the following occurs.

1. An ordinary point a outside A∪X meets exactly δ=4 or 5 negative rows, has at least three uncharged neighbors, and has at least one (respectively three) unordered pairs of negative rows intersecting in four labels through it.
2. Only if X=P, a point a of P∖A has (δ,t)=(3,1),(3,2) or (4,1) for the unit-overlap count t defined below.

In case 1, sole-universal.md supplies a mutually active triple of uncharged partners. In case 2, soleP.md supplies one by the universal outer-inventory transfer. This is a selection result, not the remaining all-active exclusion.

## Premises and notation

Use d≥9 (near26.md and predecessors) and, when d=9, the minimum degree 24 bound in G121low + g121-k23. Every H-degree is 29−s_v≤29. Thus no optimal nine-deletion repair can hit a label six times.

Let δ_v count distinct negative supports through v, and let u_v=δ_v−1[v∈A] count just unit rows. Then ∑δ_v=55. For X=S we use δ≥4 at all other points and ≥3 at S. For X=B,P use δ≥4 outside X, ≥3 on X∖A, ≥2 on X∩A. These are only the local lower guards of H10mark.md, not the more specific low cases:

* Ordinary singleton, cubic, and positive coefficients and no heavy through the point: δ≥4 by the ordinary zero through three negative-unit exclusions.
* Same but A through the point: δ≥4 by ordinary one/two-negative exclusion and the complete mixed three-negative (2,1,1) ledger.
* S through the point: the one-singleton exceptional lower guards include δ=2, actual overlaps 1 through 4, unit-unit or mixed (the corrected actual-overlap-three evidence is required). See the local scope references of pure14-shared.md and z0-double7.md.
* B only or P only at a point off A: the independent single-B unit-unit or single-P unit-unit δ≤2 exclusions in pure13-B.md and pure13-P.md. On A the weaker δ≥2 suffices; with B this uses literature/pair/specialtwo, and with P it follows already by the private-tip lemma (if A is its only negative support, P would equal A).

Thus no unproved all-placement mixed δ=2 guard for B or P is assumed.

Join unit rows by **all** four-label overlaps, not just bad ones and without A. Put e=10 minus the number of components. Let t_v count the components of this graph induced by the u_v incident rows, m_v=u_v−t_v, M=∑m_v. In particular t_v≥1 everywhere from the lower bounds. Global component spanning forests restrict to local forests, each edge appearing four times, so 4e≤M.

## Repair inequalities

First repair H inside A by deleting η≤3 triples optimally (z0-repair.md). Call the remaining graph H*. Any remaining bad quartet lies outside A. Consequently its original negative cofaces are all unit rows and h*(Q)≤2+floor(μ_Q/2) with μ_Q counting unit rows. Inside A this inequality also holds since h*≤2. For any unit component let its cost be the minimum deletion count repairing all its H* bad quartets. Whenever e≤5 every component has size at most six, hence by z1-four.md and z1-components.js costs at most its size r, with equality only for full cycles, r≥3. If c components are full, combining all repairs gives
    d≤η+e+c,    2c≤e,    4e+c≤M.
The last bound follows since the common three core labels and r petals of a full cycle supply 3(r−1)+r=4(r−1)+1 mergers. A full cycle has precisely r potential bad faces, all multiplicity two; each must have h*=3, and the core triple is absent, else its deletion would suffice. In particular every core label can receive all r hits in an optimal repair of this component.

These facts preclude e≤4. Otherwise e=4, η=3 and c=2 must hold; the only nonsingletons are two full C3s. But η=3 implies a quartet W⊂A with four H-triples by the tiny five-vertex cost lemma z0-double-small.md/.js, using h(A)≤8 from q_A=−2. The signed quartet formula requires at least four negative weight through W. Since A supplies just two, two distinct unit rows meet in W. Their common quartet in a full C3 must be bad in H*, impossible since A has been repaired. This is why all Johnson overlaps, including those inside A, are retained.

Also, **e=5 with a vertex outside A∪X having δ=6 and t=1 is impossible**. Such a vertex forces one component with at least six rows, hence exactly a six-row component plus four singleton rows. Its cost must equal six and η=3, so d=9. An optimal component repair can put six hits on any core label. Combining with the heavy repair gives an optimal global repair (no duplicate deletions are possible since the upper bound equals d), contradicting the degree bound.

## Incident merger counts

Assume neither conclusion holds. For an ordinary point v outside A∪X with δ=4, any four-overlap gives three uncharged neighbors by four143.md. Thus it has m=0. For δ=5 and t≤2, its local spanning forest gives at least three four-overlaps. At most δ+3t labels occur with it. The only obstruction to three uncharged neighbors would be equality at eleven for t=2, excluded by five43.md and fiveiso7.md as in pure14-core.md. These derivative guards use no nonincident departures. Thus t≥3 at δ=5. At δ≥6 the bound t≥1 gives, altogether,
    m_v ≤ 2(δ_v−4)+b_v
where b_v=1 if δ_v=6,t_v=1 (a concentrated ordinary point), zero otherwise. Let b be the number of these points.

For S the sum of δ minima is 55, so equality holds everywhere. Only A∪S can contribute mergers; each such point contributes at most two. Thus M≤12, e≤3, impossible.

For B or P let w=|X| and j=|A∩X|. Baseline counts are 4 outside X, 3 on X∖A, 2 on A∩X, totaling 56−w−j; the excess is D=w+j−1. Each concentrated ordinary point consumes two excess slots, so b≤floor(D/2). Each point in A∖X contributes m≤2 plus its excess; each in A∩X contributes at most its excess. At a point of B∖A, m≤2 plus its excess. At a point of P∖A, failure of conclusion 2 gives δ+t≥6, hence m≤2(δ−3), twice the excess. All points combined therefore give:

* B: M≤2(5−j)+2(3−j)+2D+b=20−2j+b≤21.
* P: M≤2(5−j)+2D+b=18+b≤22.

In either case e≤5. The only unresolved value e=5 would force c≥1 since d≥9 and η≤3. Then M≥21, forcing b≥1 in either line, which contradicts the concentrated-point exclusion above. This proves the selector.