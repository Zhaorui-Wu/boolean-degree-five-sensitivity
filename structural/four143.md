# Four unit negatives sharing a repeated quartet cannot have derivative union at least eleven

Assume exactly the local hypotheses of four-unit.md, i.e. s_o=k∈{1,2}, all other incident cubic and positive quintic terms ordinary, and exactly four unit negative quintics through o. Suppose two of their derivative quartets R,S intersect in three labels. In the original language this means the negatives share a four-set containing o.

**Claim.** The union of the four derivative quartets has at most ten labels. Hence o has at least three distinct incident uncharged pairs: no negative quintic covers those pairs, and the other local coefficients are ordinary by assumption.

By the two results of four-unit.md neither an isolated quartet nor an isolated component {R,S} is possible. Order the quartets R,S,P,Q so P meets R∪S, Q meets R∪S∪P. The union has size at most 5+3+3=11. Equality is the only case to test. Thus P meets R∪S in exactly one vertex, and Q consists of three private labels A and one label x in R∪S∪P. After removing A, exactly two of the ten remaining labels are ordinary (outside R∪S∪P).

## First star

Run `node four143.js` or `node four143.js i [lo hi]` to select root index i and an optional half-open interval of its canonical multiset indices. No data or solver beyond the source. The search uses the first-star proof of spectral/private3.md, through the function scan. Neither the degree quotas at private labels, nor histograms and choices, mixed faces or the tied-label ordering, depend on the number of opposite negatives, because only Q meets A. In particular each T_{iyz} with i in A and y,z external has a clean pair and is a bit.

The two preliminary allowances in init for known positives through an exterior pair are increased to 4 for inactivity, 8 for activity (at most three future negatives). The limit on how many of the nine labels outside Q must be in the remaining union is relaxed to nine. The optional test for a clean pair requires the same clean cycle or empty graph as before. Failure requires both endpoints in the remaining union; this is only a necessary test. All monomials touching A are finally known. The variables c,known,base,lo,hi are those of four-unit.md, with P_0=known the current known positive count and base=50 minus the known active-pair count. Function start additionally records K_e, the number of T=1 choices through e involving A, read from the d.t masks for exterior pairs and the w masks through x for other pairs. Only c_x can have a signed negative contribution, from Q. Bit 512 is x.

## Two ordinary-label peels

The proof of spectral/private3.md for functions canon, makeLC, quotient and the ordinary-label step in peel applies as stated: an ordinary vertex sees a simple triangle system with nonisolated vertices linked by C4 or C5 and 2L−4 triangles. A previously exposed open edge must be filled by a fresh face, and a closed nonempty vertex-link is complete. A fresh disconnected part needs at least six labels and eight faces; start it on every possible least face. Every possible first ordinary label is tried, marking earlier skipped ones, except the interchangeable null labels and stopping at a label known to be ordinary as in that proof. The new K_e data do not distinguish null labels: if no known activity or incidence touches a candidate v then K_e=0 for each e containing v, since any positive T of this kind uses two known faces. The two ordinary labels are eliminated one by one, updating I(X) by intersecting both translates of each p value using the determined first derivative, and updating c and active counts exactly. The extension formula for K adds one for every pair u.e in the chosen residual link, since that edge has total incidence two in the complete link. Every update is undone on backtracking.

The remaining negative supports are always R,S,P. Their union is of size **eight**, contains x, and each pair belongs to at most two of them. At the last stage all eight remaining labels are required in that union. Each individual vertex may belong to up to **three**. The preliminary routine bounds uses exactly the margins from four-unit.md, upper bound 45−P_0 on still-to-be-placed unsigned quartets, with the prescribed 3 future negatives, sums of pair and vertex negative counts 18 and 12. Either the ordinary-link step or the positive-count check must not exceed the maximum positive total 42. The memo for edgeBound need not distinguish remaining unsigned upper bounds above nine because a pair has at most 5+2·2=9 unsigned completions. All branch caps throw rather than count an incomplete case as a rejection.

## Eight-label tail

Function post relabels the eight remaining labels in increasing bit order, including x. It applies margins, project, envelope and, when necessary, tail exactly as in four-unit.md for three future negatives (with all eight labels required). There is no additional surface-key restriction in this version. In project, precompute the pair allowances for n_e=0 and, for n_e=1 or 2, every possible mask of odd endpoints of the prescribed negatives. Here those masks always have size two: for n_e=2 the only possibility is e⊂M=R∩S, with the two prescribed edges sharing M∖e, so their odd set is R△S. This also explains the n=2 table lookup at R△S before going further.

The list pairs4 is all unordered pairs R,S of the 70 four-subsets with intersection three. Check that every pair in R or S unable to admit its one prescribed negative alone belongs to M, and that all pairs of M admit the two prescribed negatives. Every pair of P has n_e=1 and each of its triples has n_t=1. The code therefore allows as P any four-subset z whose six one-negative pair tests succeed, and requires
     
    −4 + (number of possible active pairs in z) − ∑_{t⊂z} ceil((c_t−1)/2) ≥ lo_z.

This is the single necessary bound for p(z) with q_z=−1. Require P to meet R∪S in at most one vertex, cover the three outside labels, and cover every still-missing required pair. These are the complete placement tests; needP in this version is zero except on directly forbidden labels. The exact signed parity allowance, activity-sum and mass constraints, then the repeated interval envelope and tail branch checks are as in four-unit.md, never assuming T≤1 on a triple merely because its own negative count is zero.

## Coverage

Full output four143.json. It is the sum of the 36 half-open rows in four143-r0.ndjson through four143-r7.ndjson. Each index's lo starts at zero; adjacent endpoints, final endpoint equal to the canonical count, and the initial four fields of first have been checked. In summation the initial four fields are identical, peak and first[6] are maxima, other counters are additive. For a single indexed invocation Node outputs a one-element array. The raw receipts used the identical body in four143peeled.js, calling packet(i,lo,hi); four143.js only updates the explanatory header and appends the command-line wrapper.

    i  canonical  lifts   calls-0 calls-1 calls-2   envelope-passes DFS
    0  682  255  105  1848  8732  0  0
    1  2408  6189  1985  143575  167401  0  0
    2  84947  567332  9026  37061  5597  0  0
    3  1275  594  85  3012  2322  0  0
    4  285  382  79  2169  28849  767  1121
    5  17169  853817  11488  72171  20900  0  0
    6  158  391  26  89  19  0  0
    7  83  464  26  74  10  0  0

Here calls are all visits before the margin test at 0,1,2 removed ordinary labels. Only root 4 reaches the integral tail: 767 initial projections, 177 binary branches, 1,121 calls total and no surviving projected polynomial.
