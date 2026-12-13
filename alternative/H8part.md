# One double, eight units: projection and unit-partition reduction

Continue under H8mark.md, self-dual normalized with all pairs true, one negative double on A and eight negative units. By that result, repair the internal quartets of A using h≤2 deletions. The resulting graph H′ obeys the cap with the eight units alone. Under four-point overlaps the unit components have repair costs e_j, each measured in H′ on the bad quartets of that component. Thus 8≤d≤h+∑e_j, and ∑e_j≥6. We use structural/z1-four.md for the bound by number of units, and structural/g97-proof.md for the d=8 facts in H8mark.md. In particular the sum, over labels, of maximum possible hit counts in optimal eight-deletion repairs is at most 26. If the component minimum costs sum to six, then h=2 and one fixed internal repair contributes six hits to this total, leaving at most twenty for the components. All independent minimum choices can be combined in this case, since any overlap would give d<8. Also k optimal hits at a given label require singleton cost at least φ(k−2), with φ(z)=max(0,z)·max(0,z+1)/2.

## At most three points outside the unit union

Call the eight unit rows X and their uncovered point set E. At any such point δ≤1, so incident residual cost is at least two and cost two requires a singleton and a cubic, both cost one, by H8mark.md. Suppose |E|≥4.

* Without a positive departure the total available residual incidence must reach eight. Among the cost-three kinds without a positive only BBB and b can do this (notation of H8mark.md). With BBB every point of E would require all three cubics, impossible. A single cost-three cubic b cannot cover E either.
* With a positive departure every point of E must lie in A: a δ=0 point sees the whole residual and cannot see any positive. A tripled positive as sole residual is impossible, since it has a label outside A, which together with a point of E gives just that exceptional positive and no other nonsingleton exception at the pair (tripled-face obstruction of positives.md). For three cost-one residuals, the kind SBP would require a singleton on every point of E, since none can use B+P alone. In any other kind cost two is unavailable at a point of E, so all three rows must contain E. This leaves only PPP. Then |E|=4 by distinctness and the three doubled positives each add a different fifth label. Each of these three labels must be in A by applying the private-tip pair lemma at it and any one point of E. This would put seven labels in A.

Hence |∪X|≥11.

## Connected eight

Run `node bool145-alternative-H8part.js` or call verifyEight() and compare H8part.json. The connected-growth, canonical key and exhaustive projection procedure exact are the H7connected.md ones. Each new connected row adds at most one new label, so when growing a prefix of size j discard unions of size <11−(8−j). This gives counts 1,3,9,40,277,2396,24113 at sizes two through eight. Of the last, 22,158 have raw capacity ∑ min(2,floor(μ_Q/2)) at least six.

As in H7connected.md the exact procedure tries all bad-quartet selections with all their face assignments, respecting caps, consistency and at most seven forced triples within each unit, and finds minimum covers including ties. It computes 1692,19,1 projections of costs 6,7,8 respectively. At cost six require both ∑maxV≤20 and ∑φ(maxV−2)≤3 as above. None survives. The remaining twenty projections (twelve families) are rejected by the following incidence bound.

Write m=|E|, a and b for the number of labels of X-degree one and two, and c≤b for the number of degree-two labels whose incident rows meet in four. Before adding A, the baseline residual need is 3m+2a+b+c from λ and the special δ=2 four-overlap condition. Adding a label to A can reduce the corresponding requirement by at most one, with an additional one possible on the c special labels. Set r=3m+2a+b+c−5. If any point has δ=0 after adding A, then
\[
 r-\min(c,5)\le9
\]
as all residuals then have degree at most three. Otherwise A contains all of E, leaving only 5−m places for special labels, and all m points have δ=1. Either all m need one additional half-unit beyond the basic cost-two allowance, or the kind contains S+B and reduces total incidence by at least six from 15. Since m≤3, necessarily
\[
 r-\min(c,5-m)+m\le15.
\]
All twenty projections violate both bounds; the respective left sides are at least 11 and 17.

## Disconnected partitions

A singleton costs zero and an adjacent pair at most one. Each connected component costing its full number j≥3 of rows must be a full cycle T+xy on j petals by structural/z1-four.md. Every petal quartet has three present faces with T missing; as in H7331.md these hold in the original H as well, since the quartet is external to A of negative multiplicity two. In particular j≤6 by the H-pair degree bound. Whenever ∑e_j=6, no such full cycle can occur: in minimum covers one can vary the hit count at any one core label by j independently of other choices, impossible since every d=8 optimal free degree lies between 26 and 28.

For j=3,4,5,6 the small-class part of verifyEight() enumerates connected j-row components of projected cost j−1. The same cap search applies on their own rows; it intentionally omits the check on quartets contained in none of those rows, since those may instead be bad in another component. Counts, writing H(a:b) for b projections with ∑maxV=a:

    j   connected classes   classes hitting j−1   histogram
    3          3                    2              8:4
    4         10                    5             10:18,12:11
    5         52                   11             14:131,16:21
    6        496                   19             18:62,19:180,20:26

For size four it also checks that at least two vertices individually attain three hits in every such projection. At j=2 with cost one the individual maxima sum to four, since any one of the three present faces can be deleted in the single repeated quartet.

If ∑e_j=6 and X is disconnected, every component costs strictly less than its row count. There must therefore be exactly two components, each costing its row count minus one:

* 7+1 is impossible by H7connected.md. The lone unit does not increase any quartet cap, so the seven-row projection check there applies unchanged. Its three cost-six projections with old (minimum-degree 25) singleton bound ≤4 each have at least two labels attaining four hits, already requiring at least six singleton cost by the present stronger bound; every other projection was even then over budget.
* At 6+2 the sum of individual maximum hits is at least 18+4=22, and at 5+3 at least 14+8=22, both too large.
* At 4+4 two points in each component can independently attain three hits. If any of these points coincide it could receive six hits. Otherwise together they require four singleton half-units, also impossible.

Thus ∑e_j≥7. This concerns the **sum** of individual optimum costs, not a claim that the optimum for their joint requirements equals the sum. At most one component can have cost less than its size, and if so its shortfall is one. The remaining possibilities are exactly the following necessary list (not an assertion of realizability):

    partition     necessary shape
    6+2           full C6 and adjacent pair
    5+3           full C5 with cost≥2 triple, or full C3 with cost≥4 five-rows
    4+4           full C4 with cost≥3 four-rows
    4+3+1         full C4 and full C3, plus singleton
    3+3+2         two full C3 and adjacent pair

In particular no seven-component row count is allowed: 7+1 would require a full C7, impossible. The five remaining partitions are not excluded here.