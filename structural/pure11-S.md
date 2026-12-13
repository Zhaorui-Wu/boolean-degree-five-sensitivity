# Eleven negative units with at least one cost-one singleton

## Scope and statement

Work in the all-pairs-true normalization. There are eleven negative quintics, all with q=−1, and exactly three further departures of half-defect one, at least one of which is S. Use S for a singleton s=0 or 3, B for a cubic t=+1 or −2, P for a positive quintic q=+2. Every other coefficient is ordinary. Supports may meet arbitrarily, but those of the same type are distinct.

This covers the six types SSS, SSB, SSP, SBB, SBP, SPP, respectively 2, 4, 2, 6, 4, 2 signed count rows of z0-inventory.json (20 rows, not support configurations). A single departure of cost three is NOT included.

Call the eleven negative supports rows, and join two if they share four labels, whether or not the quartet is bad. At each label v write δ_v for the number of its rows, t_v for the number of connected components in the induced graph of its rows (zero for none), m_v=δ_v−t_v. Thus t_v here is not a cubic coefficient. Let X be the union of all three exceptional supports. Then one of the following holds:

1. An ordinary center v outside X has δ_v=4 or 5, at least three uncharged neighbors, and at least one or at least three unordered pairs of its adjacent rows, respectively.
2. A center v on one P and neither other departure has (δ_v,t_v)=(3,1),(3,2) or (4,1).

The two branches force three mutually active uncharged neighbors by sole-universal.md and the final universal section of soleP.md respectively, including the corresponding two-active inputs. The additional all-active exclusions are separate. In particular this selection does not require a test centered on any label shared by two departures.

## Local estimates

Suppose neither alternative holds. At ordinary labels δ≥4 by the local three-unit ledger (all 25 shapes and the earlier lower counts). A label with δ=4 and an adjacency has at least three uncharged partners by four143.md. At δ=5, if t≤2, the induced spanning forest gives at least three distinct unordered pairs of adjacent rows; at most δ+3t≤11 labels co-occur with v because a connected group of r rows introduces at most r+3 other labels. Eleven requires disjoint neighborhoods off v of the two components with each saturating this bound. Sizes 2+3 are excluded by five43.md, and sizes 1+4 by fiveiso7.md, precisely as in pure14-triple.md. Hence this case also supplies three uncharged partners. All uncharged statements here are relative to the center, so nonincident departures do not affect them.

Consequently at each v outside X,
    m_v ≤ 2δ_v−8 + b_v,
where b_v=1 just for δ_v=6,t_v=1 and zero otherwise. Call such points concentrated, and let b count them. Indeed δ=4 requires t=4, δ=5 requires t≥3 and δ≥7 has t≥1.

On a label of just one S, B or P, δ≥3. These are purely local low-degree guards: for S see pure14-shared.md (singleton/singleton and the exceptional-singleton two-negative guards, including the corrected actual-intersection-three checks); for B see pure13-B.md (specialpair, specialunit, literature/pairdual/sole-b-unit); for P see pure13-P.md (private tip, alternative-pos56 and literature/positive/pos78). In addition on a P-only label we must have δ+t≥6 since the second conclusion is assumed false.

## Accounting at exceptions

Define λ_v=8−δ_v−t_v and l_v=8−2δ_v. Put Λ=∑_{v∈X}λ_v and L=∑_{v∈X}l_v. The following are upper bounds; no positivity of the summands is required.

| marks through a label | λ_v | l_v |
| --- | ---: | ---: |
| S or B alone | 4 | 2 |
| P alone | 2 | 2 |
| SB or BB | 8 | 8 |
| SP or BP | 6 | 6 |
| PP | 5 | 4 |
| three marks | 8 | 8 |

For SB, BB or a triple mark we require no nontrivial lower bound, just δ,t≥0. For SP or BP take x in P other than v and outside the possible B. The pair vx has just one doubled positive and ordinary cubics. Thus some negative row contains vx by the private-tip lemma of z1-two.md. This uses only coefficients through that pair, since in its link the vertex sums are 4a+b, signed total is twice the number of active vertices minus four, and the edge sums are even. The possible exceptional singleton does not enter this proof. Thus δ≥1 and t≥1. For PP choose x in one positive support but not the other; again δ≥1. At δ=1 the derivative at v has ordinary cubic and singleton, just two doubled positives and one negative unit, impossible by literature/positive/twoD.md. Thus δ≥2 and t≥1.

Summing gives

| type | incidence count | Λ≤ | L≤ |
| --- | ---: | ---: | ---: |
| SSS | 3 | 12 | 6 |
| SSB | 5 | 20 | 18 |
| SSP | 7 | 18 | 18 |
| SBB | 7 | 28 | 26 |
| SBP | 9 | 26 | 28 |
| SPP | 11 | 28 | 24 |

For explicit coverage, start with the single-mark maxima per incidence. On λ only a PP double can give any extra (+1), and distinct P supports intersect in at most four labels. On l an SB/BB double can add four; SP/BP doubles or any triple add at most two; PP adds nothing. SSS has no coincidences, SSB and SSP at most two doubles each. SBB has at most three multiply marked points. SBP has at most four such points with at most one +4. SPP has at most one positive l correction, at S itself. These are conservative simultaneous bounds, not assertions of attainment.

## Global contradiction

Put e=11 minus the number of global row components and M=∑m_v. The restricted edges of a global spanning forest at a fixed label form a forest in its local graph, so 4e≤M by counting each forest edge four times. Since ∑δ_v=55, the ordinary inequalities give
    5b ≤ ∑_{v∉X}m_v ≤ −2+L+b,       b≤6,
    4e ≤ M ≤ −2+Λ+b ≤32.
In particular e≤8 and every component has at most nine rows.

Use d≥9 (near26.md and earlier graph-count premises) and d=9 ⇒ every optimal free 121-edge graph has minimum degree ≥24 (G121low + g121-k23.md). Write c for the number of components whose own repair cost equals their row count. For r≤8 the component costs at most r by z1-four.md, and equality requires a full r-cycle on a common triple T with r≥3. For r=9 the cost is at most eight by literature/unit10/d9pieces.md plus literature/unit11/nineSmall.md. This uses only the normalized H pair bound six, h(A)≤7 on every negative unit and h(Q)≤2+floor(μ_Q/2), with μ_Q the number of rows through Q. Every quartet in a component has all its negative cofaces in that component; other departures cannot invalidate these upper bounds. Therefore
    d≤e+c,       2c≤e,       M≥4e+c.
For the last inequality, m_v adds over global components, and an r-cycle gives 3(r−1)+r mergers from its core and petals. A full cycle must have h(T+x)=3 at all petals and T missing from H, else it admits a cheaper repair. Thus any given core label can be hit r times by an optimal component repair. When the summed cost bound equals d, arbitrary optimal component repairs combine without duplicate deletions, since duplicates would beat d.

For e=8 we need c≥1, hence M≥33, impossible. For e=7 we need c≥2, hence M≥30 and b>0 since M≤26+b. A concentrated point uses six rows in one component; that component uses at least five nonanchors, leaving at most two others. Thus we must have a full C6 and a full C3, with d=9. Choose six deletions through one C6 core label. Its initial H-degree is 29−s_v≤29, so the optimum free graph has degree ≤23 there, impossible. For e=6 we require exactly three full C3s and two singleton rows. There is no concentrated label, so M≤26, contradicting M≥27. Lower e gives e+c<9. This proves the selector.