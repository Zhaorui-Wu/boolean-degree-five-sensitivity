# One double and seven units: final partial 4+3 exclusion

Use the hypotheses and notation of H7mark.md, H7connected.md and H743full.md. If X and Y are the four-unit and three-unit components, then after **every** minimum repair of the internal quartets of the heavy A, the respective component costs x,y satisfy x=y=3 and the heavy cost is two. Indeed any such repair giving x=4 was excluded in H743full.md, and 8≤d≤h+x+y with h≤2 forces the rest. Thus d=8. The Y component is a three-cycle with core U and petals R. As in H7331.md all three petal quartets U+r have precisely their three mandatory faces in the original H, the core absent, and no positive quintic extension.

Run `node bool145-alternative-H743partial.js` or call verifyPartial() and compare H743partial.json. This is standalone; one terminal exclusion uses the separate lemma C4clean.md and its tiny C4clean.js verification.

## Enumerate a relaxation of the X projections before placing Y,A

Generate the ten connected four-unit classes under four-point intersection, by the growth and canonical incidence-column argument of H7connected.md. Use exact with target three on X only. All quartet bounds **inside rows of X** may use the multiplicities among X alone: a Y support containing such a quartet would join the components, and internal heavy quartets have already been repaired. As in H7connected.md select the bad requirements on repeated quartets with exact present and absent faces, obeying all caps on the rows and at most seven mandatory triples per unit. In contrast to the connected-seven case do not cap quartets outside these rows using X alone. The clipped prefix-cover test and final recursion including equal minima are the same as in H7connected.md. Keep projections of repair cost exactly three, with their list B of bad quartets, union P of their present triples, and individual maximum hit counts maxV among the optimal three-deletion repairs. Counts are:

    X                  boards
    31 62 94 158          0
    31 62 94 61           1
    31 62 94 157          0
    31 62 61 59          22
    31 62 61 91           1
    31 62 93 155          0
    31 62 93 124          4
    31 62 93 188          1
    31 62 93 122          0
    31 62 93 186          0

For each class use only the intersections of its B and P lists across the boards, called badX and px. A bad quartet in badX cannot lie inside A, and a member of px is necessarily a face of H. Each quartet in badX whose multiplicity in X is exactly two, together with each Y petal quartet, admits no positive extension by the signed quartet formula. These are the forbid list.

Write l_v for the **minimum** of maxV at v across all boards in the class. Then v can individually take at least
\[
 k_v=l_v+3\,[v\in U]+[v\in R]+[v\in A]
\]
hits in an optimal global repair. To see this, first choose a minimum internal repair touching v if v∈A, using the edge-replacement argument of H6.md. For that specific repair, the actual X projection is among the boards counted above, regardless of how the internal choice affected it. Choose a minimum cover of its bad quartets giving at least l_v hits. Choose a minimum cover of Y through v as often as possible. These eight deletions must all be distinct since d=8. This use of the minimum over boards is important: no particular board can in general be assumed compatible with an arbitrarily chosen internal repair.

Consequently six hits are impossible, and the singleton cost at v is at least c_v=φ(k_v−3), using the nonnegative truncated triangular function of H7mark.md. Use C=∑_v c_v as a lower bound on R₁.

## Negative and residual placement

For each X, add U of size three, R of size three disjoint from U, then A of size five as in H743full.md. Initial segments in identical membership columns suffice, as the aggregate l_v and the intersections badX and px are invariant under these symmetries. Reject X,Y overlaps of four or more. The faces in px together with the Y mandatory faces must avoid U itself and may not exceed seven within a unit or eight within A.

The four entries in L count (i) placements through Y passing these tests and singleton lower bounds without A, (ii) those through A passing face and bad-quartet restrictions, (iii) those with C≤4 and ∑max(0,3−δ_v−c_v)≤5(4−C), (iv) those still passing relaxed ten-set cancellation for negative pairs with maximum coefficient three and the forbid list. The inequality at (iii) follows from λ_v≥3 as in H7connected.md. The remaining tests proceed as follows.

* Use the same 24 cost-four kinds, labelled residual masks, row-interval filtering, identical-incidence point ordering, paired-tip compatibility and full distinctness check as H7331.md. Require every singleton bound c_v as well as λ_v≥3. Use its δ=0 and δ=1 guards for either possible sole negative magnitude, and its δ=2 guard **only** for two units with actual overlap four. Also use the δ=1 two-cubic exclusion with ordinary singleton (BBboth.md and BBexterior.md) and the δ=3 private-label guard of H743full.md, here again for any applicable local weights by structural/z0-double6.md guard 3.
* As in H7331.md, a point of U requires a further nonsingleton residual if it has only the cycle negatives, or if its only additional negative is a unit meeting U just there. The latter is precisely the two-clean-pair lone-hit obstruction in structural/z1-petal3.md.
* In prescan count the maximum of c_v and 3−δ_v, plus one at those U points needing a separate nonsingleton. Outside U, raise the minimum to two at δ=2 for two units overlapping in four, or to one at δ=3 triggering the private-label guard. Compare this sum with 20−4C for s1 and then with 20−4R₁−2R₃ per kind, requiring R₁≥C. In the latter test, when the kind does not include both a cost-one singleton and a cost-one cubic, raise the demand from two to three also at δ=1 with c_v=0, as in H743full.md. A δ=0 point without exceptional cubics and R₁<3 has no possible mask. The counter s2 counts geometry/kind pairs after mask filtering.
* At a complete distinct placement, apply C4clean.md (index 6) if X=[31,62,93,124] and every other nonsingleton exceptional coefficient avoids its core T=28. In this class X consists of T plus the four edges of a cycle on {1,2,32,64} written as singleton masks. The only repeated quartets in X are the four T+p, each of multiplicity two. At cost x=3 there must be at least three bad ones, and T must be absent since otherwise deleting it would suffice. The three mandatory faces of each such quartet still present after internal repair were therefore present in the original H, and no fourth was possible since the quartet is external. These are exactly the hypotheses of C4clean.md. No particular missing petal is prescribed.
* Otherwise use terminal indices 2 and 4 of H7331.md: signed ten-set cancellation with the known negative and exceptional positive supports, and the ordinary-triple triangle test on the resulting forced unit-positive supports. Here the forbidden positive cofaces are given by the forbid list above. An unresolved index 5 would throw.

The five nonempty X classes in the order above give s2 counts 32,158,82,1504,338, respectively. All complete distinct placements occur for [31,62,93,124]. The 4604 leaves there comprise 4304 clean four-cycle exclusions, 288 direct signed ten-set contradictions and 12 ordinary forced triangles. Thus this last 4+3 possibility is excluded.

**Combined scope.** H7mark.md, H7connected.md, H7331.md, H743full.md and this proof with C4clean.md exclude one negative double plus seven unit negatives in the normalized all-pair-one case, with all residual profiles of cost four. This does not include one negative double with eight or more unit negatives.