# Upstream normalization and negative-inventory dependency order

This is a proof guide and audit, not an assertion of independent second runs of every referenced finite census. References without a directory refer to this folder. The only external classification premises for these steps are Markström–Talbot, DOI 10.1002/jcd.20223, author manuscript https://www.homepages.ucl.ac.uk/~ucahjmt/kturan.pdf#page=4 **Figure 1**, not Figure 2: unrestricted free 3-graphs have ex(13)=101 and counts 1,3,34,438 from optimum through optimum minus three, and ex(14)=126 with counts 1,5,75,1062. I checked these entries and the caption in that manuscript. The representatives themselves are supplied and checked by the named scripts, not assumed to have a particular blowup form. The 75 literals from Towell are credited in z1-near.md.

## A. Existence-preserving reduction

Apply z2.md §1 before any Walsh sign restrictions. For every degree-≤5 f the layer average p(j) is a polynomial, so weights [−2376,7700,−6825,2002,−1001,1050,−550] on layers [0,1,2,5,10,13,14] have zero weighted sum (zero moments on powers 0 through 5). With p(0)=0, p(1)=1 and 0≤p≤1 this gives 1050 p(13)≤6825+1001+550−7700=676. Some i has f(1−e_i)=0. Keep the face x_i=0; on x_i=1 use 1−f(1−x). At the singleton e_i the new value is thus one; all other required inputs are kept. The result is self-dual by its definition, still Boolean, and equals f+x_i(1−f−f∘complement); the bracket has even Walsh frequencies only, hence degree≤4. This proves existence transfer and does **not** assert all solutions already have that symmetry.

In the new representative, 16(1−2f) has odd Walsh levels 1,3,5 and integer coefficients by expanding monomials of degree≤5 in characters. Let z be the number of false pairs. The total level sums from evaluation at layers 0,1,2 solve
    s+t+q=16,   s+3t+5q=224,   3t+10q=8(91+z).
Consequently (s,t,q)=(16+2z,−104−4z,104+2z); Parseval gives total half-defect
    ∑(s_i−1)(s_i−2)/2 + ∑t_T(t_T+1)/2 + ∑q_A(q_A−1)/2=14−6z.
Since each term is a nonnegative integer, z∈{0,1,2}. Every place using a particular magnitude limit below is after this identity.

For z=2, use z2.md §§2–3, or substitute the shorter full 38-class test in z2-direct.js. This step uses neither the one-pair analysis nor any all-pair-one local result. For z=1 use this order:

* z1-near.md, z1-four.md, z1-three.md: delete triples through the sole false pair ab to form H′, |H′|=126+F where F counts true triples through ab. With d the deletion distance to quartet cap two, the overlap-component checks first give d≤8; examining equality gives d≤7. Joint missing-triple price plus remaining common endpoint links is ≤16. The 124–126 then 123 graph tests imply d≥4+F, F≤3. The upper-bound checks here do not invoke ordinary local no-negative results.
* z1-high.md, z1-petal3.md and the derivative inputs of z1-two.md, z1-lower.md: all high points and at least one endpoint are dirty; all low points satisfy (L) below. At z=1 all negative magnitudes are ≤3 automatically, since a −4 costs ten and the entire budget is eight. No exclusion for magnitude four is needed at this step.
* z1-two.md with z1-d7-all.js excludes d=7 for each F=0…3; z1-d6.md with z1-d6.js excludes d=6 for F=0…2. These combinatorial screens use only the stated low-derivative guards and the high/endpoint and petal arguments. z1-lower.md gives F≥1, hence F=1,d=5. z1-d5.md then coextends every possible 13-graph of size ≥98, using its direct census of 476 distinct free graphs relative to Figure 1. Deleting the endpoint of lesser degree **in the optimum repair** is essential. No pair bound from the later z=0 branch is used in any z=1 argument.

