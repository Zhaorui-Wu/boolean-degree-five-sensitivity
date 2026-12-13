# Universal repair bound and the marked magnitude-three boundary

In the all-pair-one normalization of z0-shadow.md let n_m be the number of negative quintic supports of magnitude m. The minimum number d of H-triple deletions making every quartet free satisfies

    d ≤ n₁ + 3 n₂ + 4 n₃ + 5∑_{m≥4}n_m.                     (R)

Here c=∑m(m+1)n_m/2 is the total negative half-defect. This argument uses only the elementary quintic/quarter identities and the standard Tutte–Berge matching formula. In particular, (R) works regardless of the size of a component of the Johnson graph of the negatives.

## Heavy supports first

Within a five-set A, complement each H-triple inside A to an edge on A. Then the zero-triple count in A minus x is the degree of x. To make all these quartets free it suffices to keep the edges lying on a Hamiltonian cycle of K5. Averaging over cycles, each edge is kept with probability 1/2. We need at most floor(h(A)/2) deletions. If h(A)=8, the two missing edges occur together on some Hamiltonian cycle (whether adjacent or disjoint). Since the average missing count on a random cycle is one, another cycle has no missing edge. Thus when h(A)≤8 at most three deletions suffice. For a magnitude m support, h(A)≤6+m by quintic inversion, so for m=2,3,≥4 the indicated charges 3,4,5 in (R) suffice. Take the union of all these deletions over heavy supports. The resulting graph H* has no bad quartet in any heavy support, and deletions cannot increase counts.

## Matching the remaining repairs

Each remaining bad quartet Q has h*=3 or 4 H*-triples. Create h*−2 tasks there, recording their total as b. Every such Q is in at least 2(h*−2) distinct unit negative supports: it lies in no heavy support and the original quartet mass bound is monotone under deletion. Assign two of those supports to each task, without reuse at the same Q. Any unit support receives at most four tasks. Indeed at a given Q it is assigned at most once; and a unit negative has at most seven H-triples, so at most four bad quartets.

Form a graph Γ on tasks. Connect two tasks when they share an assigned support, the corresponding distinct quartets have an H*-triple in common, and the two quartets are **not both of count four**. In a single support the assigned tasks induce at least a complete graph minus a matching. For the common-triple condition, a quartet lacks at most one of its four triples and each of the other quartets intersects it on a different triple. By the five-set count there are at most two quartets with four H*-triples (in fact at most two even with eight triples in the five-set, since three degree-four vertices in K5 require nine edges). So the extra forbidden pair, if present, is between formerly universal vertices and still leaves the complement a matching.

For any task subset Y, look at the connected components of Γ[Y]. Each unit support with k assigned tasks in Y contributes deficiency 4−k. If k≥3 these tasks all belong to one component. Only for k=2 can a support split nontrivially, necessarily as 1+1. If i of its incidences are in a particular component, distribute at least min(i,4−i) deficiency there; this is possible even for the split 1+1. Each odd component C receives a total of 2|C| incidences, congruent to two modulo four, so its allocated deficiency is at least two. For instance, the distance of a sum to 4ℤ is at most the sum of the individual distances. Therefore

    2·odd(Γ[Y]) ≤ 4n₁ − 2|Y|.

By the Tutte–Berge formula the minimum number of unmatched tasks in a maximum matching is

    max_Y { odd(Γ[Y]) − (b−|Y|) } ≤ 2n₁−b.

Thus a matching of at least b−n₁ edges exists.

For each matched pair, request deletion of its common H*-triple. For each unmatched task request any H*-triple in its quartet. There are at most n₁ requests. Two requests at the same count-four quartet must result in two **different** deleted triples. Here is why this can be enforced without raising the budget. For a given requested triple t, let k of its requests be matched pairs and s be singles. On the distinct requesting quartets, the k matched pairs form a forest: every such edge joins at least one vertex of count three, which has only one task. Thus no parallel-edge cycle or longer cycle is possible. If u distinct quartets request t and k+s>0, then u≥k+1. Deleting t once supplies one deletion in each such quartet, leaving 2k+s−u duplicate demands. Fulfill those by any other H*-triple in the respective quartets. They cost at most one each (an already selected further deletion can simply be reused). The total for this t is at most 1+2k+s−u≤k+s. This proves the remaining unit charge n₁ and (R).

## Consequences for the single marked −3 inventory

