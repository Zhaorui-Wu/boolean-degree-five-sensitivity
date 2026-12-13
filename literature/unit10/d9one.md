# The overlay 1;3,3,3

The setting, role enumeration, bounds, filters and all conventions are those of d9minor.md, applied now to a singleton near negative and three full actual C3s. The changes and added necessary tests are below. Run eval(source)(eval(pieceSource).near()) or require('./d9one.js')(require('./d9pieces.js').near()) and compare d9one.json. No assumption about the feasibility of any local catalog surviving its own tests is made.

## Local changes

* At δ=0, with no positive departure, exclude B=3 when the singleton is ordinary by star.md (three unit-cost cubics) or literature/pair/bigb.md (one cost-three cubic). For the latter also exclude a nonordinary singleton, since bigb is independent of singleton value.
* At δ=1 exclude two cost-one cubics when \(g=2\) and the singleton is ordinary: this is the m=1 case from bool145-alternative-BBexterior, BBboth, BBsplit. The author completed the full enumeration with independent proof audit; this reference does not assert that all shards received a second replay. The other two-unit nonsingleton cases are already excluded in d9minor.md.

## Auxiliary roles

At the end of the placement DFS require the positive masks and cubic masks individually distinct. For a full C3 use pairCore.md at each core pair with ≤1 auxiliary: increment a if and only if the all-exterior-active with an isolated exterior point conclusion is **not** required by that list; for ≥2 simply increment a. If a=0 reject by the final observation there. For pairs having no additional negative and no extra departure except possible doubled positives, use the zero-or-three petal incidence rule of cleanCube.md.

If one core pair is clean and a second has only an exterior cost-one cubic as an auxiliary, reject using the eight control cases of literature/unit9/c3one.md: the controls only use the common q-graph from the clean pair and the incidence data of the second pair. They impose nothing on the third pair or nonincident support.

If two pairs are clean, write v for their common label. Require at least two additional nonsingleton supports through v, counting each once. With none this follows from the square-edge rule of structural/z1-petal3.md. A sole exceptional cubic cannot touch all square edges, regardless of its coefficient. A sole auxiliary quintic must be v plus the entire square and is excluded there (a negative unit or a positive coefficient ≥2). On the remaining pair require at least two auxiliaries by cleanCube.md and pairCore.md: one unit negative is excluded by the cube; one positive double lacking the third core label or a sole cost-one exterior cubic leaves a=0, and a larger cubic cannot occur here as the two other pairs are clean. When all auxiliaries at that pair are low cubics and the global high-cubic count is zero, use the two possible counts of cleanCube.md: two exterior cubics, or three petal plus one exterior cubic. No cubic signs are assumed by these tests.

## Final cancellation and records

For every ten-set formed from any two disjoint listed quintics (all negatives and positive departures), count twice each product of complementary listed coefficients. For each negative whose complement is unlisted and contains no forbidden quartet, allow −2 more to this doubled sum since its complement can only be an ordinary positive. Reject if the result is positive; unlisted positive-positive pairs can only worsen it. Thus signedTen is a necessary test on true assignments. In particular the code need not test positive/negative coincidence separately: a true assignment has distinct quintic supports. This last test is reached here at zero leaves.

The counts are 315,312 role overlays after the initial anonymous test, 72,540 after window and board filters, and 29,879 cyclic assignments after the first D10 test. Each sign entry records calls, nonempty affordable domain calls, DFS visits, full placements, those with distinct masks, those passing the auxiliary rules, those passing signedTen, maximum visits per call, then an unused zero. All profiles have zero at the sixth entry. In particular no use is made here of any new guard for two unit negatives with a sole cubic at intersection below four.
