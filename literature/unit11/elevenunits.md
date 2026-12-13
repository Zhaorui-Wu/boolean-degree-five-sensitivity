# Eleven negative units: complete partition and dependency ledger

Scope: the normalized all-pair-one, selfdual, eleven negative quintics all of weight −1, residual half-cost three (34 signed count profiles in structural/z0-inventory). Assume the global minimum deletion distance d≥9 and the minimum degree 24 theorem on the 121-edge optimum when d=9. All finite lemmas in the list below have completed author runs on their stated domains; references to selector impossibility use the additional local proofs named below. This ledger is **not** an assertion that a second verifier independently reran every receipt, nor an independent proof of any upstream normalization.

## Why these rows suffice

Let H be the zero triples. A bad quartet Q has more than two H-triples; its demand is h(Q)−2. Since h(Q)≤2+floor(μ_Q/2), where μ_Q is the number of negative supports containing Q, it belongs to just one component of the **actual** Johnson graph J on the eleven negatives, adjacent at overlap four. The component cost is the minimum number of H-triples to delete to satisfy its bad quartets. Any combination of component minima, taking the union of the deleted triples, is a repair. Hence d≤d_* (sum of the component costs), with no assumption that distinct components have disjoint labels. The selected-assignment graph used in some proofs is not J. All labels occur in negative supports by the first part of conn11.md.

A connected J is treated directly by conn11.md. For a component of size ten, the cost is at most ten by the assignment/matching bound in unit10/d9conn.md used in large10.md; the isolated unit costs zero. A component of size nine has cost at most eight by nineSmall.md; it therefore needs a remaining adjacent pair of cost exactly one, and not two isolated negatives. The first three lines cover these cases; for 10+1 the same computation covers two numerical cost tuples. At sizes ≤8 the cost is at most the size; equality requires a full common-core petal cycle by structural/z1-four.md. Full lengths ≥6 are ruled out by the pair cap six and the true-core cubic bound (unit10/pairCore.md; a size-six full cycle would require the three core pairs to have H-degrees at least six and an over-budget cubic). Sizes one and two cannot be full; the upper bounds by size k=1,…,8 are therefore 0,1,3,4,5,5,6,7. This is an upper list, not a claim all values are attainable.

Enumerate integer partitions of eleven with largest part at most eight and all integer costs from zero to those bounds, keeping sum at least nine; sort costs in nonincreasing order within each group of equal sizes only. **17 partitions, 43 cost tuples**. The standalone check eval(outerSource)() on outer.js compares the literal table against this recursion; it returns {splits:43,sizes:17}. Thus in all there are 46 disconnected cost tuples (43+2+1) and one connected branch. Write Δ=11−d_*. A component of k rows at cost k−1 is called near; wiab means two near components of sizes a and b plus the full cycles needed to reach eleven. A lok has one k-component at cost k−2 plus full cycles. A thin case has only full cycles or one near component plus full cycles.

|Actual component sizes|Exact local costs (same order)|Case|Lemma|
|---|---|---|---|
|11|≥9|conn11|conn11|
|10+1|9+0 or 10+0|large10|large10|
|9+2|8+1|large9|large9|
|8+3|7+3|thin 12|Thin|
|8+3|7+2|near83|near83|
|8+3|6+3|loose68 8|Loose|
|7+4|6+4|thin 11|Thin|
|7+4|6+3|pair7465|Pair|
|7+4|5+4|loose68 7|Loose|
|7+3+1|6+3+0|wi71|Wi6|
|6+5|5+5|thin 10|Thin|
|6+5|5+4|pair7465|Pair|
|6+5|4+5|analytic|Price|
|6+4+1|5+4+0|wi61|Wi6|
|6+3+2|5+3+1|wi62|Wi6|
|5+5+1|5+5+0|thin 3|Thin|
|5+5+1|5+4+0|analytic|Price|
|5+4+2|5+4+1|thin 5|Thin|
|5+4+2|5+4+0|analytic|Price|
|5+4+2|5+3+1|analytic|Price|
|5+4+2|4+4+1|wi52|Budget|
|5+4+1+1|5+4+0+0|analytic|Price|
|5+3+3|5+3+3|thin 0|Thin|
|5+3+3|5+3+2|thin 6|Thin|
|5+3+3|5+3+1|analytic|Price|
|5+3+3|5+2+2|analytic|Price|
|5+3+3|4+3+3|thin 9|Thin|
|5+3+3|4+3+2|wi53|Budget|
|5+3+3|3+3+3|lo5|Role|
|5+3+2+1|5+3+1+0|analytic|Price|
|4+4+3|4+4+3|thin 1|Thin|
|4+4+3|4+4+2|thin 7|Thin|
|4+4+3|4+4+1|lo3|Role|
|4+4+3|4+3+3|thin 8|Thin|
|4+4+3|4+3+2|wi43|Budget|
|4+4+3|4+2+3|lo4|Role|
|4+4+3|3+3+3|wi44|Budget|
|4+4+2+1|4+4+1+0|wi21|Role|
|4+3+3+1|4+3+3+0|thin 2|Thin|
|4+3+3+1|4+3+2+0|wi31|Role|
|4+3+3+1|3+3+3+0|wi41|Role|
|4+3+2+2|4+3+1+1|wi22|Role|
|3+3+3+2|3+3+3+1|thin 4|Budget|
|3+3+3+2|3+3+3+0|lo2|Role|
|3+3+3+2|3+3+2+1|wi32|Role|
|3+3+3+1+1|3+3+3+0+0|wi11|Role|