Thus a solution implies a normalized self-dual all-pair-true representative. No self-dualization or zero-pair assertion inherited from an unaudited earlier reduction is a premise.

## B. Strictly local guards

For a point v in the z=0 branch, or any low point of z=1 (not a,b and f(abv)=0), the derivative p(Y)=f(Y+v)−f(Y) on thirteen other labels is complementary-even, ternary, p(0)=1 and p(e_i)=0. Write
    16p = s_v − ∑b_eχ_e + ∑q_Dχ_D,
    p(Y) = 1−|Y| + ∑_{e⊆Y}a_e − ∑_{t⊆Y}T_t + ∑_{D⊆Y}q_D.
Here b_e=−t_{v+e}, q_D=q_{v+D}, a_e=f(v+e)+1−f(e) is binary (for z=1 at ab it is 1), T_t is integral. Comparison and summation give
    2T_t=∑_{D⊃t}q_D,   ∑_{D⊃e}q_D=4a_e+b_e,
    ∑_{D∋i}q_D=2L_i−4,   ∑_{e∋i}b_e=2L_i−12,
    ∑a=49+s_v,   ∑q=36+s_v,   L_i=∑_{e∋i}a_e.
For clarity the constant and linear terms use the values of p, the ordinary quadratic coefficient uses the actual pair truth rather than an ambient all-pair assumption. Coefficients not containing v drop out of the difference. When a source states stronger ambient hypotheses, only its proof on these displayed equations and the values of p is being transferred.

Let δ_v count distinct incident negative quintics, r_j(v) the incident residual half-costs on singletons, cubics and positive quintics for j=1,3,5. In particular no negative magnitude is charged to r_5. At any v with incident negative magnitudes at most three,
    δ_v + (3/2)r₁(v) + 2r₃(v) + (3/2)r₅(v) ≥ 3.      (L)
Here are the finite inputs, using paths relative to the parent proof directory.
* All residuals zero: δ=0,1 via literature/free/free and literature/single/single for m≤3. δ=2 for all unordered magnitudes 11,12,13,22,23,33, in increasing original overlap 1,2,3,4 via literature/disjoint/dual0; literature/overlap1/dual1; spectral/overlap3derivUnits (11,12) + overlap3deriv13 (13) + overlap3derivRest (22,23,33); spectral/overlap4deriv with overlap4deriv3 and fourier147. These are proofs on p after initialization. In particular the pointwise all-pair conditions used to initialize a are replaced by the actual binary ordinary a here. The original computational overlap3.js alignment with possible chart aliasing is NOT needed; the independent spectral six-core route is used for all weights.
* Residual one: sole exceptional singleton s_v=0/3 and δ≤1 via literature/singleton/singleton, including m=3; sole exceptional cubic and δ=0 via literature/pair/specialpair. For a sole doubled positive, the private-tip lemma of z1-two.md forces each of its pairs through v to lie in a negative, so δ≤1 is impossible by distinctness. Residual ≥2 makes (L) automatic.

The sharper (A), δ_v+r₁(v)+2r₃(v)+r₅(v)≥3, follows by integrality for residual 0 or 1 and the private-tip test for δ=0 with two incident cost-one residuals but no exceptional cubic. See z0-inventory.md for details. Crucially these local versions require magnitude ≤3 **only at v**, not elsewhere.

## C. A simpler final check for z=2

For z=2, all negative quintics are units, at most two. At most one quartet anywhere has q[Q]≤−2; if present both negative units use the whole budget and singletons are 1 or 2. If the zero pairs have common point a, then |H−a|=103+s_a≥103, and deleting at most one triple leaves a free graph, impossible. For disjoint pairs ab,cd use the calculation in z2.md §2: s_c+s_d≤6 and ∑_{Q⊃cd}f(Q)=6F_cd+s_c+s_d−7 imply F_cd≥1. Select which of a,b to delete so at least one true cd extension survives. Write U for those surviving true extensions and r=|U|. On the thirteen other points remove all cd triples from H, then repair the at most one remaining bad quartet by one deletion if needed. The resulting free graph has size M≥98+r, since before this repair it has 98+s_a+r and any necessary repair forces s_a≥1. Thus M≥99, r≤3 by ex(13). The cd codegree is zero. Any common link edge kl of c,d avoiding U has all four triples of cdkl in the original H, forcing q[cdkl]≤−2. So at most one such edge can remain.

