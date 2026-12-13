# All-pair-one: finite signed inventory with nonzero residual allowed

Use the normalized, self-dual all-pair-one setting and d≥8,c≥9 from z0-shadow.md. Write n_m for the number of negative quintics of magnitude m, c=∑m(m+1)n_m/2, r=∑n_m. The remaining cost is R=14−c=R₁+R₃+R₅≤5, for exceptional singletons, exceptional cubic coefficients, and positive quintic departures respectively. At a point v use δ_v for its count of distinct negative supports and r_i(v) for the incident portion of R_i as in z1-lower.md. Its local guards apply wherever the incident negative magnitudes are at most three.

**Dependency order for this release.** Use (A) below, then [upstream §§D–E](upstream.md) to eliminate −3 before applying the level-2 guard. The stronger historical bound (B) below on inventories still containing −3 and its missing cubic3 citation are not used. The separate convex bounds (B) in [z0-122](z0-122.md) concern graph extensions, not this incidence inequality. See [the direct count](upstream-counts.md) for a route that does not depend on the earlier intermediate totals.

## 1. Primary guards

First work at any vertex v with all incident negative magnitudes at most three. The derivative normalization of z1-two.md holds with a_e=f(v+e) binary at every e, so (L) holds at such v. Sharpen it to

    δ_v+r₁(v)+2r₃(v)+r₅(v) ≥ 3.                           (A)

At residual zero or one this is exactly the prior integral consequence of (L). At residual cost at least two the only nonautomatic cases are δ_v=0 and two cost-one exceptions both among singleton/positive departures. A singleton does not cost two, nor can there be two different singleton departures at one point. Thus some positive quintic D through v is doubled; choose x in D minus v not in the other exceptional support, possible since it is distinct of size at most five and contains v. The pair vx contradicts the private-tip lemma of z1-two.md, using that v lies on no negative. Cost-three exceptional cubics already supply at least three by themselves, so their coefficient in (A) can be capped at three per incident vertex.

A negative magnitude ≥5 costs ≥15, impossible. If q_A=−4, it costs ten and leaves at most four units for all remaining signed departures, so the nine labels outside A have only incident negative magnitudes at most two. Thus (A) already applies at those nine labels. Summing just there requires at least 27; each remaining unit of half-cost contributes at most six (a singleton ≤1, cubic ≤6, quintic ≤5), totaling ≤24. Contradiction. This argument never invokes any local single- or two-negative lemma at magnitude four. Thus all negative magnitudes are 1,2,3 and (A) and (L) hold at every label. Summing (L) gives 42≤5r+(15/2)(14−c), equivalently 3c−2r≤25 by integrality.

Summing (A) without this cap gives

    5(c−r)+4R₁ ≤ 28+R₃ ≤ 33.

In particular c−r≤6. A −3, if present, is unique and cannot coexist with any −2. For the more precise version put T=#cost-one exceptional cubics and D=#cost-three exceptional cubics; R₃=T+3D. The capped (A) gives

    42 ≤ a := 5r + R₁ + 6T + 9D + 5R₅.

Now T_v,D_v denote their incident counts. We also have

    2δ_v+2r₁(v)+3T_v+6D_v+2r₅(v)+I_v ≥ 6.                 (B)

Here I_v=1 only in the following two allowed cases:
* exactly one incident negative of magnitude two and exactly one incident cost-one exceptional cubic, with no other incident residual;
* no incident negative, one exceptional cost-one singleton and one cost-one cubic, with no other incident residual.

Indeed only T_v=1,D_v=0 can need a check beyond (A), and only δ_v+r₁(v)+r₅(v)=1 remains. A sole negative of magnitude one or three with the cubic is excluded by the independent local derivative results literature/pair/specialunit.md and computational/cubic3-PROOF.md, respectively. A doubled positive plus one cubic and no negative is impossible: among the four other points in the doubled support, choose one missing the cubic and use the same private-tip argument. The two cases retained above are the rest.

Writing S₁ for the number of exceptional singleton coefficients of cost one,

    84 ≤ b+i,
    b := 10r + 2R₁ + 9T + 18D + 10R₅,
    i := min(3T,5n₂+S₁).

The upper bound i counts the incidence supply available for I_v. In particular if n₃=1, then n₂=0 and 84≤90−7R₁−R₃, hence R₁=0. In this branch (B) yields

    λ_v := δ_v +(3/2)r₃(v)+r₅(v) ≥3,    ∑λ_v≤45.           (M)

This establishes the inventory premise of z0-repair.md without using its conclusions. That proof then gives n₁≥6 when n₃=1.

## 2. Successive sharpenings, kept separate from the primary proof

The supplementary guard level 1 in the table sets I_v=0, using also literature/pair/specialtwo.md (magnitude two with one cubic) and literature/pair/specialpairc.md (singleton plus one cubic with no negative). Subject to those results, b≥84 is necessary.

The full guard level 2 also uses literature/pair/twopair.md, the two-exceptional-cubic exclusion at c_v=s_v∈{1,2}, no negative and no other departure. It yields

    δ_v + r₁(v)+r₃(v)+r₅(v) ≥3,   42≤k:=5r+R₁+3R₃+5R₅.

To check this, at one residual cost-one cubic, the exceptional allowances of (B) have been eliminated, and δ_v+r₁(v)+r₅(v) must be at least two. Two incident cost-one cubics and no other departure are covered by the additional result; residual at least three is automatic. All other cases follow from (A). Both supplementary guards have now been independently replayed with the stated local hypotheses. Neither is used to establish the primary count, but both are used for the final unconditional bound below.

