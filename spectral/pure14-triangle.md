# Triangle without any further b- or c-incidence: at least two more negatives

## Hypotheses and scope

Consider a derivative on 13 labels, with the ordinary local conventions
\[
 p=1-\sum_i x_i+\sum_{ij} a_{ij}x_ix_j-\sum_{ijk}T_{ijk}x_ix_jx_k+
 \sum_{ijkl}q_{ijkl}x_ix_jx_kx_l,
\quad
 2T_t=\sum_{D\supset t}q_D,\quad
 4a_e+\beta_e=\sum_{D\supset e}q_D.
\]
Here \(p\) is ternary, the \(a,\beta\) are bits, \(T\) is integral, and \(q_D\in\{-2,-1,0,1\}\). As usual \(L_i=\sum_{j\ne i}a_{ij}\), \(\sum_{D\ni i}q_D=2L_i-4,\ \sum_{j\ne i}\beta_{ij}=2L_i-12\).

Fix two labels b,c and a disjoint three-set P. Suppose
* \(a_{bc}=1,\ a_{bi}=a_{ci}=0\) and \(T_{bci}=-1\) for \(i\in P\);
* the only negative quartets containing **either** b **or** c are the three \(bcij,\ ij\subset P\), each of weight −1.

There is no restriction on the number of other negatives; all avoid b and c. The triple guard is explicit. No activity assumption on pairs inside P is needed. In ambient notation the derivative is at o, the true core triple is \(T_0=\{o,b,c\}\), and its only ambient negatives are \(T_0+ij\) for \(ij\subset P\). No ambient negative intersects \(T_0\) precisely in ob or precisely in oc; those intersecting it precisely in bc are unrestricted. This is **not** a claim for two clean pair roles if there are further ambient negatives through the entire core.

**Conclusion.** There are at least **two** further negatives, hence the derivative has at least five distinct negative supports. This rules out the indicated case with just one further negative, including when it has magnitude two.

## A forced pair graph

Put \(O=[13]\setminus(bc\cup P)\), so \(|O|=8\). The graph G on \(P+O\) with weights \(G_{ij}=q_{bcij}\) has total \(4+\beta_{bc}\), and signed degrees \(2T_{bci}\). The guard gives signed degree −2 at each i in P. Since each such i has just two negative edges in G, there are no positive edges at P.

At any pair with no incident negative the completion graph is simple even, with \(4a+\beta\) edges, hence is empty or a 4- or 5-cycle. This follows by decomposing an even graph into cycles. For x in O each pair bx,cx has this property. Thus \(T_{bcx}\in\{0,1\}\), by taking the degree of c at bx. The restriction of G to O has weight \(7+\beta_{bc}\), so it is a union of cycles on seven or eight labels, with at most one isolated vertex.

## The link at b

Write W for the positive triangles \(ijk\) of \(q_{bijk}\) away from c. For each pair \(ij\subset P\),
\[
 2T_{bij}=-1+\#\{W\supset ij\}\le0,
\]
where the upper bound follows from ternarity at bij since \(a_{bi}=a_{bj}=0,\ a_{ij}\le1\). By evenness exactly one triangle of W contains ij. At each i in P the total W-degree is \(2+\beta_{bi}\). The triangle P itself cannot occur: it would exhaust both inner pairs at every i, leaving one or two further triangles at i whose outside edges on O would have to form a nonempty even graph, impossible.

Therefore color each edge ij of P with its unique outside third vertex \(x\in O\). At i its two incident colors are either equal or distinct. Parity at each triple bix shows that in the equal case no further W-triangle at i is possible (so \(\beta_{bi}=0\)); in the distinct case the triangle with i and those two colors is forced (\(\beta_{bi}=1\)).

The graph at a color x in the link at b has the edges from W through x with x removed, together with the edges c to the G-neighbors of x. It is a 4- or 5-cycle, because bx is clean and incident to a positive. This gives a short complete color test:

* One color is impossible: its link contains the triangle P.
* Two colors are impossible: the color used on just one edge ij also occurs with the repeated color at both i and j. These three edges in its link form a triangle.
* For three distinct colors X, each color has a three-edge path in its link, joining the two other colors through the two endpoints of the edge it colors. If the color were isolated in G, the path could close directly or with another vertex. But at most one color is isolated, and the other two are not. For either nonisolated color, the G-edges at c already add two more edges, so the path must close through c. That color has as G-neighbors precisely the other two colors. This rules out an isolated color and gives a positive G-triangle on X.