Assume the only negatives are −3 on a five-set A and u units. The refined inventory argument in z0-inventory.md gives no exceptional singletons and

    λ_v := δ_v+(3/2)r₃(v)+r₅(v) ≥3,    ∑_v λ_v≤45,          (M)

where δ counts distinct negatives and residual costs r use half-units. In particular total slack is at most three. We use d≥8 from z0-shadow.md. Always u≤8 from c≤14.

By (R) we need u≥4. The following arguments also use the unit equality classification from z1-four.md. To apply it after the heavy repairs, note that H* is already free on every quartet in A. On all other quartets its counts satisfy the original cap from the units alone. Thus it satisfies precisely the relaxation including caps on **all** nonbad quartets in the component checker. If total unit repair attains u, its components are full petal cycles of length at least three.

For u=4 or 5, suppose h(A)≤8. The heavy charge is at most three, so u=4 is impossible. For u=5 we would need a full five-cycle, whose core labels each have δ≥5, consuming at least six units of slack in (M). Impossible.

### Exclusion of h(A)=9 for u=4,5,6,7

In A there is precisely one missing complement edge e₀. Write X=A minus e₀, with three labels x₁,x₂,x₃. For each i the quartet A minus x_i has four H-triples, hence needs negative magnitude at least four. Besides the heavy A each needs a different unit support B_i=(A minus x_i)+y_i, with y_i outside A. Together the three B_i and A supply seventeen incidences on A. By (M) at least 27 of the 45 available slots must be outside A. Thus the remaining u−3 units meet A in **at most one label in total**; no such unit meets any B_i in four points. This remains true even allowing the residuals to contribute all of their weight outside A. Also the two points of e₀ already have δ≥4, using up two of the three slack units.

I claim the heavy repair can be chosen to destroy all bad quartets from B-pairs within the same four deletions. Any common quartet of B_i and B_j outside A requires y_i=y_j=y, and then it is Q_ij=(A minus x_i,x_j)+y. Its only negative units are B_i,B_j; its H-count is at most three. It contains the H-triple A minus x_i,x_j, complementary to the edge x_i x_j in A.

There is a choice of pair i,j for which either y_i≠y_j or Q_ij is not bad. Otherwise all y_i are the same y and all three quartets are bad. Define the graph L on A with edge rs iff yrs∈H. Then each induced graph L[e₀+x_i] has two edges, and |E(L−x_i)|≤3 since h(B_i)≤7 and the A-only part has four H-triples. If e₀ were absent from L then each x_i would be attached to both endpoints of e₀, violating this bound. So e₀ is present, each x_i attaches exactly once to an endpoint of e₀, and no edge within X occurs. Two x_i,x_j attach to the same endpoint p. Then {p,x_i,x_j,y} contains the three H-triples p+x_i+x_j, p+x_i+y and p+x_j+y. But only the unit B_k (k the third index) covers it, since all remaining units have at most one point of A. This is impossible.

Choose a pair i,j as just proved. If e₀={a,b}, keep the five edges of the Hamiltonian cycle x_i,x_j,a,x_k,b,x_i in A. This avoids e₀, and of the three X-pairs keeps only x_i x_j. The two other pairs are deleted in the complementary H-triple sense, so their Q-sets, if present, are no longer bad. Thus after the heavy repair all remaining bad quartets can only come from the u−3 other units. At u≤6 this gives total repair at most seven. At u=7 the remaining four units would need to form a full four-cycle, all three core labels necessarily outside A since these four units meet A in at most one point altogether. The core contributes at least three further slack beyond the two already used on e₀, again impossible.

Hence the pure marked −3 inventory must have u≥6, and if u=6,7 its h(A) is at most eight. No attempt is made here to claim a general marked −3 exclusion.

## Eliminating six accompanying units

For a connected family of m≥3 distinct negative unit supports under four-overlap, let δ_C(v) count its incidences. Then

    ∑_v max(0,δ_C(v)−3) ≥ 2(m−3).                         (E)

Add the supports in connected order. Each added support from the fourth onward overlaps a predecessor on four points. There are three connected earlier supports including that predecessor (extend a singleton by connected steps twice in the earlier connected graph). They have at least three common points, since each step drops at most one of the initial five. At least two of these common points lie in the new support, each giving one more unit of surplus. This proves (E). Such surplus cannot exceed the total slack ∑(λ_v−3)≤3 in (M), so there is no component of size five or greater in the marked −3 setting.