## 3. Reproducible inventory

Run node z0-inventory.js; z0-inventory.json contains its output. For each negative count vector the script tries every residual count vector with total cost 14−c. The columns are n₁,n₂,n₃, then singleton counts at −1,0,3,4, cubic counts at −3,−2,+1,+2, quintic counts at +2,+3, and the strongest guard level survived (0 primary only, 1 supplementary, 2 full). Higher residual magnitudes cost ≥6. The remaining baseline counts are fixed by ∑s=16,∑t=−104,∑q=104, and each level's cardinality; the script checks their nonnegativity.

Each row is a necessary count pattern, not a support placement or an existence claim. The primary screen includes (A),(B) and the marked −3 n₁≥6 consequence; it does not rely on level 1 or 2, or use any other marked support exclusions (e.g. a separate zero-residual proof).

    Negative magnitudes       n₁ range    primary   level 1   level 2
    only units                   9..14        287       287       287
    one double plus units        6..11        280       280       280
    two doubles plus units       3..8         206       174       136
    three doubles plus units     0..3          43         0         0
    one triple plus units        6..8          10        10         7
    total                                     826       751       710

The detailed row-by-row table is in the JSON summary. The aggregation uses the total half-defect convention, not doubled defect.

## 4. Remaining signed inventories after marked exclusions

Use the level-2 column, whose independent local assumptions are verified. Then z0-repair.md (including its separately listed terminal zero-residual dependency) excludes the remaining seven marked −3 rows. This uses only the level-2 inequality already proved, not this final filter. The independent five-point argument z0-double-small.md excludes the 49 rows for two doubles and three accompanying units. Thus the final post-filter count is **654 necessary signed coefficient-count patterns**, not support configurations or Boolean candidates. In the JSON take guard=2, n₃=0 and discard n₁=3,n₂=2. The survivors counts by negative inventory are

    n₂      n₁ range    signed counts by ascending n₁        total
     0        9..14      156,77,34,14,5,1                     287
     1        6..11      149,77,34,14,5,1                     280
     2        4..8        40,27,14,5,1                         87

The level-2 guard equivalently implies 5(c−r)+4R₁+2R₃≤28, so these deletions do not require any assumption about balancing or support symmetry. Additional pointwise constraints, e.g. d_H(p)≤6 from the independently proved pair-link bound, are not needed for the count and need not be invoked while reproducing it.

## 5. Four-unit exclusion using the 122-edge minimum-degree result

The independent largest-free test z0-122.md now establishes minimum degree at least 25 whenever d=8. It uses d≥8,c≥9 from z0-shadow.md, the separate true-triple and pair-degree bounds in bool145-construction-20261212-h6.md, and the same 13-vertex external counts as z1-d5.md. It does not use the signed inventory filter. Consequently the independent finite argument z0-double4.md excludes the two-double four-unit row as well. Discarding these 40 rows leaves **614 necessary signed count patterns**:

    n₂      n₁ range    signed counts by ascending n₁        total
     0        9..14      156,77,34,14,5,1                     287
     1        6..11      149,77,34,14,5,1                     280
     2        5..8        27,14,5,1                            47

## 6. Five-unit exclusion

Use z0-double5.md, z0-double5.js and z0-double5-csp.js. Their independent verification excludes all 27 two-double five-unit rows without assuming any residual positions. The remaining count is **587 necessary signed count patterns** (not support configurations):

    n₂      n₁ range    signed counts by ascending n₁        total
     0        9..14      156,77,34,14,5,1                     287
     1        6..11      149,77,34,14,5,1                     280
     2        6..8        14,5,1                               20

## 7. Six-unit exclusion

Use [z0-double6](z0-double6.md) with the [relaxed checks](z0-double6-relaxed.cjs) of the three terminal searches and the earlier connected-four/five argument. This covers every unit adjacency partition and all residual kinds, eliminating all 14 further two-double rows with six negative units. The updated count is **573 necessary signed coefficient-count patterns**, not support configurations or Boolean candidates:

    n₂      n₁ range    signed counts by ascending n₁        total
     0        9..14      156,77,34,14,5,1                     287
     1        6..11      149,77,34,14,5,1                     280
     2        7..8        5,1                                  6

**Audit follow-up (23:46 UTC):** ordinary δ=2 actual overlap three weights 11 and 12 have independent corrected reruns, supplementing the already independent other weights. The 573 count remains valid. No δ=2 exceptional-singleton actual overlap-three guard enters through this table.

## 8. Seven-unit and mixed-pilot exclusions, and single-heavy low boundary

The 573-row count above is a historical checkpoint. The following further deletions are independent of the order in which they are made.

1. Two negative doubles and seven units (5 rows): [direct incidence argument](upstream-counts.md), case u=7.
2. Two negative doubles and eight units (1 row): [same argument](upstream-counts.md), case u=8. The earlier placement scripts are not needed for either case.
3. One negative double and six negative units (149 rows): bool145-alternative-H6.md and H6easy, in the alternative lane's root-level notes.
4. One negative double and seven negative units (77 rows): the same lane's H7mark, H7connected, H7331, H743full, C4clean and H743partial.

The remaining **341 signed coefficient-count patterns** at this checkpoint (before the all-unit nine-negative boundary) are:

    n₂      n₁ range    signed counts by ascending n₁        total
     0        9..14      156,77,34,14,5,1                     287
     1        8..11      34,14,5,1                             54

Counts are necessary numerical profiles, not solutions or even support placements. The conclusion that d=8 implies every optimum has minimum vertex degree ≥26 is independent of these eliminations and has its own proof in g97-proof.md.
