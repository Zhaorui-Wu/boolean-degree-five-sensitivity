# U11, 10+1: the two terminal PPP rows

|Step|Input or certificate|What is needed|
|---|---|---|
|Coverage|conn11.md §1; large10.md; unit10/d9conn.md §1|Every label supported; the ten-row component has repair cost ≥9. Use the stated local incidence and assignment bounds.|
|Finite census|large10.js and large10.json|All orders and all residual profiles, including both BPP cubic signs. **Two** terminal rows, not zero. Author computation and full independent computational replay matched.|
|Manual exclusion|The two incidence identities below, and the following elementary argument|No further residual calculation, selector assumption or catalog is needed at these two rows.|

Number labels 0…13, encoding a set by the sum of its powers of two. The negative rows in both terminals include

    31, 103, 47, 155, 285, 2201, 2329, 1633, 15872.

The remaining two are (613,1123) or (611,1125). In either case the only possible doubled positives, in order, are

    14720, 12673, 13825.

All triples have ordinary cubic coefficients \(t=0,-1\). At a triple T the sum of quintic coefficients above it is \(q[T]=4f(T)-t_T\in\{0,1,4,5\}\); at a quartet the sum is even. At a pair p the signed sum is \(q[p]=2L-4\), where L counts true triples containing p (the pair-degree identity).

## A short tetrahedron proof

Take \(p=\{0,12\}\). It lies in no negative and only in the second and third doubles. Form the simple triangle family of ordinary positive completions through p. Each edge has even degree by the quartet identity. At a used vertex its link is a simple nonempty even graph with at most five edges; hence it is one cycle of length 3, 4 or 5. In particular every used edge of the triangle family is in two faces.

The common vertex 13 of the second and third doubles beyond p has degree zero: after subtracting four from its triple sum only zero or one is available, and degree one is impossible. It is active, meaning its triple with p is true. The four points \(A=\{7,8,9,10\}\) in the symmetric difference are also active and have degree three (subtract two). Every other active point has degree four or five, and an inactive point is unused. Thus there are m=L−5 such other active points and \(2L-8\) faces. If r of these m points have degree five, then
\[
 12+4m+r=3(2L-8),\qquad r=2m-6,\qquad m\le6.
\]

Two adjacent degree-three vertices force a tetrahedron: their two common triangles complete to all four faces by their triangular links, and the two other vertices already have a complete link cycle. Hence the four vertices are A.

Otherwise A is independent. Its twelve incidences with neighbors must be accommodated by at most six other vertices, each having at most two independent neighbors on its link cycle. Equality is necessary: m=r=6, with exactly two neighbors in A on each 5-cycle. The other three link vertices contain exactly one consecutive pair. Hence each of the six vertices occurs in exactly one triangle avoiding A. Those two disjoint triangles, together with a perfect matching between them, form the entire adjacency graph on the six vertices (each has three neighbors there). Its only 3-cycles are those two triangles. The three neighbors of any vertex in A form such a cycle, forcing a tetrahedron with the corresponding all-ordinary triangle and contradicting degree five. Thus the tetrahedron on A is forced.

## Contradiction

In particular \(\{0,7,8,9,12\}\) is an ordinary positive. But \(\{7,8,12\}\) is in the first two doubles, in no negative, and has total at most five. The newly forced positive must be its only ordinary positive. At the quartet \(\{0,7,8,12\}\) this gives one odd contribution, all others even, contrary to the quartet identity. This excludes both rows.