A unit cycle attaining its entire cost as a repair in H* has the same necessary petal conditions as in z1-four.md and z1-petal3.md when applied below. Its charged quartets are outside A because H* is free on A. Each charged quartet has exactly two unit negatives (within its component), hence original H-count at most three; it has three H*-triples, which therefore are exactly the original H-triples, and v=−1. In particular the core is true in H, not just absent from H*. The clean-pair conclusions apply in the original signed coefficients.

A full four-cycle would already use all three slack units in (M) on its three core labels. No other departure can then meet any of these labels. For a core T and an exterior u, the graph through r consisting of any two core labels and u has nonnegative simple edges, all degrees even, size 4f(r)−t_r∈{0,1,4,5}. Hence the signed degree at the third core point is at most two, giving v_{T+u}≤1. The four petals each have v=−1, leaving ∑v≤−4+7=3 over all quartets through T, contrary to q[T]=4−t_T≥4. So a full four-cycle is impossible.

A full three-cycle with core T, petals P requires **every** one of its three core vertices to occur in another exceptional support. If i in T were not so covered, both core pairs through i would be clean for the cycle. The octahedral four-cycle of z1-petal3.md then forces an exceptional cubic or quintic through i and an exterior edge, impossible. All pairs of the ambient function are true here, so there is no exceptional ordinary value m=2. Because there are no singleton departures, this uses at least one slack unit at each of the three core points in (M).

For u=6, we know h(A)≤8. A heavy pre-repair of cost at most three leaves unit repair at least five. By (E) component sizes are at most four. A component of size one repairs nothing; one of size two costs at most one. With a size-four component reaching total five requires it to be full, impossible. The only remaining partition is 3+3, at least one a full three-cycle. This uses the entire slack of three just shown. The total ∑λ must be 45, so there are no cubic departures (each costs one half-unit but supplies only 9/2 rather than five in ∑λ). The two residual half-units are thus exactly two distinct doubled positives E,F. The nine distinct quintic supports (A, E, F and six units) have incidence four at the three primary core labels and three at every other point.

The primary cycle uses six labels. The other connected triple uses at most seven, leaving a vertex v in no unit. Therefore v belongs to A,E,F. For every x∈E other than v, the private-tip argument requires another departure containing vx. Thus every label of E must belong to at least two of A,E,F, also holding for v itself. But each of the primary six labels has room for at most one additional support beyond its primary incidences. The other connected triple has at least four points of multiplicity at least two, from any pair of adjacent supports. Those four points are necessarily outside the primary six and have room for at most one of A,E,F as well. There are at most four remaining eligible labels, contradicting |E|=5.

This proves u≥7 in the marked −3 case.

## Eliminating seven accompanying units

Here h(A)≤8 as proved above, so the unit repair in H* is at least five. The full local guards of z0-inventory.md now give δ_v+r₁(v)+r₃(v)+r₅(v)≥3 with all counts in half-units. With one residual half-unit and no singleton, its support is either a cubic, leaving total slack one (40+3−42), or a doubled positive quintic E, leaving slack three (40+5−42).

By (E) above all components have size at most four. A size-four component uses at least two units of slack and cannot attain repair four as shown above. A size-three component can attain repair three only as a full cycle, consuming all three slack units on its core. These two slack requirements cannot coexist: each of the at least two labels of multiplicity four in a connected four-row component would either independently use one slack unit or, if shared with the full three-cycle core, greatly exceed that core label's total capacity four. A two-row component has repair at most one and a singleton none. Therefore the only possibilities are 4+3 with repairs 3+2, 3+3+1 with a full three-cycle, and 3+2+2 with a full three-cycle. Each needs more than one slack unit. Consequently the residual is E, not a cubic. Every label must occur in at least one unit since A,E together supply only two slots per label. For any v∈E outside A every other point in E must occur with v in a unit, by the private-tip argument.

**The 4+3 partition.** A connected m-row family on m+4 labels, m=3,4, attaining repair m−1, must be of the form T plus the edges of a path on m+1 further labels. To see this, in connected order each new support contains exactly one fresh label and so at most one previously seen quartet. Thus ∑_Q max(μ_Q−1,0)≤m−1 from the component's unit masses. A quartet requires at most floor(μ_Q/2) deletions in H*. Equality forces exactly m−1 distinct repeated quartets, each μ=2 and h*=3; all adjacency edges come from those distinct bad quartets, forming a tree on the supports. No two of the bad quartets can share an H*-triple, or the repair would save one. Whenever they are faces of the same support their common triple must therefore be the unique absent triple in each. This propagates through the tree to give one common true core T, since every support contains at least one such quartet. Each support has at most two facets containing T, so the tree is a path. Distinct support edges on the remaining m+1 labels meet according to this path and hence form a path there as well. In particular the multiplicities are three core labels of degree m, two path ends of degree one, and m−1 internal labels of degree two.

