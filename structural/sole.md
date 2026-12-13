# Three uncharged leaves, exactly one active edge

Theorem. In the normalized all-pair-true case take one of the five inventories listed below. Choose a label a with ordinary s_a∈{1,2}, ordinary cubics and no positive or negative doubled quintic through it. Suppose exactly n₋=4 or 5 negative quintics contain a; of these at least 1 unordered pair when n₋=4, or at least 3 unordered pairs when n₋=5, meet in four labels. Assume a has at least three uncharged partners. Then some three uncharged partners of a are mutually active (for every pair x,y of these three, f(axy)=1).

A pair is uncharged if every cubic through it has coefficient 0 or −1 and every quintic through it has coefficient 0 or +1. The sole exceptional coefficient if any must avoid a. Inventories are: U14 (14 negative units, no exception); S (13 negative units and one singleton 0 or 3); B (13 negative units and one cubic +1 or −2); P (13 negative units and one quintic +2); H11 (11 negative units and one quintic −2). All other singleton, cubic, quintic entries are ordinary. All applications require the preceding selection hypotheses: see pure14-core.md for U14 and S and pure13-B.md for B. The result here does **not** provide the selection argument in P or H11.

Proof by contradiction: assume no mutually active triple among **all** uncharged partners of a. The separate two-active theorem (parent triplestar two-edge checker for ordinary s,t,q positives and at most five unit negatives through a) rules out exactly two active edges at any three partners. All inactive would give p(bcd)=−2 directly, since each D only sees inactive vertices among the other two. Hence the activity graph is a union of at most two cliques (a connected noncomplete graph contains an induced path on three vertices), each of order at most two. Some partners b,c,d satisfy f(abc)=1, f(abd)=f(acd)=0. There is at most one further uncharged partner, and if present it is active only at d among these three. We test exactly this necessary configuration. This does not exclude an individual one-active triple at a center that also has a mutually active triple.

## Data and normalization

For z=1−2f write 16z=∑ k_J χ_J, with χ_J(X)=(−1)^|X∩J|. Nonzero coefficients can only have odd weights 1,3,5; their respective symbols s,t,q and signed totals are 16,−104,104. On coefficients containing a we have s_a∈{1,2}, t∈{−1,0}, q∈{−1,0,1}. Write
    p(X)=f(X+a)−f(X),       16p(X)=∑_{J∋a} k_J χ_{J−a}(X).
If u=s_a then ∑t_{a**}=−20−2u, ∑q_{a****}=36+u. These are the standard normalized identities. In particular p is ternary and invariant under complement on the remaining thirteen labels. Its values at weights zero, one and two are respectively 1, 0 and in {−1,0}.

The active vertices in the link of ab are i with f(abi)=1. By the clean-pair enumeration (construction -anchor.md, -triang.md, -projective.md and -icoadj), its nonzero q_{abT} are precisely +1 on the triangles T of a triangulation, and on an adjacent clean star with at least two leaves the possible active sizes m are 6,7,8,9,10, one triangulation each. Known cubics t_{abi}=4−deg(i) at active vertices, zero elsewhere. Two clean leaves of size 10 cannot coexist by construction -ten0/-ten4/-ten5. Use the same statements at c and d. The five T tables are recorded in at3(). They are the masks from -triang. The other values in at3().M are not used in this proof. The local difference when adding b is
    D_b(X) = p(X+b)−p(X)
           = −1 + #(active vertices in X) − #(surface edges in X) + #(surface triangles in X).
This follows from the ordinary coefficients of p on the b-containing terms; each edge is in exactly two triangles, so has third-order coefficient −1. Similarly define D_c,D_d. The first two do not use d, while D_d never uses b or c.

## Exact placement enumeration: sole.js

Use ten exterior labels W of masks 1 through 512, then b,c,d of masks 1024,2048,4096 respectively. Let i=m_b≤j=m_c after exchanging b,c and m=m_d. All are in [6,10], and j=m=10 is skipped as above (i=j=10 may be redundantly included). Source sole.js is self-contained; take block(i,j), then its L[h] for h from 0 up to but not including L.length and row(h,m) for m=6,…,10. For example use new Function(source+';return block')() in JS. Labels b,c,d are interchangeable before fixing the active edge; later no exchange of b,c is required for coverage. The code contains numerical candidate generators shared with construction's three-leaf method; rejection is only by integer inequalities.

