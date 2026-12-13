# Eleven unit negatives: analytic 10+1 selector

This is an independent shortcut for literature/unit11/large10.md. No assignment-graph census, terminal mask enumeration, or hypothesis that deletion costs are additive across general components is used.

## Statement and inputs

Assume the normalized all-pairs-true, selfdual setting of literature/unit11/elevenunits.md, eleven weight−1 negative quintics and residual half-cost three. Let the **actual** Johnson graph on negative supports (adjacency at four labels) have a connected component X with ten supports and one isolated row U. We prove that there is a selector from the last paragraph of elevenunits.md:

* an ordinary label with δ=4 and t≤3, or δ=5 and t≤2; or
* a label with just one residual departure, a positive double, and (δ,t)=(3,1),(3,2),(4,1).

Here δ is the number of incident negatives and t the number of induced components on them. Conversion to an active triple and its subsequent exclusion are separate results. None of these selector assumptions are made at multiply marked points.

Use all-label coverage from the first section of literature/unit11/conn11.md, d≥9, the degree-24 lower bound for a free 121-triple graph, pair H-degree at most six and h(Q)≤2+⌊μ_Q/2⌋ as in literature/unit11/common.md. A bad quartet Q has r_Q=h(Q)−2>0. Only a quartet repeated in X can be bad: U is isolated. Its μ_Q counts all containing negatives.

Assume neither selector occurs. Let a_x, c_x be the local analogues of δ_x,t_x in X, both zero for labels not in X, and let

    g = ∑(a_x−c_x)−36 = 14−∑c_x,    ℓ = 14−|union X|.

