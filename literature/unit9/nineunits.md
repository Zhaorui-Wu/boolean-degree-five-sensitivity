# The nine-unit inventory in the all-pair-one normalization

**Scope.** Assume the normalized self-dual all-pair-one setting of structural/z0-shadow.md, with exactly nine negative quintics and all of them −1. The residual half-cost is five; no allocation among the three levels is assumed. We use the same prior graph and local results as xconn.md and c333.md. The exclusion of d=8 with disconnected actual supports additionally requires the minimum-degree-26 theorem of structural/g97-proof.md. The d=9 branches and the connected actual supports do not use this additional theorem.

The conclusion is that the inventory is impossible. In particular this removes the whole n₁=9, n₂=n₃=0 row group, 156 count profiles at level 2 of structural/z0-inventory.md. The profile count is descriptive, not a hypothesis or the number of computed support geometries.

## Connected actual supports

Write J for the graph on the negative supports joining two whenever they intersect in four labels. The matching bound of structural/z0-repair.md gives \(d\le9\), and structural/z0-shadow.md gives \(d\ge8\). The proofs and exact scripts xconn and xjoin together rule out connected J. They distinguish J from the possibly disconnected selected assignment graph X. The first proof rules out connected X. The second handles disconnected X with connected J using all connected joins. Both use only the earlier degree-25 lower bound of structural/z0-122.md.

## Disconnected actual supports

Now J has components of sizes \(k_j\le8\) totaling nine. Every bad quartet is contained in at least two negatives, all within one component. Let \(d_j\) be the minimum number of deletions to repair the bad quartets assigned to that component alone. The component theorem in structural/z1-four.md, applied directly to H as in structural/z0-shadow.md, gives \(d_j\le k_j\). Equality requires a simple full petal cycle: a true core triple T, a petal set P of size \(k_j\ge3\), and the negatives T+xy for consecutive petals of the cycle. The \(k_j\) quartets T+x are all bad, each with exactly the three H-triples other than the core. Indeed these are the only quartets with multiplicity at least two in that component, each has multiplicity two, and a core in H could be deleted just once. The pair bound \(d_H(p)\le6\) implies \(k_j\le6\) for equality.

Put \(d_*=\sum_jd_j\). We have \(8\le d\le d_*\le9\).

### Case d=8, using the degree-26 theorem

Each eight-deletion repair yields a free graph on 122 edges. The minimum degree is at least 26 by structural/g97-proof.md. The degree sum is \(3\cdot122=366=14\cdot26+2\). Hence across all optimal repairs **the degree of any one label varies by at most two**.

* If \(d_*=8\), at most one component is not a full equality cycle. Take an equality component and fix optimal repairs everywhere else. In the cycle we can choose any of its three H-triples at each bad quartet. All such choices combined with the fixed repairs are valid and have eight distinct deletions: a collision would give a smaller repair, impossible. At a fixed core label choose first all the deletions through it, then none through it. Its degree varies by the cycle length, at least three, a contradiction.
* If \(d_*=9\), every component is a full equality cycle. There are nine bad quartets, so some two share an H-triple or eight deletions would not suffice. They lie in distinct cycles because the only intersection of two petal quartets in one cycle is its absent core. Fix that shared deletion and choose one deletion arbitrarily at each of the remaining seven quartets. Again no such choices can collide. With three cycles an untouched cycle has three free choices of petal location; with two cycles one has length at least five and thus at least four unfixed petals. Choose a core vertex in a cycle with at least three unfixed petals. Fix choices everywhere else and vary all those petals between deletions through and avoiding that vertex, a contradiction.

### Case d=9, no degree-26 assumption

All components must be equality cycles. Two bad quartets cannot share any H-triple, or a repair of size eight would be possible. The only partitions are 6+3, 5+4 and 3+3+3. The last is excluded by c333.md, with c3one and p4path.

For two cycles, the cores can share at most one point: a common pair would have nine distinct compulsory H-triples. Let v belong to the larger core T, of length j. If v belongs to the other core as well, \(H-v\) is free with \(101+s_v\) edges and \(s_v\le0\) by the extremal bound on thirteen vertices. Otherwise let \(a=1\) when v is a petal of the other cycle, zero otherwise. As in the window argument of c333.md, fix a pair e of that other core and delete e+x for all its \(9-j-a\) remaining petals. The result R is free with
\[
 |R|=92+s_v+j+a .
\]
Each missing e+x has the remaining core point k as sole witness and e+k is absent, because the other mandatory H-triples there have not been removed and no other bad quartet in \(H-v\) uses e+x. The window lemma of structural/z0-shadow.md forces \(|R|\le97\) with at least three such petals and \(|R|\le98\) with two.

* At j=6 this gives \(s_v\le-1\) for both values of a at every nonshared core point. There are at least two such points, each of singleton half-cost at least three, exceeding five.
* At j=5 the other cycle has length four, hence at least three remaining petals in either case. Thus each of the three larger core points, shared or not, has \(s_v\le0\). At least three singleton units are spent, leaving at most two residual units for all noncore labels. A label in neither core has negative degree twice its number of petal memberships. It cannot have degree zero because it would need at least three residual units by the incidence bound. At least eight noncore labels therefore use at most nine petal memberships, and at least seven of them are in just one petal set. Each of those has two negative units through it with original overlap four. It needs at least two residual units there, by the guards in c333.md §Per-label rules, point 2. This needs at least fourteen incidences on the noncore labels, more than the \(2\cdot5=10\) available.

This proves all branches subject to the indicated prerequisites.

## Packet

The five standalone verification programs xconn.js, xjoin.js, c3one.js, p4path.js and c333.js have matching .json receipts and companion .md proofs. Each can be independently loaded as eval(source)() or required in Node and called with no arguments. None imports another script. The cited external and local mathematical lemmas remain explicit premises of the reductions; execution of these five programs alone does not certify the older graph catalogs, G97 or the local guards used by the text. The result is an exclusion of one whole signed inventory, not a resolution of the original unrestricted Boolean question.
