# Reading and replaying the link and star arguments

This directory supplies local necessary conditions and several exclusions for a putative normalized self-dual solution on 14 bits with all pairs true. It is not by itself a proof of the reduction to that setting, of the global inventory case split, or of the incidence results that select a center. All paths below start at the package root unless they are names of files in this directory.

## Mathematical order

1. Read `Basics.md` and `h6.md`. The true-triple continuation is unconditional in this normalization; the bound h_P≤6 additionally uses the independent cost estimate C_neg≥9. The latter is needed before the disconnected-link exclusion. The local coefficient identities do not depend on any inventory enumeration.
2. `triang.md` gives exactly seven possible uncharged-pair projections. The disconnected pair is excluded by `projective.md`; the connected size-12 shape is incompatible with any other incident uncharged pair by `icoadj.md`. For two incident size-10 shapes the three common-root cases are `ten4.md`, `ten5.md`, `ten0.md`. Thus, for three or more uncharged neighbors at one center, the local projection sizes lie in 6 through 10 and at most one is 10. This argument is independent of whether the center has positive doubled coefficients elsewhere.
3. `OrdinaryStar.md` proves the all-active exclusion for any ordinary center of incident negative count at most five, with no overlap assumption, allowing arbitrary off-center costs. The separate zero-, one- and two-active proofs and their precise hypotheses are in `ordinary-universal-atlas-root.md` and its references. **Only** the one-active exclusion uses the additional center overlap and no-other-all-active hypotheses of that assembly. In particular one must not infer an unconditional exclusion of all such ordinary centers merely from the all-active test.
4. For a selected center carrying one doubled positive, use the separate proof in `P-atcenter-universal-atlas-root.md` and the cross-index below. The ordinary-center cost tables cannot simply be reused without amendment.
5. `U11SB.md` and `U11Q.md` together exclude eleven unit negative quintics with a single cost-three departure. `U11PPP.md` gives an independent incidence argument for eleven unit negatives and three doubled positives. `U11PPP9.md` can replace the nine-row input in the PPP proof. Their upstream hypotheses, including d≥9 and the ordinary and one-double selection results, must be supplied by the other chapters.

## Reproduction

From the archive root use a current CommonJS-enabled Node.js runtime (no third-party packages). The .js files are local proof programs, not precompiled binaries. For programs returning a report use the specified wrapper or function; directly invoking a file of bare function declarations does not check anything.

```sh
node construction/verify-links.js
node construction/verify-ordinary.js
node -e 'const a=require("node:assert/strict"); for(const k of ["U11PPP","U11PPP9"]) {a.deepEqual(require("./construction/"+k+".js")(),require("./construction/"+k+".json"));console.log(k,"OK")}'
```

* The link wrapper checks the surface lists against the all-active input, the disconnected projection and all nine supplied icosahedral adjacency dual arrays, then the 42, 121 and 291 nontrivial size-10 atlas orbits. For a short check pass `quick`; the other separate modes are `ten4`, `ten5`, `ten0`. The exact icosahedral arrays are `icoadj0.json` through `icoadj8.json`.
* The ordinary wrapper runs the complete integrated test `OrdinaryStar.js` one group at a time. To split, supply explicit signatures as arguments, e.g. `node construction/verify-ordinary.js 666 777`. Groups are all 30 sorted triples listed as object keys in `active3.json`. That file is only a primary-stage cross-check, not an exclusion of the 766 remaining placements; its negative/zero unresolved margins are not accepted as proof. A successful unsharded wrapper also verifies exact coverage of all 52,751 raw placements and both singleton cases for all residual representatives. No scripts need network or solvers. The larger runs can take tens of minutes; a timeout or thrown error is not an exclusion.
* Floating arithmetic in the dual generators proposes integer arrays only. The checks of lower bounds and all combinatorial tests use exact integer comparisons as described in the chapters. Equal margins to the illustrative run are not required if regenerated array proposals differ; coverage and positive lower bounds are required. The PPP programs have no floating optimizer, and their reports can be compared exactly.

### Modular cross-checks

`active3.md` records the primary atlas separately; `active3.js` supplies the geometry shared by other proofs. The primary report can be reproduced by evaluating its source followed by `tripleStar().R`. Modular sources `tree3.js`, `joint.js`, `outer.js`, `universal.js`, `broad.js`, `uW.js`, `transferAll.js` retain selected individual routines for independent replays. `outer.md` and `uW.md` describe the triangular-cost dynamic program and the five-label orbit split. `replay-supplements.js` runs the universal joint-price exceptions for any of 666,766,776,777,866,876,877,887,988. Its scope is a proper subset of the all-active test: use the ordinary wrapper above for the full proof. Older single-inventory pricing helpers, if present in a modular generator, are never used in the universal acceptance test.

## One-double center cross-index

Use `P-atcenter-universal-atlas-root.md` for the authoritative scope. Only the local counting and energy correction in `triplestar-P-center-root.md` are needed, **not** any historical pure-inventory completion of the two 666 placements. The main root programs are `triplestar-twoedge-P-root.js` and `triplestar-threeedge-P-root.js` with the primary coverage report `P-primary-verified-tail-coverage-root.json`. To reproduce the active layouts, compare the port geometry in `active3.md`. The one-active exceptional leaves are handled separately in `structural/soleP.md`.

* **666:** `spectral/P666.md` and its universal joint test, or the optimizer-independent `computational/P666-validator.md`. In the computational directory evaluate P666-validator.js and call the resulting function on the concatenation, in order, of P666-linked.json and P666-opposite.json.
* **777,876,877:** `structural/AP.md`. In structural/ concatenate AP.js, Pfirm.js, AP-check.js with newlines. Call verifyAP(k) for each string signature k and compare AP-777.json, AP-876.json, AP-877.json and the AP-ledger.json coverage summary. The five last fixed positions in the second module are 15, 39, 45, 99, 102. The support restriction uses the private-tip argument of `structural/z1-two.md`.
* **766,776,866,886,887,888,976:** `computational/pure13-AP.md`. In computational/ merge pure13-AP-input-small.json and pure13-AP-input.json as an object indexed by the seven signatures. Call the function from pure13-AP.js for each signature and its raw list. Compare pure13-AP-{signature}.json. Concatenate the result lists R restricted to rows where left is nonempty. Append pure13-AP-y.js to the first source and evaluate the resulting function on that combined list, comparing pure13-AP-y.json. See also `computational/REPLAY.md`.

These lists cover the nontrivial one-double supplements, not modified versions of the ordinary-star terminal bounds. Each center carrying more than one local departure requires other arguments.
