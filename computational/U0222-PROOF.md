# Local 0222 exclusion: six core labels, no private tips

## Scope and reduction

Take self-dual Boolean f on 14 coordinates of real multilinear degree ≤5, f(∅)=0 and f=1 on singletons and pairs. Use the convention 16(1−2f)=Σ k_S χ_S, χ_S(X)=(−1)^|S∩X|. For a designated coordinate o, let k=k_o∈{1,2}, b_ij=−k_{oij}∈{0,1}, and q_F=k_{o+F}∈{0,1} on four-label subsets of the remaining thirteen labels, except exactly three −1 coefficients on

    A∪B, A∪C, B∪C,    A={1,2}, B={4,8}, C={16,32}.

Numerals here are bit values. This is U0222: pairwise intersections two, common triple intersection empty. These six labels are the core and the other seven are exterior. No quintics off o are used. The conclusion is that this local situation is impossible.

Write p(X)=f(X+o)−f(X), a_ij=f(oij), Q_Y=Σ_{F⊇Y}q_F, T_t=Q_t/2 for triples, L_i=Σ_{j≠i}a_ij. Expanding 16p=k−Σ b_ij χ_ij+Σ q_F χ_F using p(∅)=1, p(i)=0, p(ij)=a_ij−1 gives

    p(X)=1−|X|+Σ_{ij⊆X} a_ij−Σ_{t⊆X} T_t+Σ_{F⊆X} q_F,
    Q_ij=4a_ij+b_ij,   Q_i=8+Σ_j b_ij=2L_i−4,
    Σa=49+k,  Σq=36+k,   |p|≤1.

Integrality of T follows by finite differences. For Q_i=2L_i−4 use 3Q_i=4L_i+Σ b_ij; totals then follow by summation and p(∅). Thus there are 39+k positives in all.

At any pair ij, the signed extension graph has edges xy for nonzero q_ijxy. Its underlying simple graph has even degrees, by integrality of T. A clean pair (no incident negatives; in particular any pair touching the exterior) has 0,1,4 or 5 edges, so is empty, C4 or C5. Consequently any positive incident to a clean pair forces a=1 and p(pair)=0; triples touching the exterior have T=0 or 1. Each *core* triple includes a cross-pair from different blocks. This pair sees exactly one negative, so switching it to positive yields an even graph of size 4a+b+2≤7. Each used neighbor of a degree-six vertex requires at least one further edge-incidence, impossible (at least nine edges). Thus degrees ≤4, and for any core triple t,

    ceil(q0_t/2) ≤ T_t ≤ min(s_t−1,2−n_t)

where q0 denotes signed incidence from core-only faces, n_t is the number of negatives on t (zero or one), and s_X counts active a-pairs inside X. The first upper bound comes from p(t)≥−1; T_t≥0 since q0_t≥−1.

## Six-core enumeration

U0222.js is standalone standard-library JavaScript. coreQs runs over all 2^12 positive subsets of the core quartets other than the three marked ones, minimizing under the 48 block-preserving permutations (three block permutations and pair swaps). prepA lists all a masks on 15 pairs with s_t≥1. In core, minimize a under the retained group, then T lexicographically under the common stabilizer. All are actual relabelings; no exterior choices are fixed by this normalization.

For core pair e put U_e=Σ_{core t⊇e}T_t, N_t=2T_t−q0_t (the required one-exterior quartets at t). In the extension graph of e, D_e=4a_e+b_e−U_e is the number of active exterior vertices since each such vertex has degree two. The number of exterior-exterior edges is K_e=D_e−U_e+q0_e, by subtracting core-only and mixed edges from signed size. Therefore require

    D_e ≥ max_{t⊇e}N_t,  0≤K_e≤D_e,  2K_e≤D_e(D_e−1)

for at least one b_e∈{0,1}. Prefix tests use the minimum T, hence lower U in inequalities U_e≤4a_e+1 and 2U_e≤4a_e+1+q0_e. For every core subset X of size≥4 the sum of T inside X must be in [s_X+Σ_{F⊆X}q_F−|X|, same+2]; test its running interval, including the whole-set preliminary bound |a|+#positives−7. Terminal p is directly checked. This yields 6292 core records.

