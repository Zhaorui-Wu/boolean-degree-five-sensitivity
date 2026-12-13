# Capacity corollary to the conditional h≤4 cover

This supplement to pilot221-cover-PROOF.md gives a **shorter dependency chain**. The original pilot221-cover.js and pilot221-cover.json remain the baseline without capacity. The corresponding files here are pilot221-capacity.js and pilot221-capacity.json. Both checkers are complete standalone standard-library JavaScript. Use, for either source,

    const run=eval(source);
    const receipt=[...run(2),...run(3),...run(4)];

In Node one may instead use

    const run=require("./pilot221-capacity.js");
    console.log(JSON.stringify([2,3,4].flatMap(h=>run(h))));

and likewise for pilot221-cover.js. FNV-1a over UTF-16 code units: 7a294b85 baseline, b2b13545 with capacity. Hashes check copying only. No buffers from other checkers are read.

## Added input and check

Use the raw repair-capacity inequality of structural/z0-double7.md, Part A, from structural/z0-double5.md and its references. Its proof does not require exactly seven units. In brief, the free-graph deletion lower bound is d≥8. Repairs solely inside the two double supports cost at most four, plus at most two extra deletions each chargeable to a distinct internal marked quartet. The marks supporting these extras must each be contained in at least two negative **unit** supports. Outside those doubles a bad quartet Q needs at least two unit supports and a four-count quartet there needs at least four, paying for its at most two deletions. Therefore, writing μ_Q solely for the number of unit rows containing Q, one has

    8 ≤ d ≤ 4 + Σ_Q floor(μ_Q/2).

No double row contributes to μ. The extra condition is exactly Σ floor(μ_Q/2)≥4. For the eight unit rows r[2] through r[9], capacity iterates their five distinct one-label omissions each. It increments the sum precisely when the old multiplicity is odd. It does not identify different quartets merely because they have the same multiplicity. This filter runs **after** all baseline checks; no partial pruning and no further structural or geometric hypotheses are used in this receipt.

## Result under the stated inputs

The numbers of colored survivors are 0,0,1,731 at h=2,3,4 respectively. The five h=4 header types (indices 4,7,8,11,15) give 89,778,326,464,74. The labelled mass is 2,062,614,153,600. In the notation of the baseline cover the aggregate histogram is

    mask      8     10     16     18     24     26     28
    count   880     18     22     47    529    210     25

Bit 8 is U2011 and bit 16 is U1112. Every surviving geometry has at least one of these two signatures. Both have complete independent replays reported by the parent. Thus **the cap-assisted h≤4 exclusion requires only U2011 and U1112 after the initial prefilters**, not any of U1111, U0122, D3000, M3000. This is still subject to the entire prefilter checklist in pilot221-cover-PROOF.md (especially Dfull, still pending at this snapshot), as well as the raw capacity lemma and its structural antecedents. The author run took 45.888 seconds. No initial or final count from h≥5 is included or inferred here.

## Audit update

The complete authored spectral/Dfull and Dnull results and proof are now available, including the two exceptional roots 0 and 38. The parent reports an audit of this proof (not a full independent rerun of that long local enumeration), and an independent exact replay of all fourteen capacity-header partitions above, matching the flattened JSON. Under the structural and local antecedents listed above, the h≤4 part of the two-double/eight-unit normalized zero-residual inventory is therefore excluded. This update replaces the earlier pending-Dfull status, not the prior scope limits.