Restrict any spanning tree of X to each label x. The induced forest has c'_x≥c_x components, and ∑c'_x=50−4·9=14 by counting every tree edge on four labels. Thus g=∑(c'_x−c_x)≥0 and ℓ≥g. Every one of the ℓ omitted labels occurs only in U, and has δ=1.

## Residual accounting

Put λ=8−δ−t. Adding U contributes zero to δ−t, so ∑λ=38+g since ∑δ=55. Let b count *ordinary* labels (no incident singleton, cubic, or positive-quintic departure) with (δ,t)=(6,1), necessarily outside U. At ordinary labels δ≥4 by the normalized low guards including computational/ordinary-delta3-unit-index.md. Therefore ordinary labels give λ≤0 except for those b labels of value one. Each of them contributes five mergers, so

    5b≤36+g,    b−g≤⌊(36−4g)/5⌋≤7.

A single residual letter of cost three touches at most five labels, each with λ≤6 by coverage, so ∑λ≤30+b, too small. Otherwise all three letters are unit-cost: S a singleton, B a cubic of either sign, P a positive double. Use these standard low guards:

* A B-only label has λ≤4. Indeed δ≥2 and δ=2,t=1 (actual overlap four) is impossible. A P-only label has δ≥3 at all actual intersections, hence λ≤2 by the second selector assumption. See literature/unit10/u10-low2.md opening and the earlier δ=1 guards in u10-low.md. No lower-overlap sole B exclusion is needed.
* A label with precisely PP has δ≥2 by literature/positive/twoD.md; likewise precisely BP by bool145-alternative-posDB.md. Thus λ≤5 there. We do not require any exclusion of δ=1 with BB.
* A pair in no negative and no exceptional cubic cannot have an odd number of doubled positives as its only exceptions (literature/unit9/c333.md, applied to one or three doubles).

Give six per S incidence, four per B and two per P, allowing one extra for each PP-only label. This covers all λ outside ordinary points, including triple hits. If there is any S, then SBB gives 30, SBP gives 28 and SPP at most 30 (the two doubles are distinct); further S cannot increase these bounds. Again ∑λ≤30+b is impossible. So only three B/P letters remain.

If g≥1, there are ℓ≥1 labels meeting only U, each of which has δ=1. The following bounds hold on ∑λ−b:

* BBB: ≤36−2ℓ, since each such label needs at least two B hits and gives λ≤6.
* BBP: ≤34−2ℓ, since each such label again needs at least two B hits by the PP/BP and single-letter bounds.
* BPP: ≤36−3ℓ, since every such label needs all three letters. Starting at 32 for BPP, at most 4−ℓ points are PP-only and each triple hit loses at least two.
* PPP: let h be the number of labels in precisely two P's and r the number of these lying in U. Each of the ℓ labels in U alone lies on all three P's, so h≤6. A PP-only point in U has δ≥2 and t≥2, so λ≤4 there. This yields ∑λ−b≤30+h−r≤36. Moreover **every** label in one or three P's lies in U: pair it with a fixed U-only label on all three P's. If outside U it would share no negative, and the pair would have an odd number (one or three) of doubled positives and no other nonsingleton departure, impossible by literature/unit9/c333.md. Hence at most 9−h+r ordinary labels lie outside U; thus b≤9−h+r and ∑λ≤39.

Consequently g≥2 is impossible: in the first three cases ∑λ≤32+b while b−g≤5, and in PPP the last bound is below 38+g. At g=1 we necessarily have b≥3. It remains to rule out g=0 and to show b≤2 at g=1.

## The repeated-quartet graph when g≤1

A repeated quartet Q has μ_Q≥2; let X_Q be the clique of its containing supports in X. Fix a spanning tree T on X. Each tree edge belongs to exactly one such clique. For g=0 the induced tree on every X_Q is connected: its endpoints are connected for each label in Q and thus their entire tree path contains Q. For g=1 there is exactly one split label x. Exactly one connected component of X through x has split into two T-subtrees C,E. All other label components are T-connected.

In this latter case an X_Q not T-connected must contain x and meet both C and E, and it has exactly two T-components. Indeed X_Q is a clique, and within either subtree its paths contain all four labels. The endpoints of the unique shortest tree path from C to E belong to **every** such X_Q: they have x and every label of Q other than x by the path condition. Two distinct supports share at most four labels, so there can be only one such Q; there is at least one by the connecting edge in the x-component. Counting the nine tree edges now gives

    ∑_{repeated Q}(μ_Q−1)=9+g.

Equivalently the connected bipartite incidence graph on rows and repeated quartets is a tree for g=0 and unicyclic for g=1. Write r_Q=max(0,h(Q)−2) for all repeated quartets. We have

    9≤d≤∑r_Q≤∑(μ_Q−1)=9+g,

since r_Q≤⌊μ_Q/2⌋≤μ_Q−1. Equality in the last pointwise inequality requires μ_Q=2, r_Q=1.

When d=∑r_Q, no H-triple can occur in two bad quartets, since deleting it first saves at least one deletion. Two distinct bad quartets in a common row intersect in a triple; if both have h=3, this must then be the unique **absent** triple of each. Thus across any connected piece of h=3 quartets with no shared H, adjacent via containing rows, the same absent triple L propagates. Such a piece has at most six distinct quartets: each gives a distinct H-triple containing any fixed pair of L. This rules out g=0 (nine such quartets), as well as d=10 for g=1 (ten such quartets). We now have g=1, d=9.

For each x let W_x be its maximum number of hits in a minimum repair. Since H-degree is 29−s_x, in any optimal nine-deletion repair the min-24 theorem gives W_x≤5−s_x. A label counted by b therefore has W_x≤4.

## One lost unit of capacity

Suppose ∑r_Q=9. The loss of one in ∑(μ_Q−1) is at exactly one quartet R and can take the forms (μ_R,r_R)=(4,2),(3,1),(2,0). There is no shared H. A count-four bad quartet cannot lie in a row with a different bad quartet, as their intersection would be in H. This excludes (4,2) by connectivity. With (3,1) there are nine distinct h=3 quartets in one piece, already impossible.

In (2,0) collapse the bipartite incidence graph to the connected unicyclic graph on supports (each repeated quartet is now an edge). R is the unique nonbad edge. It must be a bridge: otherwise all nine bad edges are connected. In the component after its removal containing the unique cycle, all rows contain the same absent triple L by propagation, since each is incident to a bad edge of that component.

A label counted by b occurs on six connected rows, so at least five edges contain it, and at least six if it lies in L (the induced graph then contains the cycle). Every bad edge containing the label can be hit by an H-triple through the label independently, since all demands are one and no H is shared. Thus W_x≤4 forces x∈R and x∉L. At the endpoint A of R in the cycle component this places x in A minus L, of size two. Hence b≤2.

## One saving from shared H

Suppose ∑r_Q=10. All repeated quartets have μ=2,h=3. As above they form edges of a simple connected unicyclic graph on supports. Say two edges conflict if their quartets share an H-triple. There cannot be two disjoint conflict pairs or a triple shared among three edges, since either would save at least two.

On the unique cycle, look only at conflicts of consecutive edges. If its length is at least four, all such conflicts have a common edge when any exist: they are pairwise intersecting adjacent pairs on the cycle. At length three the three supports have a common triple (two distinct quartets in one intersect in three labels, all three supports contain them in common); any conflict would force that H-triple on all three edges. Thus in all cases remove one cycle edge temporarily so the remaining path has no consecutive conflicts. The path has length at least two. Its quartets all share the same absent triple L, so all cycle supports contain L. The removed quartet, the intersection of the endpoint supports, contains L too; its intersection with a neighboring path quartet is exactly L, already absent. Therefore the cycle length is at most six by the pair bound again.

Since there are ten supports, some cycle support A has an extra incident edge P. Its quartet with either neighboring cycle edge Q meets in a triple different from L: there are only two quartets of A containing L and these are already the two cycle edges. Thus P and Q conflict. Delete their common H-triple first, then choose one H-triple for each remaining edge. This gives an optimal repair. For any point x we can hit every other edge through x using a triple containing x. The initial pair loses at most one such hit if x∈A (when both contain x their intersection also does), and none if x∉A. Again a label counted by b occurs on at least five edges and on at least six if in L. So W_x≤4 forces x∈A minus L, giving b≤2.

This contradicts b≥3 and finishes the selector proof.
