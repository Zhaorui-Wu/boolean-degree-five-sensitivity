# A two-private unit quartet with two further unit or double quartets

Local setup exactly as in twoU-PROOF.md through the normalization identities, except that q_Q=−1, q_G=−m, q_H=−n with m,n∈{1,2}. The quartets Q,G,H are distinct; require |Q \ (G∪H)|=2 and |G∪H|≤6. The exchanged names G,H have no prior order; their magnitudes are recovered at the terminal. This condition does NOT cover union size 7. The verification uses the same generator, pack and surface rules as the twoU proof, with the modified representation, scope and checks below. The refreshed anchor argument is given separately in twoU-anchor-verification.md.

## Signs and exact counts

For a mixed negative quartet, the unsigned representation used for parity is 1 on a −1 quartet and 0 on a −2 quartet. Every positive quartet is represented by 1. To recover the signed coefficient one subtracts 2 on each of G,H and on Q, regardless of its magnitude. In particular the number of unsigned quartets is always 42+k_o, even though the number of actual positives is 37+k_o+m+n and ranges up to 43. After the private peels and any ordinary peels, known counts actual positives meeting removed labels. Since Q is the only known negative and has unsigned value 1, the residual unsigned count is exactly 41+k_o−known. Thus K=43−known is still an upper bound on the number represented, but the old requirement K≥2 is replaced by K≥0. The ordinary pivot and projected single-link positive count bound is now 43−known. For untouched degree L this gives 2L−4≤43−known, hence L≤floor((47−known)/2).

For a pair, let r be the number of G,H containing it, counted **without multiplicity**. Its complete unsigned graph has 4A+B+2(r+prior) edges, with prior=1 precisely on xy. It is still simple and even. Unknown represented edges need not number at least r since double quartets are omitted. The test s≥r in query is dropped. All other pair, vertex and aggregate checks of twoU-PROOF.md still apply with r counting marks rather than total magnitude. In particular ∑r=12 over pairs and the mark-incidence sum over vertices is 8. The formula for remaining unsigned incidence through i is unchanged because every marked correction equals two. The odd-triple bounds concern represented quartets, so are unchanged too. Deltas for ordinary pivots involve only positives.

## Root orientation, ordinary peels and single-link projection

The exact private-pair pack from twoU still covers the root: neither d nor e can lie in G,H, and all ordinary projections involve only vertices with no negative. As in the U0111 orientation argument, we may swap x,y to choose the lexicographically lesser sorted pair of oriented catalog indices (allowing ties). This is a simultaneous relabeling of the unknown G,H and their magnitudes, not a second symmetry assumption on a fixed colored placement. There is no ranking or low-score restriction on the remaining private roles. The active and hard partitions use the same D as before.

For the extra hard check geoFree, consider every unordered pair G,H covering need and having union size 5 or 6. Require the per-pair mark counts in the allowed individual ranges. A residual exterior vertex i in their symmetric difference is in just one negative; its distinguished triple is the other three vertices of that quartet. If i has known contacts, project a full one-negative link as in twoU-PROOF.md, now allowing either magnitude independently. singleCatalog is a deduplication of the raw oneWing(mag) catalog by identical triangle lists after relabeling only nondistinguished slots. All assignments of the three distinguished slots are tried. A unit role has one artificial face on the distinguished triple; a double role has none. In both cases subtract exactly two on the distinguished triple and its nonempty subsets to obtain the signed incidence array in prepareSingle. The assigned removed neighbors always lie outside the distinguished triple. The remaining positive count equals faces.length−(mag mod 2)−d, where d is the number of faces touching these removed neighbors. Each projected check is only necessary; mixing magnitudes across independent projections cannot exclude a true solution.

## Terminal

At six labels reconstruct an unsigned set S by parity exactly as before. Require k_o=known+|S|−41 in {1,2}. Try **every** unordered pair of distinct quartets g,h within the residual six labels whose union contains need, whether or not g,h belong to S. The signed coefficient of a residual quartet F is

    1[F∈S]−2·1[F∈{g,h}].

Thus choosing a member of S gives a unit negative and a nonmember a double negative. Signed incident counts through each g,h subset are obtained by subtracting two, and the same exact margin and ternary p checks apply.

## Venn nomenclature

U indicates three unit weights, D one double and two units, M two doubles and one unit. The first digit is the common intersection after deleting the marked coordinate. For U the next three digits are the sorted pair-only region sizes. For D or M the next two digits are the sorted pair-only sizes incident to the unique double or unique unit respectively, and the last digit is the opposite pair-only size. The target list is:

    U0022 U0112 U0113 U1011 U1012 U2000 U2001
    D0220 D0022 D0121 D0131 D1110 D1011 D1120 D1021 D2000 D2010
    M0022 M0112 M0113 M1011 M1012 M2000 M2001

Indeed writing t for the common size, a≤b for the pair-only sizes incident to the chosen unit Q, c for the opposite, one has t+a+b=2, 2≤t+c≤3, t+b+c≤4. These are exactly the seven uncolored alternatives listed in twoU-PROOF.md. Either future quartet may be the unique double, or both or neither are double.

## Extra checks for D=4,5

The source mixU-hard-v3.js implements two further necessary checks beyond the hard-v2 source. These tests are not needed for any active root or D≤3.

