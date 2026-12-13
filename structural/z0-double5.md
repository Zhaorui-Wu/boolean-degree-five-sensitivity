# Two doubles and five unit negatives cannot occur

Work in the normalized self-dual all-pair-one setting, using z0-shadow.md (d≥8), z0-122.md (every largest free graph has minimum degree at least 25 when d=8), z0-inventory.md (level 2, including the pointwise local guards), and the five-vertex and marked-quartet facts of z0-double-small.md and z0-double4.md. Here the two doubles are negative quintics of magnitude two, on A and B. The other five negative quintics are units. No restriction on the residual is imposed besides its derived half-cost three. The only additional independent local derivative input is the impossibility of exactly two incident negative units and one incident positive double with all other incident coefficients baseline; see bool145-alternative-pos56.md and literature/positive/pos78.md, covering all overlaps in the ordinary derivative formulation of z1-two.md.

## Expense and concentration rules

Let δ_v count the negative supports incident at v. The local level-2 inequality reads

    λ_v=δ_v+r₁(v)+r₃(v)+r₅(v) ≥3,
    ∑_v (λ_v−3) = 8−4R₁−2R₃.

Thus known incidences in any partial list of these seven negative supports impose an expense of at least ∑_v max(0,δ_known(v)−3), even if only part of a heavy support is specified. At a full unit three-cycle, each core label needs at least one more incident exceptional nonsingleton support by z1-petal3.md. Thus a core label with known multiplicity exactly three adds one more to the lower bound. Each new full three-cycle may be recognized even within a larger family: it suffices that the three unit supports form a common core triple T plus the edges of a triangle on three petals, every T+x has unit multiplicity two, and each is external to the heavy supports, with h(T+x)=3 and missing exactly T.

Suppose a repair with eight deletions is guaranteed. It is optimal. If some choice of eight deletions includes k through v, then

    25 ≤ d_H(v)−k=29−s_v−k.

Hence s_v≤4−k and v contributes at least φ(k−3) to R₁, with φ(x)=max(0,x)(max(0,x)+1)/2. One may use the maximum guaranteed k at each v separately and sum, because the singleton coefficients are common to all repairs. If a proposed union of local deletions would use fewer distinct triples by overlap, that would already contradict d≥8.

Call quartets inside A or B internal and all others external. Let h be the minimum number of deletions repairing all internal quartets. Recall h≤6. Every external bad quartet needs at least two negative units, or four if its count is four. A marked quartet means an internal quartet of H-count four contained in precisely one heavy; it too needs at least two negative units. As proved in z0-double4.md, h≥5 requires at least one marked quartet, and h=6 requires two, one on each heavy. We use the following elementary refinements.

* If h=5 and there is exactly one mark and no shared four-count quartet, the marked heavy has cost three, the other two. The marked heavy has a unique four-count quartet, so any one of its four triples may be included in an optimal local repair.
* If there is one mark and also a shared four-count quartet, those quartets in one heavy overlap in three labels, each therefore in both heavy supports.
* If h=6 and there are exactly two marks, each heavy has a unique four-count quartet, no shared four-count quartet exists and one arbitrary triple of each mark may be deleted as part of the two local repairs.

All access to individual deletion choices in these assertions uses the tiny exact five-label count of z0-double-small.js.

## Connected five units, or connected four plus an isolated unit

Run node z0-double5.js. Its coverage is as follows. Generate by canon and next of z1-components.js all connected four- and five-row families (10 and 52 classes). An isolated fifth row can never provide a repeated unit quartet and can be ignored for the expense lower bound. In either case let Q be the distinct quartets of unit multiplicity μ≥2. One can always repair an external quartet by at most floor(μ/2) individual deletions. The checker examines these six windows:

    h       kind   required marks and guaranteed freedom
    ≤4      empty  none; pay four for a fixed internal repair
     5      A      one mark; delete one face of choice for free
     5      a      one mark; a three-label subface shared by both heavies
     5      AA     two marks in the same heavy
     5      AB     two marks on different heavies
     6      AB     two marks on different heavies

For h=5, use A or a for exactly one mark, and AA or AB otherwise. For h=6 no freedom of choice is needed in this computation. The partial heavy rows D for the expense test are respectively empty, one marked quartet, that quartet and a three-face belonging also to the other heavy, the five-point union of two marks (not equal to any unit), or the two marks separately. All choices are tried.

In the first window, use the graph after a fixed minimum internal repair. In the others, use the original graph, requiring all marked faces present, while only attempting to cover the external bad quartets. In each case choose any subset E of the remaining Q as the external bad quartets, with exactly three present faces or, at μ≥4, possibly all four. Try every missing face in the count-three case. Require consistency of forced presences and absences and at most seven present triples in every unit support. In the first window any unselected quartet may have at most two present faces. The first window may have deleted some original faces, but each selected external quartet of μ=2 still has exactly its original three present faces. Thus the full-three-cycle expense test applies unchanged. In the other windows omitted quartets are not capped, since they might be internal.

