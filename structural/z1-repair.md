# Repairing bad quartets: at most six negative half-units, and F ≤ 6

Continue the one-zero-pair setup of z1-near.md. This bound does not invoke any of the inherited local derivative exclusions in z1-guards.md.

Let H′ be H with the ab-triples removed. It has 126+F edges. Write μ_Q=∑_{S⊃Q, q_S<0}|q_S|. A quartet Q containing ab has at most two edges of H′. Every other Q has h′(Q)=h(Q), z(Q)=0, and

    −μ_Q ≤ q[Q] = 2(2−h′(Q)−f(Q)).

Consequently all Q have h′(Q)≤2+floor(μ_Q/2), and bad quartets (h′≥3) need μ_Q≥2.

Group the distinct negative quintic supports into connected components, joining two precisely when they overlap in four coordinates. All supports contributing to μ_Q for a particular Q lie in a single component. For a component C write c(C)=∑ m(m+1)/2 over its negative magnitudes m. If c(C)≤6, the companion checker proves it is always possible to repair all of C's bad quartets by deleting ≤ c(C) triples of H′. Repairs can be combined: deletion elsewhere can never create a bad quartet. Thus if all components have cost at most six, the required number of deletions is at most their summed cost.

The global half-defect is eight. From t[ab]=−2F and the inequality t(t+1)/2≥−1−t for every integer t, the twelve cubics containing ab consume at least 2F−12. If F≥7, all negative quintics together therefore cost at most 20−2F≤6. The preceding repair would leave at least 126+F−6>126 free edges, contrary to the external Markström–Talbot extremal number quoted in z1-near.md. This proves **F≤6**. It does not exclude F≤6.

## Exact checker and coverage

Run node z1-repair.js. It needs no dependencies or data. Coordinates are bits. Every connected family of n distinct supports admits an ordering such that each new support shares four points with an earlier one. Start with the five low bits, then replace one bit of an existing support with any present unused bit, or the smallest fresh bit (all fresh vertices are equivalent). The current union always consists of consecutive low bits. The routine next performs this recursion and keeps one representative per canon. This is safe because canon is a length-preserving encoding of a complete incidence matrix: support rows are permuted and vertices are sorted by their columns. Equal encodings witness an isomorphism. The row sort on intersection histograms and column weights, plus skipping row twins under a verified transposition of the column multiset, are optional accelerations; even missed identifications could only increase the work. All assignments m=1,2,3 are tried on distinct supports subject to c(C)≤6. Weight m is represented by m identical rows.

For each weighted C let M be the map of μ_Q over quartets touched by C. The only possible bad quartets are those of weight ≥2. The checker tries every such quartet as skipped (at most two present triples), present with one specified triple missing, or fully present if μ_Q≥4. The status pos of a triple is unknown, present, or absent. Present triples increase counts on every incident quartet in M. The present triple set is never allowed to exceed cap, initialized to min(4,2+floor(μ_Q/2)), reduced to 2 for a skipped quartet. Untouched quartets impose no restriction. Triples not needed by any selected bad quartet may be omitted altogether since they change no repair. Thus each actual assignment is covered or made easier by deleting irrelevant triples. No assumption about independence of the components' triple sets is used.

The inner score brancher computes the minimum number of deletions to reduce all selected bad quartets to at most two, clipped at stop. While some selected quartet still exceeds two, at least one of its present triples must be deleted, and the search tries all four possibilities where present. The largest remaining excess gives a valid lower bound. In the outer search, a minimum repair for the currently selected quartets plus at most the sum of maximal excesses over later quartets is always sufficient, because later assignments do not add any present triple to an already selected quartet. The bound rem implements this pruning. Thus best is the maximum of the exact minima in the indicated relaxation; no floating point approximation or external solver is used.

V8 replay, histogram expressed as repair-size:class-count:

    supports  cost  mass  classes   histogram
    1         1     1       1       0:1
    1         3     2       1       2:1
    1         6     3       1       2:1
    2         2     2       1       1:1
    2         4     3       1       2:1
    2         6     4       1       4:1
    3         3     3       3       1:1, 2:1, 3:1
    3         5     4       4       2:1, 3:3
    4         4     4      10       2:5, 3:4, 4:1
    4         6     5      20       2:1, 3:13, 4:6
    5         5     5      52       2:9, 3:32, 4:10, 5:1
    6         6     6     496       2:14, 3:218, 4:245, 5:18, 6:1

## A conditional petal constraint

Suppose j distinct bad quartets are T+x for a fixed triple T not in H and petals x. They all avoid ab, so T contains at most one of a,b. Choose ij inside T avoiding both, and let k be the third point of T. Suppose t_T is baseline and, at every nonpetal u outside T, the coefficients t_{iju} and all q through iju are baseline. In the link of ij the triangles through u form at u a simple even graph with 4f(iju)−t_{iju} edges since i,j avoid both endpoints. Thus it is empty, C4, or C5, even if u is an endpoint. It follows q[T+u]≤2. The bad petals themselves satisfy q[T+x]≤−2. Hence

    4 ≤ 4−t_T = q[T] = ∑_{u outside T} q[T+u]/2 ≤ 11−2j,

proving j≤3 under these incidence hypotheses. The checker does not need this additional observation for F≤6. It is not valid to drop the hypotheses about nonpetal coefficients.