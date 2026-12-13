# Uncharged pair lower bounds from incremental shadows

Use the all-pair-true normalization, d≥8 from z0-shadow.md, and for d=8 use K≥14 from g97-proof.md. Negative magnitudes 1,2 suffice here; let h=n₂ be 0 or 1 as in the surviving signed inventories. A pair is **uncharged** when it is in no exceptional cubic t∉{−1,0} and no exceptional quintic q∉{0,1}; singleton costs do not affect this definition.

In the unit-negative Johnson graph (adjacency = intersect in four labels), let e be the number of nonanchor rows when one row is chosen as anchor in each component. First repair a negative double if present at cost ≤3. The only remaining bad quartets are outside this support and the per-component unit repair lemma applies. As in bool145-construction-20261212-anchor.md, let v count components with m≤8 rows needing their full m repairs after the first step. These are exact petal cycles of length m≥3. If every m≤8 then d≤3h+e+v, and e≥2v. Any larger component alone implies e≥8. Thus e≥6−2h always.

**Incremental charge.** Grow each component in a connected order from its anchor. For an added row S let z be the number of *distinct* four-subsets already in an earlier row. Then 1≤z≤5; S adds at most 4,1,0 pairs if z=1, z=2, z≥3 respectively. Indeed a repeated face covers six of the ten pairs, two cover nine, three cover all. Denote by F the total loss from the four-new-pair bound, measured separately within each component. Each step loses at least z−1. A full m-cycle covers exactly 4m+3 pairs, so its loss is three, and its sum of z is m (its m repeated quartets have multiplicity exactly two and all others are single).

Let K_U count the contribution to the original K from quartets outside any heavy support. Then K_U≤∑z by h_Q−2≤floor(μ_Q/2) at each bad quartet, where μ_Q is the number of covering units there; every repeatedly covered quartet contributes μ_Q−1≥floor(μ_Q/2) to ∑z. Thus

    F≥max(3v, K_U−e+2v).

If d=8, then K_U≥14−6h. Indeed the H-triples in any heavy support A form at most eight edges in its complementary K5 graph; the degrees are the quartet counts. The sum of positive parts of degrees minus two is ≤6. For example, if all five degrees are at least three the sum is ≤16−10=6; if at most four are, at most two can have degree four (three such vertices require nine edges), giving ≤6 again. For d≥9 and all m≤8 use v≥max(0,9−3h−e). The single larger-component exception that affects this lower bound is h=0,e=8 with a 9-row component and other isolated units. Here K_U≥d≥9 forces at least one z≥2, so F≥3 as well.

Let w=R₁+R₃, where R₁,R₃ are the singleton and cubic half-costs. There are at most k=14−2h−e−w genuine five-set anchors counting the heavy and all positive quintic departures besides one unit per component. Pad to k by arbitrary five-sets. The anchor lemma (bool145-construction-20261212-anchor.md) bounds the duplicate pair count below by 2,5,8 at k=6,7,8. It is at least one at k=5: the 25 label incidences on 14 labels force total pairwise intersections ≥11 by convexity, exceeding the ten pairs of blocks. Put D(0..8)=(0,0,0,0,0,1,2,5,8). At most R₃ exceptional cubics contribute at most three pairs each. Therefore

    #charged pairs ≤ 10k−D(k)+4e−F+3R₃.

For completeness, the following numerical minima bound #uncharged from below at w=0,1,2,3,4 (as in the remaining numerical inventories). Add 3R₁ to every bound at fixed w.

    h     d      w=0   1   2   3   4
    0     8        7  11  15  21  27
    0    ≥9        4   8  12  18  24
    1    ≥8        9  13  17  23  29

To verify, loop 6−2h≤e≤13−2h−w. There is at least one unit component in the surviving inventories. Put d'=min(d,9), v₀=max(0,d'−3h−e); use F≥3v₀, and also F≥14−6h−e+2v₀ at d=8. The exceptional e=8, h=0, d≥9 case uses F≥3 directly. Insert k in the display above and take R₃=w for this table. In particular at least four pairs are always uncharged, and at least nine if there is one negative double. Any bound ≥8 guarantees two incident uncharged pairs on fourteen labels.

This lemma is independent of the pending min26 enumeration; the d=8 price lower bound alone uses the completed minimum-25 exclusion.
