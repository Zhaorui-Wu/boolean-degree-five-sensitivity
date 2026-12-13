# A double with exactly two private labels: first links and residual state

This lemma concerns the normalized 13-label derivative of overlap4deriv.md. Its hypotheses are:
\[
 p(U)=1-|U|+\sum_{e\subset U}a_e-\sum_{t\subset U}T_t+\sum_{D\subset U}q_D\in\{-1,0,1\},
\]
where e,t,D range over pairs, triples and quartets, \(a_e,b_e\) are bits, \(T_t\) integers, and \(q_D\) positive only at value 1. Write \(L_i=\sum_{e\ni i}a_e\) and \(k\in\{1,2\}\). Require
\[
 2T_t=\sum_{D\supset t}q_D,\quad
 \sum_{D\supset e}q_D=4a_e+b_e,\quad
 \sum_{D\ni i}q_D=2L_i-4,\quad
 \sum_{e\ni i}b_e=2L_i-12,\quad
 \sum_e a_e=49+k,\quad \sum_Dq_D=36+k.
\]
In particular \(L_i\ge6\). These follow from the Walsh form
\(16p=k-\sum b_e\chi_e+\sum q_D\chi_D\) in the self-dual, all-pairs-one, zero-residual case.

Suppose precisely three quartets Q,G,H have negative coefficients. Let
\(Q=A\cup\{x,y\}\) with \(q_Q=-2,\ |A|=2\), where \(A\cap(G\cup H)=\varnothing\) and \(\{x,y\}\subseteq G\cup H\). In the following \(q_G,q_H\in\{-1,-2\}\); certain checkers impose further restrictions stated separately. A pair is clean if it is contained in no negative quartet. Its completion graph of positive quartets is simple even by the triple equation, with edge count in \(\{0,1,4,5\}\); hence it is empty or a single 4- or 5-cycle. A triple containing a clean pair has T a bit; T=1 requires that pair active.

## The first two links

Use local labels 0,1 for A and 2,3 for x,y, and write E for the nine outside Q. For either \(i\in A\) its triangles are the **positive** quartets through i, with i removed. Do not insert a fictitious face. The signed link is this system minus twice the triangle \(Q-i\), which is absent from the represented system. Thus all edges have even incidence. The three distinguished vertices in \(Q-i\) have degrees \(4a_{ij}+b_{ij}+2\) in the representation; degree 2 is impossible for a simple even graph there, so use 3,6,7. A vertex in E that is used has degree 4 or 5 and its link is a cycle. On V used vertices including the distinguished ones, let z be the number of degree-3 distinguished vertices; the number of faces is \(2(V-z)-2\).

Function pair1 uses the single-link search justified in private3.md and privateMix.md. For clarity, it tries every sorted distinguished degree tuple and V from 6 through 12. It fills an odd edge by all possible third vertices, using a new name for the next unused ordinary vertex, if one is used. No name outside the distinguished triple is fixed. A partial ordinary link cannot have degree over two at any vertex nor close a cycle shorter than four or alongside other pieces. A nonempty ordinary link with no odd endpoint is complete. Check distinguished degree and odd endpoint deficits, total remaining degree and the forced numbers of degree-4 and degree-5 ordinary vertices. With no odd edge but an unfinished distinguished vertex, any further incident triangle needs that vertex plus a distinguished and a fresh vertex, or two fresh vertices, since used ordinary vertices are closed and the all-distinguished triangle is prohibited. With every distinguished vertex complete, a new component starts on three fresh vertices. Require exact quotas and \(|\Delta_i p|\le2\) on all subsets of the represented vertices, restoring the distinguished corrections.

For the core Q use the inactive pair mask z on six pairs in increasing mask order. Set \(r_i=T_{Q-i}+1\). Every triple in Q contains a private label, hence \(2r_i\) is the number of its positive extensions. There are just nine exterior labels; use \(0\le r_i\le4\). Try every z,r up to the group permuting A within itself and x,y within their pair. Test all values of p on Q. Restore all orders of the distinguished link labels. These symmetry choices require the target class to be invariant under interchanging x,y.

Each exterior column \(v\in E\) records:
* the two activity bits \(a_{iv}\), \(i\in A\);
* the five bits \(w_{ij}=T_{ijv}\) on pairs in Q except xy;
* the four bits \(s_i=q_{Q-i+v}\).

Indeed every recorded triple has a clean pair from a private label to v. A set w forces the corresponding private-to-v activities. A set \(s_i\) requires \(r_i>0\) and all its recorded w's set. It **does not** force \(T_{xyv}>0\), as that triple can have negative extensions. To retain a column, require some \(a_{xv},a_{yv}\in\{0,1\}\) and some integer \(T_{xyv}\) from −2 to 2 making p bounded on all sets \(U+v\), \(U\subseteq Q\), via
\[
 p(U+v)=p(U)-1+\sum_{i\in U}a_{iv}
 -\sum_{ij\subseteq U}T_{ijv}+\sum_{Q-i\subseteq U}s_i.
\]
The lower bound −2 allows both further negatives of magnitude two; the upper bound follows from \(p(xyv)\ge-1\). The additional choices are not fixed later.

