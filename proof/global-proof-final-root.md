# Proof dependencies and scope of the finite checks

The fully sensitive Boolean (14,5) function does not exist. If any degree-at-most-five Boolean function had sensitivity at least 14 at a point, restrict to fourteen sensitive coordinate directions, XOR the input with that point, and complement the output as necessary. This would give the excluded normalized initial problem. The existing degree-five thirteen-sensitive witness gives the reverse bound; B5=13. No claim is made about the asymptotic exponent, human peer review, or publication priority.

[Overview](overview.md) · [Replay instructions](../VERIFY.md) · [External inputs](../CREDITS.md)

## 1. Reduction before any case eliminations

Begin with [the upstream proof](../structural/upstream.md). Self-dualization preserves existence. The odd integer spectrum has budget $14-6z$ for $z$ false pairs. Exclude $z=1$ and $z=2$ before using the all-true pair layer. Check the order of the exclusion of −4 there. The repair bound $d\\ge9$ and minimum degree 24 for every optimal 121-edge repair are established without appealing to subsequent exclusions of negative spectra. The external enumeration premise is Markström–Talbot, Figure 1, together with the [credited graph representatives](../structural/z1-near.md).

## 2. Signed inventory and local exclusions

The [direct count](../structural/upstream-counts.md) has 726 rows after the incidence screen. For the logical order, first eliminate −3 by [§E](../structural/upstream.md) before using the stronger §F screen. The 23 rows with −3 in the numerical table merely report an arithmetic partition. The 703 remaining rows split as follows:

| Negative coefficients | Profiles | Where the exclusion is proved |
| --- | ---: | --- |
| Two −2s and 3–8 units | 136 | [3](../structural/z0-double-small.md), [4](../structural/z0-double4.md), [5](../structural/z0-double5.md), [6 with weakened pruning](../structural/z0-double6.md), [7 and 8 by incidence](../structural/upstream-counts.md) |
| One −2 and 6–11 units | 280 | [H6 through H9](../alternative/MANIFEST.md), [H10](../structural/H10-select.md), [H11](H11-excluded-root.md) |
| Only −1s, 9–14 units | 287 | [U9](../literature/unit9/nineunits.md), [U10](../literature/unit10/tenunits.md), U11 below, U12–14 via the selectors below |

For the corrected two-light step of U12, use [the incidence-five argument](../spectral/pure14-triangle-anyunit.md), not the former unrestricted exclusion. The [audit notes](audit-notes.md) explain the difference.

For U14, U13 and U12, follow the [pure-14 reduction](pure14-excluded-root.md), [pure-13 SB reduction](pure13-SB-excluded-root.md) [U12 common bounds](../spectral/pure12-common.md) and [center routing](../spectral/center-routing.md). The [ordinary](ordinary-universal-atlas-root.md) and [single-P](P-atcenter-universal-atlas-root.md) exclusions apply only to the indicated centers. The selection arguments must supply suitable centers, not extend those exclusions to multiply marked points.

## 3. U11: two routes from the shared premises

### A. Partition by overlap components

Read the [full argument](../literature/unit11/elevenunits.md) with the [coverage table](../literature/unit11/U11-short.md). The connected case is separate from the 46 disconnected cost tuples, of which 43 have only small components. Follow the table through conn11, large10, nineSmall, large9, near83, Pair, Wi6, Budget and U11wide. The [ThinPrice separators](../alternative/U11thinPrice.md) give a shorter integer check for the long Thin/Loose calculations.

**Two raw terminals survive large10.** Their [hand eliminations](../literature/unit11/large10-terminal.md) are part of the proof.

### B. Partition by signed counts

| Family | Count | Argument |
| --- | ---: | --- |
| S present | 20 | [Singleton exceptions](../structural/pure11-S.md) |
| BBB | 4 | [Three cubic exceptions](../computational/pure11-BBB.md) |
| One cost-three exception | 4 | [SB](../construction/U11SB.md), [Q](../construction/U11Q.md); s4 alone contradicts the signed sum |
| BBP | 3 | [Two cubic exceptions](../computational/pure11-BBP.md) |
| BPP | 2 | [One cubic exception](../spectral/pure11-BPP.md) and [e = 9 check](../spectral/pure11-BPP9.md) |
| PPP | 1 | [Three positive doubles, v2](../construction/U11PPP.md) |

This route uses the local exclusions only where their premises hold. Use PPP v2 for the exact search at $6\\le e\\le9$. The corrected roots for 6 and 7 account for the sole C4 PP case and the previously missing C3 + C3 + C4 + isolate. The earlier v1 is not a premise. The recorded full v2 run (about 31 s) had two matching reruns, with separate spectral checks through 8 and at 10 and a computational check at 9.

The inventories of 826, 751 and 710 profiles reflect different filters. These are counts of signed families, not individual placements.

## Selected checks reported in the research notes
- z2-direct: 38 free13 classes and 192 annotated pairs, after ≤3 removals min common link7 >1. Historical z1 d5/d6 independent, covers the conditional case z=1 after low reduction.
- Pair h6 prism integer λ: 13,057,920 >12,552,960.
- Decision families O/P all-active aggregate raw 52,751 each; O component transfers reprice all sensitive tails, P raw 381 all covered. Universal O hardest 73 WT patterns exactly all positive (least 673364), j15 and j17 exact 1693 and3189 nodes, j23 exact gap218249510. P hardest five layout trees 1,17,1,8097,1923 nodes; numerical proposal never proof, all exact.
- U11: fresh exact matches connected35.1s, nineSmall40.7s, large10 229s, large9 414.5s, near83 70s, Pair88.5s, Wi6 16.8/15.7/136.1s, Budget14.8s incl piece atlas, Role4.98s, ThinPrice3ms. Multiple redundant approximate times from this workspace are not performance guarantees.
- U11 BBB and U11S analytic; BPP 154 role profiles and independent e9 all 23+47 tree templates, 182 role profiles, 1330 K-positive checked for all eligible H-board states, zero. PPP independent direct v2 43 P diagrams, e9 137 physical profiles →696 fit options →457 effective packs →449 full-cycle/8 private cuts. Complete scope e≤5 impossible by repair cost, e6/e7 8 groups exactly zero, e8 local split-board check with only full C6 impossible, e9 exact, e≥10 merger bound impossible. Spectral independent e<=8 and computed critical notes prove corrected scope. Root proof outline, receipts and frozen references retained.

## P666 correction: use the full outside budget
Use the [P666 argument](../spectral/P666.md), [code](../spectral/P666.js) and [results](../spectral/P666.json) for both P-center 666 signatures. Legacy off-center-box limited perturbation is not the universal dependency. New verifier prices total outside cost 13−n, Parseval base+2 and exact signed spectral counts, all n=3/4. Root replay exact 5.467s matches four positive minima 1440242214, 1711601378, 504147332, 286844890. Computational separately checked old μ perturbation for actual outside residual ≤2, also all positive (linked ≥646242; opposite ≥66). Thus both U11 paths, all selector transfers and claimed B5=13 unaffected; corrected P master scope in the present proof.
