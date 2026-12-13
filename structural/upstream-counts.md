# Independent signed count-vector enumeration and short late two-double exclusions

This note follows upstream.md §§D–F. Its two shortcuts for u=7 and 8 are retrospective mathematical cross-checks, not assumptions in the earlier complete placement ledgers. All cardinalities here count **multiplicities by signed coefficient value only**, never labeled assignments or candidate functions.

## Direct enumeration

Run node upstream-counts.js. Its one-line JSON is upstream-counts.json. At each level, choose all nonordinary coefficient multiplicities, complete the two ordinary multiplicities by that level's total and signed sum, and reject negative multiplicities. For levels 1,3,5 the cardinalities are 14,364,2002, signed sums 16,−104,104 and ordinary values (1,2),(0,−1),(0,1). If those two ordinary values are a,b then the half-cost of a coefficient w is (w−a)(w−b)/2. After c≥9,m≤3 as in upstream.md, the nonordinary choices are:
* singleton −1,0,3,4 and cubic −3,−2,+1,+2, each at costs 3,1,1,3;
* quintic −1,−2,−3,+2,+3 at costs 1,3,6,1,3.
No omitted magnitude can occur since a positive/singleton/cubic exception of cost six would exceed R≤5.

Take the product of these three lists, c≥9 and total cost 14; check Parseval 256 directly. This yields 1,782 signed count vectors prior to any incidence test. Put u=n₁ and w=n₂,v=n₃ for the negative counts. The point guard in upstream.md §F is δ+r₁+r₃+r₅≥3, i.e. the number of distinct incident negative supports plus the incident costs of all other departures. Summing requires 5(u+w+v)+R₁+3R₃+5R₅≥42. This leaves 726:
  
    negative type       u range      rows by increasing u       total
    all units            9…14         156,77,34,14,5,1           287
    one −2               6…11         149,77,34,14,5,1           280
    two −2               3…8           49,40,27,14,5,1           136
    one −3               3…8            6, 6, 4, 3,3,1            23

Columns in rows are u,w,v followed by the four singleton, four cubic and two positive-quintic nonordinary counts above, in that order. No supplementary tests are hidden. The output matches exactly the complete guard=2 subset of z0-inventory.json **after** dropping the first 16 one−3 rows, which were already ruled out analytically before the legacy count. The short one−3 proof in upstream.md §E covers all 23 simultaneously and leaves 703, with or without that legacy filter. If using §E first, the stronger point-guard proof never needs a marked-magnitude-three special cubic case.

Use [z0-double-small](z0-double-small.md), [four](z0-double4.md), [five](z0-double5.md), [six](z0-double6.md) with the relaxed checks, and the direct seven/eight proof below for the 136 two-double rows. The 280 single-double rows comprise H6–H11; the 287 pure rows comprise U9–U14.

**Boundary counts.** Two older labels for the count reductions are unnecessary. A point away from singleton departures with no other residual and at most one incident heavy support has incidence at least four by the [ordinary local guards](../spectral/center-routing.md). In H8 with just a cost-three singleton, the other 13 labels would therefore require at least 52 incidences; only 45 are available. This accounts for 34 versus 33. In U10 with a cost-three singleton and a cost-one singleton the 12 ordinary labels use at least 48 incidences, and the cost-one label needs at least two by the [singleton guard](../literature/singleton/singleton.md). Thus all ordinary labels have incidence exactly four. A bad quartet requires two unit negatives sharing it and contains at least two ordinary labels. Any such ordinary label is an [excluded center](../proof/ordinary-universal-atlas-root.md): the overlap supplies the three uncharged partners by [four-unit](four-unit.md) and [four143](four143.md). Hence there are no bad quartets, contradicting the repair lower bound. This accounts for 77 versus 74. The underlying arithmetic with α one (nonordinary) cost-three singleton is: α∈{−1,4}; alone only −1 is possible, paired with S choose (−1,0),(−1,3),(4,0), the fourth choice (4,3) overspending the signed sum.

As an independent check on the terminal split, the 34 U11 vectors are:
  
    SSS 2, SSB 4, SSP 2, SBB 6, SBP 4, SPP 2  (20 total)
    BBB 4, BBP 3, BPP 2, PPP 1                 (10 total)
    single cost-three departures: s=−1 (1), t=−3 or +2 (2), q=+3 (1).

Here S=0/3, B=+1/−2, P=+2 at levels 1,3,5 respectively. The S-containing first line is exactly the scope of pure11-S.md, not the cost-three s=−1 case. The enumeration is independent of which of those branches is closed.

## Optional direct short proof for two negative doubles with u=7,8

Let A,B be the negative double supports, h=|A∩B|≤4. There is no other negative except u units. Use the two ordinary local degree-three indices in computational/ordinary-delta3-{unit,double}-index.md and the earlier lower-count exclusions: each point on at most one of A,B, with no other incident departure, requires δ≥4. At any point (including those on both), the full point guard δ+r₁+r₃+r₅≥3 still holds.

* u=8: all 14 half-units are spent by the negatives, since 8+3+3=14. At a shared point ordinary singletons, cubic and all nonnegative incident quintics still hold; if δ=2 there, the two negatives are precisely A,B, excluded by the δ=2 ordinary guards of upstream.md §B (weight 22 at their actual overlap). Thus ∑δ≥56−h≥52, whereas ∑δ=5·10=50.
* u=7: one other departure D remains, either S, Bc (now denoting the exceptional cubic, not the support B), or P. Put Y={x:δ_x+1[x∈D]=3}. Since ∑δ=45,
  
      |Y| ≥ 56−45−|D| = 11−|D|.
  
  Ordinary points of Y belong to A∩B. For S or Bc this gives |Y|≤h+|D|≤7, too few. Thus D=P is a doubled positive quintic and |Y|≥6. A point of Y in D but outside A∪B would have two incident negative units, impossible by the sole +2 unit-pair guards in bool145-alternative-pos56.md and literature/positive/pos78.md. Hence
  
      Y ⊆ (A∩B) ∪ (D∩(A△B)).
  
  Since neither A nor B has size six there exist x∈Y∩(A∖B), y∈Y∩(B∖A). At x the negatives are A and one unit U. The sole doubled positive through x and private-tip test give D∖A⊆U. The mixed two-negative local guards in bool145-alternative-H8332.md, late condition 2 (pos56, pos6mix, P7end, P7revfull, P7mix22, literature/positive/p110130-core and pd8a), require A∩U={x}, |D∩A|=3. Indeed the original-overlap≥2 placements are excluded, and after removing x the only possible four positive labels are a 2+2 split between the two disjoint derivatives. Now y∈D∖A lies on U, so the δ=2 test at y also gives B∩U={y}, D∖B⊆U and |D∩B|=3. Consequently D∩(A∖B)={x}, D∩(B∖A)={y}; D contains exactly two shared labels C⊆A∩B and a remaining label z outside A∪B. If any c∈C belonged to Y, its only negative supports would be A and B. Neither contains z, contrary to the sole positive D through cz with no negative there (private-tip lemma in z1-two.md). So |Y|≤h−2+2=h≤4, impossible.

The u=7 argument does not need a two-heavy plus positive guard such as pos5dub. Both short cases require complete ordinary 111 and 211 in the stated local sense. The older placements therefore remain independent audit backups.
