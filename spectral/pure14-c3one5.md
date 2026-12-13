# One light side of a unit triangle: a degree-five exclusion

## Scope

Assume the ordinary derivative hypotheses of pure14-triangle.md at o, including both total constraints \(\sum a=49+\kappa,\ \sum q=36+\kappa\), \(\kappa\in\{1,2\}\), and **all** nonzero q of magnitude one. Let \(P\) be three labels outside b,c. Assume
\[
 a_{bc}=1,\qquad a_{bi}=a_{ci}=0,\qquad T_{bci}=-1\quad(i\in P).
\]
Suppose the derivative negatives are exactly the following five quartets:
* \(bcij\) for the three pairs of P;
* \(c+U\) for a triple U avoiding b,c with \(|U\cap P|\le1\);
* one further quartet R avoiding b,c.

This is impossible. There is no restriction on R within the eleven remaining labels or on negatives off the derivative. In ambient terms the core is obc, ob is light and oc receives a single extra negative, with no extra negative through the whole core. If the three given five-sets are an isolated Johnson component then the bound on U is automatic: two petals in U would make a four-point intersection. No other isolation assumption is needed. The guards also follow for a full-price isolated triangle with true core and all nine triples consisting of two core labels and one petal false.

## The two marked links

We use the analysis in pure14-triangle.md through the **b link only**. No extra negative contains b, so the proof there applies unchanged. The O-labels use bits 0 through 7, with z bit 0, colors X bits 1 through 3 and the square bits 4 through 7. The petals use bits 8 through 10. The graph \(G_{ij}=q_{bcij}\) is negative on P-pairs, positive on X-pairs and the square, zero elsewhere. Put \(v_i=T_{bci}\); it is −1 on P, 0 at z and 1 elsewhere. \(a_{bi}=1\) exactly on O. The positive triangles B at b avoiding c consist of the three colored petal pairs, the three switches and z with each square edge. Their labeling is fixed in baseline.

At c write C for the signed triangles avoiding b; U is the sole negative. Put \(A=\{i:a_{ci}=1\}\subseteq O\). Each \(i\in O-(U+z)\) belongs to A, since G supplies signed degree two and no negative away from b at i. Also \(L_c=1+|A|\ge6\). The positive triangles of C have size and degrees
\[
 n=2L_c-7,\qquad d_i=4[i\in A]-2v_i+[i\in U]+\beta_{ci}.
\]
Indeed \(G\) has weight four, and total q through c is \(2L_c-4\). Every pair ij has even signed total \(G_{ij}+\sum_{t\supset ij} C_t=2T_{cij}\), at most \(2([i\in A]+[j\in A])\) by \(p(cij)\ge-1\) and \(a_{ij}\le1\).

The solver uses precisely the odd-pair triangle DFS proved in pure14-four.md: choose an odd pair if present and cover it using some available positive triangle, otherwise choose a vertex with a still-required occurrence (or branch over all triangles). Fewer than four remaining triangles cannot close a nonempty all-even boundary. Degree deficits and capacities bound the remaining three times count; a vertex with j open pairs needs at least \(\lfloor j/2\rfloor\) triangles. The range test evaluates \(\Delta_c p\) at all \(2^{12}\) subsets by Möbius coefficients (constant −1, singles a, pairs −T, cubics q), requiring absolute value at most two.

The symmetry group at G fixes z and uses all permutations preserving signed G and the partition into P and O, here 288 elements. Only U is first ordered to its minimum under this group; all activity masks are tried. Restore every labeled solution by all 288 permutations, merging only identical signed triangle sets with identical activity. Finally use the subgroup of 48 elements fixing the light link B to keep one representative per orbit of C. This last quotient is safe since R is still unspecified.

For a subset \(X\) of the eleven labels, write \(F_b(X),F_c(X)=\Delta_b p(X),\Delta_c p(X)\) respectively, and \(D(X)=1-\sum_{i\in X}v_i+\sum_{ij\subset X}G_{ij}\). The translates of \(p(X)\) are \(p(X)+s\) for shifts
\[
 0,\quad F_b,\quad F_c,\quad F_b+F_c+D.
\]
The pair test checks that \(F_b,F_c,D\) could be two second and the third difference of a Boolean 3-cube on o,b,c, using all 256 truth tables. The radix key is as in pure14-four.md. At X a singleton the empty and three one-bit extensions have value one; at X a pair the empty extension has value one. Hence this test is necessary for the ambient Boolean lift; equivalently in the derivative alone the four values must fit in \([-1,1]\), with \(p(X)=0\) on singletons and \(p(X)\in\{-1,0\}\) on pairs. For clarity the code is used with the ambient assumptions. The intervals lo,hi for possible \(p(X)\) are obtained by intersecting the four shifts, clipping pairs to \([-1,0]\).

## Omitted negative and peeling

On the eleven remaining labels maintain the signed counters c through each singleton, pair and triple contributed by all quartets already settled. Initially this is exactly the contribution of B,C and G. For each remaining label i let ac count active pairs to removed labels. Both b,c have been removed at the start. The number of remaining active pairs and **positive** quartets to place are initially
\[
 48+\kappa-|O|-|A|,\qquad 45+\kappa-2(|O|+|A|)
\]
respectively. For the second quantity, the known quartets have signed total \((2L_b-4)+(2L_c-4)-4=2(|O|+|A|)-8\), and R still needs to be placed. Decrease these targets by the numbers settled during each removal.

