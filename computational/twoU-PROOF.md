# Three unit defects at a marked coordinate, with a two-private first block

## Claim and independent scope

This is a local necessary-condition test. Assume f is Boolean on fourteen bits with f(∅)=0 and f=1 on singletons and pairs, self-dual and of real degree at most five. Write 16(1−2f)=Σ k_S χ_S, χ_S(X)=(−1)^{|S∩X|}. At one marked coordinate o assume k_o∈{1,2}, all cubic coefficients through o in {0,−1}, all nonnegative quintic coefficients through o in {0,1}, and exactly three negative quintic coefficients through o, each −1. Delete o from these three supports to obtain quartets Q,G,H. The test concerns

    |Q \ (G∪H)| = 2,       |G∪H| ≤ 6.

In particular the two remaining elements of Q must both lie in G∪H. “Private” here only refers to these three quartets through o. This is not an assumption that no other global negative quintics exist; none of their coefficients are read.

Write a Venn type as txyz: t common labels, x≤y≤z the three pair-only region sizes, without o. For Q as above, consider its two pair-only sizes r≤s and the opposite pair-only size w. Then t+r+s=2, t+w≥2 and t+s+w≤4; any pairwise intersection of distinct quartets is at most 3. Consequently:
* t=0: (r,s)=(0,2) with w=2, or (1,1) with w=2 or 3.
* t=1: (r,s)=(0,1) with w=1 or 2.
* t=2: (r,s)=(0,0) with w=0 or 1.

These are exactly 0022, 0112, 0113, 1011, 1012, 2000, 2001. The type 0111, with |G∪H|=7, is **not** covered. The test does not in itself address larger magnitudes or a defective cubic.

## Normalization and private pair

Set p=Δ_o f on the other thirteen labels. For i,j distinct put a_ij=f(oij), b_ij=−k_{oij}, q_S=k_{o+S} for |S|=4, Q_X=Σ_{S⊇X}q_S, T_t=Q_t/2 for |t|=3, L_i=Σ_j a_ij. Comparison of the two expansions

    16p = k_o − Σ b_ij χ_ij + Σ q_S χ_S,
    p(X) = 1−|X|+Σ_{ij⊆X} a_ij−Σ_{t⊆X} T_t+Σ_{S⊆X}q_S

gives

    |p|≤1, T_t integer,   Q_ij=4a_ij+b_ij,   Q_i=8+Σ_j b_ij=2L_i−4,
    Σ a=49+k_o,  Σ b=20+2k_o,  Σ q=36+k_o.

Indeed multilinear coefficients are integers by inclusion-exclusion on the integer-valued p; summing the pair identity over j gives 3Q_i=4L_i+Σ_j b_ij; summing all equations and evaluating p(∅) gives the totals. There are 39+k_o positive quartets. A pair in no negative quartet is clean. Its simple graph of all two-label extensions to a positive quartet is even by triple parity, has 0,1,4 or 5 edges, and hence must be empty, C4 or C5. At a vertex belonging to no negative (ordinary), the positive triples in its link are a surface on L_i active labels, 6≤L_i≤12, every edge used twice, every vertex link C4 or C5, with 2L_i−4 faces. This follows directly from the clean-pair property; the number of degree-five vertices is 2L_i−12.

Name the private labels d,e so Q={x,y,d,e}. The common ground remaining after removing d,e is W with x=bit 1, y=bit 2, and nine exterior slots EX=2044. The two private labels are incident to Q alone. The single-link generator pair1 and orientedCatalog, the pair alignment pairSearch, and surfaces and checkSurfaces use exactly the private-wing arguments in overlap3-PROOF.md, sections “Enumerating a single wing link”, “Aligning the two links on one side”, and “Ordinary-vertex projection during alignment”. Here both links have magnitude one. For clarity:

