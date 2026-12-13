# Two incident uncharged pairs are unavoidable

The setting and notation are exactly those of z0-clean.md. The result uses neither of the two min26 enumeration tests. It does use the completed min25 test in g97-proof.md, which implies K≥14 in the special case d=8.

**Claim.** There exist distinct labels i,j,k such that both ij and ik have no cubic or quintic departure. Equivalently the uncharged pairs on the fourteen coordinates cannot form a matching.

## 1. The last possible numerical row

Recall h is the number of negative quintic coefficients of magnitude two (0 or 1 in the surviving rows), and w=R₁+R₃ is the sum of singleton and cubic half-costs, between zero and four. By z0-clean.md there are ≥9 uncharged pairs if h=1, and ≥8 if w≥1. Either contradicts the matching hypothesis. Suppose h=w=0.

In the d=8 case a small improvement suffices. For each bad quartet Q assign its h_Q−2 charges to distinct covering unit negatives **other than the earliest one**, possible since at least 2(h_Q−2) cover it. Thus all assigned charges are on later steps and only through repeated quartets. Each unit quintet contains at most seven H-triples, so it has at most four bad quartets (five would use at least 15 incidences, but two per triple give at most 14). Therefore K≤∑min(z,4), summed over nonanchor steps. For each such step the loss from four added pairs is at least (4/3)(min(z,4)−1), by the z=1,2,≥3 bounds of z0-clean.md. Each full cycle loses exactly three while its sum of min(z,4)−1 is one. Hence

    F ≥ 3v + ceil((4/3)(14−e−v)).

For e=6,7,8 take v≥2,1,0 respectively; this gives F≥14,11,8. The anchor bounds give at most 82 charged pairs in each case. For e≥9 the old bound already gives ≤81 (at e=9 subtract D(5)≥1 and F≥14−9). This proves **at least nine uncharged pairs for d=8**, also covering h or w positive by the preceding table.

Thus we may assume d≥9, h=w=0, all exceptional supports quintics. If fewer than 14 distinct quintic departures are present, use the w=1, R₃=0 calculation of z0-clean.md as an upper bound on the number of charged pairs: at least one five-set anchor budget is saved. Explicitly k≤13−e now, and the same component and loss bounds apply. Thus there are at least eleven uncharged pairs. We are left with exactly fourteen exceptional quintics, each a negative unit or a positive double, since the total half-cost is fourteen. Assume that at least 84 pairs are charged and each point has at least twelve charged neighbors; these are necessary for a matching of the uncharged pairs.

## 2. Blocks and the local count

Make one block for every connected component of negative units (connect two supports sharing a quartet), and one singleton block for each positive double. Let k be the number of blocks. The number e of nonanchor rows of unit blocks satisfies k=14−e. A block consisting of m supports has r labels in its union and covers P_B pairs in the union of its pair shadows. Write B=∑r for total label memberships and P*=∑P_B, counting shared pairs separately across blocks. By construction,

    P*=10k+4e−F,        84≤P*−D(k),        6≤e≤9.

The lower bound on e is from z0-clean.md and e≥10 would already give P*≤80. Every r≥5.

At a label lying in t blocks let a be the sum over those blocks of its local pair-shadow degrees. Then a≥12 and a≥4t. If t=3 and a=12 then each block contributes four, and these three sets of four neighbors are pairwise disjoint. Local degree four implies the label lies in exactly one support in that block (different five-sets through it give at least five neighbors). If any such support is a positive double, a pair of that label with any of its four private neighbors is forbidden by the private-tip lemma of z1-two.md: the only nonbaseline quintic there is this +2 and the cubics are baseline. Otherwise these are exactly three incident negative units, ordinary remaining local coefficients, and their derivative quartets are pairwise disjoint. This is excluded by literature/tri/tri111.md: at the derivative point the singleton is 1 or 2, all b are binary, q is binary except exactly three negative units, and one such quartet avoids both others. Consequently

    a ≥ 10+t,          2P*−B ≥ 140.                                      (1)

For e=7, P*=98−F. If F≥9, (1) gives B≤38. Seven blocks of sizes at least five and total size at most 38 have ∑(2 binom(r,2)−r)≤(8·6)+6(5·3)=138, by convexity. This contradicts (1), so F≤8. Likewise for e=8, P*=92−F; if F≥6 then B≤32, and with six blocks the analogous maximum is 7·5+5(5·3)=110, impossible. Thus F≤5. For e=9 the direct bound gives F≤1.

## 3. The six-step case

If e=6, v≥3, exhausting the nonanchor budget at its minimum 2v. Thus there are three full three-petal cycles, each covering the entire complete graph on six labels, and five singleton five-sets. Here P*=95, B=43. As each block supplies at most five neighbors per point, each point belongs to at least three blocks, hence precisely one point lies in four blocks and the rest in three. Let μ_p count blocks containing p. For block pairs with intersection sizes M and point multiplicities t,

    ∑_p binom(μ_p,2)=∑ binom(M,2)≥∑(M−1)
                      =∑ binom(t,2)−binom(8,2)=17.

But no pair occurs four times, and ∑(μ_p−1)₊≤95−84=11. Thus the left side is ≤3·11/2, a contradiction.

## 4. The remaining blocks are paths or cycles

First deal with the possible e=8 block of size nine. All other blocks are singletons. For this component consider the bipartite incidence graph of its support rows and their four-faces. Its cycle rank is ∑z−(m−1), since ∑z=∑_Q(μ_Q−1) over covered quartets. Every bad quartet is within it and K≥d≥9, so the rank is positive. Order first the rows of a shortest cycle cyclically. The incidence graph on those rows together with all their four-faces has rank one. Indeed consecutive rows cannot share a second face, and any extra repeated face between nonconsecutive rows, or any incidence chord on the same cycle, would shorten the cycle. In particular one of these first steps has z=2. Grow the rest in any connected order. If the whole rank were greater than one, another step would have z≥2, forcing F≥6. This is impossible by §2. Thus ∑z=9.