## Enumerating one entire core-vertex star

For each core vertex i, loc orders its five remaining core labels as mate and two other pairs, choosing the lexicographically smallest record over the eight allowed orders. Its key consists of a_ix, T_ixy, q_ixyz on these labels. Permuting back via cells restores their original names. The algorithm imposes no compatibility between the six independent local normalizations; actual alignment is tested afterwards.

For an exterior u active at i, the ij link with j=u is a cycle C4 or C5 on a subset of those five labels plus other exterior vertices active at i. No inactive exterior can be used. projected enumerates its induced marked subset m and induced marked edges E by all C4/C5 words of distinct marks and blank exterior positions. Repeated projections retain both possible lengths. If Z is a subset of the five marks, adding u shifts Δ_i p(Z) by 1−|m∩Z|+#E[Z]. All such translates must remain in [−2,2]. Up to exterior permutation we enumerate multisets of r active exterior rows (0≤r≤7, L_i≥6) with these projections. The multiplicity of edge xy must equal N_ixy. The count H_x of rows using x must equal D_ix for some admissible b_ix, so after selecting a multiset b_ix is fixed. The number of length-five rows is exactly

    2L_i−12−Σ_{marked x} b_ix,

by Q_i=8+Σ b and clean links. Require this count between the sums of the projected length minima and maxima. In projection, select rows using the first unsatisfied edge in sorted need until it is exhausted, in nondecreasing list-index order over this stage. Such rows exist in every valid remaining multiset; decreasing indices are permitted again when moving to a new edge. Then take edgeless projections in order. Prefix bounds compare deficits to remaining rows, total remaining edge need to five per row, and total remaining marked-vertex deficit to twice remaining row count plus edge need. The latter uses |m|≤|E|+2 for each induced C4/C5 subgraph (check holes around the cycle; a proper subset has at most two components).

cycleList lifts each projected cycle to all choices of its active exterior vertices, fixing the first vertex and one of the two orientations. For a pair u,v of active exterior rows, absence of v on u's cycle leaves Δ_i p(Z+u+v)=Δ_i p(Z)+shift_u(Z)+shift_v(Z), while presence adds −1 plus the number of marked neighbors of v in Z on u's cycle. Such neighbors must belong to both marked sets and have residual marked degree (selected vertex, with fewer than two induced edges) on both cycles. valid retains all corresponding marked masks whose translates stay in [−2,2], including the separate absent case. Once concrete cycles are chosen the two neighbor masks (including exterior neighbors, or zero when absent) must agree exactly; the length-five count must still match. Most-constrained row selection only chooses the order.

bounded evaluates Δ_i p on all sets of the five marks plus active exterior labels by adding an exterior label at a time. For each earlier exterior neighbor subtract one and add the marked cofaces as above. Triangles on three exterior vertices through i with two earlier vertices occur twice in the summed neighbor counts; hence the division by two. Inactive exterior labels cannot change Δ_i p. Each retained star records its marked b mask and all mixed faces, with direct incidence assertions in packStars. No support cutoff or time cutoff is used. Each independent star may have freely ordered its exterior positions, so later steps range over all S7 including inactive slots.

## Pair and tuple alignment

orientSingle returns stars to their original core labels. At a core pair ij each star supplies the same b_ij and a graph on seven exterior slots: q_ijuv edges, with each vertex colored by the set of core neighbors x with q_ijxu=1. Exterior degrees including colors are zero or two. Thus components are paths, cycles, or singletons, with at most two vertices carrying colors. The sorted components (size, unordered endpoint colors) and b_ij must agree up to any exterior permutation; arcRoot removes unsupported records until stable.

groupTuples groups by all these signatures plus a mixed-support count K_i=Σ_{mixed F through i}(|F∩exterior|−1) and exterior-active count M_i. Backtrack on compatible groups. Write J for positive core quartets and N3=2Σ_{core triples}T−4(J−3) for positive quartets with exactly three core labels. Then K=2(J+N3)+Σ_i K_i equals twice the number of positives meeting the core: a face with one or two core labels contributes two in the star sum. M=#active core pairs+Σ_i M_i counts active pairs meeting core. Hence 40−K/2≥−1 and −1≤50−M≤21 using k∈{1,2}. Every record inside each passing group tuple is expanded.

