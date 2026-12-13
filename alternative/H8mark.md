# One negative double plus eight unit negatives: no internal four-face quartet

Use the self-dual all-pair-one setting of H6.md with one negative double A and eight unit negative quintics. The remaining half-cost is three. As before H is the graph of 130 false triples and d≥8. By structural/g97-proof.md, for d=8 every optimal free graph has minimum degree at least 26. Hence k possible optimal deletions through v require
\[
 s_v\le 29-26-k=3-k.
\]
Writing M_v for the maximum number of hits through v among all optimal repairs, we also have ∑M_v≤390−14·26=26. These two bounds here are invoked only with an exhibited eight-deletion repair.

Suppose W⊂A has all four faces in H, and let k≥2 units contain W. Erase the four faces to obtain H′. Exactly as in H7mark.md, the quartet cap now holds using just the other 8−k units X: every other quartet in A loses one face and lies in no W-unit; every other quartet of a W-unit loses one face and lies in just one W-unit and not in A. Thus the repair distance e of H′ satisfies 4≤e≤8−k by the unit bound of structural/z1-four.md. If e=4 then d=8 and each point of W already receives three hits, so all four need s_v≤0. The required singleton cost is at least four, impossible. Therefore e≥5, k≤3.

## Three units on W

If k=3 then X must be a full five-cycle with common triple T and petals P. The same full-five argument as in H7mark.md applies; for clarity:

* For |T∩W|=3 no petal can be in W since a mandatory face would have been erased. Every T+p originally had all four faces (including T), requiring additional negative weight at least two. At most one W-unit contributes to each such quartet, and at most one of the five can be within A.
* For |T∩W|=0, or two (in which case no petal is in W), each X unit meets W in at most two labels. Thus no mixed four-overlap with a W-unit is possible. Repair A for at most three, then repair the only possible exterior bad quartets T+p for at most five, all through any given T point. This would yield d=8 with five hits, impossible.
* For |T∩W|=1 write T={u,v,w} with u in W. Any mixed exterior intersection of size four is {u,z,p,q} with z one of v,w the tip of a W-unit and p,q adjacent petals in W. Exactly two units contain it, and it has mandatory faces uzp,uzq. Two-color the forest induced by the at most three petals in W with colors v,w and extend arbitrarily to P. Delete u,p,color(p) for each petal p, repairing all T+p and all mixed exterior quartets. With at most three further internal deletions this again gives d=8 with at least five hits through u.

This leaves k=2.

## Exact projected six-unit check

Run `node bool145-alternative-H8mark.js`, equivalently verifyMarkEight(), and compare H8mark.json. Only this one script is required at runtime.

* X can be connected, or have component sizes 5+1, 4+2, or 3+3. Indeed a singleton has no cost, an adjacent pair at most one, and a connected j-unit component at most j. No other six-unit partition reaches five. For j=3,4,5,6, grow the first connected component as in H7connected.md and then grow the connected (6−j)-component separately in order of adjacency, forbidding crossings of size four. At each addition take initial segments in equal existing incidence columns, and at the end retain one representative per canonical key. Equal keys exhibit a relabelling by equal sorted incidence columns after a row permutation. Require ∑_Q min(2,floor(μ_Q/2))≥5 for the X-unit multiplicities.
* The routine exact at target five is the exhaustive H7connected.md projection on X. It selects bad requirements B with precise present and absent faces within quartet caps, each unit having at most seven forced triples by inversion. It checks no unselected quartet has three forced faces, and enumerates minimum deletion covers of B including ties to record individual maximum hits maxV. Prefixes are pruned only when their clipped minimum plus all remaining capacities is below five. For e=5 every projection is explicitly checked to have ∑maxV≥18.
* Let F₀ be the faces of W contained in some X row. At e=5 require |F₀|≥2. In fact any exterior bad quartet containing a W face requires at least two units, at most one W-unit, so that face belongs to F₀. Any other internal quartet Q≠W with four faces requires at least two X units and hence Q∩W∈F₀. If |F₀|≤1, the touch lemma in H7mark.md (the 57 possible internal patterns with 221 markings) gives a three-deletion internal repair containing F₀. The lemma uses only these internal conditions and h(A)≤8, not the number of units. Combining this fixed internal repair with any of the five-deletion repairs of H′ suffices globally, giving d=8. There can be no overlap with the five deletions, or a saving would contradict d≥8. The pointwise maxima M_v therefore sum to at least 9+18=27, impossible.
* At a given X, enumerate W of size four by initial segments in equal X-incidence columns, testing all projections afterward. Exclude W contained in an X unit, a projected mandatory face lying in W, or a unit containing over seven mandatory triples on restoring the W faces. If a projected bad quartet Q has multiplicity two among X and meets W in three labels, restoration makes it a four-face quartet. At most one W-unit contains it, so it must be in A. All such Q must therefore agree in the label outside W; only the necessity of agreement is checked. Keep W if at least one projection survives.

