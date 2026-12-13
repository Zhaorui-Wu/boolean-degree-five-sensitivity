# Wi6: a 7- or 6-row near component, a small near component and a full cycle

These cases have two near components at costs one below their sizes k,l, and one full j-cycle. They are (k,l,j)=(7,1,3),(6,1,4),(6,2,3). Thus d_*=9 and Δ=2. Use common.md throughout; no ordinary or sole-P selector above the low-degree guards in that note is needed here.

Call eval(source)(D,k,l,j) on wi6.js, D=eval(pieceSource).near() for literature/unit10/d9pieces.js. Compare the corresponding key wi71, wi61 or wi62 in wi6.json. Each call is a full run (FIRST=−1, SAMPLE=1). The unused grow/loose routines in the shared source need not be called. The inputs are all near families, including the one-row component with no bad quartets (optimum zero). The first preparation is at per-component defect one. Use the overlay and joint marked-assignment steps of common.md, keeping intersection of component unions at most |U|+|V|+j+3−14, since the final cycle can add at most j+3 labels. Batching by 500 joined families partitions the loop without sampling. In singleFull the combined defect is two, so every additive test of common.md applies.

The following details specify the additional prefix price test in roles. Represent the sorted threshold sets of an individual base price array by masks m_i of labels priced at least i, i=0,…,5 with m_0 all fourteen labels. The triangular cost cutoff before this stage has excluded any price six. Deduplicate identical arrays only for this prefix test; all marked assignments that gave those arrays are still kept for the subsequent board tests. Before choosing a core T, forbid each label lying in every m_{6−j}, since adding the j core hits would price it at least six. This set is invariant under every transposition of identical base incidence columns: the complete collection of the base markings and their translated prices is unchanged under these transpositions, by the all-markings argument in common.md.

A core T and petal set P add j and one hits respectively. For any surviving base array require T disjoint from m_{6−j} and P disjoint from m_5, and let
\[
 m'_5=m_5\cup(T\cap m_{5-j})\cup(P\cap m_4).
\]
Discard the array if |m'_5|>2. If no array remains, reject. Otherwise take m to be the minimum such cardinality. Every feasible overlay needs at least m singleton departure units at labels of negative degree ≥4. The lower count c in common.md's role test charges only labels of degree at most three, so necessarily c≤5(3−m). In these three cases exactly one cycle remains, so no later-cycle prefix update is reached. The subsequent pass is on the full list of joined marked assignments, not a chosen representative of the price feasibility calculation. All cyclic orders and all residual types including both BPP signs and PPP are overcovered as in common.md.

The six s entries count first and second individually retained unmarked families, joined unmarked families after union/cross checks, attempted mark pairs, pairs passing price and no shared usable deletion, and unmarked families with a compatible joint mark after quartet consistency.

    wi71   4   1      469       469      469      469
    wi61  12   1     1776      3276     3276     1776
    wi62  12   1    19205    105612    78509    13998

All six terminal hits entries on every row are zero.