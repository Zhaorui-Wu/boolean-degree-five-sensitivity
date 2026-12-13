# Twelve negative units: PP selector

With hypotheses, selectors, notation and inputs of pure12-common.md, let the two nonsingleton departures be doubled positive quintics P,P′. Then O or P-only holds. The proof uses **actual** Johnson overlap throughout.

Assume neither selected center exists. Here x=|P∩P′| is 0 through 4. By (1) in the common part, M≤28+x+b≤39. Thus e≤9. The common part rules out e≤5 and e=8.

## Six or seven nonanchors

At e=6 all components are C3,C3,C3,1,1,1. At e=7 we need c≥2; no concentrated point can occur because its component of size ≥6 leaves at most two other nonanchors, requiring a full C6 and full C3 with d=9 and six hits. If c=2 then d=9 so neither cycle exceeds four; all other components have cost size minus one. If c=3 the sizes are either C3,C3,C3,2,1 or C3,C3,C4,1,1; **no** optimal-hit test is applied in these two cases, and the pair of rows in the first need not be bad. For c=2 the list of nonfull sizes is obtained by distributing the remaining nonanchors among three components: 222,321,411 alongside C3,C3; 221 or 311 alongside C3,C4; 211 alongside C4,C4.

Run eval(source)(eval(pieceSource).near()) with pure12-PP67.js and ../literature/unit10/d9pieces.js. Compare pure12-PP67.json. Each component is represented by the multiset of its local label roles (degree d, maximum number h of optimal hits at that point), encoded 10d+h. Every role has one local component through its label: this is checked in the near boards by traversing the local Johnson graph, and is immediate for full C3s and C4s. Every unused role is zero. The near profile table uses all boards of sizes 1 through 4 and maximum hit counts from the repair enumeration in pure12-common.md, retaining every multiset and removing only exact duplicates. The near pair of rows, if the total price bound exceeds nine, may not cost one, but still has exactly the same degree roles, and h is never used then. For a full Cj the three core labels have (d,h)=(j,j) and its j petals have (2,1).

For each tuple of component profiles and each x, let M be the sum of d−1 over nonzero roles. Since b=0, keep nonnegative budget 28+x−M. At a label try every tuple of zero or available roles. The sum of d gives δ, the number of nonzero roles gives t. When total component costs equal nine we impose sum h≤4 by simultaneous optimal repairs. A shared point has δ≥2, with t=1 and its sole role a petal or a C3 core forbidden by fullpp. A sole C4 core is allowed (d=4). A P-only point has δ≥3, δ+t≥6. Ordinary labels use the degree, t, and full-core conditions of pure12-common.md. Charge the budget δ+t minus 3,6,8 respectively. These charges are nonnegative and sum to that budget in every realization.

Place the x shared labels, then each group of 5−x singly marked labels, then the ordinary ones. Sort role-tuple indices weakly within each group, possible by permutation of labels in the group. Enforce the role capacities separately in each component. For each P pair involving at least one singly marked label require at least one common component, a relaxation of the negative-row pair guard. Neither P may be a negative, so it cannot occupy an entire singleton or the four degree-two labels and a degree-one label of a size-two component. Neither P meets any full negative in four or more labels (../literature/unit10/fullpp.md): its common quartet would either be a core-plus-petal with signed sum −2 already exhausted or have two core labels and an adjacent petal pair with at least two H-triples and just one negative, inconsistent with a positive double. Thus for each P in a C3 the number of core labels plus at most two of its available petals must be ≤3. In a C4 the checker imposes just the necessary condition that all three core labels cannot appear with a petal.

No global geometry gluing or unproved isomorphism pruning is used. The output fields in stats count visited prefixes, completed shared block, completed first P, both positives placed, and all labels placed.

The 39 nonnegative-budget entries have total counters **557533, 732, 3310, 5356, 0**. This rules out e=6,7.

## Nine nonanchors: profile reduction

The j=0 case in pure12-common.md excludes M=36, since b>0 would be required. Thus M≥37, x+b≥9. Let A count all lows. Three lows force three singleton rows, impossible with just three components, hence A≤2. Relative to baseline degrees 5 at ordinary points, 4 at P-only and 2 at shared, reduced by one at each low, the excess is
\[
 60-[5(4+x)+4(10-2x)+2x-A]=x+A .
\]
In particular b≤x+2, forcing x=4, b=5 or 6. The four shared labels are followed by the two tips (symmetric difference), then eight ordinary labels. Put q=δt for the two-digit encoding of an incidence pair, e.g. 53 means δ=5,t=3. Excluding the b concentrated ordinary labels 61, the profiles are

