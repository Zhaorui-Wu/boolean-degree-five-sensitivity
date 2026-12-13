# A direct zero-negative derivative check

## Statement

In the self-dual all-pair-one branch, assume the zero-residual coefficient restrictions of dual0.md. Then every coordinate belongs to at least one negative quintic. The proof is local, and makes no assumption on other coordinates' negative incidences. It replaces reliance on an external no-free proof **for the stated zero-residual claim only**. No claim of priority or of a bound outside those assumptions is made.

Reproduce the self-contained check using

~~~sh
node free.js > free.json
~~~

The routine uses only integer operations and equality tests. It needs no geometric or topological classification theorem and no external catalog.

## Coefficients and cycles

Explicitly let f be Boolean of degree at most five on 14 labels, f(0)=0, f=1 on singletons and pairs, \(f(\bar x)=1-f(x)\). In \(16(1-2f)=\sum k_A\chi_A\), with \(\chi_i=1-2x_i\), assume \(k_i\in\{1,2\}\), \(k_{ijk}\in\{-1,0\}\), and \(k_B\in\{0,1\}\) on nonnegative quintics. Suppose no negative quintic contains o. For the 13-label derivative \(p=\Delta_o f\), put
\[
 a_e=f(o+e),\qquad b_e=-k_{o+e},\qquad q_D=k_{o+D},
 \qquad T_t=\tfrac12\sum_{D\supset t}q_D
\]
for pairs e, quartics D and triples t. Now all a,b,q are binary. The constant, linear and quadratic monomial coefficients of p follow by differencing f at sets of size at most three. Expanding \(16p=k_o-\sum b_e\chi_e+\sum q_D\chi_D\) gives
\[
 p(S)=1-|S|+\sum_{e\subseteq S}a_e-\sum_{t\subseteq S}T_t+\sum_{D\subseteq S}q_D,\qquad |p(S)|\le1.
\]
Every T is integral by ordinary finite differences on an integer-valued function. Comparing the quadratic, linear and constant coefficients gives
\[
 \sum_{D\supset e}q_D=4a_e+b_e,\qquad
 \sum_{D\ni i}q_D-\sum_{e\ni i}b_e=8,\qquad
 k_o-\sum b_e+\sum q_D=16.
\]
Use the graph G with edges \(a_e=1\) and degrees \(L_i\). Summing the first identity over pairs through i and using the second gives
\(\sum_{D\ni i}q_D=2L_i-4\), \(\sum_{e\ni i}b_e=2L_i-12\).
Hence \(L_i\ge6\). Summing over i and using the constant identity gives \(|E(G)|=49+k_o=50\) or 51. The minimum degree d is 6 or 7, since 13 times 8 exceeds 102.

The positive quartic completions of a pair form a simple even graph (the degree at a third label is twice T). Its edge count is 0,1,4 or 5. A nonempty even graph decomposes into edge-disjoint cycles, so it must be a single cycle of length 4 or 5. Thus a pair is active precisely when it has a positive completion, T is binary, and an inactive pair belongs to no nonzero triple or quartic. In particular an independent triple in G gives \(p=-2\), impossible. For any vertex its nonneighbors therefore form a clique.

## Exhaustive catalog normal

At a vertex of degree V, the positive quartics containing it give a triangle set on its V neighbors with \(2V-4\) faces. Every used edge belongs to two triangles, and the link at each vertex of this triangle set is a 4- or 5-cycle as just proved. The numbers of vertices of face degree four and five are \(12-V\) and \(2V-12\), by the face-degree sum.

The routine normal(V) enumerates these triangle sets for every \(6\le V\le12\), allowing isomorphic repetitions. A used vertex at which all incident edges already have incidence two is closed: its current link is a nonempty even subgraph of a single cycle, necessarily that entire cycle. If there is an edge of incidence one, choose one such edge and try every possible third vertex among the old, nonclosed vertices and the next unused label. In a genuine completion its missing face can be emitted next, renaming as yet unused labels. If no such edge exists, every used vertex is closed. Any further face is then on three new labels, which can be named in order. The initial face is obtained by this same rule. This step specifically includes **disconnected** possibilities; no connectedness or orientability assumption is used. At V=12 there is in fact a leaf with two separate six-vertex components.

