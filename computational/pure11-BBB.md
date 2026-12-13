# Eleven negative units with three exceptional cubics: ordinary selector

Assume all-pair-true normalization, exactly eleven distinct unit-negative quintics, all other quintics 0/1, ordinary singleton coefficients 1 or 2, and exactly three distinct exceptional cubics, each +1 or −2. This treats all four sign multiplicities and arbitrary intersections. We use **actual Johnson adjacency** of rows (negative supports), i.e. intersection in four labels, not just adjacency at a bad quartet.

**Conclusion O.** Some ordinary point a, off the three exceptional cubics, has three or more uncharged neighbors and either δ=4 with at least one adjacent unordered pair of incident rows, or δ=5 with at least three such pairs. Consequently the ordinary local two-active obstruction and [the universal sole-active bound](../structural/sole-universal.md) (not the five-inventory special case) give a mutually active triple at this center. Only the selector is proved here; any all-active exclusion used after it must apply to the actual outer inventory or be local.

### Inputs and notation

Use ../spectral/pure12-common.md and its named inputs, only in the following scopes, with eleven rows:

* Write δ_v for row incidence, t_v for the number of connected components in the Johnson graph on the rows through v (zero on no rows). At ordinary labels δ≥4; at labels of exactly one exceptional cubic δ≥3, by the sole-B preliminary in ../structural/pure13-B.md. At labels of exactly two, δ≥2 by the BB low-degree guards named in pure12-common. At labels on all three use only δ≥0. The respective local lemmas use no cubic avoiding the label.
* Assume O fails. Then at ordinary labels δ=4 forces t=4; δ=5 forces t≥3 by the four- and five-incidence lemmas in pure12-common (the eleven-neighbor equality test is local). Thus δ+t≥8 except at concentrated ordinary labels (δ,t)=(6,1). Every ordinary label in a full-cycle core has δ≥6: the C3 exclusion at δ=5 in pure12-common applies to precisely the local unit hypotheses and to an actual Johnson component, and longer cycles yield t≤2 at δ=5. At an exactly-one-cubic label on a full-cycle core, δ≥4, by ../literature/unit9/c3one.md on a C3, and trivially for larger cycles.
* The repair number d of the false triples is at least nine. When d=9 an optimal repair cannot hit a vertex five times: the free system then has 121 triples and minimum degree at least 24, whereas the original degrees are 29−s_v≤28. See ../structural/pure13-B.md and references. Cubic exceptions do not alter these degree bounds.
* A Johnson component of size r≤8 has repair cost ≤r−1 unless full, of cost r. Each full component consists of a true triple T together with the pairs of consecutive petals of an r-cycle, r≥3. Each petal quartet is bad, with exactly its three triples other than T false. The component can put all r repair hits on any one core label. This is the unit component theorem as in pure12-common. It uses the unit-negative quartet cap, the at-most-seven internal false triples on any negative row, and the pair cap six. A full component cannot contain a concentrated ordinary point: it would be a C6, with exactly its six core rows through that point. Their petal completion values v are all −1, so all five other values are 2 by sum ≥4. Through an exterior label and two core labels including the ordinary point, the completion graph is simple, even, and has at most five edges; degree four at the third core point is impossible (pure12-common, e=8 obstruction).
* We use the size-six and size-seven near-component table in ../spectral/pure12-near.js and pure12-near.json, obtained by the exact local reduction in pure12-common with ../literature/unit10/d9pieces.js. Its premises are local here: row bound seven, pair bound six, quartet caps, no triple in three multiplicity-four quartets in these sizes, and any six-petal split condition since no cubic exceeds +1. For repair cost r−1 and every optimum hitting each label at most four times, the table gives no label with six incident connected rows when r=6; when r=7 the component merger sum is 26 or 28, with at most two such labels at 26. These are the only numerical entries used. For size nine we use the separate universal component theorem in ../literature/unit11/nineSmall.md, which gives repair cost ≤8. No near-size-eight table or larger-component search is used.

Let e=11 minus the number of Johnson components, M=Σ_v(δ_v−t_v), and b be the number of concentrated ordinary labels. Always M≥4e, by copying a spanning forest edge to the four labels on its intersection: the copied edges form a forest inside each label graph. Merger sums are additive across components. Each full cycle contributes 4(r−1)+1. Thus if there are c full components, M≥4e+c. Whenever all sizes are ≤8, d≤e+c and 2c≤e. If e+c=9, each local repair upper bound is attained, and every choice of optimal individual repairs combines disjointly to an optimal repair; otherwise a smaller global repair would result. In particular all such choices satisfy the four-hit cap.

### Degree budget

Let ℓ be the number of ordinary labels with δ=4. Under failure of O no four-intersection contains such a label. The weighted matching inequality of ../spectral/low-capacity.md (no negative double) applies, using only the quartet, row and pair caps: if n1 rows contain exactly one such low, m contain at least two, then 9≤d≤11−m−n1/2. Thus n1+2m≤4 and 4ℓ≤n1+5m≤10; if ℓ=2, 4ℓ≤n1+2m≤4, so ℓ≤1.

