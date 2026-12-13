# Mixed unit/double K7, two private labels on each side

Use exactly the local hypotheses and notation of P7end.md. The two negatives q_Q=−1, q_R=−2 have **actual overlap 2**, hence derivative overlap |Q∩R|=1. The unique doubled positive q_D=2 takes two labels from Q−R and two from R−Q, so (common,unit only,heavy only)=(0,2,2). The entire D={0,1,2,3} is private, with Q containing 0,1 and R containing 2,3. Apply the four-private-row part of P7end.md with a=b=2. Both unit rows have positiveLink parameters (1,1), both heavy rows (2,1). Allow exactly one of the nine exterior labels to belong to both negatives. All exceptional q meet D in at least two places.

The projected catalog, support trim, signed mass, exact lifting and residual tests are unchanged except for the following optimizations. The final integer propagation and, if necessary, branching are those of P7revfull.md.

## Permutations

Optionally quotient the row tuples by the four permutations preserving each side of D. For each row, form the full length-16 vector of inner entries on masks in D, followed by the nine exterior vectors sorted lexicographically including the membership bit. A permutation simply reindexes every such vector by the inverse mask permutation, sorts the exterior list and moves the entire row to its new anchor. Keep a tuple if the concatenation in anchor order is lexicographically smallest in the orbit. This is safe because every relabeled solution must be represented, and ties are not removed. The projected keys are taken before any lift; all stored representatives of the retained row tuple are still tried.

## One-column dictionary

For each anchor gather every row code occurring at one exterior label in the remaining catalog. Assign distinct indices within the union of the four anchor-specific dictionaries; codes on different anchors have separate indices. The subroutine universe forms candidate columns from all choices of one code per anchor, agreeing on all shared T,q entries and same-side membership. For each compute A_y,B_y,g_y as in P7end.md and the vector of p(X+y)−p(X) over all sixteen X⊆D by subset sums. The latter, together with the core p(X), allows caching admissible columns separately for each core p profile.

The activity degree L_y must satisfy
\[
 \max(A_y,\lceil(12+B_y)/2\rceil,\lceil(g_y+4)/2\rceil)
 \le L_y\le \min(A_y+8,\lfloor(20+B_y)/2\rfloor).
\]
These are precisely the lower and upper restrictions from nonnegative residual degree and the two remaining pair counts in [0,8]. Remove empty ranges. They give lower and upper bounds on d_y=2L_y−4−g_y, the residual quartet degree. With r₀=38−S, the true residual count r is either r₀ or r₀−1. Require d_y≤r₀ and for a complete multiset require its sum interval to intersect [4(r₀−1),4r₀], in particular pruning a partial sum of lower bounds greater than 4r₀. The ordinary balance check then tests both exact candidate totals.

Try each permitted dual-membership column first, forcing exactly one such label. Then fill the remaining eight by the same exact four-row code margins as in P7end.md, never using dual membership again. Each chosen type remains available within its branch, with previous sibling choices forbidden to remove duplicate orders only. In choosing a smallest feasible list among still-needed codes, lists already at least as long as the current best need not be scanned further; the branched list is scanned exhaustively except that its lower degree bounds are sorted and values above r₀ cannot participate.

## Early residual parity check

Here any quartet through three exterior labels and an anchor is ordinary. The projected faces in G[i].q are exactly these quartets in row i after labels have been restored. Encode their 84 possible exterior triples as three bit vectors of at most 32 bits each, indexed by increasing triple mask. The XOR over four rows indicates odd K_t, hence at most 4r₀ bits can be set. Reject lifts violating that necessary condition before computing all partial incidences. The two larger negative incidences cause no error here since each negative contains two anchors. All other checks use the complete signed assignments.

## Receipt

Run `node bool145-alternative-P7mix22.js`, equivalently verify22(), and compare with P7mix22.json. The checker uses no other files. No limit is passed to the tuple or lifting routines.

Projected row counts are [62,62,375,375]. Of 898,772 mutually compatible tuples 897,008 pass core p, 231,703 remain after permutations and 77,410 pass S≤38. The four dictionaries have sizes 28,28,55,55, producing 2,600 potential columns before testing the four observed core profiles. The column-margin walk visits 186,405 states and passes 37,839 multisets to balance. Of these 37,214 pass, giving 202,755 exact lifts. Early XOR parity rejects 166,672; of the 36,083 remaining, 813 pass the full parity test. The subsequent activity and translated-range tests give 632, 43 and 27 survivors. Integer propagation runs on all 27, with 34 total row sweeps including partial final sweeps. None remains even before branching.

Thus this placement is impossible. Together with P7end.md and P7revfull.md this covers every placement with D⊆Q∪R for the mixed unit/double situation in derivative union seven: D cannot equal Q or R, so takes a positive number of labels exclusive to each, giving exactly the five dispositions tested across the three scripts. If one uses the separate no-free-doubled-positive-tip lemma to force D⊆Q∪R, this is a complete mixed exclusion at actual overlap two under the stated local hypotheses. No two-double-negative disposition is included.