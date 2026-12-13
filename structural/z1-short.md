# Optional shorter one-pair closure via point bounds

This is an alternate ending after z1-near.md, z1-four.md, z1-three.md and z1-high.md. It replaces the terminal one-pair searches z1-d7-all, z1-d6, z1-d5 **if** the listed derivative lemmas are used at an ordinary low point. The earlier verified route does not depend on this shortcut. No z=0 global conclusion, pair bound, general position or symmetry is assumed.

## Inputs and local transfer

Use the self-dual representative of upstream.md §A. Write ab for the sole false pair, W for the points w outside ab with f(abw)=1, F=|W|, and L for the other 12−F points. Remove all triples through ab from the false-triple family to give H′ with 126+F triples. Let d be the minimum number of further deletions leaving at most two triples in every quartet. Write c for the negative quintic half-cost ∑m(m+1)/2, m=−q>0, and r₁,r₃,r₅ for the remaining half-costs at singleton, cubic, positive quintic positions, respectively. Then c+r₁+r₃+r₅=8. A parenthesized v denotes incident cost; δ(v) counts distinct incident negative supports.

* z1-four.md §1 gives d≤c: the minimum deletion number is at most the sum of the individual negative-component deletion numbers, each at most its component cost. Equality d=c requires all negatives unit, with each component a full cycle T+xy (fixed core triple T and xy running around a cycle of j≥3 petals). Each label used by such a cycle occurs at least twice.
* z1-near.md, z1-four.md and z1-three.md give F≤3 and d≥4+F. Their extremal graph input is the published count in Markström–Talbot Figure 1, as specified there. The old upper-bound proof d≤7 from z1-four.md §2 is harmless here.
* z1-high.md gives at least F+1 dirty points among W∪{a,b}: all W and ≥1 endpoint. A dirty point has positive total δ+r₁+r₃+r₅. Also, if g counts w∈W with both aw and bw regular (no departure on either pair), then
    g(7+F) ≤ s_a+s_b+6F−6+C(F,2).

The relevant local hypotheses at each v∈L are precisely upstream.md §B: p(Y)=f(Y+v)−f(Y) on the other 13 labels is even under complement, ternary, p(0)=1 and p(i)=0. In particular
    p(Y)=1−|Y|+∑a_e−∑T_t+∑q_D,   16p=s_v−∑b_eχ_e+∑q_Dχ_D,
where ordinary monomials are summed over subsets of Y, b_e=−t_{v+e}, and q_D=q_{v+D}. The ordinary quadratic a_ij=f(vij)+1−f(ij) is binary even on ab (there a_ab=1). Hence
    2T_t=q[t],  q[e]=4a_e+b_e,  q[i]=2L_i−4,  b[i]=2L_i−12,
    ∑a=49+s_v,   ∑q=36+s_v,    L_i=∑_{e∋i}a_e.
These follow from comparing the two polynomials; the bracket indicates a sum over supersets within the local derivative. Importantly it is p(ij)=−1+a_ij that is used in the derivative proofs, not f(vij)=a_ij at the exceptional pair.

All negative magnitudes are ≤3 since c≤8. Thus each v∈L satisfies upstream.md §B (A):
    δ(v)+r₁(v)+2r₃(v)+r₅(v)≥3.
This uses the corrected overlap-3 inputs there, and only local conditions. A nonunit negative costs ≥3, so if one occurs the total left side over all points is at most
    5(c−2)+6(8−c)=38−c.
The required lower bound is 3(12−F)+F+1=37−2F. Since c≥4+F, this is impossible for F≤2. For F=3 equality would require c=7=d, which permits only units. Hence every negative is a unit.

## Stronger low-point inequality for unit negatives only

For v∈L one has
    λ(v):=δ(v)+2r₁(v)+2r₃(v)+(4/3)r₅(v)≥4.
Here are the exact local dependencies, relative to the parent proof directory. The ordinary derivative assumptions throughout mean the above identities, ternary bound, binary a, s_v∈{1,2}, binary b, and nonnegative q binary, except for the indicated departures; no other coordinate's coefficients enter.