Let x count labels on exactly two exceptional cubics and z those on all three. There are 9−2x−3z singly marked labels and 5+x+2z ordinary labels. Degree baselines are four on ordinary lows, five on all other ordinary labels, three on singly marked, two on doubly marked, and zero on triply marked. The total excess E satisfies

    E = 55−[5(5+x+2z)−ℓ + 3(9−2x−3z)+2x] = 3−x−z+ℓ ≤4−x−z.

Each concentrated label spends one, so b≤E. Each distinct label serving as a full-cycle core also spends at least one by the core bounds above; none is concentrated. Bounding δ+t below by eight at ordinary nonconcentrated points, seven at concentrated ones, four at singly marked, three at doubly marked and zero otherwise gives

    4e ≤ M = 110−Σ(δ+t) ≤ 34−3x−4z+b ≤ 38−4x−5z.

Call the difference between 34−3x−4z+b and M the slack. It is additive and nonnegative. In particular a singly marked label of zero slack must have δ=3,t=1. Such a label lies in **no** full component: all its rows belong to one component; in a full cycle the only roles would be a two-row petal or a three-row core, both impossible.

### At most seven mergers of components

If e≤7 then all sizes are ≤8, so e≥6 and c≥9−e≥2. With e+c=9 the cores are disjoint, since a shared core label would permit six repair hits. Six distinct required labels then force E≥6, impossible. The only other case is e=7,c=3. Three triples of core roles distributed over at most four labels give at least one label on all three cores, of degree ≥9. It alone costs at least four excess units and two other distinct core labels each cost one, impossible.

### Eight mergers

At e=8 there are three components. First exclude a single component of size nine (plus two singleton rows). Its repair cost would have to reach nine, impossible by the size-nine bound in ../literature/unit11/nineSmall.md and ../literature/unit10/d9pieces.md as invoked in pure12-common.

Consequently c≥1 and M≥33. If b>0, E≥b+3 gives b=1 and x=z=0. The concentrated point lies in a nonfull component U of size r≥6. At least two nonanchors are used for a full cycle elsewhere, so r≤7. With at most three nonanchors outside U there is just one full cycle; hence d=9. The near-component table excludes r=6. For r=7, the rest is a C3 and a singleton. Then M≥26+9=35, so equality holds and slack is zero. No singly marked label has two component roles, and none can occur only in a singleton. The concentrated point cannot be in the singleton either. This leaves four ordinary labels for five slots, impossible.

If b=0 then the inequality M≥33 forces x=z=0 and slack at most one. Only the five ordinary labels and at most one singly marked label can occur in a full cycle. This cycle uses at least six distinct labels, so it is a C3; slack is exactly one, M=33, c=1 and d=9. Every ordinary label has δ+t=8. At least one core label a is ordinary, with δ≥6 and t≤2. All nonfull components have **minimum** merger sum 4(r−1). As in the j=0 paragraph of pure12-common, when growing such a component each new row shares only one previously seen four-face, else it merges all five labels. Thus the total of multiplicities minus one over repeated faces is r−1. Exact cost r−1 forces every repeated face to have multiplicity two and be bad: each separately costs at most floor(multiplicity/2). All choices of one false triple per such face give optimal repairs. At a, each nonfull component can thus put δ_C(a)−t_C(a) repair hits there, by choosing through a on each incident repeated face (the face graph is a tree and its local copy a forest). Together with all three hits from the full cycle this gives δ_a−t_a+1≥5 hits, impossible.

### Nine mergers

Here x=z=0, M≥36 and b≥2. There are just two components, U and V. Every concentrated label has its six rows in one component, necessarily the same component U for all such labels. A label shared between the components is either among the 5−b other ordinary labels or singly marked with positive slack. Hence there are at most

    5−b + 34+b−M = 39−M ≤3

shared labels. Every degree is ≥3, so if V had one or two rows all of its labels would be shared, impossible. Thus U has size 6,7 or 8, V size 5,4 or 3. Neither can be full: U contains a concentrated point, and V would require three additional excess units on top of b≥2. Therefore d=9 and both are near. The near table excludes U of size six, and size seven would give M≥26+12=38. In that last equality M=38 forces b=4 and zero slack, but size-seven merger 26 has at most two labels of degree six connected by the same table. Thus size seven also fails.

It remains that U has size eight and V size three. Three Johnson-connected rows can be written as a central row and its two single-label replacements. If the same label is replaced both times, the only shared face is a fixed quartet of multiplicity three, repair cost ≤1 instead of two. If two different labels are replaced with two different tips, the two tips and two replaced labels have degree below three within V, requiring at least four shared labels. If different labels are replaced with the same tip, V has a common triple and three labels of degree two, hence merger sum 9. Now M≥28+9=37 gives at most two shared labels; V needs at least three. This finishes e=9, the final case.

No assumption was needed on a vertex in all three exceptional cubics.