A triple with odd c requires another incident quartet. Thus the odd count is at most four times the remaining count, including R. At a pair e put \(n=c[e]\), let \(2w\) count odd triples through it, and let \(\ell,h\) bound its activity from lo,hi (since \(p(e)=a_e-1\)). If R avoids e, the remaining incidences on e are a simple positive graph with at least w edges, final signed total \(4a_e+\beta_e\). When \(w=0\) the remaining graph is even and either empty or has at least three edges. The conditions in go that force e into R are just violations of these necessary bounds: \(n+w>4h+1\), too few positive slots to reach \(4\ell\), or an impossible nonempty even graph when n must change. Accumulate all labels required in R, including those explicitly chosen by earlier branches; reject if more than four.

For any remaining u outside P, U and this required set, split on whether \(u\in R\):
* If yes, add it to the required set.
* If no, u is ordinary and all its nonzero quartet incidences are positive. Use the local routine choices in [the checker](pure14-c3one5.js). Deleting u from its positive quartets gives a simple triangle family. Each used vertex has a single C4/C5 link: its completion graph is simple, even and has four or five edges. Thus every edge belongs to zero or two triangles. The already settled incidences give both the current vertex degrees and the set of open edges (one incident triangle). A pair with positive incidence must be active. Intersect these requirements with the pair-activity intervals, rejecting a forced inactive vertex with positive degree.
+
+For an open edge the second incident triangle must use an eligible third vertex; try every such vertex. A used vertex with no incident open edge has its whole cycle already, and one at degree five cannot receive more faces. Each additional triangle can close at most three open edges overall and at most two at a specified vertex. The remaining triangle budget is bounded above by \(2L_u-4\) using every still-allowed vertex as active, less settled triangles. Thus the open-edge bounds and the total deficit to degree four on forced active vertices are necessary. When no edge is open, check the exact identity \(2L_u-4\) and the forced activity bits. Also allow a new disjoint component on unused eligible vertices. It needs at least six vertices: at most four cannot have minimum degree four, and five would give five links of length four and a nonintegral \(20/3\) triangles. Thus it needs at least eight triangles. Try every possible first triangle in the fresh part; choosing the least remaining mask permits the subsequent lower-mask cutoff. Only remaining vertices can be used, since faces touching previously removed vertices were settled on removal.
+
+For each possible link compute \(\Delta_u p\) on the smaller domain and intersect the bounds at X with those at \(X+u\) shifted back by this value. Decrement the exact pair and quartet counts; update c and ac to include u. This uses only that u is ordinary, not that any other unselected label stays ordinary. In the [two-light continuation](pure14-triangle-anyunit.md) protect the two endpoints of the extra negative G-edge instead of U; all uses of the ordinary-link argument are then unchanged.

When no such u remains, enumerate **every** quartet R of the remaining labels containing the required set. Insert it with sign −1.

## Positive tail

The tail has only positive quartets to choose. Write L for their remaining count. For each e let n,w,\(\ell,h\) be as above, now including R. Raise \(\ell\) to one if \(n+w>1\); reject if no allowed activity remains. If \(w=0\) and n is neither \(4\ell\) nor \(4\ell+1\), a nonempty even graph is required, so replace the final lower bound n by \(n+3\) and again apply the activity test. These bounds and the upper \(4h+1\) bound the number of additional occurrences of e; if \(w=0\) and fewer than three are possible the upper bound is zero. Bracket the exact number of active pairs by summed activity bounds, and \(6L\) by summed remaining incidences.

At each vertex x use \(q[x]=2L_x-4\), \(L_x\ge6\), with \(L_x\) bounded by ac plus the summed pair-activity bounds at x. Also each added quartet at x can cover at most three currently odd triples through x. Round the minimum additional degree to the required parity, cap the upper by L, and bound the sum of minima by \(4L\). At a triple t use
\[
 p(t)=-2+\sum_{e\subset t}a_e-\frac12 q[t]
\]
to bound the remaining degree using the current activity and interval bounds.

If an odd triple exists, choose one with fewest feasible completions, and insert one of them. A vertex, pair or triple with zero capacity cannot occur in any later insertion. With no odd triples, a nonempty all-even family has at least five quartets: each triple of the first needs a distinct second quartet. In this case branch over all available quartets. Within this branch report each possibility under its earliest chosen candidate, so after returning from a child that candidate remains marked unavailable for later siblings; all those flags are restored on exit. Every true extension has such a first candidate. At L=0 the code can check the exact translated intervals by subset transform, but no call reaches such a feasible leaf.

## Replay

Run node pure14-c3one5.js or evaluate the source and invoke the resulting function with no arguments. Optional arguments are the half-open range in the 44 surviving links. Full expected output is pure14-c3one5.json. The search guards throw on limits, not count as contradictions.

    first DFS       147 starts, 155658 nodes, 581 range hits
    labeled         2361
    light-fixed       98
    cube-compatible   44
    peel calls      4792
    choices        38920
    shifts pass     4040
    tails            214
    parity nodes   15570
    feasible leaves    0

These are coverage counts, not counts of distinct final functions.
