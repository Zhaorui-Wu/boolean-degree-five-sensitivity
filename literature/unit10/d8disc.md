# Ten negative units, d=8: disconnected actual supports are impossible

Use the notation and hypotheses of u10-low.md and d8conn.md, including structural/g97-proof.md. Thus \(K\ge14\), every free 122-edge maximum has minimum degree 26, and at least twelve labels occur in two or more negative supports. Here J, adjacency by four-element intersection, is disconnected. For each component C let k be its support count, \(K_C\) its number of tasks (every bad quartet belongs to just one component), \(d_C\) the cost of repairing just those bad quartets. We write \(d_*=\sum_C d_C\ge d\).

**Dense component bound.** If \(K_C\ge k+4\), then the support union of C has size at most \(k+1\). Apply the shortest-assigned-cycle ordering of d8conn.md just to C. If at most two noninitial supports had at least two preceding assigned neighbors, the edge count would be at most \(k-1+1+3=k+3\), since the cycle closer has exactly two and all assigned degrees are at most four. Thus at least three supports add no label, proving the bound. In particular a component of size nine is impossible: the isolated support accounts for no task, so all 14 or more are in C, whose union now has size at most ten; only labels in that union can occur twice.

For all remaining components \(k\le8\), structural/z1-four.md §1 gives \(d_C\le k\). This applies to H itself as in literature/unit9/nineunits.md. Equality requires a full cycle of k petals, \(k\ge3\), whose k bad quartets each have the same core triple absent from H and all three other triples in H. Its union size is \(k+3\) and \(K_C=k\).

* If \(d_*=10\), equality everywhere gives \(K=10\), impossible.
* If \(d_*=9\), there is one component with \(d_C=k-1\) and all others full. It needs \(K_C\ge k+4\), hence \(k\ge5\) by \(K_C\le\binom{k}{2}\). There can be only one other component, a full cycle of size \(10-k\). The two union sizes sum to at most \(k+1+10-k+3=14\). Since \(d<d_*\), some deletion in an optimum global repair must serve both components: otherwise the subsets of that repair meeting the respective bad quartets would be disjoint and have total size at least \(d_*\). Their unions thus overlap in at least the three labels of that triple. At most eleven labels occur, impossible.

It remains that \(d_*=8\). Any choices of minimum repairs of the components together give a minimum global repair, and these deletion sets cannot collide, or a smaller global repair would result. No full cycle is possible. Varying its deletions from all through a chosen core label to all avoiding that label would change its degree by at least three, whereas the maximum free graph degree sum is \(366=14\cdot26+2\). Thus there are exactly two components, each with \(d_C=k-1\), of sizes 2+8, 3+7, 4+6 or 5+5.

## Component variation

For every label i, let \(W_i(C)\) be the maximum number of deletions through i over all minimum repairs of C. Set
\[
 b_C=\sum_i W_i(C)-3d_C.
\]
These numbers are nonnegative. Since any pair of component repairs combines, for each fixed i we can maximize both hits simultaneously. The degree-26 theorem gives \(\sum_C W_i(C)\le3-s_i\). Summing, \(\sum_C b_C\le26-24=2\).

The checker d8disc.js gives the following possible \((K_C,b_C)\) in a relaxation, for \(d_C=k-1\) and the stated lower thresholds on \(K_C\).

|k|threshold|support rows|possible pairs|
|---|---:|---:|---|
|2|1|1|(1,1)|
|3|2|3|(2,2)|
|4|3|13|(3,3),(6,1)|
|5|4|90|(4,4),(6,4),(7,2),(8,2),(9,2),(10,2)|
|6|8|980|(8,3),(9,3),(11,3),(11,4)|
|7|12|4|(12,4)|
|8|13|175|(13,5)|

The first four thresholds are automatic. For each remaining size its partner's row and \(K\ge14\) give the required threshold. Every pair of rows violates the variation budget of two.

## Exact coverage of the checker

