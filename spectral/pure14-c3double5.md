# Degree five at a light side with two added negatives on the opposite side

Assume the ambient Boolean, ternary, ordinary-sign and petal premises of pure14-c3one5.md. In place of that note's final two quartets suppose the five derivative negatives consist of the three \(bcij\), \(ij\subset P\), and **two** quartets \(c+U,c+V\) where \(U,V\) are distinct triples avoiding b,c and each uses at most one petal. Thus ob is light and no additional negative uses both b and c. This too is impossible.

Keep the light link in the same canonical form and directly fix its 48-element symmetry group: these are the permutations preserving signed G, P, z and the light triangle list. The two additional triples are unordered. Try every pair \(U<V\) in numerical mask order, skipping it only when one of the 48 symmetries takes the sorted pair to an earlier sorted pair. There are 485 choices. For each retain **all** assignments of activity and triangles, with no further symmetry breaking. Activity on O outside \(U\cup V\cup\{z\}\) is still compulsory. The solver of pure14-c3one5.md applies with
\[
 n=2L_c-6,\qquad d_i=4[i\in A]-2v_i+[i\in U]+[i\in V]+\beta_{ci}.
\]
In the pair totals subtract one for every containing U,V; both negative triangles are forbidden as positive choices and contribute −1 to the Möbius transform. The only extra deficit test occurs at a vertex with no open pair at it and a nonzero lower deficit. A nonempty further triangle set there gives a simple even graph in its vertex link, hence needs at least three triangles. This remains valid regardless of the current signed edges, since they have already contributed to parity.

After joining the light link and merged signed triangle record at c, apply the cube test of pure14-c3one5.md. The go routine has no residual negatives; the remaining positive count is \(44+\kappa-2(|O|+|A|)\), as the signed total already accounts for both U and V. Peel ordinary labels outside P,U,V with the translated interval update, then run the all-positive tail. The modifications for no remaining negatives are those of pure14-c3whole5.md.

Run node pure14-c3double5.js or eval(source)() with optional half-open range. The full unguarded search coverage (code guards throw on failure) was evaluated in consecutive ranges of size 32 ending in [480,485), logged in c3double5-shards.json. For each range [a,b), record val exactly as output. The totals object sums each named key over groups; seed is the list of [R,S,joined,tail,nodes] for those groups, where R,S denote U,V. The aggregate is pure14-c3double5.json.

    initial activity calls  9203
    initial DFS nodes       3447340
    triangle leaves         35318
    bounded leaves          33020
    distinct records        32864
    cube compatible         10996
    peel calls              45442
    choices tried           345848
    choices keeping bounds  23450
    positive tails          142
    tail nodes              6373
    feasible leaves         0

Only group 38 (U=14,V=81, 138 tails and 6369 nodes) and group 247 (U=81,V=266, 4 tails and 4 nodes) need positive tails. The author runtime summed over shards was about 429 seconds.

## Separate double coefficient extension

The filename above refers to **two distinct unit negatives**, not a negative of magnitude two. A separate variant pure14-c3one5r2.js instead has exactly the hypotheses of pure14-c3one5.md except the residual R avoiding b,c carries coefficient −2. The Kappa and pair identities used are unchanged. Maintain \(46+\kappa-2(|O|+|A|)\) positive slots before peeling, since this now compensates two negative units. Mark R as one unknown support throughout the peeling phase; an odd triple still needs some support and each positive or negative support covers at most four odd triples, so the guard using four times the number of remaining slots including R remains a necessary test. When placed at the start of tail, R and all its singleton, pair and triple incidences enter at −2. All further quartets are positive as before. Run node pure14-c3one5r2.js and compare pure14-c3one5r2.json. The same 44 roots give 4792 calls, 38920 choices, 4040 interval passes, 214 tails, 1522 parity nodes, zero leaves. This variant does not move the coefficient −2 to any other role.