initSingle constructs the full Δ_i p table by Boolean subset summation. At exterior positions the singleton coefficient is one exactly on active positions, and the coefficient −T of a pair with an exterior position is −1 exactly when used. For v at i and w at j, relation enumerates all 5040 maps from v's local seven positions to w's. First, for each exterior position, its entire marked and exterior neighbor set in the ij graph must be transported exactly. For each Y disjoint from i,j with nonempty exterior part require the following additive translates of p(Y):

    0, d=Δ_i p(Y), e=Δ_j p(Y), e+Δ_i p(Y+j).

Their spread is at most two. On a singleton all four shifts have absolute value ≤1; on pairs p(Y)∈{−1,0} so the minimum shift is ≥−1, and the maximum ≤1 if an incident positive is already known (clean pair). The test depends only on the exterior subset and its transported image, so these checks are cached for a given pair. A cheap pass first checks nonempty pair relations; the full pass retains all maps and gives the inverse relation for the opposite direction. Reverse use is safe: a valid placement necessarily passes both directions.

Choose any one star as anchor. Its exterior frame names the global seven labels, and σ_i from global to local belongs to the anchor→i relation. Every remaining pair i,j requires σ_j∘σ_i^{-1} in the i→j relation. multijoin assigns the smallest remaining domain first and filters all other domains by this rule. trim discards duplicates only within the orbit of postcomposing σ_i by a permutation preserving *all* mixed star faces of i (autoRed exhaustively tests these maps). This preserves the global aligned star, every Δ_i p translate, all marked b values and every shared-face test. In particular it loses no allowed placement of any exterior vertex not touching the star.

## Terminal obstruction

fullCheck reconstructs all known positive faces Q by inverting the σ_i and verifies the counts for each star. Known incidences at each exterior singleton, pair or triple are capped at 20 (=2·12−4), 5, 2. For each exterior subset Y intersect the interval for p(Y) with [−1−d_X,1−d_X] over all core subsets X, where d_X=p(Y+X)−p(Y) follows successively by the six aligned Δ_i tables. Base intervals are {1} on the empty set, {0} on singletons, [−1,0] on pairs (tightened to 0 if already incident to a positive), [−1,1] elsewhere.

The surviving visits have only 38 known positives and every exterior triple has even known degree. The missing two or three pure exterior positive quartets would have to form a nonempty family of distinct four-sets with every triple occurring evenly. Any one four-set needs at least four other sets (one distinct neighbor for each of its four triples). This is impossible. The exact code tests the more general sufficient condition #Q<40 and 41−#Q<5 with no odd exterior incidence; any other residue is counted as remaining rather than silently discarded.

## Receipt

Load U0222.js (FNV1a 1d42f293) via require('./U0222.js')() or eval(source)(). The standalone complete replay took 124.034 s on the author V8 interpreter including source read. U0222.json records the deterministic result. There are 144 core-only positive masks, 5789 preliminary core activity masks, 6292 final cores (hash 8fd57554), 647 star keys with 173 projected row types, full pack hash e5437b26. Seven exhaustive half-open star batches [0,100),…,[600,647) give (projection nodes, surviving multisets, multisets with any valid star, cycle search nodes, full cycle completions, Δ-bound survivors, nonempty keys) = (6562774,307604,2710,77282,3227,3184,231). All-core loop [0,6292): 116 have six available stars, 69 survive arc lookup. Among 88588 compatible signature-group tuples, 2355 pass aggregate bounds, expanded to 7328 actual six-star tuples. Nonempty pairwise maps leave 3381; coherent six-star assignments number 3892 (indices 3300:4,4083:336,5188:288,6285:3264). Exterior counts and shift intervals give 1680 then 6. All six are at core 6285, explicit 38-face arrays in receipt; all have zero odd exterior triples, zero survivors. These are search visits, not orbit or candidate counts. No external catalog, no omitted branches, no timing cut.
