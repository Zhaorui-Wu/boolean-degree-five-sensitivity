# Ordinary local degree-three column, weights (1,1,1): exhaustive exclusion index

Work relative to the proof root. Assume a Boolean fourteen-coordinate f of real degree ≤5, f(∅)=0, f=1 on every singleton and pair, f self-dual. Use 16(1−2f)=Σ k_S χ_S, as usual. At a marked coordinate o alone suppose k_o∈{1,2}, k_oij∈{0,−1} on all 78 marked cubics, k_{o+F}∈{0,1} on four-label F except for exactly three values −1. These local conditions will be called *ordinary* here. No condition on signs away from o, the number of other negatives, or other columns' degrees is needed beyond the stated global normalization. The conclusion is that this local configuration cannot occur.

Delete o from the three negative supports. Let t be the common intersection size; x≤y≤z the cardinalities of the three pair-only Venn regions. Each of the three private regions is thereby determined, with size 4 minus t and its two incident pair-only sizes. Distinctness and nonnegativity give 0≤t≤3, 0≤x≤y≤z≤3−t, t+y+z≤4. Conversely these conditions realize three quartets on at most 12 of the available 13 labels. Since all weights are equal, sorting loses nothing. The exact 25 possibilities and proof packets, grouped disjointly, are:

| txyz | Proof and replay reference |
|---|---|
| 0000, 0001, 0002, 0003 | literature/tri/tri111.md and tri111.js (take the block disjoint from the other two) |
| 0011, 0012, 0013, 1000, 1001, 1002 | spectral/private3.md and private3.js (one block has three private positions) |
| 0022, 0112, 0113, 1011, 1012, 2000, 2001 | computational/twoU-PROOF.md, twoU-anchor-verification.md, twoU-base.js and the **corrected** twoU-hard-v2.js; use the active manifest plus the corrected hard receipts, not the superseded hard-only proof |
| 0111 | computational/U0111-PROOF.md and U0111-v2.js, U0111-v2-ledger.json |
| 2111 | spectral/connected2111.md and connected2111.js |
| 3000 | computational/tri3000-PROOF.md and tri3000.js |
| 2011 | spectral/U2011.md and U2011.js (unrestricted, not U2011guard) |
| 1112 | spectral/T1112-111.md and T1112.js at argument 111 |
| 0122 | spectral/U0122.md and U0122.js |
| 1111 | computational/U1111-PROOF.md and U1111.js, U1111-ledger.json |
| 0222 | computational/U0222-PROOF.md and U0222.js, U0222.json |

This is an index to finite mathematical arguments, not an independent certificate of every underlying search. Full authored coverage and a full independent replay are different provenance. In particular the twoU-hard-v2 and U0111-v2 corrections must be retained; their author-full results plus independent proof audits and selected hard checks should not be described as whole independent reruns. U0222 was independently fully replayed by root. Where an older source refers to the single-link chart generator of overlap3-PROOF, the corresponding generator remains valid; for the standalone δ2 result use the corrected overlap3-v2 packet, not the superseded optional-bound version.

Immediate transfer: every ordinary column with only unit negatives has δ≠3. Combining separately proved δ0,δ1,δ2 exclusions gives δ≥4 at such a column. Thus a pure unit ordinary inventory with N negative supports requires 5N≥56 regardless of the arrangement. With a single double D, every low (δ=3) is in D and there are at most five lows. This does not exclude δ≥4, columns carrying residual departures through o, non-self-dual settings, or mixed weights at the marked coordinate.