|i|b|shared|tips|other ordinary|
|---|---:|---|---|---|
|0|5|21×4|42×2|44,53×2|
|1|5|21×4|33,42|53×3|
|2|5|21×4|33×2|53×2,62|
|3|6|21×4|33×2|53×2|
|4|6|21×3,22|33×2|53×2|
|5|6|21×4|33×2|53,54|

Indeed at b=5 equality in M≤32+b is necessary. If A=1 all other degrees stay at baseline, giving 0 and 1. For A=2 both tips are low; the one extra degree after the concentrated points cannot raise a shared label since δ+t=3 there, giving 2. For b=6 both tips are low and all remaining labels have baseline degrees; there is at most one unit of loss in (1), giving 3,4,5.

All concentrated labels belong to one component U: two different components of size at least six each would require ten nonanchors. Let r be its size. The b≥5 concentrated labels force r≥8: choose five of them, supplying thirty incidences in U, and at least r−1 of the r distinct rows need an incidence outside these five. The two remaining components have sizes K=(1,1),(2,1),(3,1) or (2,2).

## Exterior enumeration and leaf stripping

Run eval(source)() with pure12-PP9.js, comparing pure12-PP9.json. It enumerates only the exterior rows in the two components K, ordered within each component. For each nonconcentrated label try every exterior row-membership mask of size at most δ, sorting masks within identical groups (the two tips of identical type may be interchanged, exchanging P and P′). For t=1, any nonzero exterior placement must place every occurrence in one component. For t=δ it cannot use both rows of a two-row component. The partial row-size test counts all as yet unassigned labels as available. Between components intersections must be ≤3, and within a size-two component each row has at most one unmatched label against its partner. Both tests are monotone. At full placement require distinct five-sets, the two exact connected components, and compute residual counts δ_U, t_U by subtracting exterior occurrences and exterior component counts from the prescribed degrees and local counts. Require 1≤t_U≤δ_U when δ_U>0, and t_U=0 at zero. Each shared label must meet each tip in a row, so require an exterior meeting or positive residual occurrences on both. This last relaxation refrains from building U.

In order, stats count prefix visits, full exterior distinct rows, correct component structure, valid residual counts, and the pair test. Totals are **37274, 5355, 1475, 551, 79**. The last 79 all have K=(2,1) or (2,2) and, counting all labels with t_U=δ_U>0,
\[
 L=\sum_{t_U=\delta_U}\delta_U \ \ge\ r-(12-b).
\]
Their L histograms at each nonempty (i,K) are:

|i|K|L:count|
|---|---|---|
|0|22|2:8,3:8,4:2|
|1|22|1:32,2:8|
|2|21|2:3|
|2|22|3:8,4:6|
|3|22|4:2|
|4|21|3:2|

A row of U containing a label with t_U=δ_U can meet other rows only on the face omitting that label. It cannot contain two such labels, since no adjacency would be possible and U is connected. So L counts **distinct** rows. Each such row can be removed without disconnecting the remaining graph: all its neighbors contain the same four-face and thus form a clique. The merger sum drops by exactly four, one at each label of the shared face, the omitted label contributing zero. This applies successively as long as the remaining connected component has at least two rows; the labels certifying the other removable rows can never gain an incident adjacency.

First repair the exterior components, at cost at most e_out=Σ(K_i−1)=(12−r)−2=10−r. Then strip r−s such rows from U, with s=12−b. After removing a row, if its unique repeated face is bad delete one of its H-triples. This preserves the local quartet bound h≤2+floor(μ/2) with the reduced row multiplicity μ: at the only possibly shared face h drops by one if needed, and all other faces of the removed row were free. Every earlier free quartet stays free. The altered H* still satisfies all local pair and row upper bounds.

The final connected s-row system on H* must have repair cost at least \(9-(10-r)-(r-s)=s-1\). It cannot be full: at s=6 or 7 a full cycle on H* forces all three original H-pair degrees on its core ≥s, contradicting the pair cap at seven and the inequality \(t_T\ge\sum_{p\subset T}d_H(p)-15\) at six (../structural/z0-122.md, with t_T here the cubic coefficient, at most zero in PP). This uses only H*⊆H. Thus the cost is exactly s−1. Any optimal repair after stripping combines with the earlier choices at cost at most nine, hence is globally optimal and must obey the four-hit bound. The common near ledger applies: H* has all required local caps, and the true-core degree bound needed for split runs still follows by monotonicity of pair degrees.

The exterior mergers are 4(10−r), so after stripping the merger sum is at most
\[
 32+b-4(10-r)-4(r-s) =4s+b-8.
\]
At b=5 this is ≤25 for s=7; at b=6 it is ≤22 for s=6. Both contradict the exact near lower bounds 26 and 24 from pure12-common.md. Thus e=9 is impossible, completing the PP selector.