For b choose the vertex c on its surface up to automorphisms, and for c choose its b vertex similarly. Routine act enumerates all automorphisms by degree, edge and triple membership while extending a partial bijection. The two marked vertices must have the same link cycle, of length k=4 or 5. Place b's triangles B in a fixed order on c and the first i−1 exterior labels, with that cycle first. For c's triangles C, try all 2k relative cycle identifications. Inject the remaining active vertices into noncycle labels in W, using unused labels after the i−1 first ones in first-appearance order. This is complete up to permutations. There are n labels occurring in B or C other than b,c, exactly the first n of W.

The table() function evaluates D via subset summation. For X⊆W put
    g(X)=(0,D_b(X),D_c(X),D_b(X)+D_c(X+b)).
Its fourth entry agrees with D_c(X)+D_b(X+c); its width cannot exceed two. Save its minimum l_X, maximum h_X, sum Σ_X and width w_X. At fixed i,j, canon identifies equivalent partial placements by b's chosen root index and the lexicographically least sorted triangle-mask string of C not containing b, under b's root stabilizer and all permutations on the n−i+1 additional active labels. Equal keys imply a genuine isomorphism because B is fixed and the remaining C triangles are completely determined by the common cycle. The number n itself is determined by i and the C support outside B. SG consists of permutations preserving both drawings, fixing the unused labels.

Now assign W labels to d vertices, exactly once per vertex, using zero for inactive. The resulting array J has ten entries which are zero or a distinct power of two in d's native labeling. All labels x with l_{x}<0 for the singleton {x} must be active at d: otherwise p({x})=0 and D_d({x})=−1 give a value below −1. In particular all the unused W labels after the first n must be active at d. For w_X=2 we must have D_d(X)=0 since adding the independent d difference gives total width w_X+|D_d(X)|. Check some of these requirements as soon as X is assigned. For d sizes 9,10 any native triple with |D|=2 must map to a W subset of width zero, including also the possible inactive d label in size 9. This is another necessary width check.

Order the n used positions first by the score in main, then all unused positions. The scoring term is at most 100000+1024·512, so the penalty 1000000 ensures this. Take a lexicographically minimal tuple on the first n positions among SG and d automorphisms. During assignment a nonzero J must be minimal in its orbit under the d stabilizer of previously assigned nonzero entries. At depth n valid() rejects if a joint SG/d transformation decreases the tuple. All remaining vertices are then placed in increasing order, using that all remaining exterior positions are interchangeable. Thus no isomorphism class can be lost. Mid counts are before valid, end counts the complete placements after the stated width checks. The inverse placement is P.

## Residual intervals

For each X⊆W not containing the last exterior label (index 9), the eight p values on X+Y, Y⊆{b,c,d}, have the form t+g(X) on the first four positions and t+g(X)+v on the next four, with v=D_d(X). The integer t=p(X) must make all eight values ternary and meet the stated low-weight and complementary low-weight constraints. In projS this means in particular
    −1−l_X−min(v,0) ≤ t ≤ 1−h_X−max(v,0).
The complementary exterior input W∖X has value t+l_X−l_{W∖X}+v: complementing reverses the four offsets and subtracts the fourth offset when taking the new origin. Impose also the known bounds at X and W∖X of weights ≤2. For weight one the additional marked pair values are already ≤0 since each clean difference there is 0 or −1; weight zero is automatic. Only necessity is used.

Let r_X be 16 times the average over Y of p(X+Y). Thus r_X=16t+4Σ_X+8v, lying in a computable progression I_X of step 16 and width 0,16 or 32, or else the placement is impossible. A three-value progression is necessarily {−16,0,16}. Its 512 coordinates also have an exact Walsh representation, with only terms whose original support contains a and avoids b,c,d. Restricting the last exterior bit to zero is injective on these frequencies by even parity. The constant coefficient is u, the 45 slots of weights 1,2 contain ordinary cubics, and the 210 slots of weights 3,4 contain ordinary quintics. Write τ for the number of known −1 cubics through a and a marked leaf, ρ for the number of known quintics +1 there. They are computed from B,C and d by counting distinct triangles and degree-five vertices (d contributes 2m−4 and 2m−12). All n₋=δ negative quintics at a lie in the residual block. Thus r has
    A=20+2u−τ    cubic minus signs,
    B=36+u−ρ+n₋  quintic plus signs,       n₋ quintic minus signs.
Parseval with u²=3u−2 gives
    ∑_X r_X²=512·(base+6u+2n₋),       base=54−τ−ρ.
The minimum/maximum squared values on the progressions and nonnegativity of A,B give the initial lo,hi screen.

## Exact one-channel test

Take any integer vector G on the 512 inputs, write Ĝ for its unnormalized Walsh transform, and set C=262144. If the placement exists then the following lower bound is nonpositive:
    ∑_X min_{r∈I_X}(C r²−G_X r)
    + min_{u,n₋} [ u Ĝ_0 + price(cubic;0,A) + price(quintic;B,n₋)
                          −512 C (base+6u+2n₋) ].                 (1)
