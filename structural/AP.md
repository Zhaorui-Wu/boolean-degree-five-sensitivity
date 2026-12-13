# Fixed positive slot at a low center, all-active 777/876/877

## Local scope

Assume a normalized (14,5) representative, with all pairs true, and fix a center label a. The only hypotheses on incident coefficients are s=s_a∈{1,2}, each t through a in {0,−1}, one exceptional +2 quintic through a, n negative unit quintics through a, and all other incident quintics 0/1. Delete a from each of these quintics, leaving a positive four-set D and n negative four-sets. Assume one of:
* n=3 with at least one pair of negative sets intersecting in three labels;
* n=4 with the graph of such intersections connected.

Assume a has three distinct uncharged partners b,c,d whose three mutual roots are active (f(abc)=f(abd)=f(acd)=1). Here uncharged means the pair through a, e.g. ab, sees only ordinary cubic and quintic coefficients. There is no requirement that bc,bd,cd are themselves uncharged. Use the same local triangulation lemmas as soleP.md and the positive-center two-active exclusion triplestar-P-center-root.md. Write m_b,m_c,m_d for the sizes of the three links through a, in decreasing order. This packet proves nonexistence for signatures 777,876,877. AP.js is also used for some of the other signatures by the computational lane.

The proof tests **only the 13-variable derivative through a**. No spectral restriction outside a is used. In particular it permits an additional singleton, cubic, positive-double or negative-double exception avoiding a; such an exception may use some or all of b,c,d. This covers the P-only alternative in H10-select.md or in the twelve-unit selectors without any off-center price substitution.

## Geometry

Take marks b,c,d of masks 1024,2048,4096 and ten exterior labels Y of masks 1 through 512. The complete mutual-root embeddings are the raw outputs of at3() and glue(E).list(...signature), with zero-based index j, in AP.js. Use the construction-lane proof -active3.md: on each triangulated link mark the other two ports up to its explicit automorphisms, match shared C4/C5 cycles in both directions in relative dihedral order (respecting the other port if present), then extend injections onto exterior labels with unused labels in first-use order. The resulting marked q and t frequencies are read by make3(E).supports. The degree of an active vertex dictates the marked t coefficient: −1 for degree 5 and 0 for degree 4. Every marked q is a positive unit triangle. These steps use the local clean-pair links, not any global outer inventory. The base in AP.js, unlike the ordinary case, includes the two extra units of square sum due to D.

Write U for the union of negative derivative four-sets. It has size at most 9 for n=3 and at most 7 for n=4, by adding a row along a three-point overlap. In the first case the last row need not be connected. The private-tip lemma of z1-two.md implies D⊂U (otherwise pair ax for x∈D∖U sees the sole +2 and no negative). A label y∈Y∖U is therefore another uncharged partner. If it is active to exactly one or two members of b,c,d, then choosing an active and an inactive one gives a two-active triple, impossible. Activity to a mark is read by participation in a marked triangle through this mark. Thus U contains the mask marks in ap().row of exterior labels with exactly one or two active contacts.

For each of 210 choices of D, put U₀=marks∪D. A choice with |U₀| above the upper bound on |U| is discarded. Each slot q with |q∪U₀| above that bound is forbidden as a negative; discard if fewer than n permissible negative slots distinct from D remain. Note that D is itself never forbidden after the first check. These are only necessary geometric restrictions. No classification of all possible global negative placements is assumed.

## Residual channel and integer inequality

The same residual r_X as in sole.md uses the 512 exterior inputs X with bit 512 omitted. For each such X consider all eight mark assignments Y′⊂{b,c,d}. The known Walsh contribution of all marked coefficients is Z_{X,Y′}, obtained by restricting bit 512 to zero and taking the unnormalized Walsh transform (known frequencies are injective under this projection by their even parity). Then
    16p(X+Y′)=r_X+Z_{X,Y′},  p=Δ_a f.
Consequently r_X is in the intersection of the ternary intervals after the marked shifts, also constrained by p(∅)=1, p(singleton)=0, p(pair)≤0, and equality under complement. For these latter checks weights ≥11 may be complemented; no such input has fewer than eight active bits outside the marks. Every feasible r_X is in the arithmetic progression of step 16 from the computed lower to upper bound. With width 32 its three values are −16,0,16: all marked shifts must then coincide, and their average is zero. Empty intersections exclude the raw placement.

The unmarked spectrum consists of s, 45 cubic slots with B=20+2s−τ copies of −1, and 210 quintic slots with coefficient +2 at D, n negative units and C=34+s−ρ+n positive units, rest zero. Here τ is the marked negative-cubic count and ρ the marked positive-unit count. This follows by subtracting known terms from ∑t_{a**}=−20−2s and ∑q_{a****}=36+s. Thus, since s²=3s−2, the squared norm of r is 512 times
    E=56−τ−ρ+6s+2n.
The nine-bit slot j represents a four-set μ(j)=j+512·[pop(j) odd] when pop(j) is 3 or 4. Similarly weights 1,2 represent pairs. Code uses u for the slot of D, not its ten-bit set.

