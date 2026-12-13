# A unit residual cannot be alone at a square vertex

This strengthens pure14-triangle.md under the same assumptions, using its forced link description. In Z, **no vertex y of the square Y can be incident to exactly one negative of weight −1**. It cannot be incident to zero negatives either, by the cycle-edge test there. Therefore if all the residual negatives are units, every y has at least two of them and there must be at least three distinct residual supports. Two would have to equal Y simultaneously. This gives \(\delta_o\ge6\) in the all-unit case.

Fix y on the square. Suppose for contradiction that there is a single negative incident to y in Z, and it is a unit. Denote the two square neighbors by u,v. Both yu and yv need incident negatives, so this support is yuvw for some w. For \(j\notin\{b,c,y\}\) let \(r_j\) be the signed weight through yj in Z. By the forced description in pure14-triangle.md,
\[
 r_j=4a_{yj}+\beta_{yj}-\begin{cases}
 3&j=u,v,\\
 4&j=z,\\
 0&\text{otherwise}.
 \end{cases}
\]
For any further k outside b,c,y,j the residual total on yjk is even, since the b and c contributions are identical. At u,v,z a negative contribution is no worse than −1, so all three are active with y. At z this uses that the known positive contribution is four.

Construct a simple triangle family K on the ten labels outside b,c,y by including the triangles of positive Z quartets through y and one fictitious triangle uvw. The signed link equals this family minus two copies of uvw. Every edge is in an even number of triangles. At a vertex with positive triangle-degree at most five, its link graph is a simple even graph with at most five edges, hence a cycle of length three, four or five. In particular all edges on that vertex have incidence two if present. The vertex degrees are:
* u,v each have triangle-degree \(r_j+2\), hence three or four.
* If \(w\ne z\) and \(a_{yw}=1\), w is called high and has degree six or seven. Otherwise w is called low and has degree \(2+\beta_{yw}\), necessarily three by evenness of its link.
* z, when different from w, has degree at most one and hence zero. Every remaining vertex has degree zero if inactive and four or five otherwise.

Discard vertices of degree zero; let V be the remaining size. Since b,c each contribute four through y with two incidences counted twice, the signed weight in Z through y is \(2L_y-10\). Thus the number of triangles is \(F=2L_y-8\).

If w is high then \(V=L_y-3\), discarding b,c,z from the active labels. Hence \(F=2V-2\). Summing the degree bounds gives
\[
 6V-6=3F\le4+4+7+5(V-3)=5V,
\]
so \(V\le6\). But each edge at w has incidence exactly two, because its other endpoint has a cycle link. Consequently w has as many distinct neighbors as its triangle-degree, at least six, a contradiction.

If w is low its link is a triangle, containing uv due to the fictitious face. Write x for its third vertex, so uwx and vwx are present. If uvx is present then the link at x contains a whole triangle on u,v,w; since x is an ordinary positive-degree vertex its link must be a 4- or 5-cycle, impossible. If uvx is absent, the second triangle on uv is uvt with \(t\ne x,w\). The link at u, of length at most four, contains the three-edge path x–w–v–t, so it contains xt. Likewise xt occurs in the link at v. Then uvt, uxt, vxt give a whole triangle in the link at t, again impossible for an ordinary vertex. These two contradictions establish the claim.

For mixed residuals the same proof excludes a unique incident **unit** at any y, independently of negative supports not containing y. It makes no claim for a unique double at y. In particular, with exactly two residual supports of which one is a double and the other a unit, the double must contain every y, so it must be Y.
