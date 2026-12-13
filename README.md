# The maximum sensitivity of a Boolean function of real degree at most five is 13

**Zhaorui Wu · 13 December 2026 · Computer-assisted proof**

[Proof overview](proof/overview.md) · [Dependency map](proof/global-proof-final-root.md) · [Verification guide](VERIFY.md) · [Audit notes](proof/audit-notes.md) · [Sources and attribution](CREDITS.md)

For a Boolean function, the sensitivity at an input is the number of single-bit flips that change its value. Let $B_5$ be the largest such number over all inputs and all Boolean functions of real multilinear degree at most five, in any finite dimension.

**Claim: $B_5 = 13$.** The lower bound was already known from [Wei et al.](CREDITS.md). This repository also includes [an independent witness and verification programs](lower-bound/), obtained on 12 August 2026 and not released at the time. Its truth-table weight (3,584 versus 4,096) proves NPN-inequivalence to their published witness. We make no priority claim for the lower bound.

The main contribution is the upper bound: we rule out a function on 14 bits satisfying

$$
f(0)=0,\qquad f(e_i)=1\quad(1\le i\le 14),\qquad \deg_{\mathbb R} f\le 5.
$$

Any counterexample in higher dimension would restrict to one of this form. The result concerns degree five only; it does not determine the asymptotic degree–sensitivity exponent.

## How the proof was developed

Six **GPT-6.3 Astra Max** agents working in parallel completed the main body of the proof **within nine hours**. During a subsequent [independent audit](proof/audit-notes.md), a separate team of AI agents identified and corrected one substantive mathematical error and filled several gaps in the supporting material.

## How to read the proof

The key reduction replaces a search over truth tables by an integer budget of just 14. The budget limits the negative coefficients in the Walsh expansion. A second constraint comes from a hypergraph on the same 14 coordinates. The proof combines the two constraints to exclude the remaining support patterns.

| Step | Question | Start here |
| --- | --- | --- |
| 1 | Why does every counterexample give a self-dual one? | [Normalization and graph premises](structural/upstream.md) |
| 2 | Which signed coefficient patterns can occur? | [Inventory](structural/z0-inventory.md) and [center selection](spectral/center-routing.md) |
| 3 | Which local patterns can be excluded? | [Ordinary centers](proof/ordinary-universal-atlas-root.md) and [centers with one +2](proof/P-atcenter-universal-atlas-root.md) |
| 4 | What happens with eleven negative units? | [Component argument](literature/unit11/U11-short.md) and [the alternative split](proof/global-proof-final-root.md) |

For a short example of the combinatorics, see the [connected case](literature/unit11/helly.md). The [dependency map](proof/global-proof-final-root.md) specifies which versions of the finite checks the argument uses.

## Run the quick checks

From the repository root, with Node.js 24 (tested with 24.14.0):

```sh
node check.cjs
```

No npm installation is required. This checks file integrity and replays selected calculations, including the corrected two-light, P666 and PPP checks. **It does not certify the entire theorem.** See [what was replayed](REPLAY-STATUS.md) and [how to check the remaining arguments](VERIFY.md).

## Status and scope

This is a research release, not a peer-reviewed publication. The argument combines mathematical deductions, a published classification and finite computations checked with integer arithmetic. Numerical optimization proposes candidate inequalities; only the exact checks are used to exclude cases.

For a reproducible citation, identify the exact release or commit you checked. When reporting a discrepancy, please include the proof section, command, Node.js version and first differing output.
