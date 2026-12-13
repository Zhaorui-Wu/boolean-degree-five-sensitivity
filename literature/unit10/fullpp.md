# Exclusive full-cycle labels with two doubled positives

## Local assertion

Work in the normalized all-pair-one setting. A full cycle is a component of the actual four-overlap graph J consisting of the unit negatives C+x+y for consecutive petals x,y around a cycle of length j≥3. C is a true triple, each C+x a bad quartet with three H-triples (all except C). Choose o either

* a petal with **only** its two incident cycle negatives through o; or
* a member of C in a three-petal cycle, with **only** the three cycle negatives through o.

Then it is impossible that t is ordinary on triples through o and exactly two quintics through o have coefficient 2, all others through o being binary apart from the specified negatives. The singleton at o is unrestricted.

Use the derivative and notation of literature/positive/twoD.md. Briefly on the 13 labels other than o,
\[
 p(S)=1-|S|+\sum_{e\subset S}a_e-\sum_{t\subset S}T_t+\sum_{Q\subset S}q_Q,\quad |p(S)|\le1,
\]
where a_e=f(o+e), b_e=-t(o+e) are binary, q_Q is the quintic coefficient at o+Q,
\[
 2T_t=\sum_{Q\supset t}q_Q,\quad \sum_{Q\supset e}q_Q=4a_e+b_e,\quad
 \sum_{Q\ni y}q_Q=2L_y-4,\quad L_y=\sum_{e\ni y}a_e\ge6 .
\]
The first displayed sum on the second line is even. If a pair e lies in no signed departure Q, its completion graph has 0,4 or 5 edges, is simple and even, hence empty or a single cycle. Thus any T with such a pair is binary.

## Core pattern

Each C+x has signed quintic incidence −2, exhausted by its two negatives. For a pair of consecutive petals x,y each quartet ij+x+y with ij in C has at least two H-triples and just one negative, since this is an actual component. The signed quartet sum \(2(2-h-f_4)\) is therefore exactly zero, so h=2 and one ordinary positive is the only other nonzero incident coefficient. In particular no doubled positive can meet a cycle negative in at least four original labels. For *nonconsecutive* petals the quintic C+x+y cannot be positive due to C+x, nor negative since it would extend the component. Its coefficient \(5+f_5-h_5-\sum f_4=0\), with \(h_5\ge6\), implies \(h_5=6\). Consequently each i+x+y with i in C is true, for **every** pair of petals.

In the derivative the negative quartets are F minus each member of P, where F=U∪P has five labels. Put s=|P|. For s=2 (petal case) U=C, P are the two neighbors of o; for s=3 (core case) U=C−o and P are all petals. Inside F, a is zero on pairs within U for s=2, and on mixed pairs for s=3. All other pairs are active except that the pair P for s=2 is tried in both states. For a triple t in F contained in two negatives \(T_t=-1\); for one negative \(T_t=0\). The rest have \(0\le T_t\le2\) by nonnegative incidence and the quartet formula.

For a nonnegative derivative quartet F−i, i in U, its q is 0 or 1 by the no-double rule. To see how baselist determines this bit, take any pair e therein of the prescribed zero type (inside U if s=2, mixed if s=3). Exactly two negative edges form a path of length two in its completion graph. The closing edge is F−i. Positive edge weight is 2 or 3 in total. If the closing edge is present, the remaining positive edges have even parity at every vertex and total weight 1 or 2, hence must consist of one double. Conversely if a double occurs through e, the remaining ordinary weight is at most one and the closing edge must be present to restore even parity. Try the fixed q from each such e, rejecting inconsistencies. This rule in particular **allows** interior positives for s=2.

## Doubled support shapes and the first projections

Write D,E for the two doubled derivative quartets, B for their intersection and X=B−F. Every label outside F in either must be in both, by the k=1 triangle-complex proof in literature/positive/twoD.md, since it has no incident negative. No D or E lies inside F. Thus \(X\ne\varnothing,\ D\triangle E\subset F,\ |B|\ge2\). If |B|=2 and |X|=1, both D,E meet F in three labels. To avoid meeting a negative quartet in three labels, these triples must both contain P, impossible. If |B|=|X|=2, then at each x in X the k=2, four-degree-three case of the same triangle-complex proof forces a tetrahedron of ordinary positives: \(q_{x+t}=1\) for every triple t in \(D\triangle E\). Some such t is contained in a negative (any four labels in F have at least three in a given negative). But it then allows at most one ordinary positive, whereas both x work. Thus |B|=3.

Put D=B+a, E=B+b, A={a,b}, r=|X|, K=F∪X, W the remaining \(8-r\) labels. The orbit keys in shapes are \(s:r:|B\cap U|:|A\cap U|\), complete under permutations within U, P, outside F, and interchanging D,E. Exclude intersections of size at least three with a negative. There are 17 keys.

For x in X remove the doubles from the triangles of positives through x. By twoD.md, a,b have degree three, B−x are active with no remaining triangles, the others are inactive or of degree four or five. All used edges have two triangles. On V used vertices there are \(2V-4\) triangles, \(2V-10\) degree-five and \(8-V\) degree-four vertices, so V=5..8. The routine normal(V,[3,3]) generates all such systems with a,b distinguished. Complete an edge of incidence one by any old or first new eligible vertex; used ordinary vertices with no open edges cannot gain any further faces, since a nonempty simple even increment needs at least three and current degree is at least four. At an unfinished distinguished vertex with no open edge and no other open edge anywhere, try its first face with the other unfinished mark and a new vertex or two new vertices. Otherwise restart a disconnected component on three new vertices. Degree limits, number of finished vertices by degree, residual incidence need (at least half the count of open edges at each vertex), and the cycle check at ordinary vertices are necessary. No isomorphism pruning beyond order of introduction is required.

