# Exactly two exceptional b pairs, both meeting a sole negative Q

## Claim and scripts

Use the thirteen-label derivative assumptions of highBB.md: binary a; two exceptional b values from {−1,2} and all others binary; q binary except one quartet Q with q_Q=−m, m=1 or 2; integral T; Σa=49+c, c=1 or 2. The identities are
\[
 p(S)=1-|S|+\sum_{e\subseteq S}a_e-\sum_{t\subseteq S}T_t+\sum_{B\subseteq S}q_B,\qquad |p(S)|\le1,
\]
and q sums through triples, pairs and singletons are respectively 2T_t, 4a_e+b_e and 2L_i−4 where L_i is the activity degree Σ_j a_ij. Thus Σq=36+c≤38, Σ_j b_ij=2L_i−12 and L_i≥5. By highBB.md, T is binary on every triple not entirely in Q, including a shared exterior partner of the two exceptional pairs.

There is no such derivative when both exceptional pairs meet Q. This complements BBexterior.md. The computation neither uses nor constrains other derivatives or nonincident coefficients.

Use `node bool145-alternative-BBboth.js` or specify a mode and optionally magnitude, e.g. `node bool145-alternative-BBboth.js ac 2`. The script returns one JSON array in the order aa,ab,ac,ad,xy,xx and m=1,2 within each mode. The final results.survivors must be zero; a node limit throws rather than discards cases. In Q={0,1,2,3} with x,y outside Q the complete list up to permutations is:

* aa: 01 and 02. ab: 01 and 23.
* ac: 01 and 0x. ad: 01 and 2x.
* xy: 0x and 1y, **allowing x=y**. xx: 0x and 0y, necessarily x≠y.

The literal exterior labels in the mode definitions only compute each anchor's number of exceptional exterior partners; they do not fix their identities across rows.

## Corrected links, pair1

For each i in Q, delete i from the positive quartets through i to obtain a simple triangle system. Include the fictitious face Q−i if m=1, omit it if m=2. Restoring the signed link always subtracts two copies of this face. Write the other three Q labels first. A marked vertex j among these has degree 4a_ij+b_ij+2 in the triangle system. Edge incidences are even by T. Each vertex link is a simple even graph, so a positive degree must be at least three. Hence ordinary marked degrees are 3,6,7 and exceptional marked degrees 4,5,8, with inactivity exactly at degrees ≤4. Keep all three marks. An exterior vertex has degree 4a_iy+b_iy; a used ordinary vertex has degree 4 or 5, and an exceptional exterior partner must be active with degree 3 or 6. All omitted exterior labels are inactive. Every edge with an exterior endpoint has incidence 0 or 2 by the T bound; the link of an exterior vertex is a simple union of vertex-disjoint cycles. In particular degree six allows two triangles or a hexagon.

Sort degrees only inside equivalent marked categories and restore all permutations later. For each anchor type (numbers of exceptional interior and exterior partners), enumerate those degrees, the sorted list of exceptional exterior degrees, and the total label count V≤12. With z inactive interior marks, L=V−z≥5. The corrected triangle count F=2L−2 gives the required n4 and n5 for the ordinary exterior labels by summing degrees to 3F. Exterior labels here are anonymous, including exceptional partners. Exactly n3 and n6 of them have degrees 3 and 6 respectively, from the exceptional list.

The walk names exterior labels by first use, starting with just the three marks and the prescribed status of their face. At an odd edge some additional face is necessary. Try every eligible old third vertex or the first new one. Without any odd edge, a currently used exterior label can increase only if its degree is three: any increment of a closed even link adds a nonempty simple even graph, hence at least three edges. If a mark is unfinished, try a triangle through it with any two other available marks, still-extendible degree-three vertices, and/or fresh labels. If no mark is unfinished, try all mixtures of these degree-three labels and fresh labels, including three fresh ones. New labels used together may be numbered in arbitrary fixed order by relabeling. At a single branch, after trying a candidate consisting entirely of old labels, exclude that face from later sibling subtrees: a target containing it was already covered, with no change to old label identities. Bans are undone at return. No connectedness or fixed exterior role is required.