* The unsigned link includes a fictitious distinguished triangle representing Q; subtracting two copies restores its signed value −1. The three distinguished degrees are 3,6,7 (unsigned degree two is impossible in a simple even graph). Other used degrees are 4 or 5. The sum of the signed faces is 2L−4; enumerate by completing open edges, introducing unused exterior labels in order, restoring all six permutations of distinguished labels, and rejecting any partial full-link difference outside [−2,2]. Only identical canonical face lists are merged.
* The common graph of quartets through d and e, including Q once unsigned, must agree under a bijection fixing x,y. Swap d,e to order the catalog indices. Exterior labels unused on one side are interchangeable there before G,H are selected; the increasing-image and first-available-target rules implement this. Write D_d(A)=p(A+d)−p(A), D_e analogously and H(A)=Δ_dΔ_e p(A). At every assignment prefix require the four translates 0,D_d,D_e,D_d+D_e+H added to a possible p(A) to lie in [−1,1]. The bounds for A=∅, singletons, pairs are respectively 1,0,[−1,0]. For the eventual search the seed intervals intersect the four translates, setting the empty/singleton values exactly; allowing the wider pair upper endpoint until a later check is harmless.
* For each exterior label z touching both private links, if z is ordinary then d,e in its link obey the surface adjacency/common-neighbor restrictions exhaustively checked by checkSurfaces (counts [1,2,4,2,1,0,2] for 6 through 12 active labels). compatible uses the verified partial-assignment test of overlap3-PROOF.md, but here any failure forces z into G∪H, not immediately a contradiction. At most four exterior slots can be forced, since x,y already lie in this union.
* In makePack, take any pair Z with at least one exterior slot and some positive extension meeting d or e. If Z is clean its graph is a C4 or C5, so p(Z)=0. Thus D_d,D_e,D_d+D_e+H at Z must each be in [−1,1]. Also when d,e both have a known neighbor other than each other, they are adjacent in this cycle exactly if they have no common neighbor. These full neighbor lists are known from the two links. Failure forces Z dirty. A dirty pair meeting an exterior slot lies entirely within G∪H. Distinct forced exterior slots are again limited to four.
* A packed alignment contains both catalog indices in base 199, nine forced flags, and the ordinary Lehmer rank of the exterior permutation among 9!. Its nonnegative integer is <199²·512·9!<2^43, represented by four base-2048 digits offset by 128. No hash is used for equality or branching. The extra residual search decodes the exact bijection, including the unforced positions.

## Residual state and cheap necessary inequalities

Keep a residual set m⊆W after removing d,e and optionally further **ordinary** exterior labels. G,H are still entirely inside m. need⊆m denotes labels forced to lie in G∪H, initially x,y and the forced exterior labels. If |need|>6 reject. K=43−known, where known is the number of positive quartets touching a removed label, is an upper bound on the remaining unsigned quartet count (two are negative). Reject K<2. For nonempty X⊆m of size ≤3, c[X] is the signed incidence of known quartets through X, including Q with sign −1. For i∈m, a[i] counts its active pairs with removed labels. base=50 minus the number of active pairs already settled; the remaining activity count is base+k_o−1. Store closed integer intervals [lo[S],hi[S]] for p(S), S⊆m. At the seed de-duplicate the d,e overlap; when the unsigned private link sizes are f_d,f_e and Q_de is their signed joint count, known=f_d+f_e−3−Q_de. Initialize c by signed inclusion-exclusion.

