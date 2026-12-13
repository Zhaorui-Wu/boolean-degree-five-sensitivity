# One double and ten units, positive residual: strengthening the ordinary selector

Use structural/H10-select.md in the normalized all-pair-true case, its δ lower bounds, structural/four143.md and structural/five43.md + fiveiso7.md. We take X=P the sole doubled positive, A the negative double. Assume an ordinary selected point as in alternative 1 of H10-select does **not** exist. Goal: exclude this case, so the strong all-active theorem *at a center with a doubled positive* is not needed here. No all-active theorem is assumed for this strengthening.

Use also H10mark.md (marked case independently excluded), so every quartet in A has at most three H faces. An optimal internal repair costs at most two as in H10basic.md. Thus the sum of component costs on the remaining H′ is ≥7, using d≥9. The individual upper bounds b₁ to b₈ from H10basic.md are 0,1,3,4,5,5,6,7. In particular a full cost equal to the number of unit rows is possible only for a cycle of length 3,4 or 5. Indeed for 6≤r≤8 the true cycle core T would have t_T≥3. This bound is used only for components of size at most eight.

Use the notation of structural/H10-select.md: e is ten minus the number of connected components of the unit-row four-overlap graph, u is unit incidence, t the number of local components of incident unit rows, m=u−t and M=∑m. In particular 4e≤M. A cycle on r≥3 petals with a common triple contributes at least one extra merger over the forest bound, even when embedded: start the spanning forest with r−1 edges of that cycle and extend. Its r rows supply 3(r−1)+r local mergers, all additional tree edges supply four because they join different global components of the growing forest. Thus c disjoint full components give 4e+c≤M.

## Concentration

Write j=|A∩P|. The labels of A∪P are marked. Off the marks u≥4. The failure of the ordinary selector implies
\[
 m≤2(u−4)+[u=6,t=1]
\]
there (H10-select). In particular u=4 has no four-overlap, and u=5 requires t≥3. Write b for the number of ordinary points with u=6,t=1.

On A△P one has u≥3. On A∩P one has u≥1; unless j=3 strengthen this to u≥2, since u=1 there forces j=3 by H8332.md late step 2 (δ=2 mixed, sole P). Let u₀ be these minima, including four at ordinary points. Summed excess D=∑(u−u₀) is four unless j=3, in which case D=7. In particular b≤⌊D/2⌋. At marked points
\[
 m=u₀−1+2(u−u₀)-((u−u₀)+(t−1)).
\]
Define W as the sum over marked points of the final parenthesized quantity. Combining all points,
\[
 M+W≤28−3j+b\quad(j≠3), \qquad M+W≤22+b\quad(j=3).
\]
Every marked point with t≥2 costs one or more of W. These inequalities exclude e≥8 without any component-size assumptions. At e≤5 the existing H10-select argument already excludes e≤4. In the unmarked case one has the shorter proof: all components have size ≤6 and the sum of costs is at most e+⌊e/2⌋, below seven for e≤4.

## Seven mergers of rows (e=7)

As M≥28, j=0 and W≤b. There are only four ordinary points and every marked point has u≥3. Each of the b ordinary points counted above belongs to just one component, of size ≥6. If b>0 there can be only one such large component. Any component of size one or two therefore uses at most 4−b ordinary labels. It must use at least 1+b marked labels, each with t≥2 because u≥3. This exceeds W. Hence the only possible partition is 4+3+3, b=0, M=28, W=0.

All ten marked points now have u=3 and t=1. Every pair of P lies in a negative unit by the private-tip pair lemma (A disjoint), so all P labels occur within one and the same component. It cannot have size three: every row there would equal P. Thus the four-row component uses 15 P incidences. Since P is not a negative unit, these row counts are 4,4,4,3. The parts of P omitted from the four rows partition P. Take one point omitted from the 3-P row; the other three rows must be connected since t=1. Each misses a different single P label and thus any adjacency requires their exterior labels to coincide. By connectedness all three exterior labels coincide. These three rows form an embedded three-cycle, giving M≥29, impossible.

## Six mergers of rows (e=6)

There are four components. If any has size at least six, the only possible partitions are 7+1+1+1 or 6+2+1+1; both have cost ≤6. Thus b=0. Since cost ≥7 there is a full cycle component and M≥25. The concentration bound forces j=0 or 1.

If j=1 then M=25 and W=0. The common label of A and P has u=2 and t=1; the other marked labels have u=3 and t=1. Every pair of P is still together in some negative unit, so all five P labels occur within a single component. Any component of size ≤2 thus uses **only** the five ordinary labels: even the common label, if there, would need all four P partners in that component, impossible by u=3 and t=1. Hence no size-two component exists, and there is at most one singleton, since otherwise two units would coincide. The partition must therefore be 3+3+3+1. But the four labels of P outside A would be in all rows of one component of size three. The remaining label occurs twice there, forcing two identical rows equal to P. Contradiction.

The remaining cases are e=6 with j=0 and e=5.
## Five mergers of rows (e=5)