When all R labels outside need are dormant, before a free choice, geoFree still enumerates each possible G,H having union U. For each actually possible geometry, the number of ordinary labels is exactly r=|m|−|U|≥1 and the number of dormant special labels is R−r. For each pair inside need, the exact number of G,H covering it is now known. Ask query again with just this number, never using that any other pair has to be simultaneously feasible. If the new options force activity, count the pair; denote the resulting number of forced active internal pairs by A. Let L be the least degree among the ordinary dormant labels. Dormant labels have no active removed neighbors. The same degree sum as in the twoU proof gives

    rL + 6(R−r) − binom(R,2) + A ≤ base+1.

Each feasible choice therefore yields an upper bound on L. Keep the **maximum** over possible choices and the previous bound, taking the smaller of these two bounds. An early return when an individual choice permits the old upper bound is harmless. If no possible choice remains, or if every choice has L<6, reject. The feasibility checks do not fix a particular geometry for descendants.

Following a free pivot, when the remaining forced set has the full allowed size six and the residual contains at least nine labels, require a possible pair G,H with union **exactly** need. quickSlots requires the same contact count, known face count and multiset signature of nonzero K rows for each contacted exterior label exclusively in one future negative. A label with no signature bucket must not be exclusive. It tests the distinguished K triple, enough residual positions, and the upper bound of 43 positives. Only pair multiplicities inside need are checked; all other pairs are left relaxed. Then, after updating the residual intervals fully, geoPrivate tries all choices again and requires a compatible one-link projection. As some positions outside need can now be contacted, it uses the **partial** projection of U0111-PROOF.md: restore every distinguished position and every other position of nonzero signature in all possible ways, checking exact E rows and differences on every subset assigned so far. If those exhaust all positions all used slots must have been assigned; otherwise leave every remaining zero-signature position relaxed. No dormant permutation assumption is made for this partial test. The lookup is prepared before every first free peel by geoFree and contains both unit and double templates. No negative-role ranks are used.

# Mixed Q unit, |G∪H|≤6: completed finite ledger

See mixU-PROOF.md for precise assumptions and twoU-anchor-verification.md for the refreshed minimum-key rule. Evaluate each standalone source as a script to obtain its API. FNV fingerprints are 32-bit FNV-1a on UTF-16 code units and are diagnostic only.

* The generator is identical to twoU-base.js. As detailed in twoU-PROOF.md, its makePack() yields 229,992 four-code-unit records (FNV dbd5c6d5), with no cutoff. The same pack is reused directly, before the x/y orientation filter. D is the number of initially dormant exterior slots. Its histogram is [217281,6955,4331,1238,176,11] for D=0…5. The ordinary surface checks are likewise unchanged.
* A = eval(mixU-base.js), FNV 8654ca50. For i=0,…,22 take P=pack.slice(40000*i,40000*(i+1)) and N=P.length/4. Chunk size is 2500 records for i=0,1,3 and 10,000 otherwise. For consecutive [j,end) call A.solve(P,j,end,0,1). The class a in the ledger covers D=0,1 only, with other records skipped before orientation. A serialized P is JSON.parse(contents of twoU-aPack-i.json).
* B = eval(mixU-hard-v2.js), FNV b94d0ec4; C = eval(mixU-hard-v3.js), FNV b7f4b68b. Let packs=A.separate(pack).packs, also available as exact strings at integer keys in JSON.parse(twoU-hard-packs.json). For D=2,3 use B, with consecutive chunks of sizes 250,100 respectively. These executions used the identical-on-D≤3 initial hard source; the anchor proof gives line-for-line equality of all tested decisions. For D=4,5 use C, with chunks of sizes 10,1. For each [j,end) call the stated solver's solve(packs[D],j,end,D,D). All final chunks shortened as necessary.
* mixU-ledger.json gives full boundaries and count rows under keys first, end, tried, dropped, nodes, splits, term, empty, parts, supports, signs, margin, leaves, elapsed. The solver times are milliseconds; compare exact counts, not elapsed times. Individual receipts are mixU-active-i-j.json for group a, mixU-hard-D-j.json for D=2,3 and mixU-hard-v3-D-j.json for D=4,5. No partial run or capped trial enters the table. Each input record is handled exactly once by its dormant count and the orientation filter leaves all ties.

Columns: group, chunks, tried, dropped, nodes, splits, term, empty, parts, supports, signs, margin, leaves, elapsed.

    a 32 128733 95503 4350075 288440 0 464402 0 0 0 0 0 908314
    2 18 2237 2094 283854 39856 0 58304 0 0 0 0 0 71824
    3 13 647 591 74066 10519 53 18097 1696 182 8990 0 0 30306
    4 18 93 83 103140 1200 300 2124 9600 585 28575 0 0 56228
    5 11 6 5 2242883 17908 33 12312 1056 238 11010 0 0 466286

Total 229,992 records. 98,276 are discarded by orientation. 131,716 records searched; 7,054,018 nodes; 386 terminals; 12,352 parity masks; 1,005 support trials; 48,575 sign choices; zero passing margins and thus zero leaves. Recorded solver time 1,532.958 s, excluding pair generation. These are actual search visits, not orbits of Boolean functions. The result excludes the stated 24 colored signatures with a two-private unit and opposite union ≤6, independently of Dfull, U0111, the global colored inventory, or any conditional pilot.