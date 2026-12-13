# Independent terminal certificate: eleven units, connected near-eight or near-nine

Assume the normalized eleven-negative-unit setting with two doubled positives plus one exceptional cubic (+1 or −2), or with three doubled positives. Under failure of the ordinary and P-only selectors of pure11-BBP.md, no Johnson component of size k=8 or 9, accompanied by one connected component of size 11−k, can have repair cost at least k−1.

In particular this closes the near–near split (7,2) or (8,1), and also (7,3). It does **not** cover (6,3) or prove the entire three-positive-double case. The executable certificate pure11-near-direct.js uses the same audited selected-piece support generation as ../literature/unit11/near83.js and large9.js, then **different** pruning and bad-quartet search. It does not use either original terminal ledger, maximum-hit prices, actual far-component embeddings or residual-mask DP. The much smaller pure11-near-score.js checks the same score on their terminal ledgers as a second cross-check.

## A score on the bare support family

At each label let δ be incident row count and t the component count on those rows (actual four-intersection). Use the preliminary local bounds in ../spectral/pure12-common.md, as in pure11-BBP.md. The lower bounds on δ+t are 8 for ordinary labels, except 7 at ordinary (6,1), 4 for a lone exceptional cubic, 6 on a single doubled positive, 3 for precisely two marks, and 2 on all three. The last bound follows from ../literature/unit11/conn11.md, first paragraph: every label is in a negative. All are individual, so the nonnegative slack at every point is at least (δ+t−8)₊.

Let M=Σ(δ−t), b the number of ordinary (6,1) labels, x the number of exactly PP labels, y exactly BP, z all three. For BPP the ordinary, lone cubic and single-positive counts are 1+x+y+2z, 3−y−z, 10−2x−y−2z. For PPP the ordinary and single-positive counts are −1+x+2z and 15−2x−3z. Substitution using Σδ=55 gives

    M−b+Σ(δ+t−8)₊ ≤ 30+x−y−2z ≤34   (BPP, x≤4),
                    ≤ 28+x       ≤35   (PPP, x≤7).

For a component C use its own counts r=δ_C, s=t_C. The sum of local scores
    g(C)=Σ_v [r−s−1[(r,s)=(6,1)] + (r+s−8)₊]
is a lower bound for the displayed left side: δ and t add across components, (a−8)₊+(b−8)₊≤(a+b−8)₊ for nonnegative a,b, and every ordinary global (6,1) lies wholly in one component, with extra local subtractions harmless. The smaller component on 11−k≤3 rows contributes at least 4(10−k), by copying a spanning tree at each shared label. Thus the large family must satisfy g(C)+4(10−k)≤35.

## Why the common generation applies

All fourteen labels occur by the unsupported-label argument of conn11.md. Thus the eight-component union has size at least seven; the nine-component at least nine. For the latter, a union of eight would force the remaining adjacent pair disjoint. Each tip would need all three nonsingleton marks and each of four common points at least two, by the local degree-one and original-overlap-four rules in conn11.md. BPP has at most 13 slots, fewer than 14. PPP would put three doubles through both tips with no common negative or exceptional cubic, impossible by the pair test in ../literature/unit9/c333.md.

For the large component alone, use the matched-request argument in ../literature/unit10/d9conn.md §1 and ../literature/unit11/nineSmall.md. An H-triple cannot be in three count-four quartets here: this would need nine supports through it and give cost at most five. The assigned-task matching therefore gives Tutte–Berge selected parts of total deficit ≤1. In particular any Y-selected connected piece on w rows has degrees ≤4, at most two degree-one rows and all task blocks odd, with contribution (edges + number of odd blocks)/2 at least w−1. Only a degree-two row can split between blocks. The split vertices of a connected run have one common absent triple; their incident quartets are distinct count-three tasks. Six would force all three pair degrees of this true triple at least six and hence its cubic ≥3 by ../structural/z0-122.md, impossible. The same Ypart/Yembed generation applies to both signs. The common-neighbor filter is safe: rows with an assigned common neighbor meet in at least three positions; at intersection three the common neighbors can use just two drop directions of the first row, each usable once. Duplicate current incidence-columns may be exchanged.

A connected piece on w rows must cover at least w−1 labels for k=8 or w for k=9, by growing the remaining component along four-overlap edges. Connected merge slack (number of rows + 4 minus union size) is at most 13−k and is additive plus intersection size minus four. Start with a largest piece and try every connected joining order. Within identical transposition classes the specific images are interchangeable; quick and canon keys encode full incidence after actual relabeling. No marking is used by this quotient. The shared catalog stage of pure11-near-direct.js reproduces both original stats and T arrays exactly.

## Independent second stage

Enumerate repeated four-faces Q of a family surviving the score test. Multiplicity m gives the false-triple cap 2+min(2,⌊m/2⌋). At each face branch over skipping it (cap two), marking the three false triples in each of four ways, or marking all four when allowed. A marking fixes all four statuses; retain consistency, pair degrees ≤6, row counts ≤7, and all quartet caps within these supports. Counts only use currently forced false triples, a relaxation. A skipped face remains capped at two. Every actual local bad board is included.

The residual maximum extra repair demand is the sum of future caps minus two per future face. Discard if even the assigned plus future demands cannot reach k−1. Otherwise greedily choose actual forced false triples hitting the most deficient assigned faces, never reusing one, until all assigned constraints are met. This is an **upper** bound on current repair cost; if it plus future maximum demand falls short, no completion can qualify, since each new task can always be repaired separately, with already repaired demands credited. At full boards still reaching threshold, branch on each available incident false triple of the first deficient face and recurse to depth k−2: any repair extending the partial one must contain one of those triples. A found repair excludes the board. All such terminal boards are repaired, so the failed list is empty.

Run eval(source)(8) and eval(source)(9) independently and compare pure11-near-direct-{8,9}.json:

    k   support families   score ≤35   ≤34   board calls   greedy   exact   failed
    8           4794           142      73       151176    135392      6       0
    9          56223           576      65       352668    314212      0       0

(The accepted field is the count passing the *score only*, not survivors.) Author V8 timings 7.147 s and 59.770 s. As a separate check run eval(pure11-near-score.js)(near83,large9) on their parsed JSON receipts. The returned list pure11-near-score.json includes every original mask and local score: all 30 and 63 retained families already give a score of at least 36. The independent direct run above does not need this last observation.