For any integer vector g of length 512 let ĝ be its unnormalized Walsh transform, L=65536. The following expression is ≤0 if a solution exists:
* ∑_X min_{r permissible}(Lr²−g_X r) + s ĝ₀ + 2 ĝ_u −512 LE;
* minus the sum of the B largest cubic-slot multipliers;
* minus the transformed sum of any fixed negative slots;
* plus the sum of the C least quintic multipliers, excluding u and any fixed negative slots;
* minus the sum of the largest n−(#fixed negatives) eligible multipliers among the remaining nonforbidden quintic slots, again excluding u and the fixed negatives.

Indeed the actual values would give zero before minimization. A positive choice may overlap an unfixed negative in the relaxed bound, which can only lower it. In AP.js, starTree.run.test uses this exact sum; floating iteration merely proposes g. Rounding to integers with checked |g|≤10⁹ gives |ĝ|≤512·10⁹. Input terms and all spectral sums, even absolutely, are far below 2⁵³. A placement is never rejected on a failed search. It must have a strictly positive integer gap for every relevant u or be handled by a further proof.

## The last branch at 777, raw index 27, s=1,n=4

This raw geometry has five rim vertices V, masks 1,2,4,8,16, and other vertices W of masks 32,64,128,256,512. Its marked frequencies are all three pairs from b,c,d times the five rim edges of masks 3,5,10,20,24, with the three marked-pair cubics −1. Thus permutations of W and the dihedral group of the rim preserve all marked data.

All five rim vertices v must occur in U. Otherwise av is uncharged. Choose any rim neighbor w of v. The ordinary triangle system of av contains bcw,bdw,cdw from the three marked pairs. The w-link contains a triangle on b,c,d, impossible because an ordinary clean pair has at every active vertex exactly a C4 or C5 link. This uses an ordinary local link only at the hypothetical uncharged pair av. Consequently |U|≤7 and D⊂U imply that, after permuting W, all exceptional four-sets lie inside the seven-bit mask 127.

Under the rim dihedral group and exchange of the two retained W labels, the four-set D therefore has five representatives: 15 (four rim); 39 and 45 (three rim with complementary pair adjacent or nonadjacent); 99 and 102 (two rim adjacent or nonadjacent). For each representative, Pfirm.js enumerates all four-element subsets of the other 34 candidate slots. The chosen four negatives must have union covering V∪D and their intersection-three graph must be connected. The retained counts are [6626,5932,5932,5239,5239]. These bounds also keep all support count arrays safely in signed 16-bit range.

At any node of the retained-layout tree fix the slots common to all remaining layouts as negatives, and forbid as negative every slot outside the union of the layouts. Apply the same integer inequality. If it fails to be strictly positive, split on membership of a slot occurring in some, but not all, layouts. The branch-ordering rule is not a logical condition. An unresolved singleton, missing splitter, exceeded limit, or nonfull tree is not a proof. Run firm777(u,{limit:16000}) for u in [15,39,45,99,102] after appending Pfirm.js to AP.js; compare Pfirm-sample.json. The five trees have [1,17,1,8097,1923] nodes and tested minimum gaps [13075214,431558,758318,56878,10430] respectively. All are complete. No additional hypothesis on where a marked residual lies outside a is needed.

## Exhaustive raw coverage

Concatenate AP.js, Pfirm.js, AP-check.js and call verifyAP("777"), verifyAP("876"), verifyAP("877"). Compare AP-777.json, AP-876.json, AP-877.json; AP-ledger.json is the coverage summary. Optional lower/upper indices after the signature give a half-open raw subrange for replay. Setting a fourth {primary:true} argument skips the final 777/27 s=1,n=4 support proof; that partial mode is diagnostic only and must be combined with all five successful firm777 calls above. This certificate uses **every raw placement**, not just parent pilot representatives. The historical AP-full.json and AP-direct-k.ndjson contain the two parts of the raw ledger, and AP-deep.json the two longer non-tree checks; only the three consolidated JSON files and reproducible source are needed for final verification.

| signature | raw count | empty interval indices | (j,s,n) rows | skipped slots | positive gaps | residual slots | minimum positive |
| --- | ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 777 | 28 | 9 | 108 | 1092 | 21373 | 215 | 1986 |
| 876 | 14 | none | 56 | 762 | 10998 | 0 | 94996 |
| 877 | 76 | 4,14,25,30 | 288 | 4906 | 55574 | 0 | 41678 |

These are 118 raw placements, 113 nonempty, tried for each of s=1,2 and n=3,4. Every one of the 452 remaining rows has all 210 slots searched or eliminated as above; there are 6760 geometric skips, 87945 immediate positive gaps and 215 residual slots. All 215 are in raw placement 27 of signature 777. At this placement the initial 32-step (checking every four) unresolved counts in order (s,n)=(1,3),(1,4),(2,3),(2,4) are [5,205,0,5]. For (1,3) and (2,4) a repeat on **all** 210 slots using S=160 and chk=8 yields minimum positive gaps 9732704 and 11022132. For (1,4) the five layout trees apply regardless of initial slot outcomes. This proves all three signatures in the specified local scope.

The earlier atlas -active3.md and the normalized one-channel proof in sole.md give complementary details on geometry codes and the Walsh arithmetic. This argument does not rely on the earlier all-active outer-price pilot, a presumed impossibility of unmarked Walsh coefficients, or matching signatures by hashes.