Write U₄,U₃ for the two component unions. They cover fourteen points with sizes at most eight and seven, respectively.

* If each has size seven, they are disjoint. U₃ has the path structure. Its two ends of multiplicity one must belong to both A and E. Any v∈E outside A covers all other E-labels with its unit supports, forcing E⊆U₃. Since the four-row family uses at least two slack units by (E), at most one core point of U₃ can lie in E. A noncore v∈E outside A could see in E at most that one core label and two path neighbors, fewer than four. Thus E outside A consists of just one core point; A places at least four labels in U₃. But U₄ then receives only its twenty unit incidences and at most one A incidence, short of the twenty-one plus at least two slack units required there.
* If U₄ has size eight, it has the path structure and uses all three slack units at its core. Its path ends have multiplicity one there. When U₃ has size six, the unions are disjoint, so both ends must lie in E and again E⊆U₄. The U₄ core cannot meet E, hence v∈E outside A sees at most its two path neighbors, impossible.
* Otherwise U₄ has size eight and U₃ has size seven, both paths, sharing a single point. Each has an unshared end, and these two ends must lie in E. Thus v∈E outside A must be the shared point. It lies in exactly one support of each component since its extra E incidence and the three slack units already used in the first core leave room for just two unit incidences. Neither core can meet E. So v can meet at most one other E point through each of its two supports, again impossible.

**The 3+3+1 partition.** The full cycle forces incidence four at each of its three core labels and three at every other point. The two connected triples use at most 6+7 labels. An uncovered vertex v must lie in A,E and the isolated unit I. As in the six-unit argument, each x∈E requires at least two incidences among A,E,I. But the primary six labels and at least four other labels of multiplicity two or more in the second component have room for at most one further incidence. Only four possible x remain, impossible.

**The 3+2+2 partition.** Again let T,P be the core and petals of the full cycle, consuming all slack. The two size-two components have four-point intersections S and R, each label there of multiplicity two. Thus S,R are disjoint from the primary six and from one another, partitioning the other eight points. One slot per label remains, so the four additional tips of the size-two components and the supports A and E are mutually disjoint. Every pair within E must occur in a unit. The points of E are not tips, so any such pair lies within one of the disjoint sets T∪P, S, R. Thus E⊆T∪P. It cannot equal a unit. Hence E=e∪P for some pair e of T.

Fix x∈P, write P minus x as {y,z} and T minus e as {i}. The weighted graph through the triple e+x has total signed weight −t_{e+x}∈{0,1}, since e+x is a mandatory H-triple. Its two negative edges are iy,iz of weight −1 each; its doubled edge is yz of weight two. This uses the incidence counts at x: x lies precisely in the two primary units and E. The three edges have total weight zero, and y,z are odd. All weighted degrees must be even. At most one further unit positive edge is available; it would have to be yz itself, impossible since yz already has weight two.

This eliminates u=7. Among inventories with a negative of magnitude three, only u=8 and zero residual remains at this stage.

## Dependencies and elimination of the residual-zero remainder

The global inputs are z2.md for integer normalization, z0-shadow.md for d≥8 and c≥9, z0-inventory.md for (M) and the local guards, z1-four.md and z1-components.js for the small component equality statement (only sizes ≤5 here), and z1-petal3.md plus the private-tip paragraph of z1-two.md for the clean-pair and doubled-positive arguments. The local guard sources are listed by the inventory note. These marked arguments never assume absence of residual exceptions except where explicitly derived.

The last case u=8 has a separate exact finite proof. For the dependency labels in the parent ledger, use z0-zero-residual-reduction.md (the local δ≥3 statement), bool145-alternative-{trifree,k23,tri5,unit6}.md, literature/tri/{tri111,tri311,tri1mixed}.md, spectral/private3.md, computational/{tri3000-PROOF.md,inventory311-PROOF.md,inventory311-min.js}, and bool145-alternative-last.md. The MIN inventory proof is sufficient; it does not require the extra dirty-pair lower bound. An independent check of the terminal footprint is in literature/candidate4/double.md. This is a dependency on those separately audited finite arguments, not an assertion that the short analytic step here proves the u=8 part. With them, **no negative quintic has magnitude three**.