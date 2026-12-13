# Exact minimum-25 extension exclusion and d=8 exchange bound

All 40 shards have completed with zero survivors. The excluded case: a maximum free graph G⊂H with d=8 has minimum degree exactly 25. The case of minimum degree 26 remains separate.

Delete a minimum-degree vertex, leaving 13 vertices with 97 edges and minimum degree at least 19 by d_H(pair)≤6. Repeatedly deleting minimum-degree vertices gives successive lower bounds on e_n for n from 13 down to 3, since e_{n−1}≥e_n−floor(3 e_n/n) with nondecreasing right side. Forward these bounds are 1,2,4,8,13,20,30,42,57,75,97. Every relevant intermediate graph is free, has vertex degrees at most 30 by d_H(i)=29−s_i and R≤5, and pair degrees at most six. Begin with the unique triple on three points and grow to each size n via layer in g97.js. From R on n−1 labels, a candidate minimum-degree new vertex has degree k between the required edge shortfall (or zero) and floor(3|R|/(n−3)). Its link is triangle-free and cannot select two edges spanning a triple of R, so k≤floor((n−1)^2/4) by Mantel's inequality. The extension routine is the exact conflict clique algorithm described in z1-d5.md. Starting with the n=11 growth we may drop candidate link edges already of pair degree six, and discard a parent with a vertex degree below k−6. The remaining triangle-edge pairs with no candidate third edge need no dynamic toggle. Every completed link is checked for minimum degree k, upper vertex degree 30 and (from n=11) degree at most six for each pair containing the new vertex. At n=13 retain only k≥19 and final size 97.

Of all tied minimum-degree vertices, the deleted one may be chosen to maximize the base-13 encoding of the sorted pair-degree list, then minimize the signed integer B obtained by summing symmetric per-triple endpoint expressions. The calculation is exactly invariant under relabelling; the base-13 list through n=13 fits safely in a binary64 exact integer. Integer coercions for B are specified by ordinary JavaScript arithmetic, and the B function need not be collision-free. Graphs are dropped as isomorphic only after a complete backtracking bijection preserving degrees, pair degrees and all triple memberships, with these invariants used to order and restrict candidates. The hash-bucket key is only a prefilter. Each graph's local edge string uses one code unit per bitmask.

The 42,677 roots at n=10 are split in generation order by index modulo 40. Local deduplication from that point onwards does not assert distinctness across shards. Every graph required at n=13 still arises in some shard by the deletion induction. For each accepted graph we add a degree-25 last vertex, enforcing minimum degree 25, maximum 30, pair cap six and freeness. Test every resulting graph by the necessary inequalities and monotone search of z0-122.md. The ledger records each root count and pruning stage. The analytic premise d_G(i)≤30 can be weakened or omitted by replacing 30 in the script; it follows from the exact integer singleton half-cost (s−1)(s−2)/2≤5.

To run after g97.js with a JavaScript function named shardOutput defined up front, use:

    function shardOutput(shard,run) {
      const roots=run(10,x=>console.log(JSON.stringify(x)));
      for(let k=0;k<40;k++) console.log(JSON.stringify(shard(roots,k,40)));
    }

The helper receives the deterministic generator and the shard worker via this callback. A single specified k may be run independently by replacing the loop. Numeric comparison of the per-shard ledger is independent of platform hash byte order, as a byte-swap preserves equality. The embedded link-order sort uses stable sorting as in ECMAScript 2019 or later.

## Census

The exact source is g97.js. Its local input is generated from the sole triple on three labels. The forty half-open, disjoint index sets are {40j+k: 0≤j<1067} for k=0,…,36 and {40j+k: 0≤j<1066} for k=37,38,39. Each integer in [0,42677) appears once. The per-shard results in g97-parts.ndjson have been checked for all indices k in [0,40), counts and parent-to-child chain; g97-aggregate.json gives the summed counters. In particular:

    stage  parent   branches  link nodes    trials   min/cap   canonical  reps
      11    42677     45492    27873953    320325    135335      97865    55039
      12    55039    111230   124772876    349107    213052     178208    38507
      13    38507     37970   179510685    103039     37477      26293     7105

The final extension stage saw 7,105 roots, 161,269,136 link-search nodes, 86,546 completed links, 2,551 graphs passing the minimum and pair caps, 639 monotone-extension tests, and 5,419 total DFS nodes in those tests. There was no surviving H. Residue 36 contributes 5,967 of the 7,105 roots; its n=12 counts by sizes 75,76,77,78,79,80 were 9694,806,70,9,1,1 respectively. At size 13 it is necessary to insert at least 19 triples to reach 97, so the 79/80 cases are correctly skipped.

All bitmasks for graph vertices are below 2^14 and every stored pair index fits in the typed arrays. A 13-point base has at most 78 candidate pairs; the three Int32 words in the link search include all masks 0…77, and all shifts into them use the low five bits as intended. The base-13 score has at most twelve digits no larger than 11, hence is below 13^12<2^53; even a rounded invariant would only affect bucket sizes provided it stayed invariant. The 32-bit B score uses explicit coercions and intentionally modular sums; ties are not rejected except by the complete labeled bijection check. The sorted vertex invariants, their pair expressions (both endpoint orders symmetrized by min,max), and the choice of the extremal tied minimum vertex are invariant under relabeling. Numeric counters here all fit safely below 2^53; none sets the acceptance threshold.

## Consequence: K≥14 when d=8

The previously proved minimum bound 25 for every largest free subgraph when d=8 is in z0-122.md. The completed minimum-25 exclusion leaves minimum at least 26 for **every** largest free G. This still does not exclude existence of minimum 26. Under that condition the following exchange bound holds.

Fix any such G of size 122 and put D=H∖G, of size eight. For each t∈D let r_t count witnesses Q=t+x with h_G(Q)=2. Each r_t≥1 by maximality. Split

    K=∑_{t∈D} r_t + E,       E=∑_{Q:h_G(Q)<2} max(0,h_H(Q)−2).

The equality holds by counting additions within each quartet already at two. At least 16−K+E triples of D have r_t=1. Keep a set Y of at least 16−K of these triples such that adding Y to G does not violate any quartet originally below two: for each such quartet remove at most its contribution to E from the selected triples in it, never increasing any count.

For each vertex x let Y_x consist of those t∈Y with sole witness t+x. Reinstate all triples of Y_x simultaneously. None contains x. Among the quartets originally at two, the ones now violating the bound must therefore be these separate witnesses: t+x contains just one triple not using x. Delete one of the two original G triples in each such witness; either choice contains x. This produces a free graph. If some deletions coincided this would make a larger free graph than G, impossible. Thus another largest free graph has degree d_G(x)−|Y_x| at x. Hence |Y_x|≤d_G(x)−26 for each x separately. Summing gives 16−K≤|Y|≤3·122−14·26=2, as claimed.

There is also a general ambiguity bound. For v a vertex let M_v be the maximum number of deleted triples through v over **all** size-eight repairs. Then M_v≤d_H(v)−26, giving ∑_v M_v≤390−14·26=26, only two above the sum of loads in any fixed repair. If independent subproblems have exact minimum costs summing to eight, any tuple of local optimal deletions gives a global optimum: any shared deletion would otherwise beat eight. Their maxima therefore add at each vertex. For instance an independent full cycle of j≥3 petals with missing core lets one vary the load at a fixed core point from zero to j, impossible since every optimal free graph has each degree in [26,28].