For each private i the seven-bit code at an exterior vertex consists of its activity there, the three w's and the three s's through i. In the link this means presence as a vertex, presence of each incident distinguished edge, and presence of the three possible triangles with two distinguished labels. Record nine-code histograms including unused slots of code zero. A private pair is common to both links and its positive completion graph must agree. Its early signature records path lengths between its two other distinguished labels (including returns), and cycle lengths away from those labels. This is invariant because every other used vertex of this completion graph has degree two. Trim unsupported codes and signatures. Grouping identical signatures/histograms keeps all original face-list choices in raw.

Join every compatible pair of histograms using multiset search: select an unfilled code and branch on every column supplying it, deleting earlier alternatives at that node from later branches since all multisets containing such a column were represented there. Among multisets keep lexicographically least images under the stabilizer of z,r. All histogram choices are tried. In each link, restore every labeling permitted by the codes and all the stored face-list choices. Require equality of the mixed \(q_{01uv}\) on exterior pairs; the corresponding equality on Q and single exterior columns already holds. The 36-bit pair words are integer sums of powers of two, read using integer division rather than 32-bit truncation.

For identical columns, tied requires nondecreasing ordered pairs of feature values from the two links. In each link a feature is a sum over incident faces with at least two exterior vertices, using the types of the other labels in each face. It is equivariant under permutations of identical columns, even with the specified signed 32-bit wrap in these ordering scores. All such permutations have just been restored, so sorting these keys is safe whether or not collisions occur.

## Removing the two private labels

After the first two complete links all terms involving 0 or 1 are known. Now W consists of E (bits 0 to 8) and x,y (bits 9 and 10). For \(S\subseteq W\), compute by subset summation the values
\(d_0=\Delta_0p(S), d_1=\Delta_1p(S), d_{01}=\Delta_0\Delta_1p(S)\).
With \(V=\{0,d_0,d_1,d_0+d_1+d_{01}\}\), require
\[
 p(S)\in I(S)=[-1-\min V,1-\max V].
\]
An empty interval rejects. Fix \(p(xy)\) from z.

Write P for the number of known positives, \(c_U\) for the **signed** known quartet incidence through \(U\subseteq W\), \(1\le |U|\le 3\), and \(A_i\) for the number of activities from i to removed labels. Write B for 50 minus the number of active pairs touching removed labels. Known quartets are those touching removed labels. In seed, the two private links count a common quartet only once, as the quadratic terms of the mixed derivative. Thus only \(c_x,c_y,c_{xy}\) can have negative contributions, each includes −2 from Q. An internal assertion checks the mixed counts at all pairs in W. Each additional step removes an ordinary label v (outside \(G\cup H\)), determining all remaining positives through v, adding one to the c counts on their residual nonempty subsets of size at most three, increasing \(A_i\) for active neighbors i, adding the new positive count to P and subtracting the number of newly determined activities from B. The number of active pairs wholly inside W is always \(B+k-1\).

## Odd support and common necessary margins

For \(D\subset W\) write \(q_D=1_{\{D\in S\}}-2(1_{\{D=G\}}+1_{\{D=H\}})\). S represents the odd support, i.e. unknown positives and unit negatives, never negative doubles. Its exact size is
\[
 w=42+k-P,\qquad w\le K=44-P,
\]
since the known signed quartet sum is \(P-2\). Let \(n_U\) count the true negatives G,H containing U, with no magnitude factor.