Run node z2-direct.js (z2-direct.json). The 38 reps are those of z1-d5.js of size ≥99; each edge list is directly checked, and all keys of the isomorphism-invariant type explained in z1-d5.md are different. Relative to the 34,3,1 counts they exhaust the possibilities. For every zero-codegree pair of each representative remove every subset of 0…3 of the other eleven labels; minima of the common-link size over 192 marked pairs are 19,15,11,7 respectively. The required mark is impossible. This bypasses cloning entirely and is an independently executed shorter replacement for the second half of z2.md. No cyclic use of z1 is involved: the shared input consists of literal graphs, not a one-pair theorem.

## D. Graph, pair and cost bounds (no prism dependence)

At z=0, H has 130 edges. Use the exact S+2J=364+2τ identity of z0-shadow.md, the inequality K≤J, and the direct monomial charge K≤2c there. For arbitrary negative magnitudes, α=14−c pays for every positive cubic contribution to τ. Hence S+3K≤392 before any finer inventory condition. The minimum-price test over the 123…126 graph census gives d≥8. All c≤7 are ruled out by z1-four's independent component cap, applied directly to H since all quartet inequalities have the required form and the full negative portion would then be at most seven. At c=8, equality forces unit cycles only. The 13-point window check z0-window.js over the literal 476 classes and (L) in its **unit negative** application in z0-shadow eliminate this boundary. Thus c≥9. This proof invokes neither h_P≤6 nor any prism certificate.

At this stage, q=−m with m≥5 costs ≥15 and is impossible. If q_A=−4, the remaining budget is four. Each of the nine exterior labels has only incident negative magnitudes ≤2. The five-set A avoids that label and drops out of its coordinate derivative, no matter which of its other labels lie in A. Thus (A) applies there, requiring ≥27. Each remaining cost unit contributes at most six (1 for singletons, 2·3 for cubics, ≤5 for quintics), total ≤24. Contradiction. This fixes the potential circularity in first using (L) at a point where an incident −4 had not yet been excluded, and the order in z0-inventory.md has been updated accordingly.

For all residual inventories we may now sum (A), obtaining
    5(c−r) + 4R₁ ≤ 28+R₃ ≤ 33,
where r is the number of distinct negative supports and R_j=∑_K cost(K) for exceptions of that level excluding negatives. A −3 is unique and cannot coexist with −2.

Independently of this last magnitude argument, true-triple radial interpolation and c≥9 imply h_P≤6 in bool145-construction-20261212-h6.md. Explicitly the pair count gives 9h_P≤52+2(s_a+s_b); h_P≥7 needs s_a+s_b≥6 and cubic residual cost ≥2. The endpoints then spend ≥2 singleton cost and the others together ≥2 by ∑s_i=16, contradicting residual ≤5. The same radial argument gives the convex charge premise t_T≥D_T−15+1[T∈H] of z0-122.md. Applying (B) there gives d=8 ⇒ every optimal G has minimum degree ≥25. In g97-proof.md and g97.js only these charges, the pair cap six and vertex cap 30 from s_i≥−1 are required, giving minimum degree ≥26. near26.md with lowloss.js and near26.js excludes every such free G122 by splitting on minimum pair loss ≤47 versus ≥48. Thus d≥9 **without** assuming any elimination of −3 or even −4. For d=9, the same (B) bounds plus 13-point Figure 1 counts in bool145-alternative-G121low and g121-k23 give minimum degree ≥24. No step here needs h_P=6 ⇒ s_a+s_b≥2, which is a separate strengthening by prism.