In this last case each color x has a 5-cycle at bx and \(\beta_{bx}=1\). Together the P and X labels use six bits at b. Since \(L_b\le9\), equality is forced: \(L_b=9\), all eight O labels are active with b and there are no further bits, in particular \(\beta_{bc}=0\). Now G on O consists of the triangle X, a cycle of length four on Y, and an isolated label z. Every x in X has its W-quota exhausted. Each y in Y has W-degree two (four total edges at by less the two through c), and z has W-degree four. Therefore exactly four W-triangles remain, all containing z and two Y positions. Parity at byy′ forces these to be precisely z plus the cycle edges of Y. The argument at c gives the same structure with the **same** X,Y,z, determined by G; it does not need the same coloring of the P-edges.

## Every edge of the square needs another negative

Let Z be the remaining signed quartets, avoiding b and c. Fix a Y-cycle edge yy′. The known signed contributions to the pair yy′ have total three: the quartets bcyy′, bzyy′, czyy′. Thus the signed weight in Z at yy′ is \(4a_{yy'}+\beta_{yy'}-3\). The residual completion graph is even in signed degrees: on triples yy′k, for k outside b,c,y,y′, the contributions of b and c are identical. If there were no negative at the pair in Z, a nonnegative total would have to be one or two, impossible for a simple even graph. This applies independently to each of the four edges.

Suppose at most one further negative exists. It must cover all four edges, so its support is exactly Y.

## An absent residual label

For each y in Y the known pair contributions to yz have total four: the two edges of the square through y each contribute once via b and once via c. The residual graph in Z is again even and cannot have a negative because z is not in Y. Its total weight is at most one, so the graph is empty and \(a_{yz}=1\).

Write \(U=P\cup X\), and put \(k=\sum_{i\in U}a_{zi}\). Now \(L_z=6+k\). The known weight at z is eight, four from each of the two links and none through bc. Thus
\[
 \sum_{D\in Z,\ z\in D}q_D=2L_z-4-8=2k .
\]
These are all positives with z and three labels of U. For i in U the pair zi has no contribution through b or c and no negative; its residual completion graph is empty if inactive and otherwise has at most five edges. Counting U-incidences gives \(6k\le5k\), forcing \(k=0\).

There is therefore no quartet through z meeting U with nonzero weight, and \(T_{zij}=0\) whenever i is in U. For every \(A\subseteq U\) this gives
\[
 p(A+z)=p(A)-1,\quad
 p(A+b+c+z)=p(A+b+c)+1 .
\]
In the latter equality \(a_{bz}=a_{cz}=1\) and \(T_{bcz}=0\). Consequently \(p(A)\ge0\), \(p(A+b+c)\le0\) and every pair within U is active, since \(p(ij)=a_{ij}-1\).

## The two colorings

If the two links assign a common color x to some edge ij in P, let k be the third member of P. Neither link uses x on an edge incident with k, hence \(T_{bkx}=T_{ckx}=0\). In the set bckx, four of its pairs are active (bc,bx,cx,kx), and the two other triple values \(T_{bck}=-1,\ T_{bcx}=1\) cancel. The quartet weight there is zero. Hence \(p(b+c+k+x)=1\), contradicting the previous paragraph.

The two colorings are thus related by a fixed-point-free permutation of three colors. Name \(P=012,\ X=345\) so that b colors the edges \(01,12,02\) by \(3,4,5\) respectively and c by \(5,3,4\) respectively. This is possible by interchanging two petals if necessary. Among the positive triangles in the b and c links respectively are
\[
\begin{array}{ll}
 b: &013,\ 124,\ 025,\ 035,\ 134,\ 245,\\
 c: &015,\ 123,\ 024,\ 045,\ 135,\ 234 .
\end{array}
\]
Consider the two four-sets \(1234\) and \(0135\). Every triple in either occurs in one of these lists. No negative contains any such triple. Evenness and positivity thus give \(T_t\ge1\) on all eight occurrences. Every pair within either four-set is active, so
\[
 0\le p(D)=3-\sum_{t\subset D}T_t+q_D
\]
forces \(q_D=1\) for both four-sets. But the pair 13 now has at least six positives: these two and b013, b134, c123, c135, with no negative to compensate. This contradicts \(4a_{13}+\beta_{13}\le5\) and proves the assertion.
