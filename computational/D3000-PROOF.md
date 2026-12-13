# Mixed three-star case D3000

## Scope

Take the all-pairs-one self-dual normalization on fourteen coordinates with Boolean f, f(∅)=0, f singletons and pairs 1, degree ≤5. For the sign expansion 16(1−2f)=Σ k_S χ_S, at a marked coordinate o take k_o∈{1,2}, k_{oij}∈{0,−1}, nonnegative quintic coefficients through o in {0,1}. Assume exactly three negative quintics through o; after deleting o the quartets are

    C+d, C+e, C+w       with C={a,b,c} and respective magnitudes 1,1,2.

The six displayed labels are distinct. This is a local test: no constraints from other coordinates are assumed. D3000.js is the main standalone source (FNV 301b7b27). D3000-plus.js (af5b00f1) and D3000-guard.js (736506d5) add specific checks described below. The mixed case is based on the unit tri3000-PROOF.md, with the following explicit coverage and changes.

## Local identities and common triple

Let p(X)=f(X+o)−f(X) and k=k_o. Set q_B=k_{B+o} on quartets, Q_X=Σ_{B⊇X}q_B, b_ij=−k_{oij}, a_ij=f(oij), L_i=Σ_j a_ij and T_t=Q_t/2 on triples. Then
    p(X)=1−|X|+Σ_{ij⊆X}a_ij−Σ_{t⊆X}T_t+Σ_{B⊆X}q_B,
    Q_ij=4a_ij+b_ij, Q_i=8+Σ_j b_ij=2L_i−4,
    Σ a=49+k, Σ q=36+k, |p|≤1.
These follow by comparing coefficients of 16p=k−Σ b_ij χ_ij+Σ q_B χ_B. All T are integers by inclusion-exclusion. There are 40+k positives. The extension graph of a pair in no negative is simple and even by triple parity; it has 0,1,4 or 5 edges and so is empty, C4 or C5.

Represent every positive and each unit negative by one unsigned face and omit the double negative. Subtracting two copies of each negative support, including the omitted one, restores q. This gives a simple even graph in every pair link, since it preserves parity. Let r be the number of positive quartets C+x. Since only seven labels outside the three tips and C are available and Q_C=r−4 is even, r is 0,2,4,6. In fact r=6 is impossible. In the unsigned link of ab, c would have degree r+2=8. Its eight distinct neighbors each need at least one edge not incident to c, so that graph would have at least 8+4=12 edges. But its size is Q_ab+6≤11. Hence

    Q_C∈{−4,−2,0},     T_C∈{−2,−1,0}.

The baseline solver only requires the weaker T_C≤1. Every other residual triple after removing d,e,w has a clean pair and has T equal to zero or one.

## Catalogs and the two alignments

Each tip is incident to one negative. At a tip whose negative has magnitude m∈{1,2}, use the complete positive triangle link and insert the triangle C only for m=1. Every unsigned edge is even. Recover the signed link by subtracting two on C in both cases. Distinguished degrees are 4a+b+2, hence 3,6 or 7; degree 2 would contradict simplicity and evenness. All other used vertices have 4- or 5-cycle links. If there are V used vertices including the three distinguished, and z of the distinguished are inactive (degree 3), the unsigned face count is 2(V−z)−2. The one-wing proof is exactly the link enumeration of overlap3-v2-PROOF.md: complete open edges by trying old labels and a next unused one, never add C as a positive, bound remaining degrees and faces, and check the full signed difference on every subset of the active labels. An already even nonempty exterior link is closed by the cycle condition. If all edges are closed, an unfinished distinguished label must acquire a face involving a fresh label; if none is unfinished a new component starts on fresh labels. No connectedness assumption is used.

After all six distinguished label permutations and canonicalization of exterior slots, mark a partner tip in each of the nine exterior positions, including isolated ones. The other eight slots are again quotiented only by exact equality of canonically labeled triangle lists. There are 199 oriented single-unit classes and 399 oriented single-double classes, becoming 1,495 and 2,457 anchored classes respectively. Anchored records retain the magnitude. The pair matching uses two lists:

* The left pack uses the two unit tips d,e, unordered at the initial anchored comparison (nondecreasing indices).
* The right pack has primary d unit, partner w double. It compares **every** unit anchored index with every double anchored index allowed by the coarse common-graph invariants. No interchange of unequal weights is made. In the concatenated catalog the unit indices are [0,1495), the doubles [1495,3952).

The common graph of the two selected tips is clean; both stars must induce exactly the same graph. The coarse tests compare the numbers of used exterior vertices, the three distinguished degrees in the common graph and the induced graph on C. In each pair use the symmetric distinguished-coordinate order from tri3000-PROOF.md, sorting by common-graph degree and the ordered values of 10Q_{tip,i}+Q_{tip+(C−i)} for the two tips. This only chooses a naming for C; the relative naming is restored below. Backtracking checks common adjacency under every residual bijection, quotienting the as-yet-unmarked inactive slots in each star as in the unit proof. For a subset S of already assigned labels, the four translates of p(S) by neither, either and both selected tips must admit base value in [−1,1] compatible with the empty, singleton and pair restrictions. The differences are computed with the signed correction of two on C in either star. Furthermore every exterior slot except possibly the third tip is ordinary in this derivative, so in its triangle link the two selected tips satisfy the checked rooted-surface restrictions in tri3000-PROOF.md. At most one impossible slot is tolerated; it must be chosen for the third tip. Every non-redundant position is kept in the pack.

