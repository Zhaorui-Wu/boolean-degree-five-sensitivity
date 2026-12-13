# Unit-negative and derivative certificates

This directory is one part of the normalized Boolean (14,5) proof. It does not by itself establish the initial normalization, the graph-distance bounds or the final exclusions at active centers. The calculations are ordinary finite JavaScript enumerations. Each accompanying proof explains the domain, symmetries, pruning inequalities and the interpretation of the receipt.

## Reading order

1. **Local identities.** Start at `disjoint/dual0.md`. The `free/`, `single/`, `singleton/`, `pair/`, `pairdual/`, `overlap1/`, `positive/` and `tri/` directories treat specific incident derivative profiles. The scope is local to the distinguished coordinate, with restrictions on the other incident coefficients stated separately in each proof. An original pair of quintics intersecting in r labels gives two derivative quartics intersecting in r−1.
2. **Nine negative units** (R=5) and **ten negative units** (R=4): read `unit9/nineunits.md` and `unit10/tenunits.md`. Use the already established global d≥9; discussions of d=8 give historical or independent alternatives, not steps required by this route. The technical assignment-graph and board arguments in `unit10/d8conn.md` and `d8disc.md` are retained where cited. The direct d=8 diagnostic runs and nonessential alternate-order traces are not prerequisites.
3. **Eleven negative units** (R=3): read `unit11/U11-short.md`, the full split table in `unit11/elevenunits.md` and the hand terminal argument in `unit11/large10-terminal.md`. For the 12 Thin cases other than index 4 and both Loose cases, use the short integer certificates of `alternative/U11thinPrice` instead of the older direct joins mentioned in the table. Index 4 is a Budget case. The ten Role cases use `alternative/U11wide`. The active-center exclusions and local hypotheses remain necessary. `unit11/helly.md` gives an alternative connected-case argument.
4. The other inventories, global graph fixtures, local active-center and lower-incidence results are in the other sections of the proof package. In legacy references `bool145-alternative-NAME` denotes `alternative/NAME` under the package root. A reference to BBsplit is to the extra computation documented in BBboth.md, not a separate third proof.

## Replay

Use recent Node.js in CommonJS mode. The following commands run from the package root; no third-party package is needed. They leave the original receipts untouched.

```sh
node literature/replay-U9-U10.cjs U9
node literature/replay-U9-U10.cjs U10
node literature/unit11/replay-U11.cjs quick
node literature/unit11/replay-U11.cjs all
```

The first driver also accepts individual module names, for example `node literature/replay-U9-U10.cjs d9last d9last433`. It obtains the complete local near-component list from `unit10/d9pieces.js` and supplies fresh copies to the four overlay verifiers. The two terminal argument lists are [3,3,4] and [4,3,3] respectively. The former uses the receipt named d9last334.json. The U11 driver expects the two named alternative modules and their JSON receipts alongside this directory in `alternative/`. Individual verifiers can be slower than the quick run; a full proof review includes the hypotheses and hand deductions, not just the program outputs.

For the derivative modules, run each command in its corresponding proof note from that module's directory. Examples, from the package root:

```sh
node literature/disjoint/dual0.js
node literature/pair/specialunit0.js
node literature/pair/specialunit12.js
node literature/positive/pos78.js
node literature/positive/twoD.js
node literature/pairdual/dual0c.js
node literature/pairdual/dual1c.js
node literature/pairdual/dual3c.js
node literature/pairdual/mix3full.js
```

Where a note illustrates redirection into the reference filename, direct the output to **a separate new file** instead and compare parsed JSON. For export-only scripts, e.g. `node -e "console.log(JSON.stringify(require('./literature/pair/bigb.js')()))"`. `pairdual/sole-b-unit.md` is the coverage index for all actual intersections with two negative units and a single exceptional cubic, including the multi-program mix2unit ledger. Follow its mode table and associated proofs; one sampled mode is insufficient. For actual intersection three in the ordinary or exceptional-singleton branches the authoritative computation is the independent six-core route under `spectral/` as specified in the main proof. No obsolete chart-based dual2c receipt is an input.