For a block of transformed coefficients price(block;p,m) is the sum of the p smallest entries minus the sum of the m largest. Indeed inserting the actual values into this expression before minimization gives zero by the Walsh representation of r and Parseval. In minimizing it suffices to set n₋=5: each added positive is no more expensive than the next negated largest entry in the disjoint suffix, and the quadratic subtraction strictly decreases. All block sizes here accommodate that increase, and impossible u (negative counts even at 5) can be skipped.

Routine px3 constructs integer G=8(X−U) at steps 2,4,8,16,32,60, and rejects only on an exact positive value of (1). fastF is the ordinary Walsh transform grouped in triples of butterfly stages. Every witness has |X|≤10⁹ by the range check and |U|≤16C; every transformed coefficient therefore has absolute value below 4.2·10¹². All sums in (1) are integers below 2⁵³ in absolute value, even using 256 transformed entries and the absolute-sum bound on the 512 input terms. Integer rounding in the search for G carries no evidentiary role. The ledger records [h,m,mid,end,empty,energy,step2,step4,step8,step16,step32,step60,minGap,tails]. The sentinel minGap=10¹⁵ means there were no positive one-channel gaps. A blocked entry is [h,10,"blocked"]. Each tail key is a base-36 encoding of the base-11 number whose ten digits are the entries of J with 2^i replaced by i+1. Before saving a tail the separate Walsh evaluation F0.project recomputes its exact interval endpoints and base from the given mask support and compares them with projS.

## Exact nine-channel test: sole-vec.js

Append sole-vec.js to sole.js. For each survivor call vecall(i,j)(h,m,key). This tries a joint vector at S=72,chk=24 and, if any of the five integer gaps is not positive, retries with S=160,chk=80 and independently takes the maximum of the two certified bounds for each inventory. Thus different inventories may be rejected by different witnesses. Any item without a positive gap on every one of the five inventories goes to the support-tree test.

The earlier interval representation can also be obtained by computing Z(X,Y), the known marked-leaf terms of 16p, then imposing p=(r_X+Z)/16. These give A,B in F0.project. In the quotient with the last exterior bit zero, there are N=4096 inputs (X,Y). Put
    m_{XY}=8[z(X+Y)+z(X+Y+a)].
Then m_{XY}=0 unless r_X+Z(X,Y)=0. When the sum vanishes, the available m-values are ±16, with sign forced negative at total input weights 1,2 and positive at weights ≥11 by self-duality. The empty input always has p=1. The Walsh representation of m consists precisely of the terms not containing a. Parity restores the unique odd-weight frequency; odd weights 1,3,5 give positions grouped by kind in run3.

For arbitrary integer vectors G=(G^r,G^m), C=16384 and each X, minimize
    8(C r²−G^r_X r) − ∑_Y G^m_{XY} m_{XY}
over r∈I_X and the stated conditional signs. Sum over X, and add the minimum over u∈{1,2}, n₋∈{4,5} with nonnegative marked counts of
* the expression in square brackets of (1), using 8·Ĝ^r instead of Ĝ and N instead of 512;
* the following spectral price on the unmarked channels Ĝ^m.

Write n=n₋, k=3−u and b=84−2u. Ordinary singleton price is 13 ones, k of them increased by 1; ordinary cubic price is b negative units. For q the signed total is 68−u. Use only the displayed coefficients with the indicated multiplicities, zeros otherwise. In each frequency class assign the largest coefficients to the smallest transformed entries and the smallest coefficients to the largest entries. This minimizes by rearrangement. Give any exception the cheaper allowed orientation.

| Case | Singleton | Cubic | q positive | q negative |
| --- | --- | --- | --- | --- |
| U14 | ordinary | ordinary | 82−u−n units | 14−n units |
| S | 0 once and k+1 twos, rest ones; or (u=1 only) 3 once and twelve ones | ordinary | 81−u−n units | 13−n units |
| B | ordinary | −2 once with b−2 negative units, or +1 once with b+1 negative units | 81−u−n units | 13−n units |
| P | ordinary | ordinary | +2 once and 79−u−n units | 13−n units |
| H11 | ordinary | ordinary | 81−u−n units | −2 once and 11−n units |

