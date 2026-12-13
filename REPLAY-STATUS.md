# Replay status · 13 December 2026

The release checks were run on Windows with Node.js 24.14.0. The quick suite reproduces results in the supplied files; it is not independent peer review.

| Suite | Scope | Result |
| --- | --- | --- |
| Main | PPP v2, P666 universal, fixed-integer P666 validator, U11 ThinPrice, BPP e = 9, twin-777 parity, short z = 2 check | 7 passed |
| Two light links | Corrected shift table and all four remaining pairs at incidence five | 1 passed |
| Structural | Fixtures, counters, inventory and representative selector cases | 16 passed |
| Eleven negative units | Outer partition table, nearClean, ThinPrice, wide and budget | 5 passed |

## Additional audit runs

The audit replayed the U11 driver cases individually, including the full nine-row check, both large component cases, the joins and the reconstructed one-defect link test. The two remaining large10 rows require [manual reasoning](literature/unit11/large10-terminal.md). It also replayed the ordinary all-active tests, the 30 primary single-P groups and the 777, 876 and 877 supplemental checks. The two-active groups were replayed for both center types.

The three 122-edge searches (g97, near26 and lowloss) were replayed across all 40 residue classes each. All 120 outputs matched their complete stored JSON entries. The packaged [replay driver](structural/replay-122.cjs) implements the same per-shard comparisons and was also tested separately on shard 18. The 121-edge minimum-degree-23 check covered all 438 roots.

Both optional SAT backends rejected all four surviving two-light pairs using the same alternative encoding. This is a cross-check of the incidence-five continuation, not an independent census of links.

The [audit notes](proof/audit-notes.md) distinguish corrections from independent checks. This is not a claim that every historical search, every upstream enumeration or the original external graph classification was independently rerun. Timings in earlier notes refer to particular runs.

The proof also depends on the stated graph classification, the completeness of case generation, and terminal arguments in the text. See the [verification guide](VERIFY.md) for the next steps.