Five components must together contribute at least seven. Thus at least two are full cycles. Since each full cycle uses at least two of the five mergers, the only possibilities are 4+3+1+1+1 and 3+3+2+1+1. Both cycles are full, and in the latter case the adjacent pair contributes one as well. Thus M=22, and b=0; j≤3 by concentration. In both cases d=9, the internal repair uses two deletions, and every four-overlap among units is at a bad quartet in H′. None of those quartets is inside A.

For each label v form the possible hit count h(v) in optimal external repairs. Each full cycle contributes its size if v is in the core and one if it is a petal; the adjacent pair contributes one if v is in its shared quartet. These choices can be made independently as the upper bound on combined repair cost is nine and d=9. This holds after *every* optimal internal repair. If v is in A we can first take an optimal internal repair hitting v, as in H9three.md: complement H triples on A to edges on its five points, of maximum degree three. Two edges suffice and are necessary to cover all degree-three points. If a chosen cover consists of va,vb, then b must have degree three (else va suffices). Replace vb by an edge at b not incident with v. This gives the required hit. Thus
    h(v)+[v in A]≤4
by minimum free degree 24, ordinary s_v≥1, and original degree 29−s_v.

## Compact transposed checker for the end cases

Use H10selector.js by evaluating the source with ';whole()' appended. Compare H10selector.json. The driver arrays groups6,groups5 index the remaining partitions: four components of size ≤5 for e=6, j=0, and the two partitions just obtained for e=5, j=0…3. The cost of each component type of r rows is bounded by r−1 plus one for a geometric cycle. Also bound the cost by the sum over the quartets of the floor of *half* the number of unit cofaces, by repairing each quartet separately. This bounds the cost after the internal repair even when A intersects the unit rows.

For connected components, start with one five-set. Each new row drops one label of an old row and gains a label either already used in that component or the next fresh label. A connected growth order exists. As in H9mark, the canon key is a sorted list of column masks under a row permutation. Matching keys certify equivalent support families, regardless of the additional acceleration of sorting the rows by signatures and skipping interchangeable rows. At least one such row permutation is always tried. The class counts through size five are 1,1,3,10,52. The catalog records each row family, its cost bound, and for each nonzero incidence column mask its multiplicity and induced local component count. Components of equal size may be chosen in catalog order.

For a tuple of components M is known independently of identifications of their labels, since a given point's u and t are sums of those of its component columns. Reject cost bound E<7 or M>28. In the four-component partitions in driver order this leaves 1,42,8,9,1,4,2 tuples; in the five-component partitions just one tuple each.

To join them, enumerate the 14 global columns. Each global column chooses a local mask from each component or zero, consuming one of each chosen nonzero mask. The global mask is the concatenation of local masks, i.e. a 10-bit string of incident unit rows. Classify its label in order as A∩P, P outside A, A outside P, ordinary. Label counts are j, 5−j, 5−j, 4+j respectively, so P always has bit mask 31 and A consists of the first j labels and the next 5−j after P. Require the appropriate minimum u₀, ordinary selector failures and, only for the five-component branches, the h(v) bound above. Every label pays excess n=u−u₀ and nonnegative weight

* u+t−u₀−1 on marked points;
* u+t−8 on ordinary points (this equals 2(u−4)−m; no concentrated point is possible).

These sum exactly to D and to K=(j=3 ? 22 : 28−3j)−M respectively by the same identity as the concentration inequality with the unused ordinary slack kept. Use both budgets during choice. In particular n and weight are not interchangeable. Sorting global columns by (weight, mask) within each label class is without loss since global label names are arbitrary there. Require every pair of labels of P not both on A to occur together in a unit, by the private-tip rule. This is checked when the later label outside A is added. Forbid a unit equal to P or A once those labels have been assigned, since a unit with all five such labels cannot gain further labels. The sum of chosen incidences at the end is 50, exactly the total local mask demand, so a nonnegative residual demand must vanish; this equality and both budgets are asserted. Finally require every pair of rows in distinct components to overlap in at most three labels.

The remaining checks are:

1. ten9: for the union of two disjoint negative five-sets the sum of products of complementary quintic coefficients vanishes by the weight-ten Fourier coefficient of the square of the sign function. Sum the known positive products of negative pairs. For every negative with complement not a negative, the possible cancellation is at most its magnitude, with just one extra copy available at the maximum such magnitude because the sole positive exception is +2. Thus the negative-pair sum may not exceed this total. Products of positives may be ignored in this necessary inequality. The heavy row is last so its products with unit negatives are counted at weight two.
2. For e=5 reject any unit four-overlap contained in A, as proved above.

Only 3+3+3+1 at e=6 and 3+3+2+1+1 at e=5 reach a cross-component-compatible terminal tuple. The former has 792 complete column lists, 696 cross-compatible, all rejected by 1. The latter has 19,124 complete lists (j=0), 12,672 cross-compatible, of which 12,240 fail 1 and 432 fail 2. No tuple survives. No implicit assumption that a cube can be completed from its signed supports has been used.

**Conclusion.** In H10P an ordinary selected point as in structural/H10-select alternative 1 always exists. In combination with its S and B cases and structural/sole-universal.md one obtains an ordinary marked center with a mutually active triple, without any invocation of an all-active theorem at the doubled-positive center. To conclude nonexistence one still needs the ordinary all-active exclusion for the applicable outside inventory.