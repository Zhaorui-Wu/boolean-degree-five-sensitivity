# Transferring Towell's local derivative exclusions to one zero pair

Scope: conditional local implications, not an independent replay of the archival proof suite. Source reviewed at Alexander Richard Towell, https://github.com/queelius/boolean-degree-sensitivity/tree/d700f49545d2aa93b1de54047b0e27d43b1dc251 . Files named below were compared with this pinned revision. No reliance on the claimed global empty-pair normalization or on its global no-free theorem.

As in z1-high.md, assume one zero pair ab. Put X=[14] minus {a,b}, W={v∈X:f(abv)=1}. Assume v∈X minus W (a low coordinate). The difference p=Δ_v f over the other thirteen coordinates is even under complement by self-duality. For every input p∈{−1,0,1}. We have p(0)=1 and p(e_i)=0 since no zero pair meets v. Its ordinary quadratic coefficient is f(vij)−f(ij)+1, binary even when ij=ab because v is low. Its ordinary cubic coefficients are integers by inversion. The degree is at most four. Fourier expansion with χ_T=(-1)^sum_{i in T} x_i gives

    16p=c+∑a_A χ_A+∑b_D χ_D,
    c=s_v, a_{ij}=t_{vij}, b_{ijkl}=q_{vijkl}.

Only coefficients actually incident with v enter these rows. At v∈W the ordinary quadratic coefficient at ab is two, and at a or b one unit input has p(e_i)=−1. Neither may be treated by these local guards.

Let δ_v be the number of distinct negative quintic supports containing v (not their total magnitude). Let r_v be the incident **half**-defect, excluding negative quintics:

    2r_v=(s_v−1)(s_v−2)+∑_{T contains v} t_T(t_T+1)
            +∑_{S contains v, q_S≥0} q_S(q_S−1).

The following guards hold conditional on the specified local exclusions:

* If δ_v=0, require r_v≥4, **or** r_v=3 with c=4 and every other incident coefficient baseline.
* If δ_v=1 with sole magnitude 1 or 2, require r_v≥2.
* Do not extend either guard to δ_v≥2 or to a sole magnitude 3.

## First guard

See supplements/residual-six/CLAIMS.json, assumptions OLD_LOCAL_012 and BASELINE_LE3; supplements/residual-six/THEOREM.md §§1–4. From here use prefix

    supplements/no-free-residual-six/source/.research/attempts/

In 008-sparse-spectrum-proof/one-free-independent-review-cycle1523.md, sections "Scope and inherited premises" and "Complete one-free allocation reduction", the older baseline and one-quadratic guards permit c≤3. The one doubled quartic impossibility uses the private-tip lemma in THEOREM.md §3 with no c guard. The at-most-two-nonsingleton guard OLD_LOCAL_012 is applied only for c=1 or 2.

For r_v≤3 there are at most three cost-one departures (singleton 0/3, quadratic −2/+1, nonnegative quartic +2), or just one cost-three departure (singleton −1/4, quadratic −3/+2, nonnegative quartic +3). With at most two cost-one departures the preceding guards apply: either c=1,2, or a singleton departure leaves at most one nonsingleton at c=0,3. With three, c=0,3 leaves two nonsingletons precisely covered by 016-one-free-type-iii/TYPE-III-CLOSURE.md. With c=1,2 and three nonsingletons the local Type II results apply, as detailed in 016-one-free-type-iii/NOTES.md, TYPE-II-RIGID-SHAPES.md, TYPE-II-PLUS-STAR.md and 017-type-ii-three-exception/CERTIFICATES.md, VERTEX-TYPES.md and model.py. The 105 private-tip exclusions among 136 shapes need no other derivative, nor do the six covered doubled-quartic exclusions and one positive star exclusion. The 24 remaining shapes are local row infeasibility claims over those same constants with the specified exceptional triangle handling.

For a sole cost-three departure, singleton −1 uses BASELINE_LE3. Singleton **4 is retained**: the cited source excludes this by ∑s_i=16 globally, invalid here where ∑s_i=18. Quadratic +2 would force a simple even graph of size 4m−2∈{−2,2}, impossible; quadratic −3 uses the local Type I result 016-one-free-type-iii/TYPE-I-CLOSURE.md. A tripled quartic uses the elementary parity argument in THEOREM.md §2.

## Second guard

018-no-free-residual-six/L1.md "Claim" and model018.py case_model: a single fixed negative quartic magnitude m=1,2, all remaining quartics baseline, and either no other departures at c=1,2; a single exceptional quadratic −2 or +1 at c=1,2; or a singleton departure c=0 or 3 with baseline quadratics. A doubled quartic as the sole additional departure is separately impossible by the private-tip lemma: the doubled support has a point outside the negative support, at which the required incident coefficients are baseline.

The rows in the two models are local: pair inversion 4m=a+L with L the incident sum of quartic weights, cubic half-incidence, vertex sums A_i+B_i=8, constant sum A+B=16−c, and ordinary value bounds from p's ternary range. Further flag rows and degree caps are subject to the local sphere, root selection and cover arguments. They do not require f(ij)=1 for all pairs in the ambient function. The degree cap in L1's B-ord case concerns only derivatives' ordinary link degrees, at most that of the chosen maximum ordinary root. The exceptional quartic's four triples in L1 have integer incidence variable range [−1,6], not a binary choice.

## Limits

The written results and premises of Towell's supplements/no-free-residual-six/REPORT.md checkpoints 1532–1534 remain conditional. In particular these cited classifications, historical guards, sphere catalogs, exact-cover and LRAT evidence were not fully replayed by this audit. Some underlying assumptions, including the older manifold-catalog scan, are explicitly unbundled in CLAIMS.json. This note checks transfer of the displayed local hypotheses, not correctness of the entire historical proof stack. No one-zero-pair elimination proof was found in the public normalization references reviewed; this does not imply none exists.