## Proof packets and exact scope

**Packaged route.** This is the original partition ledger. Follow [U11-short.md](U11-short.md) for the files distributed here. Its Thin and Loose proofs use [ThinPrice](../../alternative/U11thinPrice.md) instead of the historical direct runs below. The cost-three singleton case of the shared coverage argument in [conn11.md](conn11.md) uses the ordinary-center exclusion. The [one-defect link search](nearClean.md) for Pair is an independent reconstruction. Both `quick` and `all` run that search; `all` also checks the full d9pieces receipt used by nineSmall.

Unless specified otherwise names are relative to literature/unit11/. The local assumptions, window tests, placement tests, and transposition quotients of the direct joins are in common.md and, where used, nearClean.md. Every split below includes **both signs of the cost-one exceptional cubic** in BPP and every placement of three doubled positives PPP. In the direct join scripts residual placements are overcovered by allowing either sign through the same cost-one cubic mask; an upper bound such as q[t]≤1 for a forced H-triple is applied only when no relevant cubic departure is present. None of the direct methods infers a low sign from an incidence count. A packet using only necessary support/cost implications is not required to reconstruct all the remaining Fourier coefficients.

* **conn11** (author exact): conn11.{md,js,json} covers connected J and separately proves no degree-zero label globally for this inventory. **large10** (author exact): large10.{md,js,json} includes both PPP terminal mask arguments. **large9** (author exact): first nineSmall.{md,js,json} gives the improved universal local cost bound, then large9.{md,js,json} covers (9+2;8+1). All use eval(source)() as specified.
* **Price** (8 splits, analytic): each has Δ=2 and at least one full C5. Each of its three core labels would have price ≥5, impossible by common.md. This uses no local selector.
* **near83** (1 split, author exact): near83.{md,js,json} excludes 8+3 at costs **7+2 only**. Its 30 unmarked eight-families are also the near-eight input for Thin index 12. **Pair** (2 splits, author exact): pair7465.{md,js,json} for 7+4 and 6+5, both sides near. 
* **Loose** (2 splits, author exact): growfull.md, growfull.{js,json}, loose68.{js,json}; all mask shards at partials/g* as detailed there. In particular (8+3;6+3) is k=8; (7+4;5+4) is k=7. No second-stage six-family census is required because the smaller component would be a full C5 at Δ=2.
* **Thin** (12 splits, author exact): thin-main.md, thin.js and thin-main.json, indices 0–3 and 5–12. Index 2 runs all seven first-cycle shards 0–6. (8+3;7+3) is index 12 with the near83.js board collection, supplied as near83-input.js. Index 4 has **no** dependence on an incomplete large direct run: use Budget instead.
* **Wi6** (3 splits, author exact): wi6.{md,js,json}, two near components plus one full cycle. In order (k,l,j)=(7,1,3),(6,1,4),(6,2,3), call eval(wi6Source)(D,k,l,j), D=eval(pieceSource).near() from literature/unit10/d9pieces.js.
* **Budget** (5 splits, author exact given selectors): budget.{md,js,json} covers thin 4 and wi43,44,52,53. Run eval(budgetSource)(D) once for all five. Four two-near branches have no feasible charged count vector. Thin 4 leaves exactly 198 count vectors, all PPP; 54 are cross-component Johnson violations and the last 144 fail complete doubled placement. This single proof is independent of supplemental separate BBB/BBP or wiC4 screens.
* **Role** (10 splits, author exact given selectors): the companion packet [alternative/U11wide](../../alternative/U11wide.md) and its .js/.json files; eval(source+';whole()'). It covers wi11,21,31,22,41,32 and lo2,3,4,5. It uses ordinary and sole-positive selectors and the δ2 all-unit sole-cubic guard of literature/pairdual/sole-b-unit.md in addition to the normal low-degree assumptions. The price ≤45 and terminal gates explicitly cover both BPP and PPP.

The counts of the final eight small-component packets are 8+1+2+2+12+3+5+10=43. Beyond the shared coverage argument, **Budget**, **Role** and the packaged **ThinPrice** alternative use two selector inputs: at an otherwise ordinary center (ordinary singleton, all incident cubic and positive coefficients ordinary, all negatives unit), δ=4 with a Johnson edge or δ=5 with at most two induced components is impossible; at a center with exactly one doubled positive as its only departure besides unit negatives, the induced (δ,t) cannot be (3,1),(3,2),(4,1). Use the local uncharged/active selector reductions of structural/H10-select.md, structural/sole-universal.md, four143 and five43/fiveiso7 as indexed in spectral/pure12-common.md, together with the corresponding ordinary and sole-positive active-center exclusions; **the reductions alone do not suffice**. These hypotheses are per center and never applied to a center hit by two or more residual letters. An incident exceptional cubic, of either sign, invalidates both selector tests. Without the active-center exclusions, these selector-based proofs give existence of a selector, not a contradiction on their own.