For clarity the early pruning in go uses these bounds:
* With d incident faces and o incident odd edges, a vertex needs final degree at least d+o/2. Compare marked targets with that bound and with remaining faces. Count how many exterior labels already require degrees at least 4,5,6, comparing to the counts available; count closed degree-4 and degree-5 labels separately.
* A closed degree-three label must finish at three or six, and the labels already requiring degree six cannot supply it. If all n6 places are taken no closed three can extend. Enforce exact final counts at leaves.
* The lower bound minsum on remaining incidences uses all marked deficits, four per unused exterior label, and max(4−d,o/2) for used exterior labels with odd edges. For h closed threes, add 3 max(h−n3,0) and subtract max(n3−h,0). Indeed if k of these h finish at three, the corresponding adjustment is at least 3(h−k)−(n3−k), minimized by k=min(h,n3). Each remaining triangle supplies three incidences.
* No duplicate or forbidden face and no exterior edge exceeding incidence two is allowed. Leaves check every required degree and parity. For every subset of these V labels evaluate p(S+i)−p(S) by subset sums of the constant −1, the edge activities a_ij, the negatives of half the corrected edge incidences (plus one on marked pairs), and the face indicators minus two copies of the core face. Absolute values must be ≤2.

## Four-row projection

For each ordered link, record the inactive marked partners, the corrected half-incidences r on marked pairs, and for each of the nine exterior labels y the row code consisting of a_iy, the three T_ijy and the three q_ijky. Include omitted vertices by zero codes. Also record the isomorphism signature of each graph at marked j, with the two other marks ordered. All exterior vertices in that graph have degree zero or two, so tracing from marks gives paths (including returns to one mark) and the remaining components are cycles. Their endpoint names and lengths and the cycle lengths are necessary invariants. All original representatives under a common projected key are retained.

Choose the six inactivity bits z inside Q and r_i=T_{Q−i}+1 in 0..4 (marked degrees are at most eight), up to permutations preserving the exceptional-pair pattern and the number of exterior exceptions at each vertex. Test p on all sixteen subsets of Q and all four row projections. Generate all exterior columns of bits
\[
 a=(a_{iy}),\qquad w=(T_{ijy}),\qquad s=(q_{(Q-i)+y}).
\]
A nonzero w requires both endpoint activities: an inactive pair outside Q has no positive completion. A nonzero s requires its three w bits and a positive corrected incidence at its marked triple. Test p on each of the sixteen translations by y. Optionally discard rows or columns lacking matching signatures or one-label codes, repeating while changed.

Choose one projected row per anchor, matching signatures, then a multiset of nine columns realizing the four exact row-code margins. The recursion chooses a still-needed code and branches on every column supplying it with available counts. Repetitions are allowed; after trying one column it is barred only for subsequent sibling choices, since every multiset containing it was just considered. Among column multisets related by a permitted core permutation fixing the interior data, keep only a minimum encoding. This does not quotient away distinct compatible row tuples with the same column encoding.

## Exterior pairs and exact lifts

The signed mass of quartets meeting Q is
\[
 \sum_{i\in Q}(2L_i-4)-\sum_{ij\subset Q}(4a_{ij}+b_{ij})+
 2\sum_{t\subset Q}T_t+m .
\]
This is inclusion-exclusion, using −q_Q=m. It cannot exceed 38 because all other quartets are nonnegative. In maskBudget the middle pair sums are obtained by Σ_{t⊃ij}T_t, equal to the signed pair incidence by double counting. L_i comes from the projected activities. The test depends only on the selected data.

For each exterior pair e={y,z}, write d_i=T_{i+e} and W_ij=q_{ij+e}. Enumerate all such masks with d supported on activities common to y,z and W supported on the shared w bits and on pairs of active d bits. Indeed q_{ij+e}=1 needs T=1 on all its triples. The number of known positive completions through e is v=2|d|−|W| by inclusion-exclusion over the four anchors. Since e is ordinary, v≤5 and if d is nonzero e must be active. With F(X)=p(X) on Q, and
\[
 g_y(X)=\sum_{i\in X}a_{iy}-\sum_{ij\subset X}T_{ijy}+\sum_{ijk\subset X}q_{ijky},
\]
the translation p(X+e)−p(e) is
\[
 F(X)-1+g_y(X)+g_z(X)-\sum_{i\in X} d_i +\sum_{ij\subset X}W_{ij}.
\]
The cache tests its bounds for p(e)=−1+a_e. For every subset of selected anchors retain the projections of all allowed masks to their d bits and all W bits touching them. Discard a partial lift if any projected mask is missing. The cache's weaker preliminary limits 4 for inactive and 8 for active admit the true values and are tightened explicitly.

