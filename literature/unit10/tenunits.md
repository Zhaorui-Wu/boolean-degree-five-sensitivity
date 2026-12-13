# Exclusion map: ten unit negatives

Target: normalized self-dual all-pair-one problem on 14 labels, with exactly ten negative quintics, each −1. No restriction on the remaining signed count profile beyond the global identities (in particular \(R=4\)). The argument addresses all 74 corresponding signed profile rows together by support bounds. It is not a reduction to zero residual, and does not use archived no-free or L1 assumptions.

## Inputs

* Global identities and inventory: structural/z0-shadow.md, z0-inventory.md, z0-repair.md, z0-122.md and structural/g97-proof.md. The minimum-26 and \(K\ge14\) conclusions of the last are used **only for d=8**. The ordinary pair bound six and \(h(A)\le7\) on a unit negative are used throughout. Structural/z1-four.md is used for component sizes ≤8. See also literature/unit9/xconn.md and xjoin.md for matching and exact overlay details, and c333.md for cancellation and pair arguments.
* u10-low.md and u10-low2.md in this directory give low-label and union bounds, including the derivative guards cited there. The principal low-degree dependencies include structural/z0-inventory level 2, literature/pair/bigb.md, pppb.md and the no-negative guards in literature/unit9/xconn §1. Positive and signed guards for the more detailed local profiles are itemized in d9minor.md and d9one.md. In particular the ordinary all-unit third-degree exclusion is computational/ordinary-delta3-unit-index.md; for actual intersection three with an exceptional singleton use spectral/overlap3derivUnitsWide, **not** any superseded dual2c receipt. The BB-only unit local exclusion in d9one and d9last uses the author-complete, proof-audited alternative BBexterior/BBboth/BBsplit packet; not every one of those external runs has a separate root replay.
* Internal local tests here: fullpp, pairCore, cleanCube, star, center, Xedge. Each has a .md proof and .js/.json checker/ledger pair. center derives its six-label domains from the clean template and spectral/pure14-triangle-seven/eight, without relying on any ordinary cap away from the two clean pairs. Neither cleanCube2 nor sharedcore nor pair/twopairc is required here.

## Exhaustive branch list and replay

Write J for **actual** four-overlap connectivity, d for minimum repair cost. We have d≥8.

1. d=8, connected J: d8conn.md (analytic). Disconnected J: d8disc.md with d8disc.js and d8disc.json.
2. d≥9, connected J: d9conn.md with d9conn.js and d9conn.json.
3. d≥9, disconnected J: d9pieces.md with d9pieces.js and d9pieces.json. This gives 14 partitions, whose notation is near-component size followed by full-cycle lengths. The three cases containing C6 are excluded by pairCore.md because a true core T with six forced H-neighbors at each pair has \(t_T\ge3\). The other eleven are split as follows:
   * d9minor: (0;5,5), (0;3,3,4), (1;4,5), (2;3,5), (2;4,4), (5;5), (6;4), (7;3).
   * d9one: (1;3,3,3).
   * d9last.md: (3;3,4) via d9last.js, (4;3,3) via d9last433.js, with the extra terminal tests described there. d9last433-diagnostic.json records the two last diagnostic assignments in a different test order and is not an input or coverage certificate.

For each standalone JS verifier above use eval(source)() or its CommonJS export, matching the same-stem JSON. The four overlay verifiers require the generated local census. For example from this directory under Node, compare the following results to d9minor.json, d9one.json, d9last334.json, d9last433.json respectively:
~~~
const near=require('./d9pieces.js').near();
require('./d9minor.js')(near);
require('./d9one.js')(near);
require('./d9last.js')(near,[3,3,4]);
require('./d9last433.js')(near,[4,3,3]);
~~~
All are **unsliced**: no shard schedules or partial exploratory results are needed. Permutations, relaxed choices, and duplicate canonical encodings mean counts in individual ledgers need not count inequivalent geometric orbits. Only the exhaustive inclusion and zero terminal counts are used.
