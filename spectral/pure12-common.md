# Twelve unit negatives and two nonsingleton departures: selectors, common part

Assume normalized all pairs true, twelve distinct unit-negative quintics (rows), and exactly two remaining cost-one nonsingleton departures, each B (a cubic +1 or −2) or P (a quintic +2). All other cubics and quintics are ordinary, all singleton coefficients 1 or 2. Two exceptions of the same type have distinct supports. We seek one of:

* **O:** a point outside both exceptional supports with negative-row degree δ=4 or 5, at least three uncharged neighbors, and at least one or respectively three unordered pairs of incident rows having a four-label overlap;
* **P:** a point on a doubled positive but not on the other exception with δ+t≤5, where t is the number of connected components among its incident rows under four-overlap adjacency. Thus (δ,t) is one of (3,1),(3,2),(4,1).

These are selectors, not the subsequent local exclusions. All adjacency in this note is **actual Johnson adjacency**, not just bad-quartet adjacency. In particular no assertion about the selected overlaps themselves being bad is needed. The local premises of sole.md, soleP.md and associated active-star arguments must be checked with this choice.

## Baseline bounds

Write x for the size of the intersection of the two exceptional supports. The ordinary, B-only, P-only and shared types have counts
\[
 BB:(8+x,6-2x,0,x),\quad BP:(6+x,3-x,5-x,x),\quad PP:(4+x,0,10-2x,x).
\]
Every ordinary label has δ≥4 by the ordinary unit δ0–3 ledgers. Every B-only or P-only label has δ≥3 by the local preliminary facts in ../structural/pure13-B.md and pure13-P.md, unaffected by a further exception avoiding the label. Shared labels have δ≥2: use the local two-departure δ=0 bounds and the δ=1 unit cases of bool145-alternative-BBexterior/BBboth/BBsplit, bool145-alternative-posDB, and ../literature/positive/twoD.md, respectively. In PP, every pair that lies in exactly one P must lie in a negative row, by the private-tip link bound (../structural/z1-two.md or ../literature/positive/twoD.md). In particular every shared point must see all 10−2x singly marked labels. No such constraint is imposed on pairs belonging to both supports.

Suppose neither selector occurs. At an ordinary label δ=4 forces t=4 by ../structural/four-unit.md and four143.md. At δ=5, t≤2 gives at least three adjacent row pairs and at most 5+3t≤11 neighbors in their negative rows. The only eleven-neighbor case is excluded by five43/fiveiso7 as in ../structural/pure14-shared.md. Hence t≥3. In particular δ+t≥8 at ordinary labels except **concentrated** ones having (δ,t)=(6,1); denote their number by b. At B-only, P-only and shared labels the bounds on δ+t are 4,6,3 respectively. With M=Σ(δ−t), using Σδ=60 we obtain
\[
 M\le
 \begin{cases}
 32-3x+b & BB,\\
 30-x+b & BP,\\
 28+x+b & PP .
 \end{cases}                                                     \tag{1}
\]
All losses from these bounds are additive nonnegative integers (the excess of δ+t above the indicated threshold at each nonconcentrated label). Also 5b is at most Σ(δ−t) on ordinary labels, itself at most twice their δ-sum minus eight per ordinary label plus b. Using the minimum degrees on exceptional labels shows b≤5,6,7 respectively.

## Graph and repair inputs

Write e=12 minus the number of Johnson components. Counting the four-label copies of a spanning forest in each induced label graph gives M≥4e. A component of r≤8 rows costs ≤r−1 to repair unless it is a full cycle of cost r, by ../structural/z1-four.md. A component of size nine costs at most eight by ../literature/unit11/nineSmall.md plus ../literature/unit10/d9pieces.md. The local quartet caps apply because all negative supports through any bad face are in one Johnson component, and positive departures cannot increase the permitted H count. The pair cap is six, the H-count per row at most seven. A full r-cycle has a true common triple T, and rows T+ij for the edges ij of an r-cycle on r petals. Each T+i is bad with three H-triples, all except T, so that its v is −1. Its mergers contribute 4(r−1)+1. When e≤8, if c counts full cycles,
\[
 9\le d\le e+c,\qquad 4e+c\le M,\qquad 2c\le e.
\]
Here d is the minimum number of H-triple deletions leaving a free system, and d≥9 uses the near-26 results as in ../structural/pure13-B.md. Thus e≥6. When component upper bounds sum to 9, each is exact; every combination of optimal repairs must be disjoint and optimal, else d<9. No such choice may hit any vertex five times, by the G121 minimum degree 24 and degrees d_H(v)=29−s_v≤28. A full cycle can hit any one chosen core point r times; thus when e+c=9, all full cycles have size ≤4 and disjoint cores.

Under failure of O every ordinary point on a full C3 core has δ≥6. Indeed δ=4 is already forbidden. At δ=5 the three negative core rows give the guards of [pure14-c3one5](pure14-c3one5.md). The two remaining negatives through the point are units. Those on the entire core avoid all petals; those on exactly a core pair use at most one petal, by actual Johnson isolation.