In every other case e=7,8,9 the number v of full components equals 9−e. For e≤8 this follows from d≤e+v and F≥3v together with F≤8,5 respectively. For e=9, F≤1 leaves no full components; no equality classification is needed for larger blocks. There is no further step with z≥2 outside these v cycles, since it would cost at least three more than 3v. Thus again ∑z=e+v=9.

We have 9≤d≤K≤∑z=9. Every repeated quartet therefore has multiplicity two and is bad with exactly three H-triples: for multiplicity μ≥3 one would lose at least one between floor(μ/2) and μ−1. No H-triple belongs to two such quartets, since deleting it once would save a repair. Inside any support two repeated quartets intersect on a triple, which must be missing from H. There are at most two repeated quartets per support, because each lacks only one triple and would intersect the other two on different triples. Consequently the graph of rows joined by repeated faces is a disjoint union of paths and cycles. In each nontrivial component, the unique missing triple T is the same on all its repeated faces by propagation.

All its rows contain T and are described by distinct pairs of petals. Two such rows are adjacent precisely when their pairs intersect. Each petal can occur in at most two rows since repeated quartets have multiplicity two. Hence these are ordinary simple paths of m edges on m+1 petals or cycles on m petals. A path has m−1 repeated quartets, a cycle m. Each repeated quartet contributes one H-triple through every core pair. The pair cap six gives m≤7 for paths and m≤6 for cycles. In particular a nine-row block is impossible. Each cycle needs all its m repairs since all bad quartets are mutually deletion-disjoint. Thus the number of cycles is v=9−e, with singleton blocks regarded as one-edge paths for pair counting.

For an m-edge path set b=m−1, for an m-edge cycle set b=m−2. Then r=5+b. A nontrivial block has three core labels of local degree 4+b. The remaining entries are b entries of degree five and two of degree four for a path, or b+2 entries of degree five for a cycle. A singleton has five entries of degree four. In particular no local degree exceeds ten, so t≥2 at every label. We also have

    B=14+4k−v,          P*=10k+4e−3v,          ∑b=e−v.

If e=9, these give B=34 and P*=86, contradicting (1).

## 5. Eight steps

Here v=1, k=6, B=37, P*=89. The summed slack in (1) is one. A point with t≥4 would already spend at least two. Thus five points have t=2 and nine have t=3. Call a local degree minus four its bonus. At a two-block point the two bonuses sum to at least four; at a three-block point the three sum to at least one. There is just one unit of slack altogether.

If c blocks have b>0, there are 3c+9 positive entries (the three bonus-b entries per such block plus ∑b+2=9 peripheral ones). The two-block labels absorb at most ten positive entries and the three-block labels at most ten by the slack, so c≤3. No b≥5 can occur, since its three entries alone would exceed the slack. Since ∑b=7 the partitions to check are (4,3), (4,2,1), (3,3,1) and (3,2,2).

In (4,3) or (3,3,1) six entries of size ≥3 require six separate two-block points, impossible. In (4,2,1) an entry of size two cannot be paired with four or with another two (all twos come from the same block), and cannot be paired with zero or one either. Three such entries cannot go to three-block points with only one slack. In (3,2,2) three threes require separate two-block points and at most one of them can pair with a two. Six twos remain to be accounted for: besides the four slots at the two remaining two-block points, at most one two can be used either with a three or at a three-block point, since either use spends the sole slack. This is impossible.

## 6. Seven steps

Now v=2, k=7, B=40, ∑b=5. At least two labels belong to exactly two blocks. Any such label must lie in blocks whose union has size at least thirteen, in order to see twelve neighbors. Thus their sizes sum to at least fourteen, and they intersect in at most the sum of their sizes minus thirteen. There are at least two positive b's because there are two cycles. With ∑b=5, the only partitions allowing two such labels are (3,2), (3,1,1) and (4,1). Indeed (2,2,1) offers at most one common label of the two size-seven blocks, and the remaining partitions without a larger part offer none.

For (3,2), only the size-eight and size-seven blocks can host these labels. The intersection has exactly two points and the union thirteen, and all other labels must have t=3 by B=40. The point outside their union would have three singleton blocks, contrary to §2.

For (3,1,1), the two labels must lie one each in the intersections of the size-eight block with the two size-six blocks. Both intersections have size one and are disjoint, and again all other labels have t=3. The three large blocks must cover all fourteen labels, since three singleton blocks cannot suffice. The two size-six blocks therefore have four points in common (8+6+6−1−1−4=14). Each common point sees at most seven neighbors in their union and four more in a singleton block, too few.

Finally (4,1) means a six-petal cycle and a three-petal cycle, of sizes nine and six, and five singleton blocks. Every two-block point must be among the three core labels of the larger cycle, since otherwise each block supplies at most five neighbors there. Hence there are two or three such points. If two, all others have t=3; if three, all others except one have t=3 and one has t=4. The number of labels outside both large blocks is at most zero or one respectively, since t=3 all-singleton membership is excluded. The intersection of the large blocks thus has size at most one or two respectively, strictly fewer than the number of two-block points. One such point therefore lies only in the size-nine block and a singleton. That singleton must meet the size-nine block only there (sizes sum to fourteen), so its other four points are outside the size-nine block. At least three are also in the size-six block. At least one of these has t=3. Such a label sees at most seven neighbors in the union of those size-six and size-five blocks, and four more in its last singleton, again impossible.

This exhausts the matching case and proves the claim.