Each odd c[t] at a residual triple t must be toggled by an unresolved quartet; at most 4K such triples. If c[t]>2, all its labels must be in G∪H: otherwise an ordinary exterior member gives a clean pair through which at most two positives could contain this triple. For each pair Z⊆m define

    prior = 1 if Z={x,y}, else 0,
    h = c[Z]+2 prior,     d = (#odd c[t] through Z)/2.

Here h is the known unsigned edge count in the extension graph for Z. Its odd-degree vertices are precisely the d·2 residual vertices counted (a removed vertex already has all incidences settled), so this is an integer. Try n∈{0,1,2} future negatives containing Z, only n=0 if Z meets a label outside a fully forced six-set. Try both bits A=a_Z,B=b_Z, requiring A−1 in the current p(Z) interval. The final unsigned graph has u=4A+B+2(n+prior) edges, of which s=u−h remain. It must be a simple even graph, hence u is neither 1 nor 2; s≥n,d and s≤K. If d=0, both known and remaining graphs are even, so s cannot be 1 or 2 and h,s cannot both be positive when u≤5. query records minimum and maximum quantities over all allowed rows. The exact cache key uses h,d,lo,min(0,hi),min(11,K),prior and allowed n flags; h≤11, d≤5, lo∈{−1,0} whenever a row is possible, and u≤11. No other input matters.

The per-pair ranges have the following aggregate checks in bound:
1. Residual activity must fit [base,base+1] and the residual pair count. Sum n over all pairs is exactly 12, sum s at most 6K. Any forced n>0 adds both endpoints to need.
2. At each residual label i, summing over pairs ij within m,
       Σ(B−2A)=6a[i]−12−3c[i]+Σ c[ij] = t_i.
   In fact Σ(Q_ij−c[ij])=3(Q_i−c[i]) and Q_i=2(a[i]+Σ A)−4. Compare the target to the sum of pair ranges for B−2A. The number of residual active neighbors l_i satisfies l_i≥6−a[i] and 0≤t_i+2l_i≤|m|−1. Intersect these with the individual pair activity bounds to give [L,H]. Sum l_i is twice the residual activity.
3. Residual negative incidence r_i sums to 8. It is between zero and two, at least one on need and zero outside a forced six-set. Σ n over incident residual pairs equals 3r_i, giving further bounds via ceil/floor. Remaining unsigned incidence u_i=2(l_i+a[i])−4−c[i]+2r_i is at most K and at least ceil(Σ min(s)/3) over incident pairs. Use L to bound r_i above and u_i below; round the lower bound for u_i to parity c[i]. Sum u_i is at most 4K. None of these tests assumes compatibility of independent pair choices.

## Ordinary peeling

If |m|>6 there is an ordinary label in m\\need. Select an exterior v there having positive a[v] if one exists; priority only affects speed. Try all links with v ordinary, and if |need|<6 also recurse without peeling and add v to need. A genuine solution therefore follows some branch. If no such contacted v exists, all labels in m\\need have zero known active contacts. For such a label w every pair wj with j removed is clean, because Q touches W only at x,y and G,H are still in m. A positive known quartet through w would then force a contact, so c[X]=0 for X containing w. Also these w labels have identical zero cross-terms with removed coordinates, so the intervals and all settled data are invariant under permuting them. This last fact can also be seen directly: the difference p(S+R)−p(S) for any removed subset R is independent of every w. The initial restrictions by cardinality and the empty/singleton conditions preserve the same symmetry. We may choose any one of them to be ordinary by permutation and need not branch on forcing this one special.

For an ordinary active pivot v, canon orders the slots of m−v in an arbitrary reproducible order. When a[v]=1 the known faces in its link all use the unique active removed neighbor, so their opposite edges are exactly one C4 or C5, and canon can order these by walking the cycle. It retains the full ordered data a[v], c[v], N=|m−v|, D_j=c[v,j], E_ij=c[v,i,j], as an exact string key to reuse local completions. Values exceeding five for D or two for E are impossible at an ordinary pivot. The order itself is not a structural test; b maps every subset of the local slots back to actual labels.

makeLC lists candidate additional positive faces through v as follows:
* D marks known degrees and E known edge counts on residual labels of this surface. An active label is one with D>0. While there is a singly used edge, complete one such edge by trying all residual labels as third vertex, using a distinct triangle with no projected edge count exceeding 2 or vertex degree exceeding 5. The choice of open edge is heuristic only. Each label with h singly used incident edges needs at least h/2 additional faces. A used vertex with no open residual edge is closed: all edges to removed labels are settled, so its partial link is an even nonempty subgraph of a C4 or C5 and cannot be extended. The code requires its degree at least 4. Total remaining faces are bounded above by 2(a[v]+N)−4−c[v] minus already added faces. Degree deficits must fit.
* With no open edge, all current labels are closed; test the final count 2L_v−4 and 6≤L_v≤12. Any additional component must start on fresh labels and needs at least six vertices and eight faces. Choose any possible smallest triangle of such a component as its representative start and complete it using no smaller triangle. This covers even the disconnected possibility. Only equal full added triangle sets are coalesced.
* If the ordinary pivot is untouched, freeLinks instead uses surfaces(n) for each feasible total active degree n and restores every assignment to m−v of the n active and N−n inactive slots, checking the required differences as prefixes become available. The other untouched labels in m\\need are interchangeable, so assigned type numbers for these slots may be sorted. Intermediate prefix failures are failures of already settled differences and cannot be repaired. Equal fully assigned signed triangles produce identical links.

For any such completion, let A denote its new active neighbors in m−v, E its final nonzero residual edges, F its set of added faces (quartets through v after adjoining v). For all S⊆m−v the required difference is

    D_v(S)=−1+|A∩S|−#{e∈E:e⊆S}+#{t∈F:t⊆S}.

Thus D_v must lie in [−2,2] and in [lo[S+v]−hi[S],hi[S+v]−lo[S]]. Both tests are exact. A clean pair with a known incident positive must be active, as must a pair with p≥0; p<0 forces inactivity. Restrict |F|≤41−known. Also if o' is the number of odd c[t] on m−v and j of the added triples are among these odd ones, after peeling there will be o'+|F|−2j odd triples. This must be at most 4(K−|F|), so 5|F|−2j≤4K−o'. The inexpensive preliminary check 3|F|≤4K−o' follows from j≤|F|.

To peel v, increment known by |F|, decrement base by |A|, add one known active contact at each j∈A and add one to c[X] for every nonempty X contained in an added face. Set

    lo'[S]=max(lo[S],lo[S+v]−D_v(S)),  hi'[S]=min(hi[S],hi[S+v]−D_v(S)).

Only pair intervals are needed by bound, so other interval updates are delayed until this check is passed. A depth-indexed buffer is reused only after the child branch is done.

## The six-slot terminal

On |m|=6 the unknown unsigned quartet support S consists of exactly two negatives G,H and all remaining positives. Choose a pivot v and try every subset of the five quartets not containing v (32 masks). For each triple t not containing v the choice of the quartet t+v is then forced by the required even parity; reject any leftover odd triple. There is no ambiguity from signs since all magnitudes are one. Require k_o=known+|S|−41∈{1,2}. Try every unordered pair G,H∈S whose union contains need; having at most six labels, it automatically satisfies |G∪H|≤6. Subtract two from each unsigned incidence through either selected negative to recover the signed counts. Check Q_ij∈{0,1,4,5}, recover a_ij, check the remaining activity total and each Q_i=2L_i−4. Finally evaluate the polynomial for p on all subsets of m and check the residual intervals. A genuine witness necessarily survives this test. A surviving leaf would not by itself prove a global Boolean witness.

No result from this checker is obtained from floating-point relaxation, approximate lookup, or an interrupted branch. Masks have at most 13 relevant bits. All packed integers are below 2^53; the arithmetic using halves on incidences is integral where required, and ceil/floor divisions use small integers. Auxiliary one-wing routines have an explicit iteration-limit option that defaults to infinity; the top-level makePack call is made without a matched-record cap.

## Additional exact filters in twoU-hard.js

The hard-slice source contains the same pair generator, state, inequalities, ordinary peeling and terminal code as the base source, with the following extra necessary tests.

**Active cost increments.** For each pair, let z,w be the least remaining unsigned edge count s under A=0,1 respectively (12 means impossible; s≤11 whenever feasible). Start from Σ min(z,w). After counting the pairs forced active, at least base minus that count among the optional pairs must be activated. Add that many smallest increments max(0,w−z) from optional pairs, clamping the number requested below by zero. This still lower-bounds Σs=6 times the actual number of residual unsigned quartets. Negative increments are not needed because the baseline already gives each pair its cheaper option.

**Dormant slots and pivot ordering.** Any labels outside need with a[i]=0 are called dormant. They have no incident known quartet and are interchangeable, by the symmetry argument in ordinary peeling above. In candidates, quotient restricts the pivot's new positive triples to ones which cannot be lexicographically improved by any transposition of such labels, in the local mask numbering. Comparing the least old-only versus new-only triple compares the sorted lists exactly. A genuine completion can be permuted to a globally minimal list under this group and passes every test. These comparisons are made only inside the residual subproblem, not to assert that independent global orbits have been counted exactly.

When all R=|m minus need| such labels are dormant, at least r=|m|−6≥1 are ordinary. Choose as the free pivot an ordinary one minimizing the ordered pair (final active degree L, activity mask to the current need set), using integer mask order. This is valid by the same permutation symmetry. Every later ordinary peel is from this original pool, and these anchor labels are never peeled. Thus its degree/mask key 2048·L+mask cannot be smaller (rkey). Once six labels are forced special, the rest are certainly ordinary and may already use this minimum degree in bound. Let amin be the number of pairs wholly within the current need set already found forced active when inspected (possibly undercounted as need grows). The dormant labels have no active pairs to removed labels. Summing their active counts gives at least rL+6(R−r), with at most binom(R,2) doubles and no overlap with amin. Hence

    rL+6(R−r)−binom(R,2)+amin ≤ base+1,

which gives maxL in freeLinks. The min-degree/mask choice is made before sorting the remaining interchangeable slot images. In particular the second key only concerns active contacts to the fixed anchor, not the sorted order of untouched peers.

**Projected single-negative links.** Before freeLinks, geoFree checks whether any two quartets G,H remain possible. It tries each union U of size 5 or 6 in m containing need and each unordered pair G,H with that union. For each pair Z of residual labels, the number of G,H containing Z must occur in its query table (allowN). This does not assume different Z can be compatible simultaneously. Now let z be an exterior member of G symmetric difference H. It is not in Q, so it belongs to just one negative, say z+T. If a[z]=0 no further check is imposed at z. Otherwise its full signed link must occur in the original oneWing(1) catalog. All three distinguished labels T are still in m and all a[z] active removed neighbors are ordinary exterior slots of that catalog (ordinary here means outside the three distinguished slots *in z's link*).

prepareSingle takes every catalog and every subset U0 of its used exterior slots with 1≤|U0|≤7. This includes the true set of active removed neighbors, since at most seven of thirteen labels are removed before a six-slot terminal. Ignoring the fictitious triangle, which is disjoint from U0, the number d of faces meeting U0 must equal c[z]. For each slot j remaining in the catalog let D_j be the number of these known faces containing j, and E_ij the number containing i,j. These must match c[z,j] and c[z,i,j]. A lookup signature K_j combines D_j with the histogram of nonzero E_ij in that row. It adds 2^28 per face counted by D_j and 2^(4h−4) per entry equal to h>0. The actual matching side uses the same deterministic encoding. Equal data give equal signatures; a collision could at most admit an extra row. The overall multiset of nonzero K_j, and the three K_j on T including zeros, must match. Zero signatures are allowed for unused slots.

sing tries every assignment of T to the three distinguished slots and of other labels of need to remaining used exterior slots or to unused positions. It verifies K_j and exact E_ij as they are assigned; the residual catalog must fit the residual labels, and its remaining positive count cannot exceed 41−known. The slots left to restore are all dormant labels outside need and T. They have zero known data at z. All such positions are interchangeable for this *single projection* because lo/hi and c are invariant, T is fixed, and nothing about the second negative is required in this local match. Assign the remaining used slots to these positions in the order available, padding unused ones with zeros. This is not an assumption that they can be relabeled independently in the global problem; the test asks only whether this one star could occur.

For each catalog D_z on arbitrary subsets is computed by summing the signed faces into all contained subsets, then replacing singleton counts by floor(Q_zj/4)=a_zj, pair counts by −Q_zij/2, and the constant by −1, followed by subset summation. The artificial triangle has signed value −1. Evaluate the difference on all already assigned subsets and require the same lo/hi difference bounds as for ordinary pivots. The value on such a subset is independent of the unassigned labels. If either the exact E or the difference check fails for every assignment, this proposed single-negative role is impossible. geoFree rejects only if every pair G,H fails at least one necessary check. It does not fix an arbitrary surviving G,H for later search.


# Seven all-unit two-private types: completed finite ledger

Sources: twoU-base.js (FNV-1a f7bc4f79), twoU-hard.js (f2bc9a6d), twoU-PROOF.md. Run each source by evaluating its text with eval; use no additional solver or library. The hashes use the supplied fnv function on UTF-16 code units and are diagnostic, never used to prune.

1. Let B=eval(baseSource), H=eval(hardSource). B.checkSurfaces() returns [1,2,4,2,1,0,2]. Let {pack,report}=B.makePack(). The 104 raw single links give 199 oriented links. Out of 5298 record comparisons, 231348 aligned records survived the initial projection, then 229992 remained after the clean pair test. No cutoff. The 919968-unit pack has FNV dbd5c6d5. Generated in 164.830 s in one observed replay, with byte-equivalent fingerprint also obtained on regeneration. B.separate(pack).report is recorded in twoU-manifest.json. Either source has the identical generator and separation routine.
2. D counts exterior slots unused on both private sides. D=0,1 are the active slices. For i=0,…,22 call B.solve(pack,10000*i,Math.min(229992,10000*(i+1)),0,1); i≥9 used the corresponding exact serialized substring with local indices translated back. The reported times are per-slice milliseconds; warmup and concurrency vary. Alternate startup replays and interrupted calls do not enter the sum. The active table columns are i, first, end exclusive, records actually tested, milliseconds, DFS nodes, terminal states, final leaves. Detailed receipts: twoU-active-i.json.
3. Let S=B.separate(pack).packs. For D=2,3,4,5 use the corresponding chunk k=250,100,20,11. For j=0,k,2k,… <N=S[D].length/4 call H.solve(S[D],j,Math.min(j+k,N)). Detailed per-chunk receipts and times: twoU-hard.json under D.rows. The hard table columns are D, chunk, records, aggregate ms, nodes, terminals, leaves.
4. All rows together: 229992 records, 8782937 DFS nodes. D=0,1 cover 224236 with no terminal. D=2,…,5 cover the other 5756 and give 22 terminals, 704 parity subsets, 62 unsigned supports, 182 candidate sign assignments, zero surviving margins and therefore zero full leaves. Sum of solver times 1848.560 s excluding generation. This excludes precisely 0022,0112,0113,1011,1012,2000,2001 within the stated local hypotheses, not 0111 or unrestricted branches.

Active table:
```
0 0 10000 9176 265411 1340225 0 0
1 10000 20000 10000 170374 967487 0 0
2 20000 30000 9820 83074 430032 0 0
3 30000 40000 10000 177299 971420 0 0
4 40000 50000 9802 58575 258389 0 0
5 50000 60000 10000 48844 213878 0 0
6 60000 70000 10000 38205 160382 0 0
7 70000 80000 9798 38955 164229 0 0
8 80000 90000 10000 54593 243610 0 0
9 90000 100000 10000 40426 170685 0 0
10 100000 110000 10000 27640 101725 0 0
11 110000 120000 9723 81139 370443 0 0
12 120000 130000 9876 86133 412769 0 0
13 130000 140000 10000 46510 217805 0 0
14 140000 150000 9840 39358 181761 0 0
15 150000 160000 10000 27468 106710 0 0
16 160000 170000 9924 37302 159504 0 0
17 170000 180000 9803 40838 180973 0 0
18 180000 190000 9916 51641 245123 0 0
19 190000 200000 10000 34363 145752 0 0
20 200000 210000 9880 52329 243094 0 0
21 210000 220000 9848 30490 130985 0 0
22 220000 229992 6830 57618 267252 0 0
```

Hard table:
```
2 250 4331 121877 518639 0 0
3 100 1238 32467 104384 4 0
4 20 176 95071 348665 18 0
5 11 11 10560 127016 0 0
```