* If both core pairs through the point are light, let r count the extra whole-core rows. At r=0 use [the square](pure14-triangle.md) and [its incidence bound](pure14-triangle-two.md): each square vertex needs at least two further incidences, forcing the same quartet twice. At r=1 use the [corrected five-negative continuation](pure14-triangle-anyunit.md), including all four pairs passing the shift test. At r=2 the derivative union has size at most nine, and the three C3 overlaps supply O directly.
* With one extra exact-pair row use [pure14-c3one5](pure14-c3one5.md) or [pure14-c3whole5](pure14-c3whole5.md) according as the other row avoids both pairs or contains the whole core.
* With two such rows use [pure14-c3double5](pure14-c3double5.md) for the same pair and [pure14-c3open5](pure14-c3open5.md) for opposite pairs.

All these tests are local to the ordinary center. A full C4 or larger core also costs an ordinary label degree ≥6, because at δ=5 it would have t≤2. On any full C3 core a B-only label must have δ≥4 by ../literature/unit9/c3one.md; it has δ≥4 on larger cores trivially. In PP a shared label cannot occur solely as a full-cycle petal (δ=2) or solely as a C3 core (δ=3), by ../literature/unit10/fullpp.md. Here again we use actual components.

## The e=8 obstruction for all three types

A full cycle is required, M≥33 and (1) forces b>0. All concentrated labels lie in the same component U of size r≥6, since e<10. They cannot be in a full component: a full component containing such a label would be a C6, with that ordinary label on its core T and no further incident negative. For the six petals v(T+i)=−1. Since the sum over all eleven labels is 4+β_T≥4 and every v≤2, all five remaining v(T+y)=2. At the triple comprising y and any core pair containing the ordinary label, there are no negative or exceptional positive cofaces or exceptional cubic. Its completion graph is simple, even, and has at most five edges, whereas the third core point would have degree four. This is impossible.

Thus U is not full, leaving at least two nonanchors for a full cycle, so r=6 or 7. The at most three remaining nonanchors can support just one full cycle. Hence d=e+c=9, U has exact repair cost r−1 and its every optimal repair has at most four hits per point.

The following exact reduction uses only the near-component table of ../literature/unit10/d9pieces.md. The local near census for size r≤7 is valid here: it uses local caps on quartets, row H count ≤7 and pair H-degree ≤6. The matching restriction ruling out three count-four quartets on a common H-triple is automatic locally (that would require at least nine negative rows through the triple). If a six-petal split-run restriction is used, it follows from the earlier true-triple bound in ../structural/z0-122.md, since the exceptional cubics here are at most +1.

Run eval(source)(eval(pieceSource).near()) with pure12-near.js and ../literature/unit10/d9pieces.js and compare pure12-near.json. Given a listed support family A and a local bad board [K,Q,H], for each Q_i the set W_i of listed H-triples inside it is its complete H-set. Its required hit count is |W_i|−2. Repeatedly select the first still deficient quartet and branch on any of its still unused H-triples. This reaches every minimum repair: from any partial subset of one, some required remaining member belongs to that quartet. Stop at depth r−1, verify that no smaller repair has been found, record maxima per point over all leaves, and reject the board if **any** maximum exceeds four. Repeated traversal of the same repair does not affect maxima; both branch and distinct counts per board are reported. On A alone compute each label's number t_U of components among its incident rows by graph traversal. The local merger sum is M_U=Σ(δ_U−t_U), and B_U counts labels with (δ_U,t_U)=(6,1), thus b≤B_U.

|r|boards|distinct repairs summed over boards|boards with all maxima ≤4|(M_U,B_U):count|
|---|---:|---:|---:|---|
|6|316|23496|240|(24,0):240|
|7|153|106965|4|(26,2):2, (28,3):2|

The six-row case has no concentration. The seven-row case leaves a full C3 and two singleton rows; M=M_U+9 exceeds 32+B_U in each remaining class, contradicting (1).

## Low labels

In this proof a low label is ordinary with δ=4, or P-only with δ=3. All lows have t=δ, so no four-overlap contains one. If n_1 rows contain one low and m contain more, the modified matching bound (1) of low-capacity.md gives n_1+2m≤6. Its proof uses only the caps stated above and applies with twelve negative units and no negative double. Four or more lows are impossible: there would be at least 12 low slots, at most 6+3m≤15; at four labels a row uses at most four, forcing m=3 and all three rows using all four, a forbidden overlap. At five labels at least 15 slots force three identical rows, and at six there are too many. At three lows, at most 6+m≤9 slots implies all δ=3 and precisely three isolated rows using all three. At two, at most 6 slots forces both δ=3. Consequently there is at most one ordinary low. With three lows, at least three singleton components are forced; if e=9 there would be just three components, all singletons, impossible.

## The j=0 case

In any connected growth order, on adding a row each previously seen shared four-face merges at least its four labels; if two different faces occur it merges all five. In particular if M=4e, every added row has only one such face. Then the total over repeated four-faces of multiplicity minus one is e. Each face of multiplicity μ costs at most floor(μ/2)≤μ−1. When d=e, equality forces every repeated face to have multiplicity two and h=3, all individual choices of one H-triple on each give optimal repairs. A concentrated label lies in at least five such repeated faces, permitting five simultaneous hits. This contradicts the G121 bound when d=e=9. The same argument applies in any component of minimum merger sum and repair cost one below size, when e+c=9: it allows δ_C−1 hits on every label having t_C=1 there.