These counts follow from total 16,−104,104 minus signed marked totals u,−20−2u,36+u. Inserting actual values makes the bound nonpositive. This is ux13.exact (the old ux3 test in sole.js is not used). The input G is rounded from a numerical search and bounded coordinatewise by 10⁹. Both transformed blocks, including the factor 8, have magnitude at most 4096·10⁹; fewer than 300 transformed entries counted with multiplicity are used. The absolute sum of input terms is below 1.4·10¹⁴, Parseval terms below 10¹¹. Thus all certificate arithmetic is exact in JS Number. The numerical selection of the witness carries no evidentiary role.

## Support-tree test: sole-tree-core.js

Append this file and call trees(i,j)(h,m,key,limit), limit 8000 when i=j=7, 2000 otherwise. Use both branches s=u=1 and 2. This part uses only the marked channels, so it excludes all five inventories at once.

Frequencies j of weight 3 or 4 in the nine exterior bits represent a four-set with ten-bit mask μ(j)=j+512·[weight odd]. Binary branches force a chosen slot in or out of the negative set. The arrays neg and forbid are disjoint. The completed set must have size n=4 or 5 and its number of pairs with intersection of size three must be at least 1 or 3, respectively. Its union must include all of W except at most one label, which may be active at d only among b,c,d. Indeed every uncovered x is another uncharged partner of a, so the initial activity-graph argument applies; the mask extra is read exactly from marked triangles.

At a node count the already chosen intersections and let miss be the uncovered mask. One may stop with this negative set only if all these conditions hold. Thus dmin=|neg| if it may stop and max(4,|neg|+1) otherwise. With four slots chosen one may forbid every further slot failing the final hit or coverage conditions. Cut if even using all still possible slots would leave an illegal uncovered mask (legality is hereditary upon removing uncovered labels), or if there are fewer than dmin nonforbidden slots or dmin>5. These cheap cuts need not be run at every node. Other than such cuts, the sole reason for closing a leaf is the strictly positive integer inequality below.

Use (1) with C=65536, |G|≤10⁹ checked and fixed u. Price the chosen negative slots exactly at minus their transformed sum. For each feasible count dmin≤n≤5 take the 36+u−ρ+n cheapest positive slots not chosen negative and the n−|neg| most expensive still eligible negative slots, subtracting the latter. They may overlap each other in this relaxation, which only lowers the bound. Minimize the resulting bound over n also satisfying n−|neg|≤number of eligible slots. This is starTree.run.test; all count ranges and the final safe-integer property are checked. The coefficient bound 512·10⁹ and the earlier input-term estimates suffice here too. A nonpositive test branches on an undecided slot (selection may use floating point). Reaching the node limit or running out of branches with an unresolved node is failure, never a certificate. The summary verifies ok, positive tested gaps and nodes=2·leaves−1 in both singleton branches.

## Runner, diagnostics, exact totals

Concatenate sole.js, sole-vec.js, sole-tree-core.js, sole-check.js in that order. For each 6≤i≤j≤10 call verifySole(i,j), returning summary s and all per-row data. Optional {lo:h0,hi:h1} processes the half-open root range; {primary:true} returns only primary and remaining tail keys. The proof does not depend on the numerical search matching bit-for-bit provided every exact gate passes. The saved aggregate is sole-final.json and individual rows are sole-i-j-a.ndjson for a=0,20,… less than L, with vec-i-j-a.ndjson and ct-i-j-a.ndjson for vector/tree tails where applicable. Labels i,j,a in these filenames stand for decimal numbers. The compact collected tails in sole-tailkeys.json record [i,j,list], whose list entries [h,m,key,g,t] use g>0 for vector gap or g<0 for minus total tree nodes, t the minimum tree gap. The latter serves as a replay index only; the tail keys themselves are regenerated by primary search. confirmTails(keys) recomputes and checks the claimed method on each such entry. A short decisive subset is confirmTails(keys,{filter:(i,j,h,m,c,g,t)=>t===1786||g===367380}); it checks [7,7,8,6,bsofn] and [7,7,9,7,btoe0] with 1992 tree nodes. Two larger tree keys in group (7,7), h=9,m=7 are 19yxq and 1nrsy.

The L values for i≤j in lexicographic order are [2,2,3,3,3,10,19,16,14,95,106,117,164,193,203], total 950; times five possible m gives 4750 rows, of which 530 skipped. The partial mid counter is 15,323,132; 4,332,072 complete placements pass the placement checks. Of those 0 have empty intervals, 625,930 fail the energy check, and [2,980,429; 558,830; 154,482; 9,801; 1,482; 315] are certified by the six px3 steps with minimum gap 112. There are 803 tails. Of these 658 pass all five exact vector tests with minimum gap 367380; the remaining 145 pass both singleton support trees with 12918 total nodes and minimum gap 1786. No unresolved branches remain.

This proves the stated implication, not exclusion of unrestricted stars containing a mutually active triple.