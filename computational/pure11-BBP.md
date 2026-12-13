# Eleven negative units, two exceptional cubics and a positive double

Assume all pairs true in the normalized setting, eleven unit-negative quintics, exactly one positive quintic +2 on P, two distinct exceptional cubic supports B and B' with values +1 or −2, all remaining coefficients ordinary. This covers all three sign multiplicities and every incidence of the exceptional supports.

Use actual Johnson adjacency (four common labels) on the eleven negative rows. Let δ be the number of incident rows at a point and t their local component count, including (0,0) when there are none. Then at least one of these selectors occurs:

* **O:** an ordinary point, outside P∪B∪B', with δ=4 or 5, at least three uncharged neighbors and, respectively, at least one or at least three adjacent pairs of incident rows.
* **P:** a point in P but neither cubic with (δ,t) one of (3,1), (3,2), (4,1).

In particular no P-at-center theorem for δ=4,t=2 is required. Subsequent ordinary and positive-center all-active exclusions must be local or valid for this inventory; the present argument supplies the selectors.

## Inputs

Use the inputs in ../spectral/pure12-common.md and the first section of pure11-BBB.md. We record the precise roles to make clear why a third off-point departure or a +2 does not invalidate them.

1. Ordinary points satisfy δ≥4. Under failure of O they satisfy t=4 if δ=4 and t≥3 if δ=5, hence δ+t≥8 except at concentrated points with δ=6,t=1. The degree-five eleven-neighbor boundary uses the local five43/fiveiso7 results exactly as in pure12-common. Singly marked points have δ≥3 by the sole-B and sole-P low-degree results. Exactly doubly marked BB and BP points have δ≥2 by the local two-departure guards cited there; triply marked points require no individual bound. B-only points cannot occur solely as a full C3 core, by ../literature/unit9/c3one.md (only the nonsingleton residual through that point matters).
2. Repair distance d is at least nine, and if d=9 every optimal repair hits every point at most four times by the G121 minimum degree result, since original H-degree is ≤28. The modified Tutte bound ../spectral/low-capacity.md applies when the nominated lows have no four-intersection through them. Component and matching proofs require the quartet cap, at most seven false triples per negative row and the pair cap six. The positive double can only reduce badness at fixed negative rows. Actual Johnson components contain all negative rows contributing to each bad quartet.
3. A component of size r≤8 costs at most r−1 unless full, in which case it is a genuine full r-cycle of cost r. A full cycle has a true triple and the edges of a cycle on r petals; each petal quartet is bad with its three false triples other than the core. A component of size nine always costs at most eight by ../literature/unit11/nineSmall.md and ../literature/unit10/d9pieces.md. Concentrated ordinary points cannot lie in a full component: just as in pure12-common the component would be a C6 with six core rows through that point. The five nonpetal exterior quartet values would all be 2, contradicting the at-most-five-edge simple even completion graph at a triple containing that ordinary point. That point meets no exceptional cubic or positive double.
4. For a nonfull component of exact cost r−1 when all its optimum repairs hit each label at most four times, use the table ../spectral/pure12-near.json and proof in pure12-common. At r=6 there are no labels with (δ_C,t_C)=(6,1). At r=7 the component merger sum and number of such labels are (26,2) or (28,3). This local table uses no outer incidence hypothesis. The six-petal split restriction if used is unaffected because all cubics have value at most +1.

## Counting

Suppose both selectors fail. Call an ordinary δ4 or P-only δ3 a low. All have t=δ, hence no four-intersection contains one. For ℓ lows, with n1 rows using one and m using two or more, the weighted matching bound gives 9≤d≤11−m−n1/2. Thus n1+2m≤4, whence 3ℓ≤n1+5m≤10. At ℓ=3 or 2 the upper bound improves to n1+ℓm≤6 or 4 respectively, so ℓ≤1.

Let x count labels in B∩B' but not P, y those in P and exactly one cubic, and z those in all three. Numbers of ordinary, B-only, P-only and exactly doubly marked points are respectively

    O=3+x+y+2z,    B₁=6−2x−y−2z,    P₁=5−y−z,    x+y.

