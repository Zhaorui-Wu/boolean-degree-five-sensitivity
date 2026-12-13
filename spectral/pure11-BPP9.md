# Direct BPP e=9 proof: directed edge covers on spanning trees

This replaces dependence on the near-eight and near-nine catalogs in the last paragraph of the e=9 argument of pure11-BPP.md. Retain only its preceding bounds, in particular the case e=9, no selector, u=0, z=|D∩E|=3 or 4, and
\[
 37\le M\le30-y+z+b,\qquad 7+y-z\le b\le\min(2+z,1+y+z).
\]
Two connected components U,V remain. The b concentrated ordinary labels belong entirely to U. We address (r,s)=(|U|,|V|)=(8,3),(9,2). As already shown, V cannot be full. Its repair cost must be s−1; if it were smaller then even adding the upper bound r−1 for U would leave fewer than nine. U must similarly require at least r−1. In fact the following direct check shows that no such row families satisfy both thresholds. It uses no previously enumerated list of connected supports or local repair boards.

Run **eval(source)()** with pure11-BPP9.js and compare pure11-BPP9.json. All masks are nonnegative and occupy at most 16 bits. Failing assertions throw, never prune.

## 1. Projection from V

With two rows V is [31,47] (ordinary bit masks). With three, up to permutation take a central row adjacent to the other two. If those overlaps were the very same quartet, its multiplicity three would allow cost at most one on that sole repeated face. Thus the two faces are different. By relabeling, the central row is 31, the others meet it in 15 and 23; their extra labels agree or differ. This gives [31,47,55] or [31,47,87]. In each case the local component count is one for every label used: even in the path 47–31–87 the intersection of the two ends is contained in the middle row.

Place exactly the nonconcentrated labels into V, permitting absence, keeping the required degree and local-component counts in U. The Venn notation is as in pure11-BPP.md, now [u,z,a,c]=[0,z,a,c] with y=a+c and a≤c. For each label type choose global (δ,t) respecting the thresholds from pure11-wiC4.md: δ≥4 for remaining ordinary labels, ≥3 for B-only and P-only, ≥2 for BP and PP, and δ+t≥8,4,6,3,3 respectively. Enforce t=4 at ordinary δ=4 and t≥3 at ordinary δ=5. With L=30−y+z+b−M the nonnegative losses in these δ+t bounds sum to L. Thus it suffices to try δ strictly below its type's δ+t threshold plus L. The degree sum on the remaining labels is 55−6b.

Take one slot of each label of V, encoded by its mask of rows in V, and fill these capacities exactly, allowing any number of remaining labels to avoid V. Subtract the chosen slot degree and its 0/1 local component count to obtain residual (d,t_U) in U. Require both zero or 1≤t_U≤d. For each pair sharing exactly one exceptional P and no B, the private-tip condition requires a meeting in a negative row; test that the two masks in V intersect or that both have positive residual degree. Within each identical type, sorting the option indices weakly is harmless by permutation. Record the sorted multiset of 10d+t_U for positive d only, including b copies of 61 for the concentrated points. After 21,712 prefix visits, 1,472 placements give 182 distinct keyed profiles including r. The ledger records all keys; earlier exploratory counts with additional leaf cuts are **not** used.

## 2. Trees and column boundaries

A connected Johnson graph on the r rows has some spanning tree. To list trees up to vertex permutation, begin at one vertex and add one leaf in every possible position, deduplicating after each size by a complete tree invariant. The code of a rooted tree is an opening parenthesis, the sorted sequence of codes of its branches, and a closing parenthesis. Unique parsing plus induction shows that equality of these codes is precisely rooted isomorphism. The minimum over all roots is therefore complete for unrooted isomorphism. Deleting a leaf proves generation by induction. Counts are 23 and 47 at r=8,9.

Fix a tree, and regard the rows as its vertices. A label appearing in some U rows is a column I, the subset of vertices using the label. The program verifies that no profile requires a universal column; thus all columns are nonempty and proper. Replace each tree edge by both directions. Define
\[
 \partial I=\{v\to w:v\in I,\ w\notin I\}.
\]
Each adjacent row pair consists of five-sets sharing four labels, so each direction is in **exactly one** boundary (the coordinate removed in that direction). This is an exact cover of all 2(r−1) directed edges. Conversely any such cover gives equal row sizes since along each edge one label is lost and one gained; the verified degree sum 5r forces size five. Distinctness of all rows and the actual label-component counts on their full Johnson graph are checked separately.

A column of size d has \(t_T(I)=d-\#\{\text{tree edges within }I\}\) components on the induced forest. The actual local count t_U cannot exceed this. The total excess is exactly
\[
 \sum_I(t_T(I)-t_U)=\sum_I(d-t_U)-4(r-1),
\]
because each tree edge is internal to four columns. This justifies the remaining excess parameter g, subtracting only nonnegative differences. At each step choose the first uncovered directed edge. Try every column whose boundary covers this edge and uses only uncovered edges, and every still-required profile role of that size with feasible excess. This retains the column that would cover the chosen direction in any genuine lift of the partial solution. The parameter left is the number of uncovered directions minus the number of columns still needed. Since each further boundary is nonempty, try only boundaries of width ≤left+1. The cache uses the full residual directed-edge mask and is local to one tree; no profile-dependent filtering is cached.

At a complete cover rebuild the actual graph by all pairwise intersections and check the local component count in each column. For each repeated quartet Q in U let μ count its distinct cofaces. Its demand is at most min(2, floor(μ/2)). Discard a family only if the sum K of these maxima is below r−1 before the final search. The retained U cases count full traced covers, not necessarily nonisomorphic families.

## 3. All necessary local H choices

For every retained cover, directly rebuild all four-faces with coface counts. The program verifies μ≤3 always. Thus only repeated faces could be bad, and each bad face has exactly three H-triples, requiring one deletion. For every repeated face either skip it as nonbad (without imposing any further conditions), or choose one of its four triples absent and the other three present. Preserve forced statuses on intersections with earlier selected faces. Every possible list of actual bad faces and their H-triples has such a path. No cap on unrelated H-triples is needed.

If m is the bit mask of the selected bad faces so far and f remain unassigned, require pop(m)+f≥r−1. Also reject when the already selected faces can be hit by at most r−2−f deletions: one more per remaining face suffices to prove the desired strict upper bound. To check this, cover a first unsatisfied face by any of its H-triples also covering another unsatisfied face, removing every face thereby covered. The additional branch that removes only the chosen face at cost one is always feasible, since any one of its H-triples will do and deleting it cannot harm later choices. This covers single-target choices and needs no assumption that a dedicated single-target triple exists. The empty mask is done, zero budget cannot cover a nonempty mask, and one deletion per face is always enough.

## 4. Counters

|r|profiles|trees|cover visits|complete covers|distinct rows|all t correct|K passes|H visits|cheap repair cut|survivors|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|8|112|23|933997|3212|3114|964|851|65861|35469|0|
|9|70|47|14146171|5326|5109|479|479|73248|42004|0|

The H visits include branches cut by remaining task count. The ledger also gives the multiplicity-word counts ("2222223" means six faces of multiplicity two and one of multiplicity three). No reached H assignment needs r−1 deletions. This excludes both e=9 cases independently of near83.md and large9.md.
