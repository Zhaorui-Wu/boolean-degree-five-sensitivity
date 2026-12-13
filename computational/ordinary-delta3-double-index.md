# Ordinary local degree-three column, weights (2,1,1): exhaustive exclusion index

All paths are relative to the proof root. Assume normalized self-dual Boolean f on fourteen coordinates of real degree ≤5, f(∅)=0, f=1 on every singleton and pair, and 16(1−2f)=Σ k_S χ_S. At the marked coordinate o suppose k_o∈{1,2}, all marked cubics are 0 or −1, and all marked quintics are 0 or 1 except for three distinct negatives of weights −2,−1,−1. No condition on the off-marked coefficients or the total inventory is used. These are the ordinary derivative hypotheses of computational/U0222-PROOF.md, with precisely the indicated changed negative masks and weights. The conclusion is that this local configuration cannot occur.

Delete o from the exceptional supports to get quartets D,U,V, where D is double and U,V are units. Let t be the common triple intersection size. Let x,y,z be sizes of the D−U, D−V, U−V pair-only regions respectively. Exchange U,V to take x≤y; do NOT sort z with them. The private sizes at D,U,V are d=4−t−x−y, r=4−t−x−z, s=4−t−y−z. Distinctness requires each of t+x,t+y,t+z at most three, and all seven region sizes must be nonnegative integers. Conversely each such tuple fits on thirteen labels since the union has at most twelve. Venn sizes classify up to relabeling, with no further weight choice. The resulting 45 strings txyz appear exactly once below. computational/ordinary-delta3-double-index.js and .json reproduce this elementary enumeration and the partition.

| Roles | Criterion and proof packet |
|---|---|
| 0000, 0001, 0002, 0003 | d=4: literature/tri/tri211.md and tri211.js |
| 0010, 0020, 0030 | a unit isolated, remaining two overlap: literature/tri/tri1mixed.md and tri1mixed.js at weights 2,1 |
| 0011, 0012, 0013, 0021, 0031, 0110, 0120, 0130, 1000, 1001, 1002, 1010, 1020 | connected with a three-private block: spectral/privateMix.md and privateMix.js; its six uncolored signatures permit every weight ordering |
| 0022, 0111, 0112, 0113, 1011, 1012, 2000, 2001 | d=2 and t+z≥1: spectral/Dfull.md with Dfull.js and Dnull.js (including roots 0 and 38) |
| 0121, 0131, 0220, 1021, 1110, 1120, 2010 | r=2 and t+y≥2, or s=2 and t+x≥2: computational/mixU-PROOF.md and mixU-ledger.json. Use mixU-base.js, the D=2,3 references there and **mixU-hard-v3.js** for D=4,5. Exactly two private labels at the chosen unit, and opposite union ≤6. |
| 0122, 0221 | spectral/T0122-211.md, T0122-112.md; T0122.js at 211,112 respectively; masks 39,89,30 |
| 0222 | computational/D0222-PROOF.md with D0222.js; masks 15,51,60 |
| 1111 | computational/D1111-PROOF.md with D1111-hist.js at 112; masks 39,75,29 |
| 1112, 1121 | spectral/T1112-211.md, T1112-112.md; T1112.js at 211,112 respectively; masks 39,27,29 |
| 2011, 2110 | spectral/T2011-211.md, T2011-121.md; T2011.js at 211,121 respectively; masks 23,15,43 |
| 2111 | spectral/connected2111mix.md and connected2111mix.js at the one-double multiset |
| 3000 | computational/D3000-PROOF.md with D3000.js and broad ledger there. No inactivity guard is used. |

These are complete authored finite exclusions at the stated scopes; the index supplies the disjoint case split and not a claim that all ledgers were independently rerun end to end. In particular Dfull, mixU, D3000, D0222, D1111 and several Txxxx packets rely on complete author receipts plus mathematical audits and selected root replays, as recorded separately. Older pilot or superseded variants are not needed. There are no additional weighted roles under the stated assumptions.

Combined with ordinary-delta3-unit-index.md, a globally ordinary zero-residual configuration with at most one negative double has no coordinate of negative incidence three. Using the separately verified δ0,δ1,δ2 exclusions (for δ2 retain the corrected overlap3-v2 packet), every coordinate then has δ≥4. Thus h=14 in the inventory with 11 units and one double, and 60−56=4 total incidence excess. This statement neither excludes the h=14 search by itself nor treats two doubles at one marked coordinate, a marked coefficient departure, or a non-normalized function.