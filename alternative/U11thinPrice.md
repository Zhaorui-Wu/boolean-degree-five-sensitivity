# ThinPrice: small integer separators for eleven unit negatives

This is an alternative route for 22 of the 43 rows of literature/unit11/elevenunits.md, not a replacement for the original ledgers. In particular it treats all 12 Thin and both Loose rows. It uses **both** local selector premises of bool145-alternative-U11wide.md; it proves that a selector exists and not on its own that the resulting active link is impossible. It makes no use of the large direct near or loose censuses, no cost recovery, and no ambient selector application on a multiply marked coordinate.

Use the normalized all-pair-one selfdual setting. Eleven negative quintics have weight −1. The residual half-cost is three. Use all-label coverage from the beginning of literature/unit11/conn11.md. Use the actual four-overlap graph J and the full-component characterization as in the master. Write δ for the number of incident negative supports at a label x, t for the number of components of J **induced on its incident supports**. Write S,B,P for singleton, cubic and positive-quintic departures and their costs as in the master.

## Point price

Assume there is neither an ordinary point with δ=4, t≤3 or δ=5, t≤2, nor a point with just one positive double as its only departure at (δ,t)=(3,1),(3,2),(4,1). Charge each label 15 times its singleton cost, five times each incident cubic cost and three times each incident positive-quintic cost. Total charge is exactly 45, independent of profile, magnitudes or signs. The following are lower bounds π at a point.

* δ=1: 8.
* δ=2: 8 on a petal of a full cycle; otherwise 6 if t=1 and 5 if t=2.
* δ=3: 6 on a full C3 core; otherwise 5 if t≤2 and 3 if t=3.
* δ=4: 5 if t=1, 3 if t=2 or 3, zero otherwise.
* δ=5: 3 if t≤2, zero otherwise.
* δ≥6: zero.

For the proof, **any** singleton departure, cost-three cubic or tripled positive through x already costs ≥9 at x. Otherwise write b,p for the incident numbers of cost-one B and P; the charge is 5b+3p. At δ=1 use the local cost-at-least-two bound of literature/unit10/u10-low.md and the PP exclusion of literature/positive/twoD.md; the cases BP,BB need no prohibition. For δ=2 use literature/unit10/u10-low2.md's opening paragraph (a sole P is excluded at every intersection; at original intersection four, equivalently t=1, at least two costs are required). On a full-cycle petal the no-PP rule literature/unit10/fullpp.md raises this to 8. A δ=3 full C3 core point requires ≥2 costs by literature/unit9/c3one.md. Remaining δ=3 use the ordinary exclusion computational/ordinary-delta3-unit-index.md. The other positive entries use the ordinary selector assumption, and whenever their stated price is 5 one sole positive double is additionally forbidden by the second selector assumption. In particular this proof does not require δ=2 sole cubic at intersections below four, the two-cubic δ=1 exclusions, or a prior absence of singleton departures. In BPP, PPP and every other residual placement the same proof applies pointwise.

## Connected components

Allow a list K of arbitrary connected components of sizes k, alongside a list J' of full cycles of lengths j. For an arbitrary component write a for its local incidence at x and b for its induced component count. These sum over components to δ,t respectively. Always 0≤a≤k, b=0 for a=0 and 1≤b≤a otherwise. In that component

    ∑a=5k,     ∑b≤k+4,     ∑min(2,a)≤2k+6.

Indeed restrict a spanning tree to the supports containing x. Its number of components is at least b and equals a minus the number of retained tree edges. Each tree edge is retained four times. Summing gives ∑b≤5k−4(k−1). For the third inequality the union size u is at most k+4 since each new support attached in tree order adds at most one label. If u≤k+3 this suffices; at equality u=k+4, every leaf of the tree has a private label (remove it and bound the remaining connected union by k+3). Two leaves give two distinct private labels, sufficient. For k=1 the inequality holds directly.

In a full j-cycle the 3 core labels contribute (a,b)=(j,1), its j petals (2,1) because the two supports there are adjacent; the other labels contribute zero. These are the only cycle choices. The recorded core length c in the script is consulted only at δ=3 where a core can occur only for an exclusive C3 core; similarly the petal count p matters only at δ=2. Role coincidences across cycles are permitted. Only row 4 of this checker imposes disjoint cycle cores; it covers lo2 because d*=9 and min degree 24 then give W≤5 by literature/unit11/common.md (two C3 cores would cost ≥6). This extra premise is **not** used for any Thin or Loose case. In particular this row does **not** assert the exclusion of Budget's thin 4 when the cores overlap.

## Certificate

Run eval(source)() on bool145-alternative-U11thinPrice.js and compare bool145-alternative-U11thinPrice.json. In each row the last array is [m,...y], with positive integer m and multiplier vector y. A single label has column

    v = [ 1, (a for each k), (core,petal indicators for each j), (−b,−min(2,a) for each k) ].

The target right replaces these entries by 14, 5k, (3,j) and (−k−4,−2k−6) respectively. Column totals equal the target except for the final pairs where they are ≥ target. Only these final multipliers must be nonnegative. The code checks every single-point possibility by independent nested loops, omitting δ=0 by the coverage premise. For every column it verifies y·v≤mπ and it checks y·right>45m, impossible after summation. All integers are far below 2^53; no solver or floating-point separation is needed. All columns may be checked in any order.

Master join below; extra rows duplicate earlier coverage and are not required for its proof.

    row  K ; J'       lower ∑π    cases of elevenunits.md
    0    - ; 335       111/2      thin 0
    1    - ; 344       58         thin 1
    2    1 ; 334       46         thin 2
    3    1 ; 55        51         thin 3
    4    2 ; 333       54         lo2 only (disjoint cores)
    5    2 ; 45        49         thin 5; Price 5+4+2 costs 5+4+0
    6    3 ; 35        50         thin 6; Price 5+3+3 costs 5+3+1
    7    3 ; 44        46         thin 7; lo3
    8    4 ; 34        146/3      thin 8; lo4
    9    5 ; 33        93/2       thin 9; lo5
    10   6 ; 5         101/2      thin 10; Price 6+5 costs 4+5
    11   7 ; 4         50         thin 11; Loose k=7
    12   8 ; 3         93/2       thin 12; Loose k=8
    13   33 ; 5        46         Price 5+3+3 costs 5+2+2

In particular, the unqualified 21 rows (all but lo2) use no minimum degree information in the separator itself. Existing prerequisites such as classification of full components or bounds proving label coverage are separate.