xcatalog maps the r labels of F outside A and B either to inactive or injectively to those ordinary vertices, records the resulting coefficients through x otherwise in F, and retains all histograms of data with one further W label. With ≥2 labels in X, coefficients are fixed by the doubles and their pair activity alone. Use all baselist assignments and multisets of first projections (X exchangeable). roots requires the bounds on p for every subset of K. Explicitly the correction on a subset S of F after adding the individual first differences for two or three members of X is
\[
 (1-|S\cap A|)(1-2[\,S\cap B\ne\varnothing\,]).
\]
Indeed for r=2 there is just one label of B in F; for r=3 the three pair corrections have the same form with empty intersection and the third-order correction cancels two. save recomputes this transform from the actual coefficients.

## Necessary counts and row generation

For each triple t inside K the number \(w_t=2T_t-\sum_{Q\subset K,Q\supset t}q_Q\) of further positive completions must lie in [0,|W|]. For each pair e inside K and each possible b_e let
\[
 R_e=4a_e+b_e-\sum_{t\subset K,t\supset e}T_t .
\]
It counts ones among the binary \(T_{e+x}\) for x in W. Thus \(\max_{t\supset e}w_t\le R_e\le|W|\) with t inside K, and \(2R_e-\sum_{t\supset e}w_t\) is twice the number of positives with e and two W labels, even in \([0,R_e(R_e-1)]\). sums keeps all eligible b bits.

For y in F, mark all i in K−y and try n active vertices of W. Let \(l=\sum_{i\in K-y}a_{yi}\). The remaining ordinary faces (quartets through y meeting W, with y removed) number \(M=2(l+n)-4-\sum_{y\in Q\subset K}q_Q\), with \(l+n\ge6\). The number through i is \(g_i=4a_{yi}+b_{yi}-\sum_{yi\subset Q\subset K}q_Q\). Of those, \(\lambda_i=\sum_{j\in K-y-i} w_{yij}\) use just one W label; put \(s'=\sum\lambda_i/2\). Every used W label has degree 4 or 5 and every used edge meeting W has degree 2. Thus profile requires
\[
 \lambda_i\le g_i\le\min\{\lambda_i+\tbinom n2,n+\lfloor\lambda_i/2\rfloor\},
 \quad 3M-5n\le\sum g_i\le3M-4n,\qquad
 M+s'-\tbinom n3\le\sum g_i\le M+s'.
\]
The last interval counts faces using three W labels. Individual g options have width at most one.

tabs fills the M faces up to relabeling W. First supply prescribed edge counts \(w_{yij}\) at pairs of marks, then complete open edges meeting W. Always try any eligible current or next fresh W label, also marks if the open edge already meets W. Degree and edge capacities, and residual incident needs as in normal (round up half the open edges at marks), are necessary. When no edge is open, used W vertices are closed by the same even-increment argument. Any mark below minimum now needs at least three further faces and must restart using two new W vertices: edges between marks are already filled. If no mark is below minimum, all have spare capacity at most one and only disjoint fresh components can remain. This proves coverage including disconnected systems.

## Joining and terminal check

Each row for a core label y consists of the multiset over x in W of its \(a_{yx}\), the mask of ones \(T_{yix}\), and the mask of positive \(q_{yijx}\). These data are binary because every pair touching W sees no exceptional coefficient. For another core label i, the common signature is the multiset of \(T_{yix}\) and the mask of positive \(q_{yijx}\) indexed by j. tabs checks signatures against the projections of X; finish includes the full X rows, drops rows with unmatched pair signatures until stable, then tries all matched tuples. columns aligns rows by forming compatible columns with pair signatures **at the individual label**, checking p on K plus that W label, and selecting a multiset of such columns consuming every row with its prescribed multiplicities.

Finally for each pair x,z in W, lift tries \(a_{xz}\) and all possible binary \(T_{xzi}\), with i in K active at both x and z if \(T_{xzi}=1\), and \(a_{xz}=1\) required then. It tries every subset of positive \(q_{xzij}\) on eligible pairs i,j in K, requiring all four corresponding T values nonzero, and at most five positives by the pair bound. This gives every coefficient on K plus x,z. If none keep p bounded, the column assignment is impossible.

Run eval(source)() or require('./fullpp.js')() and compare fullpp.json. In core, after the key are baselist and xcatalog sizes, consecutive X-prefix counts, then counts passing sums and profile. runs records reached profiles, totals for the row recursion, rows before/after the X-signature projection (the latter counts distinct rows), aggregate stable row counts and joined tuple count, followed by raw columns, bounded columns, and complete alignments. Only key 2:3:0:0 gets any tuples: 168, with 816 raw columns giving 540 bounded ones and three alignments. Each alignment has 42 active known pairs, and each of the three fails on four of the ten W pairs, as shown by the pair-option lengths in leaf. No global singleton total is used.
