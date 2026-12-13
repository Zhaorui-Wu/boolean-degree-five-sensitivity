# Optional analytic replacement: connected eleven-unit case

Assume all labels occur, by the first section of conn11.md. Use the ordinary and sole-P selectors and the local low-degree guards of budget.md. For a label x let δ_x count its incident negative rows, t_x their number of components in J, and λ_x=8−δ_x−t_x. Call it concentrated if ordinary and (δ_x,t_x)=(6,1); let b count these labels. Put M=∑(δ_x−t_x). The residual credits give
\[
 \sum_x\lambda_x=M+2\ \le\ 36+b.
\]
For clarity this short bound is independent of component size. Away from departures only the b concentrated labels can give a positive λ, of value one. A sole cost-three coefficient touches at most five labels, giving at most 30+b. With three low letters credit four per S or B incidence, two per P incidence (bounds for a single letter by the low guards and sole-P selector). At shared points λ≤6, except that a point on just two P has λ≤5 by twoD, and in fact λ≤4 if their intersection is of size at most two. For the last assertion, degree two with t=1 gives at most five neighbors in the negative union, but through this point every label in the positive symmetric difference must lie in a negative, at least six neighbors by private-tip. Hence add one at each PP-only point on positives with intersection ≥3. For zero or one P the total remains ≤36. With two P the nominal total is at most 32 and there are at most four such points. With three P it is 30 and there are at most six: if there is a triple intersection each of those points uses two of the remaining ≤12 incidences; without a triple intersection at most one pair has intersection size ≥3. This proves the bound without any restriction on the cubic sign or a two-B guard.

Suppose J connected. Restrict an arbitrary spanning tree to the rows through x and let t'_x be the number of components of that forest. Then \(t'_x\ge t_x\) and
\[
 \sum_x(\delta_x-t'_x)=4(11-1)=40,\qquad
 g:=M-40=\sum_x(t'_x-t_x)\ge0.
\]
At most g concentrated labels have disconnected restricted forests. Each other concentrated label gives a connected subtree on six out of eleven vertices. They intersect pairwise since six is a strict majority. Such subtrees have a common vertex: root the tree, choose a subtree whose root-nearest vertex u has greatest depth, and for any other subtree consider an intersection point y with the chosen subtree. Both root-nearest vertices lie on the root-to-y path; u is on or below the other one, so u belongs to both subtrees. Consequently all these labels belong to a single negative row of size five. Thus \(b\le5+g\).

Now \(42+g=\sum\lambda_x\le36+b\le41+g\), impossible. After the shared coverage step, this argument uses both active-center exclusions; the direct conn11.js enumeration does not need them at that stage.