Use eval(source)() on d8disc.js or
~~~sh
node -e "console.log(JSON.stringify(require('./d8disc.js')()))"
~~~
Compare d8disc.json. The return contains raw row generation counts, proper graph counts, join counts and the full relaxation ledger. In tot, leaves includes boards of cost at least k, but winning is restricted to the pairs in the table. Only the latter are used. No other program is invoked.

* For \(k\le6\), grow all connected J-families one support at a time. A new support exchanges one old label of an earlier support for any other used label or the next fresh label. The used alphabet stays an initial segment. The key quick retains the multiset of incidence columns for a deterministic ordering of rows. Equality thus implies isomorphism; redundant representatives do not hurt.
* For k=7 select any 12 tasks, for k=8 any 13 tasks, out of the actual assignment. Their graph has distinct directions, is simple and has degree at most four. Retain all k vertices including isolates. A connected piece on r vertices has at most \(\min(\binom r2,2r)\) edges. For k=7 the only possible lists of (size,edges) are [(7,12)] and [(6,12),(1,0)]. For k=8 they are [(8,13)], [(7,13),(1,0)], [(6,12),(2,1)], [(5,10),(3,3)]. The code encodes a pair as 100 times size plus edges. This step requires no matching or Tutte calculation.
* The function supportGraphs tries every nonincreasing degree sequence from 4 down to 1 with one of the required sizes and edge counts. At each row its remaining neighbors on the right are chosen up to permutations within each class of equal prescribed degree and equal prior adjacency. Taking any number from a class means taking its initial segment, sufficient by that symmetry. Keep only connected graphs. The isolate is handled separately.
* The function Yembed chooses a connected ordering of a piece. Begin at 31 (the first five labels), then exchange one label at a preceding assigned neighbor, trying every used or first fresh label up to interchanges of identical previous incidence columns. Require all already assigned edges and their distinct drop directions at both endpoints. Two supports with a common assigned neighbor meet in at least three labels. If exactly three, any common neighbor consists of those three and one further label from each support, so distinct drop directions allow at most two such neighbors. The code uses this restriction and forbids equal supports. Then forget which edges were assigned, retaining the necessary support family up to quick.
* With two pieces use overlay and blocks exactly as explained in literature/unit9/xjoin.md: every injective embedding of the second family into the same fourteen labels is covered up to permutations of each family's classes of transposition symmetries, including unused target labels. Distinct supports and some four-overlap between pieces are necessary because the actual J-component is connected.
* The board routine keeps only the local quartets contained in these k supports. Their full negative multiplicities are local because any other negative support through such a quartet would be in this same J-component. In particular **no quartet outside the local supports** is subject to a bound based on this partial family. The cap at a local quartet is \(\min(4,2+\lfloor\mu/2\rfloor)\). Visit each quartet with cap above two, trying each choice of three H-triples and, where allowed, all four, or leaving it good with cap two. Respect previous face decisions. Count forced H-triples against all local quartet caps, the pair cap six and \(h(A)\le7\) for local negatives. Undecided triples at the end cannot affect the bad quartets; no global completion is required.
* The hit routine takes masks of quartets with at least one and exactly two deletions outstanding. Pick one outstanding quartet and branch over its available H-triples; delete a chosen triple at most once and reduce all the corresponding demands. This covers every minimum repair, since a minimum uses no unnecessary deletion. In particular it computes all the separate maxima W by ranging over every successful branch at the prescribed minimum. During partial board enumeration, rem bounds the additive demand of all unvisited quartets. If the current demands plus rem miss the task threshold, discard; likewise if the current board admits a repair of cost below \(k-1-\mathrm{rem}\), since repairing the remaining quartets individually could not reach \(k-1\). At a leaf this rejects all costs below \(k-1\). The next call at bound \(k-1\) distinguishes equality from a larger cost, and only equality enters the table.

This proves the disconnected d=8 branch. Combined with d8conn.md, every ten-negative-unit candidate must have \(d\ge9\) under the stated prerequisites.