Using degree baselines 5,3,4,2 respectively, each low reducing its baseline by one, the available excess is

    E = 55−(5O+3B₁+4P₁+2(x+y)−ℓ) = 2−x+ℓ ≤3−x.

Let b count concentrated ordinary points. Then b≤E. Let e=11 minus the number of components, M=Σ(δ−t), and c count full components of sizes ≤8. A spanning forest counted at each of the four labels across every edge gives at least 4e mergers, and a full r-cycle contributes 4(r−1)+1. Merger counts are additive over components. Under failure of P, P-only labels have δ+t≥6. Thus

    4e+c ≤ M ≤ 110−(8O+4B₁+6P₁+3(x+y)) + b
             = 32−3x−y−2z + b ≤35.

The gap between the middle upper bound and M is the additive nonnegative slack. In particular a B-only label without slack has δ=3,t=1. It must use a single nonfull component of size at least three: in a full cycle the only role with such degree would be a forbidden exclusive C3 core.

So e≤8. A size-nine component could only be accompanied by two singletons and give d≤8; exclude it. For all remaining cases d≤e+c and 2c≤e, so e≥6. If e+c=9 then each local bound is attained and every choice of individual optimal repairs combines disjointly to a global optimum; otherwise d<9.

### e=8

A full component is necessary, so M≥33 and b≥1. All concentrated labels are in the same component U of size r≥6 as two such components require at least ten nonanchors. U is nonfull. A full component elsewhere consumes at least two nonanchors, so r≤7. There are at most three nonanchors outside U, so exactly one full component; d=9. At r=6 the near table precludes a concentration. At r=7 the rest must be a full C3 and a singleton, so the table gives either M=26+9 with b≤2 or M=28+9 with b≤3. Both exceed 32+b.

### e=6

There must be three full C3s and two singletons, d=9. Their cores are disjoint, else independent optimal cycle repairs could hit a common point six times. Each label in a cycle has one connected role there. Thus Σt=3·6+2·5=28. Every ordinary point has t≥3: with t≤2 it would require δ≥6, forcing two core roles. Every singly marked point has t≥2 by its lower degree, and the B-only exclusive core exclusion or P-only bound δ+t≥6. Each doubly marked point has t≥1. But then

    Σt ≥ 3O+2B₁+2P₁+(x+y) = 31,

a contradiction.

### e=7

At least two full cycles are needed. No concentrated point exists, since its nonfull component would use at least five nonanchors in addition to four for the two cycles. Write j=M−30≥0. Total slack is now 2−3x−y−2z−j. Thus the number of B-only labels without slack is at least

    B₁−(2−3x−y−2z−j)=4+x+j≥4+j.

All require a nonfull component of size at least three. There are four components; three full cycles would leave at most two rows. With exactly two full cycles the remaining two components contain at most five rows, hence only one of them can have size ≥3. Call it U. Then d=9.

If U has size three, at least four labels belong to all its rows, so the only repeated face is a common quartet with multiplicity three. Its cost is at most one, below the required two. If U has size four, both cycles must be C3s and the last component a singleton. Put M_U=Σ(δ_U−t_U). Then j=M_U−12. The following elementary census shows any connected family U of four distinct five-sets has strictly fewer than 4+(M_U−12) labels with (δ_U,t_U)=(3,1), a contradiction.

## Tiny four-row census

Run eval(source)() on pure11-BBP.js and compare pure11-BBP.json. Connectedness gives a growth order adding at most one label per row, so the union size is at most eight. Relabel the first row as mask 31 in eight positions (unused positions permitted). Enumerate three other distinct unordered five-sets from the remaining 55. No quotient beyond this. The same four-overlap component routine tests global connectedness and counts components on each of eight labels. Of 26,235 placements, 3,215 are connected, with histogram

    M_U     count with 0,1,2,3,4 labels of degree three and one local component
     12     245   240   1440   240     0
     13      60   240      0   720     0
     14       0     0      0     0    30

The census needs no repair-board assumptions or other numerical inputs.