# Sparse auxiliary pair links at a full cycle

Assume the all-pair-one setting, residual at most four and unit negatives only. Let a full actual four-overlap component have core T and j petals P; use the first two paragraphs of fullpp.md. Write T={i,l,k}. At the core pair il consider all incident exceptional cubics and quintics outside the component; call these the auxiliaries. Count a support once regardless of magnitude. A singleton is not an auxiliary.

In fact \(j\le5\): every core pair has H-degree ≥j, and for the true T one has \(t_T\ge\sum_{p\subset T}d_H(p)-15\) by structural/z0-122.md. At j≥6 this costs ≥6. At j=5 it also forces \(t_T\ge0\).

If the pair has at most one auxiliary, the following necessary list is exhaustive. Write X for an exterior label (outside T and P); when used repeatedly in a support choose distinct labels. P in a support denotes a petal.

* j=5: impossible; i.e. **every pair has at least two auxiliaries**.
* j=4: the sole auxiliary must be a negative unit il+XXX or il+PXX, a positive double T+XX, or \(t_T=2\). In the last three cases every exterior il+X is true and there is exactly one X with \(q[T+X]=0\). Thus if all three pairs are of those last three types, we have a contradiction: all of T+X's triples would be true, so its signed sum would be ≥2.
* j=3: possible list is no auxiliary; one negative unit il+XXX, il+PXX, or T+XX; one double il+XXX or T+XX; or \(t_T=2\) or \(t_{il+X}=1\). Outside the first two negative types and the double T+XX, every exterior il+X is true and at least one X satisfies \(q[T+X]=0\). Again the three pairs cannot all satisfy this last property.

## Enumeration

Use pairCore.js via eval(source)() or require('./pairCore.js')(), comparing to pairCore.json. The 12 labels after removing i,l start with k (bit one), followed by cyclically ordered P and exterior labels. For no auxiliary use key 0. A cubic of exceptional value b in {−3,−2,1,2} is named b(value):c, :p or :x according to k, one petal, or an exterior. A quintic key is m:a:h with coefficient m in {−1,2,3} and membership a of k and h petals. It cannot meet a full negative in four or more labels (fullpp.md and actual components); thus a=1 excludes h>0, and otherwise the petals form an independent set in the cycle. For j=3,4,5 any admissible selection of given size is equivalent under cycle symmetry. The displayed initial placements therefore suffice up to permuting the petals and exterior labels.

On these 12 labels form triangles from ordinary positive quintics through il, the j negatives after replacing each −1 by +1, and a quintic auxiliary likewise replaced by +1 if −1 or +3 and omitted if +2. This simple family has even edge counts. Put \(L=\sum_x f(il+x)=12-d_H(il)\), with \(6\le L\le12-j\). Its size is
\[
 2L-4+2(j+[m=-1]-[m>1])
\]
by the signed incidence through il. At x the triangle count is
\[
 4 f(il+x)-t_{il+x}+2\#\{\text{negative triangles through x}\}
 -2\#\{\text{positive exceptional triangles through x}\}.
\]
Here k is active and the petals inactive. An ordinary exterior vertex without any auxiliary is used iff active (then degree 4/5). With an auxiliary b alone try both active and inactive for b=−3; for all other b the inactive count is negative or 1 or 2, so it must be active. With a positive exceptional triangle it must be active, whereas among exterior labels of a negative auxiliary any number may be inactive. For each allowed choice of active exterior marks, try exactly the required number of ordinary active exterior labels (others have zero degree). Marked degrees come from the displayed formula by the two ordinary t choices except when t is specified exceptional, or t_T constrained by j=5. Remove negative counts and counts 1,2, since an even simple graph cannot have just 1 or 2 edges.

Seed prescribed triangles, forbidding an omitted +2 from becoming ordinary. Every edge has the even degree bound from both endpoint degrees, rounded down to even. The k-petal and adjacent-petal edges have degree two, by the full-cycle quartet incidence rules. Each k-exterior edge has signed degree at most four by the quartet formula; correct this cap for the auxiliary if it contains the edge. The DFS adds a face completing a current odd edge, using any open old vertex or the next fresh ordinary vertex. If a vertex with no incident odd edges gains more faces, its link must increase by at least three (a new simple even graph). As its final degree options differ by at most one it is closed if already at minimum. If no edge is odd, start at an unfinished vertex when there is one, with any two available old or successive fresh vertices, or start a fresh disconnected component. Degree caps, the residual number of incidences between summed lower and upper needs, and at most three odd edges fixed by one face are necessary bounds. For an open vertex the lower need is at least half its odd incidences, and for each fresh vertex at least four. Thus all qualifying families are included, possibly with duplicates.

For each case the first array in the ledger counts starting parameter sets, DFS nodes, successful leaves, and parity restarts. Its histogram keys L/z use z the number of exterior X satisfying \(q[T+X]=0\), read from the k-exterior edge counts undoing the auxiliary correction. In particular L=12−j says every exterior il+X is true.
