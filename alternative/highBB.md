# Two exceptional b pairs and one negative: high T away from Q is impossible

Use the 13-label local identities of posDB.md, with Σa∈{50,51} (ordinary singleton). Here a are bits, b are bits except for two pairs with values in {−1,2}, and q are bits except q_Q=−m with m=1 or 2. For both magnitudes, **T_t is binary for every triple not contained in Q**. This is a local restriction, not by itself an exclusion of all two-exception cases.

An ordinary-b pair not contained in Q has as graph of its positive quartet completions an empty graph or a 4/5-cycle by evenness of triple incidences and the edge count 4a+b. A triple t not contained in Q therefore has T_t∈{0,1} unless t={i,j,y} with i,j∈Q, y∉Q and both iy,jy exceptional. Suppose T_ijy≥2. Both exceptional graphs have six edges, with degree four at j or i respectively: a degree d vertex in an even simple graph requires at least 3d/2 edges because every neighbor has degree at least two. Thus b_iy=b_jy=2, a_iy=a_jy=1. T_ijy=2 and p(ijy)=a_ij−2≥−1 force a_ij=1.

## Forced y-link

Delete y from all positive quartets through y. The resulting triangles include ija for four labels a∈A. Each of i and j has exactly two more triangles with its other two vertices forming a perfect matching on A, since its six-edge link has degrees 4,2,2,2,2. The matchings differ: the link of any a∈A in this triangle system is an ordinary 4/5-cycle, but equal matchings would put a 3-cycle in it. The union of the matchings is a 4-cycle on A. In the a-link, the path from one cycle neighbor to the other through i,j has three edges, needing one or two further edges to close.

If one a closes by one edge, this adds a triangle abc with b,c its neighbors on the 4-cycle. Then the b-link must close in one further edge, forcing triangle bcd with d the fourth label of A. All four links are saturated. This gives ten triangles on the six labels B={i,j}∪A. Their graph is complete except ad, and b,c have degree five, a,d four.

Otherwise every such path gains two edges. The second triangle at each edge of the 4-cycle must use a label outside B: a triangle within A would close one of the paths by one edge. At each label of A this extra label must be the same for its two incident edges to close by two edges. Thus all four edges use one common extra label; its link is now a closed 4-cycle. This gives twelve triangles on seven labels, again saturated.

In either case let n be the number of further used labels. Every used label at y is active and conversely, including i,j. Thus the face count 2L_y−4 requires 2n−2 more triangles. Their links must be 4/5-cycles: n=0 is impossible, positive n requires at least five labels, and for n=5 the 24 incidences exceed 5·4. Hence only the first case is possible, with six further labels P all of degree five (30 incidences), their graph complete. All twelve pairs at y are active. The b values through y are 2 at i,j, zero at the two low labels a,d, and one elsewhere.

## A tiny degree-sequence test

On B∪P form the virtual graph G of active pairs, augmented by all missing pairs in Q. Every positive quartet uses only G edges among those labels: a pair outside Q with a positive completion must be active. Thus the two sides are complete except possibly the low pair ad, whose virtual activity is ℓ. Write I for the set of inactive pairs in Q, excluding ij. For a label u let r_u be its cross degree, d_u its virtual degree within its own side and h_u its number of incident pairs of I.

At any pair in Q take the corrected completion graph: replace the signed quartet by a fictitious +1 if m=1 or omit it if m=2. Either operation adds two to the signed count, giving an even simple graph with 4a+b+2 edges. An inactive pair in Q thus has b=1 and three edges, since two is impossible. An active one has at least six edges, requiring five or more nonisolated vertices (at most four edges on four vertices in an even graph). Every corrected quartet also uses only virtual edges.

The checker `node bool145-alternative-highBB.js` uses precisely the following necessary restrictions:
1. With T=Σa∈{50,51}, the number of virtual cross edges is T−41−ℓ+|I|: there are 12 active pairs through y and 29+ℓ internal virtual edges. This is the sum of r on each side.
2. The virtual degrees cover all forced Q partners. Since L_u=1+d_u+r_u−h_u, the identity 2L_u−12=Σ b_{ut}≥b_{uy}+h_u gives r_u≥5−d_u+h_u+ceil((b_{uy}+h_u)/2).
3. A virtual crossing edge uv has no completion using y, since T_yuv=0. All nonisolated vertices of its ordinary or corrected completion graph are common G neighbors of u,v, at most r_u+r_v−2. Hence r_u+r_v is at least 6 outside Q, 5 for pairs in I, and 7 for active pairs of Q.

Take i,j as 0,1, the two high labels of A as 2,3 and low labels as 4,5. P occupies 6,…,11. Up to permutations within categories the masks Q are 15,23,51,71,83,195 (choose the two further labels by their categories). This symmetry concerns only restrictions 1–3, not any individual triangle list. Enumerate the 32 choices of I, both values of ℓ except it must be one if ad⊆Q, and both totals. The six row and six column degrees independently range from their indicated lower bounds through six, subject to the side sums. The P∖Q columns are interchangeable in these restrictions, so put their degrees in increasing order. Remove candidate edges violating (3); reject missing forced Q edges and insufficient row/column capacities. Then place every possible row subset with the prescribed size covering its forced edges, checking column demands and capacity.

The exact ledger is 704 initial parameter choices, 55,324 degree vector pairs, 66 passing the edge-capacity test and 18 matrices. The checker asserts two types, writing u∈B,v∈P for the unique vertices of cross degree other than one on their sides.
* Type I (12): Q⊆B, I empty, r_u=r_v=5, uv absent. Thus the cross edges form two disjoint five-leaf stars.
* Type II (6): Q∩P={v}, u∈Q, I={uv}, r_u=r_v=6. Thus the same two stars are joined by the virtual edge uv.

## Contradiction

In Type II choose w∈(Q∩B)∖{u}. The active pair vw within Q needs at least five vertices in its corrected completion graph. All lie in B∖{w}, since no crossing completion uses y and w has no P neighbor besides v. Thus u appears. The same corrected quartet contributes an edge through w to the corrected graph at uv. This graph is a triangle since uv∈I. Both its neighbors of w lie in B, again because w has no other P neighbor. Therefore no positive completion of uv involves a label of P∖{v}. In Type I this is immediate since uv is absent.

For each s∈P∖{v} the active pair us lies outside Q. Its ordinary completion graph can use only the four labels of P∖{s,v}: s has no further B neighbor, y never occurs, and v was just excluded. Thus it must be a 4-cycle. The five counts sum to 20. Yet every counted positive quartet consists of u and three labels of P∖{v}, hence is counted three times. This contradiction proves the assertion.