1. If the local residual is zero, δ≤2 is already excluded by (A). The remaining δ=3 is the ordinary three-unit local lemma indexed by computational/ordinary-delta3-unit-index.md. Its 25 types use literature/tri/tri111, spectral/private3, computational/twoU-PROOF with twoU-anchor-verification and corrected hard pivot, computational/U0111-PROOF with corrected replay, spectral/connected2111, computational/tri3000-PROOF, spectral/U2011, spectral/T1112-111, spectral/U0122, computational/U1111-PROOF, computational/U0222-PROOF. In papers starting with the all-pair-true normalization, that condition initializes the local ordinary a as f(vij); use the displayed a instead. After initialization the tests are on the derivative, including activity, incidence, parity, and ternary constraints, not the original f. No mixed-weight three-negative lemma is invoked.
2. One incident residual cost unit on a singleton or cubic needs δ≥2, by literature/singleton/singleton for s_v=0 or 3, or literature/pair/specialpair and specialunit for b=−1 or 2. One doubled positive P instead needs δ≥3. Indeed δ≤1 is excluded by the private-tip proof of z1-two.md: for each u∈P minus v at least one negative contains vu, impossible for ≤1 distinct negative not equal to P. With δ=2 both negatives are units; the local union-5/6 and union-7/8 tests are bool145-alternative-pos56.md and literature/positive/pos78.md.
3. Two positive doubles require δ≥2 by the same private-tip proof for δ=0 (choose u in one double outside the other), and literature/positive/twoD.md for δ=1 unit. With one doubled positive and one singleton or cubic, δ≥1 suffices. For δ=0 choose u∈P outside v and outside the exceptional cubic if present. The pair vu has ordinary cubic values, no negative and exactly one doubled positive, impossible by private-tip. With two nonpositive residual positions the λ bound is numerical.
4. Three or more incident residual half-units already give λ≥4; this includes higher-cost positive or cubic departures.

In particular, when the only residuals are at most two doubled positives, every v∈L satisfies the still stronger δ(v)+r₅(v)≥4.

## Counting

Summing λ over all points (using only ≥1 at each of the F+1 required dirty points) gives
    49−3F ≤ 5c+2r₁+6r₃+(20/3)r₅ ≤ 40+(5/3)(4−F).
This excludes F=0,1. At F=2 one needs c=6 and all residual cost on positives, as either cubic or singleton would reduce the upper bound by ≥2/3 from 43⅓. But then δ+r₅ totals 40, below the required 43.

At F=3 one has c≥7. If c=7 and the remaining cost is singleton or cubic, d=c forces full cycles. Every dirty point has λ≥2: it lies on a cycle or a singleton/cubic departure. Thus the lower bound is 9·4+4·2=44, above the upper bound 41.

Otherwise there are eight distinct quintic departures only, all negative units with at most one replaced by a positive double. Thus δ+r₅ totals 40. The nine low points each have exactly four incident departures. Exactly four of the five special points have incidence one (the three W and one endpoint); the other endpoint has zero. Since s_a+s_b≤4, the g bound gives 10g≤19, so g≤1. Hence at least two w∈W occur in a departure with the sole dirty endpoint. Its unique quintic row therefore has at least three private labels. This row cannot be the positive double: there are only four special points of positive incidence, so the row would contain a low point v and its pair with the endpoint would not be covered by a negative, contradicting private-tip.

The row is thus negative and isolated from every other negative under four-point overlaps. It contributes nothing to repairs. Hence c=8 and all seven remaining rows must attain their total cost seven. They form full cycles. Each label occurring in them has degree ≥2, so **all four** private labels belong to the isolated row, leaving just one further slot there. All seven cycle rows use only low labels, each of total degree four. A 7-cycle has core degree seven, impossible. The only other partition is 3+4. Each of the three core labels of the 3-cycle needs exactly one additional occurrence. A 4-cycle cannot supply a single occurrence to any of them, and only one slot is available in the isolated row. This final contradiction excludes z=1.