For each pair \(e\subset W\), write \(\epsilon=[e=xy]\),
\(h=c_e+2\epsilon\), \(d=\tfrac12\#\{t\subset W:t\supset e,\ c_t\text{ odd}\}\).
The graph of known positives and S extensions through e is simple even by the triple equations because the omitted signed corrections are even. Its full size and residual edge count for possible bits a,b are
\[
 u=4a+b+2(n_e+\epsilon),\qquad r=u-h .
\]
Discard a if \(-1+a\notin I(e)\). Test \(d\le r\le K\): odd endpoints of the known subgraph lie in W, since at removed vertices it is final. The full graph has neither one nor two edges. When d=0 the residual subgraph is even as well, so it cannot have one or two edges; if both the known and residual parts are nonempty then \(u\ge6\). The memoization clamps K at eleven since \(u\le11\).

Check that the possible ranges permit \(\sum_e n_e=12\), the residual activity total B or B+1, and \(\sum_e r\le6K\). For the last test add to the sum of minimum r the cheapest necessary extra costs among optionally active pairs to make at least B active. At each \(v\in W\), check the range of
\[
 \sum_{e\ni v,\ e\subset W}(b_e-2a_e)=6A_v-12-3c_v+\sum_{e\ni v,\ e\subset W}c_e .
\]
Indeed the sum of pair quartet counts at v toward removed vertices is \(3c_v-\sum_{e\ni v,\ e\subset W}c_e\); subtract \(4A_v\) for the corresponding b sum and use \(\sum_{e\ni v}b_e=2L_v-12\).

For \(L^*=\max(6,A_v+\#\{\text{compulsory active residual pairs at }v\})\), the unknown odd count \(u_v=2L_v-4-c_v+2n_v\) at v is at most K. Bound \(n_v\) below by one if forced by an incident negative pair, and from the incident minima for \(3n_v=\sum_{e\ni v,e\subset W}n_e\). Bound it above by two, from the corresponding maxima and by \(\lfloor(K-2L^*+4+c_v)/2\rfloor\). Bound \(u_v\) below using the displayed expression with minima, and by the ceiling of the sum of incident r minima divided by three. Round up to parity \(c_v\bmod2\). Check these bounds and the required sums \(\sum n_v=8,\ \sum u_v\le4K\). The count of triples in W with odd \(c_t\) cannot exceed \(4K\). A triple containing an ordinary label has T a bit, hence \(c_t\le2\).

## Ordinary link generation and interval updates

At an ordinary v, every remaining nonzero coefficient through v is positive. Generate its triangles on \(J=W-v\) with initial vertex counts \(D_i=c_{vi}\), edge counts \(E_{ij}=c_{vij}\). Final D are 0,4,5; final E are 0 or 2. The active set \(C=\{i:D_i>0\}\) gives \(L_v=A_v+|C|\) and the number of new triangles is \(2L_v-4-c_v\).

The full labeled search makeLC uses the justification in private3.md. Fill any open edge of count 1 by every unused triangle respecting the degree and edge maxima. An active vertex with no open incident edge is finished: the known completion graph there is a nonempty even subgraph of its final cycle. Each vertex's open edge count is at most twice its remaining degree capacity. Sum the degrees still needed to reach four at already active vertices, and count the open edges; each is at most three times the remaining triangle quota using all available vertices. With no open edges, record a completion if quotas hold, then allow a fresh component solely on untouched labels. Such a component needs at least six vertices and eight faces: each used vertex has at least four distinct neighbors, and on five vertices the degree sum would have to be 20, not divisible by three. Try every first triangle of a fresh part as its least one. Caching after ordering the other labels keeps the full tuple of order, \(A_v,c_v,(D_i),(E_{ij})\), not only the ordering score. All physical labels are restored.

For each completion form
\[
 D_v(U)=-1+|U\cap C|-\sum_{e\subset U}E_e/2+\#\{\text{new triangles inside }U\}
\]
for subsets U of J, taking final E. It is the difference \(p(U+v)-p(U)\). Require modulus at most two and update
\(I'(U)=I(U)\cap(I(U+v)-D_v(U))\).
The preliminary difference test is just the same interval intersection, omitting width-four difference intervals which are already \([-2,2]\). All empty intersections reject.

## A null vertex

A null ordinary candidate has no previous activities and hence no known incident positive quartet, because all its pairs are clean. Its link is a triangle system on six through ten active neighbors, each vertex link a 4- or 5-cycle and every used edge of incidence two. The following independent small catalog avoids repeatedly generating the full labeled system on ten slots.

Function ordinary0 uses one unused name at a time and fills any open edge, enforcing vertex degrees, edge maxima, the forced numbers of vertices of degrees four and five, total faces \(2V-4\), and open-endpoint and remaining-degree bounds. With no open edge it starts a new component if three fresh labels are available. Every genuine system on at most ten used vertices has only one edge-connected component of faces: distinct such components cannot share a vertex because its link is a cycle, and each requires at least six vertices by the previous paragraph. Grouping completed systems discards one only after checking a full isomorphism. In orient0 an image of a starting oriented face propagates across edges, as each used edge has two incident triangles. Every retained map is checked on all faces. The identity is always included for each representative (its starting face is 7), and orbit reductions use only confirmed automorphisms.

Function nullLinks0 chooses all allowed active subsets, projects the interval bounds for \(D_v\) onto them by intersection over inactive positions and places the labels of each catalog representative. At each assignment only one choice per orbit of automorphisms fixing earlier assignments is needed. Partial interval checks on subsets of assigned positions are valid because the unassigned labels are absent there. At the initial null branch only, all unselected null labels may be permuted: they have zero activity to both private owners, so none occurs in any positive through either owner, and the two completed links are unchanged. Consequently, after choosing the first null as ordinary, one may require the active nulls first and assign the others in increasing order. This argument concerns the branch with every nonnull candidate skipped; the first null can be taken ordinary by permutation whenever an ordinary null exists. A redundant later choice of that first pivot is not needed for completeness. The solver may also retain such extra branches. Once any ordinary vertex has been added, the basic version makes no such quotient among remaining nulls.