## E. Direct exclusion of all −3 patterns

This proof replaces the marked −3 parts of z0-repair.md for the final argument. It relies on later local incidence lemmas; it is not a chronological account. The earlier direct branch is retained as a backup. Suppose q_A=−3 and there are u other negatives, all units by (A). Then R=14−c=8−u. Pre-repair the quartets in A at cost ≤4, because h(A)≤9 by quintic inversion and a Hamiltonian cycle of K5 retains at least half the complementary H-edges by averaging. Remaining counts obey the unit-only quartet cap (including quartets in A, now free). If u≤4, the z1-four component upper bound gives at most u further deletions, contrary to d≥9. Therefore R≤3.

At a label put λ=δ+2r₁+2r₃+(4/3)r₅. On A every λ≥3 by (A). Outside A all incident negatives are units, and λ≥4:
* No residual: use computational/ordinary-delta3-unit-index.md in addition to the lower-degree guards.
* One cost-one singleton or one cost-one cubic only: δ≥2 by literature/singleton/singleton or literature/pair/specialpair and specialunit. One such departure and one P require δ≥1 by the private-tip proof on a pair in P avoiding the possible exceptional cubic. Further residuals in presence of any exceptional singleton or cubic make the bound numerical.
* Only positive quintic residuals: one P needs δ≥3 by private tip and the complete two-unit negative cases of bool145-alternative-pos56.md and literature/positive/pos78.md. Two distinct P require δ≥2 by private tip and literature/positive/twoD.md. Residual cost ≥3 suffices by itself.

It follows that
    51 ≤ ∑λ = 5(1+u) + 2R₁+6R₃+(20/3)R₅ ≤ 45+(5/3)R ≤ 50,
impossible. This avoids all marked support placements, the −3 plus exceptional cubic guard, and all two-distinct-exception δ=1 tests except twoD. It does require the ordinary three-unit ledger, which is local and has no dependence on the marked −3 exclusion.

A second version even avoids d≥9: replace (4/3)r₅ by r₅. With only positive residuals of cost three a zero-negative exterior label is impossible by bool145-alternative-positives.md, items 1 and 3 (three doubled positives or a tripled positive), using the stated local hypotheses. All other cases remain as before. This would require 51≤45−3R₁+R₃≤50 since R≤5, again impossible.

## F. Stronger pointwise guard and numerical census

After §E the remaining negative magnitudes are 1 and 2. The guard δ+r₁+r₃+r₅≥3 of z0-inventory.md level 2 needs in addition to (A) only:
* δ=1 with a sole exceptional cubic, ordinary singleton and no other residual: literature/pair/specialunit and specialtwo for negative magnitudes 1 and 2 respectively;
* δ=0 with sole singleton and sole cubic: literature/pair/specialpairc;
* δ=0 with two cubics only: literature/pair/twopair.
A sole cubic and positive double at δ=0 is excluded by the private-tip proof; residual total ≥3 is automatic. Thus for r=∑n_m,
    42 ≤ 5r + R₁ + 3R₃ + 5R₅ = 70−5(c−r)−4R₁−2R₃.
This implies c−r≤5, hence at most two −2. The historical cubic3 argument is unnecessary: §E already removed magnitude three.

The complete count-vector enumeration z0-inventory.js and its JSON classify signed multiplicities, not support placements. A direct independent enumeration and exhaustion-by-branch list follows in upstream-counts.md.

## Scope of this audit

I checked the dependency order, inequalities and stated hypotheses of the relevant local proof routes and the actual inputs used by the graph screens. Finite references above are to their full author ledgers, with independent checks as recorded separately by the coordinator. This is not a new full independent replay of every local DFS or every 40-shard deck. No numeric LP tolerance is needed to validate the selector implications. The initial graph-count hypotheses remain the published finite enumeration, not an assumption that all near-extremal examples are blowups.
