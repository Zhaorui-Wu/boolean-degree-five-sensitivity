# One zero pair: F is at most three

Use z1-four.md in full, including d≤7, the extension price bound and the joint test. The only further external premise is Markström–Talbot's Figure 1 count **1062** isomorphism classes on 14 vertices with 123 edges and at most two triples per quartet. Figure 1 is the unrestricted table, as cited in z2.md. No previous local derivative, manifold, or LRAT result is assumed.

## Catalog and coverage

Run with Node:

    cat z1-near.js z1-catalog123.js z1-joint123.js | node

z1-near.js first verifies 75 pairwise inequivalent free graphs with 124 triples, using the credited source masks and external count noted in z1-near.md. Delete each edge in turn, and retain one graph per full isomorphism-invariant key, yielding 996 distinct keys. Add the 66 explicit graphs in z1-catalog123.js. The checker directly verifies that the 1062 keys are distinct and that each represented graph is free and has exactly 123 valid distinct triples. The key records, for each unordered pair, the sorted endpoint degrees, pair codegree, and a sorted list over the twelve other vertices of the vertex degree and the two sorted incident pair-codegrees, plus that triple's presence bit. It sorts the resulting complete pair records. The sort need not implement numeric order if deterministic: it is equality of the sorted tuples that matters. Different keys are conclusive evidence of non-isomorphism. No converse is needed. The count 1062 therefore suffices for completeness.

The additional literal representatives were found by local replacements and min-degree extensions (the last four from 98-edge free 13-graphs). These generation methods need not be trusted. No claim is made to have reproduced all of Markström–Talbot's original search without outside premises.

## Lower repair distance and the remaining F=4 case

Let G be a maximum-size free subgraph of H′. The previous tests imply |G|≤123 for F=0,1,2,3,4: for F≤2 use z1-near.md; for F=3,4 use z1-four.md. Suppose |G|=123; then d=3+F, and all added triples e∈H′ minus G have positive conflict price c_G(e). The minima across the new catalog of the sums of the first 1 through 8 positive prices are, respectively,

    1, 2, 3, 4, 5, 6, 8, 11.

The joint screen tries every unordered zero-codegree pair ab of G and every subset W of size F among its twelve remaining vertices. There are 4596 such pairs across all classes. As before, let L be the common links restricted to the other 12−F vertices. At a marking let J be the sum of |L| and the d smallest positive prices, so J≤K+N_ab≤16. Minima over all markings at F=0,1,2,3,4 are 25,23,19,16,13.

For F≤2 the contradiction is immediate. At F=3 every marking passing J≤16 has J=16. Hence all eight half-units of defect must have been spent on negatives, by the joint bound in z1-four.md. In particular all s_i∈{1,2}. All twelve such markings violate the degree ceilings already in G.

At F=4 one has d=7. The sum of negative half-costs is at least seven by the component certificate. If equal to seven then every component attains its cost. Each is an all-unit petal cycle. A j-cycle has j possible bad quartets, each of negative mass two and thus at most three H′-triples. Therefore K≤7, incompatible with the positive-price minimum eight. So all eight half-units are spent on negatives also in this case, even when J<15. This justifies applying the baseline degree ceilings at all 188 surviving markings. Of these 51 pass that test; none has seven eligible positive-price additions whose price sum plus |L| is at most 16. Eligibility only requires not containing ab and avoiding vertices already at their degree ceilings. No additional branching is needed.

V8 replay counts (total markings / pass J / pass degree caps / pass filtered price):

    F=0       4596 /   0 /  0 / 0
    F=1      55152 /   0 /  0 / 0
    F=2     303336 /   0 /  0 / 0
    F=3    1011120 /  12 /  0 / 0
    F=4    2275020 / 188 / 51 / 0

Thus **|G|≤122**, d≥4+F, and d≤7 implies **F≤3**. For F=3 the sole residual distance is d=7. The same inequalities permit F=0,1,2 only at d≥4,5,6 respectively. This is a partial exclusion, not a complete one-zero-pair proof.