In canonH, assign every used exterior vertex of each original representative to all distinct slots having the same sorted row code. Zero-coded inactive positions carry no incident faces. The one-exterior entries and core are already fixed; retain each distinct set of faces using two or three exterior vertices. queued and actual recode these as d,W contributions on exterior pairs plus the exterior triples, undoing the sort against the selected columns. An exterior pair has d_i=1 exactly if it occurs in such a face of row i, since T is binary there. The first four q fields in actual are exact encodings of shared W patterns by sums of distinct powers 2^j over 36 exterior pairs, below 2^36. Filter rows without support from the other rows and lift all tuples with matching shared patterns, applying the partial mask test above. No representative with equal one-label codes is lost.

## Final tests

For a complete tuple repeat the activity screen for every exterior pair, and require at most two positive anchor extensions on each exterior triple. Require the available pair activities to permit a total of 50 or 51. Within each group of identical exterior columns, the sorted multiset of other endpoint codes with pair data d,W is a label-independent key for each vertex. Require these keys to be nondecreasing in position order; every realization has a simultaneous labeling satisfying this, since sorting equal columns leaves the keys attached to the same abstract vertices.

For each exterior subset U compute p(X+U)−p(U) for all sixteen X⊆Q by subset sums. Besides the constant F(X)−1 and the one- and two-label contributions just given, the only terms are the known positive anchor extensions on exterior triples. Intersect the sixteen required intervals for p(U), rejecting emptiness. Enumerate activity choices at all 36 exterior pairs from the allowed masks, respecting exact totals and the forced activity of pairs with a known positive completion.

For a triple t of exterior labels with activity sum h among its three pairs, p(t)=h−2−T_t. Thus if the intersection at t is [low,high], the binary T_t is restricted to [h−2−high,h−2−low]. It must be one if any anchor extension is positive, and zero if any pair inactive. For each active exterior pair e sum the resulting intervals on its incident exterior triples plus the known T_{i+e} at all anchors. This interval must meet [4,5] by Σ_{t⊃e}T_t=4a_e+b_e. No activity assignment passes all these necessary checks.

## Reproduction and counts

The script BBboth.js covers all twelve modes. The receipts use these calls for shorter replays:

* BBinternal.json: verifyAll(['aa','ab','ac','ad'])
* BBcross.json: verifyAll(['xy']).concat(verifyAll(['xx'],[1]))
* BBsplit.json: node bool145-alternative-BBsplit.js, equivalently degrees.map(d=>verify(d)). Individual degree partitions can be run by passing one degree string as the command-line argument.

The last case is mode xx, m=2, split by the sorted degrees in the unique kind-2 row, the Q anchor common to both exceptional b pairs. In that row the three Q partners all have ordinary b, hence degrees in {3,6,7}. The ten nondecreasing triples are 333, 336, 337, 366, 367, 377, 666, 667, 677, 777. Their distinction is invariant under all permitted relabelings; each restriction is applied only to that unique anchor, leaving the other three catalogs unrestricted. This partition is complete and does not presuppose exterior valences or exceptional signs. The last line below sums these ten independent subruns.

Columns: mode, magnitude, entering final activity assignment, completed activity assignment, passing all pair ranges.

```
aa 1 2 0 0
aa 2 0 0 0
ab 1 3 0 0
ab 2 1 0 0
ac 1 31 35 0
ac 2 8 4 0
ad 1 10 0 0
ad 2 2 0 0
xy 1 39 439 0
xy 2 38 1540 0
xx 1 30 27 0
xx 2 7 0 0
```

Together with BBexterior.md this rules out a sole negative of either magnitude 1 or 2 plus exactly two b departures of either sign, with ordinary singleton and all other q,b ordinary.
