# Five high coordinates in the two-double, eight-unit inventory

This is the h=5 extension of pilot221-PROOF.md, pilot221-cover-PROOF.md and pilot221-capacity-PROOF.md. All local, structural and global hypotheses are exactly those of the **capacity-assisted** route, including the raw unit quartet capacity ≥4. The Dfull author enumeration is now complete and its proof audited by the parent. U2011 and U1112 are the only final local exclusions used. This supplement gives no result for h≥6.

## Exhaustion

As before h means the number of labels with negative row incidence δ_v≥4, the other labels all having δ_v=3. There are eight excess incidences, so the full list of h=5 initial widths is

    k=3:  [5,5,5,4,4]       41,604 headers
    k=6:  [6,5,4,4,4]       59,621 headers
    k=10: [7,4,4,4,4]        9,497 headers.

For each header there are nine remaining columns of size three. The exact generation, filling, D10, coloring and canonical-class proofs in pilot221-PROOF.md apply to five initial columns as well; the code has enough cells for up to eight. In particular a row already completed by the initial header passes through end before rec. There are two points to check specially.

1. A unit containing a low coordinate has at least three distinct pairs shared with another support by the prefilter: at the low coordinate its reduced quartet shares at least three other labels. A row containing no low coordinate must now consist of all five high labels. Their total incidence is 3·5+8=23, hence the other nine rows intersect this row with total multiplicity 23−5=18. If any intersection has size at least three, it contains three pairs. Otherwise every intersection has size exactly two, and the resulting pairs cover all five labels since none is isolated. At least three distinct pairs are then necessary. Thus the simple and must dirty-pair tests impose no additional premise.
2. At an intermediate filling, let R_i be the mask already assigned to row i, D_i=5−|R_i| its remaining demand. The final intersection of rows i,j has size at most |R_i∩R_j|+min(D_i,D_j), since no previously fixed column can be modified. Any unit quartet of multiplicity μ contributes floor(μ/2) to capacity and at least that many pairs of rows meeting in four labels, because floor(μ/2)≤binom(μ,2); each distinct row pair can witness at most one such quartet. Therefore there must be at least four unordered pairs among **all ten rows** whose upper bound is at least four. This is the only new partial pruning in fill. The final capacity test still uses only actual unit rows.

## Partition and replay

The frozen standalone pilot221-h5.js has FNV-1a 41f270bb over UTF-16 code units. Directly evaluate eval(source)(k) for each k above, or in Node use require("./pilot221-h5.js")(k). For the exact saved receipts let j=0,1,… with 4000j<n, where n is the corresponding header count, and run

    eval(source)(k,4000*j,Math.min(4000*(j+1),n)).

This is compared to pilot221-h5-k-j.json ignoring elapsed. The headers counter advances for **every** header. With n initially zero, the short-circuit test n++<first||n>end rejects precisely the old indices below first or at least end: if the first test fails the second compares old-index plus one to end. Hence [first,end) is exact, with no cap on the filling of any selected header. Every invocation enumerates all headers, so the headers field is constant within k. Independent slices are valid for colored counts: every completed system has a unique lexicographically minimal high header. can tests every allowed equal-width column permutation and, within each, the greedy minimum row positions; thus two inequivalent header masks cannot produce equivalent completed systems. Even if one were counting repeated visits this disjointness would be unnecessary for the zero-survivor conclusion.

pilot221-h5-ledger.json records aggregation. The table columns are k, interval index j, first, end-exclusive, recursive visits, outputs after D10 propagation before final capacity, after capacity, milliseconds.

    3 0 0 4000 81508 0 0 2857
    3 1 4000 8000 142861 5 0 4246
    3 2 8000 12000 218318 20 16 6510
    3 3 12000 16000 225891 110 45 7598
    3 4 16000 20000 224704 42 21 6328
    3 5 20000 24000 272881 91 39 7790
    3 6 24000 28000 282152 408 213 8493
    3 7 28000 32000 410803 1420 600 12181
    3 8 32000 36000 345838 1436 558 11149
    3 9 36000 40000 359600 2906 1014 11825
    3 10 40000 41604 162159 4817 1358 5997
    6 0 0 4000 106225 2 0 3394
    6 1 4000 8000 145103 0 0 4332
    6 2 8000 12000 198180 57 28 5808
    6 3 12000 16000 354632 194 66 9987
    6 4 16000 20000 213986 567 230 6578
    6 5 20000 24000 214365 30 12 6423
    6 6 24000 28000 258114 189 88 7365
    6 7 28000 32000 357298 346 82 9756
    6 8 32000 36000 280646 369 201 8174
    6 9 36000 40000 470391 2409 981 14108
    6 10 40000 44000 343239 3489 1113 11103
    6 11 44000 48000 255504 659 219 7955
    6 12 48000 52000 450871 3219 924 13219
    6 13 52000 56000 383337 5746 1574 12761
    6 14 56000 59621 259930 6754 1243 8967
    10 0 0 4000 182425 427 145 5119
    10 1 4000 8000 303313 1962 679 8794
    10 2 8000 9497 116825 2918 552 3730

The 29 intervals cover 110,722 headers, with 40,592 D10 outputs after provisional pair-capacity pruning, then 12,001 after exact unit capacity (3,864, 6,761, 1,376 in k order). The corresponding labelled mass is 21,604,627,044,000. In the six-bit notation of pilot221-cover-PROOF.md:

    mask      8      10   12   16   18    24    26   28
    count   6226    541    3  155  310  3027  1459  280

Every occupied mask contains bit 8 (U2011) or bit 16 (U1112). Thus under the stated certified local and structural inputs none survives. No other bit is needed for this inference. Runtime of the saved author intervals was 232,547 ms in total.