## Matching the primary star

Choose the primary d to have rank at least that of e among the **two unit tips only**; equal ranks permit both choices. The rank is invariant under exterior reordering and permutation of C (number of active exterior slots, unsigned face count and sorted distinguished signed degrees). On the left try both orders and apply this one rank inequality. On the right use the fixed unit-first order with no rank comparison, and use all six relative permutations of C. The common d-star is a unit star. For each orientation, normal finds its exact canonical oriented single-star ID and its active-slot bijection, verifying that each used orientation has a unique such bijection. Its canonical class and the placements of e and w must agree between sides, with a symbol for inactivity. A further key is the multiset of edges of the ew graph, using the canonical coordinates for active slots, a distinguished symbol for d, and a common symbol for as-yet-unmatched inactive slots. All equal-key records are compared, not just one. Try every bijection of the remaining inactive slots, and require exact equality of the ew graph. The d,e and d,w common graphs were already matched by each pair search.

Let Y consist of C and the seven ordinary labels. As in the unit proof, the four d,e translates give intervals I(S),J(S) for p(S),p(S+w), S⊆Y. The second chart supplies D_w(S); keep only nonempty I(S)∩(J(S)−D_w(S)). This first tests subsets of active primary positions and then all 1,024 subsets. Thus after these checks the three tip stars fully agree wherever they overlap, and the retained intervals are necessary for all eight translates. lift reconstructs their actual positive union, excluding both artificial triangles; the double had no artificial triangle. Its size K is checked by inclusion-exclusion. For X⊆Y of size 1,2,3, cnt[X] counts these positives containing X, with four subtracted exactly on nonempty X⊆C for the three negative weights. The exact activity of each residual vertex against the tips and the total activity spent on pairs incident to tips come from their charts.

## Completing the residual ten labels

Only positive quartets remain to be chosen in Y. For each k=1,2 use 40+k−K of them, rejecting a negative residual count but **permitting zero**. For pair ab⊆C the final signed count may be 0,1,4,5; every other pair in Y has value 0,4,5. Test inactivity and activity against the intervals for p(pair)=a−1 and the available increments. Bound the total activity by the forced and possible numbers. For a triple t use p(t)=−2+Σ_{e⊆t}a_e−T_t and the T ranges above, taking T=1 for a clean triple already having a positive occurrence. The baseline T_C range used in filters is [−2,1]. Each missing positive flips four triple parities.

The residualSolve routine is the parity-and-incidence DFS described in tri3000-PROOF.md. If h triples are open and r positives remain then h is even and at most 4r. With no open triple a nonempty addition uses at least five quartets, since each of the four triples of any one new quartet needs its own distinct companion. Lower bounds on each pair and vertex follow from open triples (each addition covers at most two about a pair or three about a vertex), and activity gives the final signed vertex count 2L−4≥8. The sums of the necessary increments cannot exceed 6r and 4r respectively. Try every legal completion of a fixed open triple when there is one; otherwise choose a pair in deficit if available and try all its completions, or try every quartet if there is no required pair. In a branch with no open triple the first chosen member of this list partitions the possible solutions, so earlier members can be blocked for subsequent siblings. Do not repeat a quartet or exceed a final upper bound. The baseline upper bound 2 on signed triple counts remains valid, even for C. Zero terminal incidence leaves therefore suffice for exclusion; all broad runs use an infinite node limit.

## Additional clean-face projection and the narrow guard

For a proposed positive quartet F⊆Y, every pair in F not lying within C is clean, hence active. Every triple in F other than C contains a clean pair and has T=1. Substitution into the p formula gives:

* If |F∩C|≤1, p(F)=0 and p(t)=0 for its four triples.
* If F∩C is a pair ab, p(F)=p(ab). For triples containing ab this same value is required; for the other two it is zero.
* If C⊂F then p(F)=p(C).

D3000-plus.js uses only these extra necessary interval checks, T_C≤0 in the lower triple estimate, and no further increase once cnt[C]=0. It is safe to substitute for the baseline on any disjoint part of the pack.

D3000-guard.js is a separate narrow check with the additional conditions that a_ij=0 for all pairs in C, T_C=−2, and at least two of the three pairs wi for i∈C are inactive. It is enough to test these last three activities in the anchored double chart itself. Here p(C)=0 and there can be no more positive containing C; the clean-face values are completely specified. These extra assumptions are **not** part of the broad exclusion.

## Optional serialization

