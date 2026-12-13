# Three uncharged branches, all three mutual roots active: exact atlas and p-only cut

Assume normalized self-dual all-pairs-true form with ordinary center (singleton 1 or 2, incident cubic −1/0, incident quintic −1/0/1), a center a with n=δ_a≤5 negative quintics, and three distinct uncharged neighbors C={b,c,d} with f(abc)=f(abd)=f(acd)=1. There may be further uncharged neighbors. Use triang.md, projective.md and the size-12 and size-10 adjacency exclusions in icoadj.md, ten4.md, ten5.md, ten0.md: the three link sizes in nonincreasing order come from 6,7,8,9,10 and at most one equals 10. No claim here about inactive mutual roots. The 30 sorted triples are enumerated by nested loops in lexicographic order.

## Atlas
Port i in branch j is the active vertex i in the octahedral/triangulated link at pair a,j. The shared Walsh masks containing aij are identical in the two branches. Hence the link cycles of ports i and j must coincide, including degree 4 or 5. In every branch the two ports are adjacent iff q[abcd]=2 (rather than zero). This also identifies the remaining port at the corresponding position of each shared cycle in this case.

The exact JS code active3.js contains the five face lists from -triang. For each, act enumerates all vertex automorphisms by partial injections checking degrees, edges and triangle membership (group orders 48,20,8,12,16 respectively). catalog retains one representative of each ordered port pair (2,5,10,8,9 respectively) and reads the two cycles, beginning with the other port if present. The extra fields s,z,B in the geometry code are not needed.

Outside {a,b,c,d} let Y have ten labels. In list(m,n,r) place branch b's m−2 remaining labels on the first m−2 positions of Y. To place c, map its b-cycle onto b's c-cycle by each dihedral map, respecting the third port if present. For d do this with both shared cycles, imposing agreement and injection. Complete each branch by injections of its leftover active labels into Y. All not-yet-introduced labels symmetric under the previous placements are tried in order of first appearance (at each new label choose the least unused fresh one); old labels are all tried if available. Duplicate removal tests only the current branch's automorphisms fixing its two ordered ports, via exact base-11 encoding of the lexicographically smallest relabelled injection. This suffices for coverage; the list need not be isomorphism-free.

## The necessary residual
Use 16p=16Δ_a f=s_a+Σ t_{aij}χ_{ij}+Σ q_{aQ}χ_Q on 13 bits. Supports meeting C are completely known: one +1 for each distinct branch face with its branch coordinate, and −1 on pairs of branch coordinate plus a degree-5 vertex. Denote their counts by q0=tri.length and b0=two.length, their contribution by Z. Write
  16p(y,c)=r(y)+Z(y,c)
for c∈{0,1}³. Because the remaining characters have even weight, retain only the 512 values with the last Y bit zero; character masks are restricted to 9 bits by deleting that bit, which is injective on even masks. make3.project generates the 4096 Z values by the unnormalized binary Walsh transform on these 12 free bits. For each y, intersect the eight constraints −16≤r+Z≤16, strengthened by p(empty)=1, p(unit)=0, p(pair)≤0 and their complementary copies. If empty discard. Else let [l,h] be this interval. The mean of Z over c is zero, so [l,h]⊂[−16,16]. Values r are among l,h, with the additional middle value 0 permitted if h−l=32. Indeed the eight r+Z must be multiples of 16, and both endpoints are chosen as translates of multiples of 16.

Let s=s_a∈{1,2}. The 512 unnormalized character-expansion coefficients k of r satisfy:
* k_0=s; among 9-bit masks of weight 1 or 2, exactly B=20+2s−b0 are −1 and the rest zero.
* Among masks of weight 3 or 4, exactly P=36+s−q0+n are +1 and n are −1. All other nonconstant coefficients vanish.
* Thus ||r||²=512(s²+B+P+n)=512(54−b0−q0+6s+2n). Write this last factor in parentheses as E(s,n).

## Integer certificate
Use the ordinary unnormalized 512-point Walsh transform H; r=Hk. For any integer vector D, scalar L=262144,
  0=Σ_y (L r_y²−D_y r_y)+Σ_M (HD)_M k_M−512 L E(s,n).
The first sum is bounded below by the sum of the individual minima over the displayed allowed values. In the second use s(HD)_0, subtract the B largest entries at weights 1/2, add the P smallest at weights 3/4 and subtract the n largest there. Increasing n up to 5 never increases the bound since the two order statistics are in ascending order and the last energy term decreases. Use the smaller bound for s=1,2. A positive bound is an exact contradiction.

px3.checker produces deterministic integer test vectors D=8(X−U) by a rounded projection iteration, checking only the stated inequality. The iteration has no assumed convergence property. X is range-checked ≤10^9, |U|≤16L. Hence |D|<8.1·10^9, |HD|<4.2·10^12; sums over ≤512 terms and the truth minima are below 2^53. The sentinels 10^15 exceed the individual minima and order statistic totals here. Iteration arithmetic also fits (including division by 5 followed by floor, separated by at least 1/5 from any other integer).

Run tripleStar(first,last), indices zero-based, last exclusive, defaults 0,30. Optionally pass {mod:M,rem:k} to evaluate only placements with index k mod M in each group. Output ct=[port-nonadjacent raw,port-adjacent raw,discarded pointwise,discarded by positive certificate,not discarded]; occ counts positive passes by iteration; low is the minimum positive integer margin or sentinel absent any; un lists all unresolved indices and their best tested gaps. Negative/zero gaps are not existence evidence, and are not used for exclusion. Refer to the separate ledger and follow-up code for results.

See OrdinaryStar.md for all supplementary bounds and the integrated checker. For a center carrying a positive double only the placement and chart construction apply without change; the modified energy and price are necessary.
