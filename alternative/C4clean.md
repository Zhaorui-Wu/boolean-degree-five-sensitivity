# A clean unit four-cycle with three bad petals is impossible

## Scope

In the normalized self-dual all-pair-one setting, suppose a triple T={i,j,k} has four outside labels p,q,z,x with −1 quintics T+px, T+xq, T+qz, T+zp. Assume:

* Every exceptional quintic meeting T is one of these four and every cubic meeting T is ordinary (−1 or 0). There is no singleton assumption.
* Three petal quartets, denoted T+p,T+q,T+z after cyclic relabelling, have their three H faces containing the petal and do not have the H face T. H is the set of zero triples.

No assumption on T+x, nor on any other negative outside T, is needed. The hypotheses are impossible.

## Reduction to five tiny graph cases

For a triple t the signed edge graph of quintics t+uv has even signed degrees q[t+u]=2(2−h(t+u)−f(t+u)) and total signed weight q[t]=4f(t)−t_t. Thus if its coefficients are ordinary, it is a simple even graph of size 0,1,4 or 5, hence empty or a 4/5-cycle.

For each of the three specified bad petal quartets its signed coface weight is at most −2, already achieved by the two incident negatives. No positive quintic goes through any of these quartets. Let G be the graph of the positive cofaces through T, with edges uv when q_(T+uv)=1. Since T is true its size is 8−t_T, hence eight or nine. It is supported on x and the seven exterior labels E outside T∪{p,q,z,x}. Each y∈E has degree zero or two in G: use the ordinary graph through ijy and look at vertex k. The degree r of x in G is even and at least two, since the other seven vertices together supply at most fourteen degree incidences. Write W for its r neighbors.

Consider the link graph through ijx. The negatives are kp and kq. The r positive edges at k go to W. Since signed degrees are even, the remaining positive edges must have odd vertex set W∪{p,q}. Consequently in all there are at least r+(r+2)/2 positive edges. As this exceeds three, f(ijx)=1 by the signed total. The same holds for all pairs of T. Thus h(T+x)=0 and r−2=q[T+x]≥2. Since the total positive count is at most seven, this forces r=4 and equality in the odd-set bound. The remaining three edges are exactly a perfect matching on W∪{p,q}.

In G, there are six or seven nonisolated exterior vertices. Removing x produces two paths pairing the four degree-one endpoints W, together with possibly a cycle. The paths have at least two vertices each and the optional cycle at least three. Up to a permutation of E the lists of path vertex counts (ordered shortest first), followed by the cycle size, are precisely
\[
 (2,4,0),\ (3,3,0),\ (2,5,0),\ (3,4,0),\ (2,2,3).
\]
Fix one labelling of G **simultaneously** for all three core pairs.

## Exact link enumeration

Run `node bool145-alternative-C4clean.js` or call verifyCleanFour(); the ledger C4clean.json includes both final records. For a core pair ij, consider its triangle system of positive quintic extensions. The twelve remaining labels have masks p=1,q=2,z=4,x=8, E={16,32,64,128,256,512,1024}, k=2048. The positive triangles containing k are exactly k+G. The graph labelling puts endpoints of the first path at 16,32 and the second at 64,128. The other positive triangles containing x are x plus each pair in a perfect matching of {p,q,16,32,64,128}, as just proved; try all fifteen.

At p the two negative edges of the ijp link are kx,kz; its signed total is zero or one since ijp is false. Hence two or three positive edges have odd endpoints x,z and no k, so form a simple path between x and z: after removing such a path the even remainder would have at most two edges. Similarly the q path has endpoints x,z and the z path endpoints p,q. The routine paths tries length two or three with all allowed distinct interior vertices, including the opposite petal. When adding one such path as all positive triangles at its label, require agreement with every previously determined triangle at that label and add no new triangle through an already processed label. After this the only unknown triangles are entirely in E.

Each vertex y∈E lies in zero, four or five positive triangles, and each pair through y in zero or two. This is the ordinary link of ijy. Check the upper bounds and the final pair counts on pairs not wholly within E. For each exterior pair still occurring once, choose any remaining exterior vertex giving a second triangle, rejecting repetitions or overfilled vertex or pair counts. Recurse until no pair of count one remains. At that point a further nonempty completion cannot have been omitted. Every exterior vertex already used has an even nonempty link on disjoint available edges: specifically every currently used link vertex has degree two, so no added edge can touch it. A new nonempty even part would give at least three more edges alongside at least three existing ones, exceeding five. Only one exterior vertex at most has not yet occurred, because G already uses at least six. Thus check the final vertex counts and record the triangles not through k.

The five cases each give 609 matching/path systems. The counts after initial exterior degree and pair tests are 177,177,165,165,165; search node counts are 1625,2194,931,1113,1021. The numbers of completions are 2,0,0,0,0. Both first-case records contain mask 200, the triple xuv for u=64,v=128. Also xu is an edge of G. Applying the same conclusion to ij and ik gives positive quintics ijxuv and ikxuv. Together with the positive T+x+u they form a triangle on j,k,v in the signed graph through ixu. But this graph is ordinary: u is exterior, so none of the four exceptional quintics meeting i contains ixu, and its cubic is ordinary. Its graph cannot contain a triangle, proving the claim.