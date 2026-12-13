# Reproducing the checks

## Lower bound and comparison

From the repository root, use Python 3.10+ without optimization:

```sh
python -B lower-bound/verify_witness13_from_artifacts.py
python -B lower-bound/compare.py
```

The first command checks the August construction offline. The second checks inequivalence against a pinned Lean source from Wei et al. See the [lower-bound note](lower-bound/) for offline use and regeneration. These Python checks are separate from the Node.js suite.

## Upper bound and package integrity

Run commands from the repository root. The quick suite uses Node.js built-ins only. Run it before editing the archive. To check a modified copy of the proof, compare it with a clean checkout first.

```sh
node check.cjs
```

The command stops at the first failed stage and returns a nonzero exit status. The five stages can also be run separately:

| Command | What a pass establishes |
| --- | --- |
| `node verify-files.cjs` | The listed files match the SHA-256 manifest, required entry points are present, and syntax and literal relative imports pass the package checks. |
| `node verify-quick.cjs` | Seven selected computations reproduce the reference outputs, including two checks of the P666 bounds. |
| `node spectral/check-two-light.cjs` | Recompute the corrected mixed differences and the incidence-five continuation for all four remaining link pairs. |
| `node structural/check.cjs quick` | Sixteen checks of structural data, normalization, inventory and selected cases pass. |
| `node literature/unit11/replay-U11.cjs quick` | The partition ledger, reconstructed nearClean check, ThinPrice, wide and budget checks agree with the supplied results. |

## Beyond the quick suite

1. Start with the [dependency map](proof/global-proof-final-root.md). Derive the normalized Boolean problem before adopting any graph constraints. Check the external classification in [Sources](CREDITS.md), including the distinction between the two figures.
2. Follow the replay instructions for [structural reductions](structural/REPLAY.md), [computational cases](computational/REPLAY.md), [construction](construction/README.md), [alternative arguments](alternative/MANIFEST.md) and [support classifications](literature/README.md). Each has its own hypotheses and scope. Paths in working notes may be relative to their section.
3. For each reduction, check that the children exhaust the parent case, that symmetry preserves every constraint, and that each terminal inequality is strict where required. Matching counts alone cannot establish these facts.
4. To run the longer U11 suite, use the command below. It covers **that stage only**. Read the [two hand eliminations](literature/unit11/large10-terminal.md) alongside its output. The raw terminal count for that branch need not be zero.

```sh
node literature/unit11/replay-U11.cjs all
```

For the 122-edge graph census, run `node structural/replay-122.cjs` to compare all 40 shards of each of the three passes. This can take a long time. To select individual shards, append their zero-based indices, e.g. `node structural/replay-122.cjs 18`. A subset does not establish the full exclusion. See the [audit notes](proof/audit-notes.md) for two optional cross-checks.

For the two-heavy branch run `node structural/z0-double6-relaxed.cjs`. This intentionally omits an unsupported pruning rule. The intermediate counts are described in [the six-unit note](structural/z0-double6.md).

There is no single command here for every upstream enumeration or human-readable deduction. See [replay status](REPLAY-STATUS.md) for the boundary between reproduced checks and archived results.

## File integrity

The manifest authenticates file contents relative to the supplied list, not the identity of the author. Verify against a trusted release. The checker ignores Git metadata but reports unlisted files in the working tree. Run `node verify-files.cjs --write-manifest` **only when preparing a new release**, not to fix a failed verification.