Partial checks enforce edge capacity, no repeated face, face-degree upper and lower limits, closed-vertex counts, and the fact a completed cycle around a vertex cannot have fewer than four edges or omit another edge of that link. For h incident edges of incidence one at a vertex, at least h/2 new faces are needed there; the code sums this bound or the missing degree to four, whichever is larger, over the vertices and compares with three times the remaining number of faces. A leaf uses all V labels and has no unfinished edge.

## Root and neighboring rows

Choose a minimum-degree vertex i and let \(N=N_G(i)\), \(C=N\cup\{i\}\), and U be the labels outside C, so \(u=|U|=12-d\). In the code bits 0 to d−1 are N and bit d is i. Run every catalog leaf K at \(V=d\) as the link at i. This fixes the labels of N; all assignments to those labels in the subsequent catalogs are restored. In particular the three leaves for d=7 are **all** run.

For each \(y\in N\), choose its link from the same catalog at any \(V=L_y\ge d\). The link at i within this choice must be exactly the cycle at y in K, as both list the completions of the pair iy. The procedure stars tries every vertex for i and every bijection onto its cycle vertices, checking all edges, not a single representative ordering. For each other label \(z\in N\setminus\{y\}\) outside this prescribed cycle, either omit it as a nonneighbor of y or assign it injectively to an unused vertex. The remaining unused vertices, at most u of them, represent neighbors in U with labels to be matched subsequently.

Keep only the following row information:
* The activity \(a_{yz}\) for \(z\in N\), the \(T_{yzw}\) and \(q_{yzwh}\) within N.
* A sorted multiset of u codes. A column code at \(s\in U\) lists \(a_{ys}\), all \(T_{yzs}\) on \(z\in N\setminus\{y\}\), and all \(q_{yzws}\) on pairs \(z,w\in N\setminus\{y\}\). Zero codes pad unused labels of U. The implementation packs one bit, d bits and \(\binom d2\) bits respectively, at most 29 bits.

All these data are read directly as occupied vertices, edges and faces of the link. Only information involving two or more labels of U is forgotten; no later test needs it. Hence duplicate rows can be discarded and no representative with a particular ordering of U is selected.

For two rows at y and z the common pair signature consists of \(a_{yz}\), all \(T_{yzw}\), \(q_{yzwh}\) in N, and the multiset over U of \((T_{yzs},(q_{yzws})_{w\in N\setminus\{y,z\}})\). If inactive, all these data vanish. Remove rows with no matching partner, iterating to stability, then enumerate all tuples with every pair signature in agreement.

## Activity and common exterior labels

The total activity is calculated as
\[
 d+\binom u2+\sum_{y\in N}
 \left(\sum_{z\in N,\ z<y}a_{yz}+
          L_y-1-\sum_{z\in N}a_{yz}\right).
\]
Indeed U is a clique, and the final difference in parentheses counts neighbors of y in U. Keep totals 50 or 51. The tuple and K determine all coefficients of \(p\) on C. Use a subset sum to compute \(F(S)=p(S)\) for every \(S\subseteq C\); discard a tuple with any \(|F(S)|>1\).

For a common \(s\in U\) choose one possible code from each selected row, requiring equality on shared values \(T_{yzs}\) and \(q_{yzws}\). This single column determines
\[
 p(S+s)=F(S)-1+\sum_{y\in S\cap N}a_{ys}
 -\sum_{yz\subseteq S\cap N}T_{yzs}
 +\sum_{yzw\subseteq S\cap N}q_{yzws}.
\]
There is no term involving is because that pair is inactive. Test the bound on all \(S\subseteq C\). Finally enumerate nondecreasing lists of u admissible column indices, allowing repetitions, removing one copy of the used code in each row at each step. A true choice of U labels gives such a list after sorting; all ties are allowed. It is unnecessary to recheck any omitted information on two labels of U, because already this necessary histogram problem has no solution.

## Ledger

The raw catalog leaf counts for \(V=6,7,8,9,10,11,12\) are \(1,3,9,7,6,0,2\). The three d=7 runs have identical counts shown below **per run**, not three distinct unlabeled roots.

|d|compatible tuples|after activity|after C bound|single columns|after column bound|full multisets|
|---:|---:|---:|---:|---:|---:|---:|
|6|800|68|65|416|316|0|
|7 (each)|1732|60|55|285|200|0|

The two column counts are sums over retained tuples. The empty final column proves the stated local exclusion.