The exact minimum external cover after any guaranteed free choices is obtained by branching on all remaining faces of the first quartet with more than two surviving faces. We take the minimum over choices, and separately maximize guaranteed vertex-incidences among those minimum covers, counting any explicitly chosen free faces also. This enumeration is exact for the listed external requirements; all other parts of the heavy repair can only improve its cost. If the cover plus h (using four in the first window) is below eight, reject; if it is exactly eight, apply the concentration test. The expense lower bound plus four times this singleton lower bound cannot exceed eight. Additional early pruning only uses that remaining quartet repair costs are at most floor(μ/2), and known expense is monotone.

There is one surviving window, a full unit five-cycle with core T and five petals. See z0-double5.json for the explicit masks. It already uses six units of expense, two at each core point. So there cannot be any further exceptional support through T, in particular t_T≤0. For any nonpetal exterior u, v(T+u)≥2 would force an extra exceptional support through ij+u for every pair ij⊂T, since otherwise the ordinary graph through ij+u is empty or a 4/5-cycle and the remaining core label cannot have weighted degree four. Such extra supports would hit all three T-labels at least once, exceeding the remaining expense two. Hence the nonpetal v-values are at most one and the five petal values are −1. This gives q[T]=∑v(T+u)≤6−5=1, contrary to q[T]=4−t_T≥4.

## Disconnected remaining partitions

A connected pair of unit rows has at most one repeated quartet, with multiplicity two, and a singleton none. A connected triple has at most three repeated quartets, each with capacity one. In order that h plus the external repair reach eight, the units need total quartet capacity at least four: for h≤4 directly, for h=5 after saving at least one capacity for a mark, and for h=6 after saving at least two. Therefore the only remaining partition is 3+2, with all three intersections of the triple of rows distinct and of size four. This means the three supports are the three facets of a six-set left by omitting individual members of a petal triple P, with common core T of size three. Indeed for two adjacent rows their intersection has size four, and the third must take both labels outside it and three inside. Write W for the four-point intersection of the other two units. The four candidate quartets T+x (x∈P) and W are all of unit multiplicity two.

* At h≤4 all four must remain bad after the internal repair, so h=4 and all four are external. The three petal quartets cannot share a deletable face T, so all three miss T; each was originally of count three. All external deletions may be chosen independently.
* At h=5 exactly one mark is possible and the three other candidates must be external and bad. If a petal quartet were marked it would contain T, so both remaining petal quartets could be repaired together by deleting T. Thus W is the unique mark, and again the three external petal quartets miss T.
* At h=6 exactly two marks are required, and both remaining candidates must be external and bad. If only one mark is a petal quartet, both remaining petal quartets share T and one deletion suffices. If two marks are petal quartets, a deletion of T is available within a minimum internal repair by the two-mark freedom above. This also repairs the remaining petal quartet. Thus h=6 is impossible.

In particular there is a full unit three-cycle, and d=8. For any one core label v we can choose all three external petal deletions through v.

### Additional labels touched by deletions

The following set of labels can each be touched by at least one further deletion in some eight-deletion repair. One may still take all three petal deletions through a designated core label:

    touch = W∪(A∩B)    if h=4 and |A∩B|=4,
            W∪A∪B      otherwise.

For W this follows by choosing a face in its count-three quartet (h=4), or because its four-count quartet requires two distinct faces (h=5). For the heavy labels observe that in any local graph of deletion cost c=2 with no four-count quartet, or c=3, one can choose a minimum repair hitting any specified label. Indeed, complement triples to edges. If all c deleted edges are incident to that label, its degree after deletion is at most one. Restore one of these edges; if the other endpoint needs a deletion, replace it by another incident edge there. There must be such an edge if the restored endpoint exceeds degree two, and the replacement avoids the specified label. Thus the corresponding deletion triple hits that label.

When there is no shared four-count quartet, the two local costs are 2+2 at h=4 (no marks), or 3+2 at h=5 (one mark); the local choices can be made independently. In the h=4 shared case every label in A∩B is touched just from the two required distinct deletions there. In the h=5 shared case both costs are three by the common-deletion savings in z0-double-small.md. To touch a designated label on either side, pick a minimum repair on that side hitting it. This deletes at least two of the four faces of the shared quartet. The other side admits at least three of the four faces individually, so can share a deletion. The union costs at most five, as required.

It follows that every label in touch∩T has s_v≤0 and spends a singleton cost. Since the full three-cycle already needs expense at least three, 4R₁+2R₃≤5. In particular at most one label can lie in touch∩T.