## Placing the tips and residuals

Try the ten choices for the heavy tip and all unordered pairs among the remaining nine labels for the two W-unit tips. Set N to the six X rows, the two W-unit rows, then A. At a label v let δ be its number of distinct incident negatives and w its incident residual half-cost. Use the following exact guards:

1. Always δ+w≥3 by structural/z0-inventory.md level 2. At δ=0 any positive departure is impossible: with total cost three invoke positives.md and mixguard.md for one tripled positive, or one, two, or three doubled positives with the available exceptional cubics. Thus even one δ=0 point forces all three residual half-units there with no positive, and the total residual incidence is at most nine.
2. At δ=1 use the H743full.md and H7331.md guards for either negative weight. Incident cost two must consist of a cost-one singleton plus a cost-one cubic; the excluded two-cubic case uses BBboth.md and BBexterior.md, ordinary singleton. Without a tripled positive, one doubled positive with at most one cubic of cost one, or two doubled positives and no cubic, are impossible also with arbitrary singleton.
3. At δ=2, two units meeting in four labels require w≥2 (H7331.md, the three single-departure references). **No** stronger δ=2 condition at other weights or overlaps is used.
4. Call δ=3 hard if some incident negative has three or more private labels among them, if all three share four labels, or if they share three labels and their union has size six. These three configurations require w≥1. For the private case see structural/z0-double6.md exact guard 3; for the common quartet use computational/tri3000-PROOF.md and computational/D3000-PROOF.md for weights 111,112; for union six use spectral/connected2111.md and spectral/connected2111mix.md. These guards only reject a point with **no** incident residual and apply no restriction to the other coordinates.

Coarse adds 3,2,1 at δ=0,1,2 respectively, raises the last to two for the two-unit four-overlap, and adds one at hard points. Require total need≤15 (≤9 with a zero-degree point). In the absence of a zero-degree point we can also charge min(6,o), where o counts points with δ=1: if there is not both a cost-one singleton and a cost-one cubic, all o require another unit, and if both exist the total incidence is reduced from 15 by at least 4+2=6.

Next use the H7331.md negative-pair ten-set cancellation pretest with maximum positive coefficient three and no forbidden cofaces. Try the 13 multisets of residual cost three (three uppercase symbols or one lowercase, same S,B,P/s,b,p convention). The catalog lists all point masks satisfying the four guards with no more than one singleton per point. Domain compares each subset of row sizes with the sum over points of minimal and maximal hits. Assign enforces exact residual sizes, distinct supports, the H7331.md paired-tip rule for a sole exceptional positive at a pair, and nondecreasing masks on consecutive points of equal negative incidence. These symmetries preserve every condition actually used in assignment: both tip rows and A are fixed, W is their intersection, and neither a particular six-row projection nor any extra labelling is fixed. The script throws if any full eligible placement survives.

Ledger by largest remaining component size j:

    j   X pretest   X hit   e=5    e=6    W      tip trials    coarse   ten    assignment nodes
    3      202       164    280     21   3902    1,404,720     40995  12711     921119
    4      434        68    242      0    906      326,160       240     42        684
    5      875        19     19      0    194       69,840         0      0          0
    6      397        19    268      1    285      102,600         0      0          0

There are no complete assignments. Thus every internal quartet has at most three H faces. This proves only the marked reduction: a minimum repair of A now costs at most two, and each such repair leaves a graph of unit-only cost at least six.