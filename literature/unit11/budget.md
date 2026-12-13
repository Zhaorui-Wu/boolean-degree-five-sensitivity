# Weighted column DP for thin 4 and wi43,44,52,53

Use elevenunits.md and common.md. The five cases below have only full C3, full C4 or near components of at most five rows. A near k has k−1 local repair cost; the numbers after wi are the sizes of the two near components.

* wi53 and wi44 each have one more full C3; wi43 and wi52 each have one more full C4. The sum of local costs is nine.
* thin 4 has a near pair and three full C3s. Its sum of local costs is ten; **no additive maximum-hit bound** will be used on this case.

## Charge

At a label let δ be its negative incidence and t the number of connected components of J induced on just the incident negatives (not a cubic coefficient). We know δ≥1 by conn11.md. Write Λ=δ+t, M=Σ(δ−t). Since Σδ=55,
\[
 \sum(8-\Lambda)=2+M.
\]
A connected k-component contributes at least 4(k−1) to M. Indeed restrict a spanning tree to each label: its edges there form a forest within the induced graph, and each tree edge is counted at four labels. A full j-cycle contributes 3(j−1)+j=4j−3 exactly: three cores (j,1) and j petals (2,1). Thus M≥33 on the wi cases and M=31 on thin 4. The extra selector hypotheses of elevenunits.md are used in this packet.

An ordinary label has Λ≥8. This follows from the unmarked δ≥4 guard and the ordinary selector up to δ=5; at δ=6, t≥2 because even the largest component has at most five rows. A residual consisting of just one cost-three coefficient affects at most five labels, and each contributes at most six to the displayed sum, impossible. Therefore there are three cost-one departures. Let S,B,P denote **incidences at one label** of the corresponding singleton, cubic, doubled-positive departures. Use
\[
 \sigma=2(\Lambda-8)+8S+8B+5P\ge0.
\]
For a single hit by S or B we have Λ≥4: degree one and degree two on an actual four-overlap need at least two units of local residual cost by common.md. At a single P hit use Λ≥6: for δ≤2 this is the private-tip and sole-positive low-degree exclusion (including unit δ2 guards bool145-alternative-pos56 and literature/positive/pos78); otherwise use the sole-P selector through δ=4. On at least two hits Λ≥3 suffices; when Λ=2 (δ=1) the only numerical failure is exactly two P, excluded by literature/positive/twoD.md (then the singleton is ordinary). These arguments are independent of the sign of B.

Writing s,b,p for the global counts of the three letters, we have
\[
 \sum\sigma=8s+24b+25p-2(M+2).
\]
For s≥1 the first three terms total at most 58 < 66. Thus s=0, b=3−p and the available slack is 72+p−2(M+2). In the wi cases only we now have W≤4 by common.md, since s=0 and each singleton coefficient is at least one.

## Generating and combining columns

Use D=eval(pieceSource).near() from literature/unit10/d9pieces.js. As in common.md, repack checks unit demands and enumerates all optimal repairs of each marked local board. base groups the labels of a support family by the subset r of rows containing them and records their common multiplicity n. An ordinary graph traversal computes local δ and t. For the local hit lower bound (the field w), take the minimum over the marked boards of the maximum number of optimum deletions through this label. Equal columns are interchangeable; their minima agree, checked explicitly. Full j-cycles contribute two groups, with three core and j petal labels of local hit costs j and one respectively. For a global label, choose one group or none per component, not all empty. The δ,t add across actual components, and so do hit lower bounds in the wi cases. This leaves arbitrary choices whether distinct components use the same labels. Disallowing repeated index choices a>b in wi44 only orders the two input families; identical families are included.

For each global column, charges lists every affordable pair of counts (i,j) of incident P,B respectively under the above tests. Degree one with two B is deliberately allowed, but BP and PP are forbidden at degree one by bool145-alternative-posDB and literature/positive/twoD. At degree two with one residual hit, a B is allowed unless the two negatives overlap in four. For an exclusive full petal, or a full C3 core point with no other negatives, require at least two residual hits and exclude exactly two doubled positives without B by literature/unit9/c3one.md and literature/unit10/fullpp.md (a sole hit is impossible there). An exclusive full C4 core does **not** receive these exclusive-C3 cuts. No ordinary or sole-P selector is applied to a label of any other residual type. These relaxed tests can only add false candidates.

Order the local groups in any fixed order, and index each possible global column by its earliest group. Use fourteen global columns, consuming the exact group multiplicities, 5p P incidences, 3b B incidences and the slack. At each step take the earliest unconsumed group and any column with that earliest group. Within repeated choices of this group require only nondecreasing column indices, with all choices of charges tried at each index. Every multiset can be ordered this way. The remaining demand of each component must fit in the number of columns still open. A failed suffix cache is used only for subtrees with no count completion, not for failures of the subsequent terminal test. Its key contains all remaining group counts in mixed radix (radix initial multiplicity plus one), the number of columns still open, remaining P and B incidences, remaining slack, lower index and earliest local group. Integer products are checked below 2^40. The terminal routine returns true to the suffix search for any count completion even when the candidate is rejected; this prevents any final geometry constraint from interfering with cache reuse.

## Final placements

Only thin 4 with PPP reaches this stage. Reconstruct the two near-pair rows from group masks and the three full triangles from their core and petal masks (every petal pair appears). Reject any new cross-component overlap ≥4. At every label assign all possible subsets of the three P names with exactly its required count. Check size five, distinct supports unequal to negatives, and exclude any positive containing a bad quartet (the common quartet of the near pair and every full core plus one petal). Indeed each such quartet has exactly two negatives and H count three, so its signed total ≤−2 is exhausted. Through any pair in no negative, an odd number of doubles is impossible by the signed triangle-link proof in literature/unit9/c333.md (only 1 or 3 is at issue here; no exceptional cubic or tripled positive). This is exactly the parity condition used in visit. All labels and P names interchangeable before reconstructing the masks have thus received every admissible relative alignment.

## Replay

Use eval(budgetSource)(eval(pieceSource).near()) and compare budget.json. The source is budget.js. The total runs, recursive visits and completed count vectors are:

    wi43     40     1567       0
    wi44     60    44117       0
    wi52     84     3369       0
    wi53    168     1697       0
    thin4     4   111432     198

Of 198, 54 give code 1 (cross-component conflict) and 144 give code 2 (no doubled placement); no code 3. Thus all five branches are impossible under the stated selector inputs.