## Exact residual assignment check for 3+2

Run node z0-double5-csp.js. All incidence assignments below are supersets of the necessary ones; no conjectural local derivative classification is used. Number labels by bits from 0 to 13. Place T=28, P=35, the three units 31,62,61. By the symmetry within T, P and the other eight labels, choose W from the initial segments of each group in all sizes adding to four. Choose its two tips among at most the first two unused labels from each of these groups; 12 total label positions suffice for the two components before adding any heavies. Reject a cross-overlap of size at least four, and identify isomorphic unit systems using the same sorted column-mask canon as z1-components.js. The components are distinguishable by size, and their cores are intrinsic. This gives 42 unit classes.

Add each of A,B in order by rows, partitioning the fourteen labels by membership in the rows already placed. For the next support select any number from each class, using an initial segment within that class. Permutations within identical columns preserve all previous rows. Exclude coincident supports and any heavy containing a petal quartet. W cannot be contained in both heavies: it is either external or the unique mark. Thus y, the number containing W, is zero for h=4 and one for h=5. For these negative supports N, test the known expense and concentration inequality using touch.

The remaining residual forms, described by positive doubled quintic count followed by cost-one cubic count, are 30,21,12 and 20 with one singleton. The sole additional possibility is a single tripled positive quintic (kind P). These exhaust the possibilities because R₁+R₃+R₅=3 and 4R₁+2R₃≤5. A singleton uses one label, forced to be the unique member of touch∩T if nonempty, and otherwise chosen freely. Signs of cubics and singleton values need not be determined. In kind P choose every five-set distinct from N containing every label with δ_v<3, also every core label with δ_v=3.

For the other kinds choose, for each label, the bitmask of incident exceptional nonsingleton residual rows. The required number of such hits is at least 3−δ_v on ordinary points, reduced by one on a singleton label outside T. On T it is at least 4−δ_v, since the extra hit must be nonsingleton. Additionally if v is incident with exactly two negatives, both units, and has no exceptional singleton, its mask cannot consist only of one doubled positive quintic by the verified local guard cited at the start. We use two preliminary lower bounds for total row capacity: summing these requirements (raising a lone-hit minimum to two if only positive rows are available at a point with this guard), and summing minimum mask sizes in remaining domains. A branch also must fit each row's remaining capacity, ending with exactly five labels per positive and three per cubic. Membership is constant in the already-placed rows and singleton within each group of identical columns; we may order the new masks nondecreasingly within each such group. Reject coincident exceptional supports.

If two labels share a doubled positive quintic and no negative support, they must share an additional exceptional quintic or cubic. This is the private-tip argument of z1-two.md applied to that pair: in its absence the signed triangle link at the pair has one doubled triangle, baseline other triangles and baseline cubics. That argument uses no constraints on supports not incident with the pair. The pair condition is enforced as soon as both point masks have been assigned.

The remaining tests, in rejection order, are:

* **pair:** at least one pair of T must have an extra exceptional cubic or quintic hit, by z1-petal3.md.
* **core:** if t_T is exceptional it is −2 or +1 in this residual range. Every core pair must have another hit besides this, by the appended surface argument in z1-petal3.md.
* **tip, cycle:** at a core label i such that both core pairs through i are clean, a lone extra hit can only be a negative double, by the appended lone-hit proof in z1-petal3.md. In general the extra supports through i must cover all four edges of some 4-cycle on the eight exterior labels, by its octahedral overlap proof. The test seeks two points with two distinct common neighbors.
* **parity:** for every triple t in an exceptional positive quintic, the signed graph with edge weights q_{t+u+v} has even degrees and total 4f(t)−t_t≤5, or ≤1 at a mandatory H-triple consisting of two core labels and one petal; raise this upper bound by one at an exceptional cubic. Subtract the signed total of all already fixed nonbaseline edges. If their set of odd vertices is O, at least |O|/2 further unit positives are needed. If only one further edge is available it cannot be an already occupied edge connecting the two odd vertices. This test also applies to a tripled positive, which itself toggles the odd endpoints.

The ledger z0-double5-csp.json has 42 initial systems, 3,212,772 ordered row extensions passing the petal avoidance test, and 156,141 passing y and the negative expense/concentration test. Rejection counts of subsequent assignments reaching the final checks are

    kind       pair    core     tip   cycle   parity    open
      12        162     126     378       0        0       0
      20          0       0       0       0        0       0
      21        351     271     331       0        0       0
      30       1332       0     796       0      341       0
       P        207       0      32       0        0       0

These are search records with possibly redundant orientations, not isomorphism counts except for the initial unit classes. No assignment remains. This excludes the five-unit two-double inventory, including all 27 signed rows regardless of nonzero residual.