The raw pack is an exact eleven-code-unit description: two anchored indices, zero or the unique required-slot bit, and the eight image bits. For checkpointed replay encode turns the required bit into 0 or ordinal 1…8, the bijection into its exact Lehmer rank 0…40319, and packs radices 3952,9,40320 into four base-2048 digits offset by 128; the integer is below 2^42. decodePack reverses this and exact string equality was tested. tri3-pack-1.json and tri3-pack-2.json give widths, complete comparison counts, and diagnostic FNV-1a hashes. The raw strings have hashes 44cfe7ef (47,422 left records) and e1735530 (87,761 right). Concatenate JSON.parse of the respective tri3-pack-k-j.json for j starting at zero, then decodePack. One may instead generate both raw packs directly with the standalone source, with no auxiliary data.

## D3000 complete broad ledger

Only the baseline D3000.js enters these totals. Neither the plus nor guard source, nor any interrupted or capped diagnostic, is relied upon. The scripts return ordinary JS functions on evaluation. A direct unsliced invocation is eval(mainSource)(). For the exact partitioned replay call

    eval(driverSource)(mainSource,[0,1,2,3,4,5,6,7],"D3000")

where driverSource is tri3-batch.js. One may pass any sublist of the eight indices or pass the encoded strings under the optional fourth argument's integer keys 1 and 2. The driver reproduces the actual slicing in the receipts. The diagnostic hash verifies input copying, not mathematical equality. A direct unsliced run has the same complete key-cross-product counts, though the count of nonempty left lookups need not agree because that is per right interval.

On each slice all 113,852 left placements (including order ties) are matched with all placements of the right records in the indicated interval. There are 13,187 coarse comparisons on the unit-unit alignment, 47,422 aligned records, 40,005 of which force a specific third slot. The mixed pair has 36,968 comparisons and 87,761 aligned records, 73,796 forcing the third slot. Including the six relative C orientations gives exactly 6·(8·87,761−7·73,796)=1,113,096 right lookup entries. The pair-generation times were 102,498 ms and 151,278 ms in these runs.

D3000-0.json through D3000-7.json are the full individual receipts. D3000-ledger.json lists the combined counts. Table columns i, right start, right end exclusive, right entries, key cross products, full range matches, final filter passes, recursive calls, incidence leaves, milliseconds:

    0 0 11000 143112 308928 30524 6594 629093 0 51355
    1 11000 22000 160584 214917 21928 4217 100002 0 24255
    2 22000 33000 158568 319873 35290 7211 188980 0 32751
    3 33000 44000 123456 188694 77013 27441 11608087 0 535270
    4 44000 55000 121062 206995 26428 8554 199865 0 26936
    5 55000 66000 125976 267815 67046 6354 162400 0 41404
    6 66000 77000 139122 72275 36193 5124 77024 0 21830
    7 77000 87761 141216 86548 22316 4552 437376 0 34206

The 1,666,045 equal-key comparisons leave 157,112 active-prefix fits. There are 1,249,648 residual inactive assignments, 962,940 exact third graph matches and 316,738 full translate range fits. Filtering rejects 96,818 on pair feasibility, 144,350 on total activity and 5,523 on triple ranges. The remaining 70,047 records yield 13,402,827 recursive calls (maximum 8,974 per record), of which 4,002,035 pass the initial checks and 3,887,866 branch. There are **zero** terminal incidence leaves, no cutoff and no surviving derivative. Wall-time references total 768,007 ms for the partitioned matching and residual solve, in addition to generation. Counts are visits, not symmetry orbit counts. This excludes D3000 under the broad local assumptions.

## Explicit sign, activity and narrow control checks

The coefficient used at each pair tip i and residual label j is the bit floor(Q_ij/4). In decode, every distinguished pair incidence receives the same correction −2: a unit tip has the artificial C face in that unsigned sum and therefore leaves a net −1; a double tip has no such face and leaves a net −2. This gives exactly Q_ij=4a_ij+b_ij, so the floor is a_ij. The common triangle of the **three** tips is counted with total −1−1−2=−4; no positive touching a tip can contain all three common labels, since those quartets are the marked negatives. In particular cnt[7] starts at −4, so even signed counts and the lower ternary bound allow at most the r values considered above. Every tip–tip pair itself is clean, so its activity is 1 iff its graph is nonempty. Thus the quantity act in lift is

    50 − Σ_{j∈Y}(a_dj+a_ej+a_wj) − a_de − a_ew − a_dw,

where l.x.active, r.edges.length and l.x.a & l.xz test the last three activities. This is why goal=act+k−1 counts the activity left in Y. For the common triple C, p(C)=−2+a_ab+a_ac+a_bc−T_C. In particular if all three core pair activities vanish and T_C=−2 then p(C)=0, not −1. For any residual positive F=C+x the three triples involving x have T=1, so p(F)=−3+3+Σ_C a−3−T_C+1=p(C). For F meeting C in a pair ab, its five other pairs are clean active and all four triples have T=1, giving p(F)=−3+5+a_ab−4+1=a_ab−1; the triples containing ab likewise have p=−2+2+a_ab−1=a_ab−1. The remaining cases give zero by direct substitution.

As an independent narrowing check only, the guarded source on the entire unsliced input yields D3000-guard-0.json: 123,396 right entries, 18,470 range fits, 7,564 final filter passes, 3,348,108 recursive calls, maximum 7,834, and zero leaves (215,860 ms). The broad proof does not use this control.