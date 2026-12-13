# Unit negatives through a shared coordinate, four-fold intersection, one exceptional cubic

**Local claim.** The two negative quintics through the coordinate have coefficient −1 and meet in four actual coordinates. No other quintic through it is nonbinary; the singleton coefficient is 1 or 2. Exactly one incident cubic gives \(b_e=-1\) or 2, and the other incident b are binary. Under the pair-one selfdual derivative identities there is no such bounded derivative.

Read mix3-lemma.md for the seven-mode derivation and spectral/overlap4deriv.md for the base projection algorithm. Run

~~~sh
node mix3full.js > mix3full.json
~~~

A mode argument restricts to that mode, not a sample of roots. The two exterior-endpoint modes 1 and 8 advance in consecutive half-open intervals of 30 preliminary roots, cutting the last interval at nroots. The other modes use a single range. These ranges cover every post-trim canonical core, and all assignments for each root remain within one range. Clearing a cache only causes exact recomputation. The combinations of all three shared labels and both wings are still matched by the same five-link search.

## Exact exterior parity closure

The terminal search differs from the simple increasing-list implementation of the base proof because the largest tail here has 16 quartets. In finish the arrays tcount and ecount store known counts at exterior triples and pairs respectively, including those already chosen during this search. An unknown quartet is contained in the eight exterior labels. Its coefficient is binary. No triple has final count above two and no exterior pair has final count above five, except mode 0 allows six.

With r further quartets to choose, every pair already used or whose activity domain forces one must finish active. Thus a final count of at least four is required, relaxed to three in mode 0. Its deficit cannot exceed r and the sum of these deficits cannot exceed \(6r\). An exterior triple with odd count requires one more incident quartet; there can be at most \(4r\) such triples. If one is chosen, branch over every unused admissible quartet touching it. Each completion needs exactly one such quartet by the cap of two. Keep any earlier lower bound on quartet index, but do **not** impose a new one in this branch.

If there is no odd count, any nonempty completion requires at least five quartets: the four triples of its first quartet each require a distinct other quartet. For \(r\ge5\) try every admissible least remaining member, restricting all subsequent members to larger indices than that member. These are exact branches; no array order is assumed where the parity branch does not permit it. A leaf checks all final incidences, activities, signs and the two direct evaluations in mix3-lemma.md. The counts marked “terminal tests” below are leaves tested after these propagation rules; “parity” denotes those also passing all triple totals. The objective is exclusion, so path counts need not represent distinct derivatives.

## Coverage

The six exceptional-pair positions are covered by seven modes because the wing–wing placement is split according to whether an internal triple has T=2. All cases include both admissible signs. Here “joined” is the number of cores remaining after the five histogram families agree on their pair projections.

|mode|initial|trim|ranges|joined|column multisets|complete lifts|largest tail|terminal tests|parity|exact signed pairs|bounded|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|0|97|93|1|45|38978|13236|3|385|147|0|0|
|3|296|281|1|94|21761|166902|0|14|14|12|0|
|9|444|415|1|161|18218|8644|3|230|79|79|0|
|24|129|113|1|34|623|1339|0|0|0|0|0|
|25|12|6|1|0|0|0|0|0|0|0|0|
|1|240|234|8|122|144106|36611|16|65|21|21|0|
|8|237|225|8|128|93536|82867|3|12|6|0|0|

Across these searches there are 706 terminal tests and 267 triple-parity passes, of which 112 pass the exact pair, sign and activity checks. In every one of these last tests the maximum absolute value of the unnormalized signed Walsh sum is 32, whereas at most 16 is allowed. These are tests, not a count of inequivalent supports. Among all ranges the largest single-link DFS count is 61153, the largest multiset search count is 92658, and the largest cover search count is 295541, below their respective fail-fast limits. Mode 0 overlaps the (1,1) component of mix3free; do not count it as a second exclusion.
