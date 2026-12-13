# Independent concentration bound for seven- and eight-support components

In an actual connected Johnson component C of k negative units (k=7,8), let μ_Q count its supports containing Q. Assume only the negative-unit caps h(A)≤7 on every such support A, and h(Q)≤2+⌊μ_Q/2⌋ on each covered quartet. These hold in the normalized all-unit setting since an outside support sharing any of these quartets would belong to C. No restrictions on H at noncovered quartets, on other signed coefficients, or on singleton values are used.

Write D for the minimum number of H-triples to delete to leave at most two on each covered quartet. Let W_x be the maximum number of deletions containing x among all D-repairs. Let δ_x count supports of C through x and t_x be the number of connected components on them induced by actual overlap-four adjacency, both zero on unused labels. Put

    g = ∑(δ_x−t_x) − 4(k−1),    b = #{x : δ_x=6, t_x=1, W_x≤4}.

If D≥k−1 then **b≤g+1**. Here g≥0 by restricting any spanning tree to each label, every tree edge counted four times. At k=6 any such concentrated point would have no possible avoiding quartet with μ≥2, so b=0 if D≥5. The upper conclusion for k=7,8 does not presume disjointness from another negative component. For example, in eleven unit negatives with total component cost nine and global d≥9, any ordinary point of total (δ,t)=(6,1) lies in just one component. With min degree 24 for the free graph of 121 triples it satisfies W_x≤4 by literature/unit11/common.md and hence is counted in its component.

## Deletion inequality

For fixed x take a minimum repair attaining W_x. Each deleted triple not containing x must be tight on some quartet Q **not containing x**. Indeed, a deleted triple is needed somewhere, else we could shorten the repair. The sole quartet containing x and that triple is their union. If it is needed only there, then after deletion that quartet has exactly two H-triples remaining, both necessarily containing x. Restore the deleted triple and instead delete one of those two, improving W_x without violating any constraint, a contradiction. A tight quartet can account for at most its own original demand. Consequently

    D−W_x ≤ ∑_{Q not containing x} max(0,h(Q)−2)
          ≤ ∑_{Q not containing x} min(2,⌊μ_Q/2⌋).

**The count μ includes the support Q+x if present.** There is no restriction that both negatives avoid x; only the quartet avoids x. In particular every point counted in b has final sum at least k−5.

## Direct check

Run eval(source)() on bool145-alternative-U11concentration.js and compare bool145-alternative-U11concentration.json. There is no dependency on a near-family catalog, task graph, matching reduction or classification.

Generate all connected families through seven supports by starting at 31 and adding each support differing from any old one by a single substitution, trying every prior label not in that support or the first fresh label. Any connected family has such an ordering and fresh labels are arbitrary. Exclude repeats. The canon key orders supports by their histograms of row intersections and label multiplicities, trying all permutations within ties (a transposition of rows preserving the multiset of incidence columns is redundant). Crucially, the key itself stores the **entire sorted multiset of columns**, so collisions can only be between isomorphic families. At eight we use all analogous extensions of the seven-support families, delaying the canon until after necessary filters. The omission of label gaps is justified by first introduction order.

For k=7 and 8 hist counts, successively: at least two incidence-six labels; at least g+2 of them; at least g+2 with induced graphs connected; the total capacity ∑ min(2,⌊μ/2⌋) at least k−1; at least g+2 still after imposing the avoiding-quartet inequality; remaining unmarked families after canonical merging; board assignments with D≥k−1. G is the penultimate breakdown by g and count of qualifying labels.

The final board procedure exact(...,true) is the same direct algorithm as in bool145-alternative-U11wide.md. For each repeated quartet unconditionally cap its count by min(4,2+⌊μ/2⌋). Split into covering three H-triples (try each choice), four if permitted, or imposing a cap two. The first two alternatives fix all four face states there. Maintain consistency of forced presences and absences and all covered-quartet caps, and check h(A)≤7 on the forced triples. The deletion problem depends only on these forced faces of bad quartets. For a lower-target test an uncovered quartet must lose some still-present face, so branching on all of its available faces is exhaustive; the maximum demand is a lower bound on remaining deletions. The partial cost truncated at k−1 plus the total remaining possible demands bounds whether the target can still be met (if the truncated cost is below target it is exact). The final recursion measures minimum cost without truncation and throws if a board reaching k−1 exists.

    k=7  2448 1270 1270   939    3  3 0   (g,b')= (2,4):3
    k=8 259920 126300 107211 71133 208 61 0   (2,4):48 (3,5):9 (4,6):4

No board reaches target; this proves the assertion.