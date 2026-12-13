# Two disjoint negative quartics in a coordinate derivative

## Result and scope

In the all-pair-one, self-dual, zero-residual branch of (14,5), no coordinate o can lie in precisely two negative quintics whose intersection is just {o}. The magnitudes of the two may independently be 1, 2, or 3. This is a local exclusion only. In particular it does not exclude two negative quintics intersecting in a pair or larger set. This proof does not invoke the no-free or L1 results.

The precise assumptions on f are f(0)=0, f=1 on singletons and pairs, f(1−x)=1−f(x), f Boolean of real degree at most five, on 14 variables. In the expansion \(16(1-2f)=\sum k_A\chi_A\), assume \(k_i\in\{1,2\}\), \(k_{ijk}\in\{-1,0\}\) and \(k_B\in\{0,1\}\) on all quintics except the negative ones. The notation “zero residual” refers to these coefficient restrictions. They hold, for example, when the negative quintics exhaust the cost 28 in the nonnegative defect identity. No reduction from other branches to this branch is being claimed here.

The independent finite search is in dual0.js. Run:

~~~sh
node dual0.js > dual0.json
~~~

The code uses no external packages or data. All loops enumerate finite sets. The pair-link budget throws an error rather than accepting an interrupted calculation. The arithmetic is exact: the largest masks encoded as ordinary integer sums use 36 bits, and are unpacked by division by two, not by 32-bit bitwise operations.

## Equations

Assume such a coordinate o exists. Write \(p=\Delta_o f\) on the 13 remaining variables. The two negative quartic coefficients have disjoint supports Q,R and values −m,−n. For pairs e, triples t, and quartets B on these 13 labels put
\[
 a_e=f(e+o),\quad b_e=-k_{e+o},\quad q_B=k_{B+o},
 \qquad T_t=\frac12\sum_{B\supset t}q_B.
\]
Both a and b are bits. In ordinary monomials,
\[
 p(x)=1-\sum x_i+\sum a_e x_e-\sum T_t x_t+\sum q_B x_B.
\]
Here \(x_C=\prod_{i\in C}x_i\). Indeed the Fourier expansion of \(16p\) is \(k_o-\sum b_e\chi_e+\sum q_B\chi_B\), with \(\chi_i=1-2x_i\). Its ordinary constant and linear coefficients follow from the values of f on weights 0,1,2; its quadratic coefficients are f on the corresponding triples with o by direct differences. All T are integers. Comparing coefficients gives
\[
 \sum_{B\supset e}q_B=4a_e+b_e,\qquad
 \sum_{B\ni i}q_B-\sum_{e\ni i} b_e=8,\qquad
 k_o-\sum b_e+\sum q_B=16.
\]
In particular, if \(L_i=\sum_{e\ni i}a_e\), then
\[
 \sum_{B\ni i}q_B=2L_i-4,\qquad
 \sum_{e\ni i}b_e=2L_i-12.
\]
Hence \(L_i\ge6\). Summing over i and using the constant coefficient gives
\[
 \sum q_B=36+k_o,\qquad \sum a_e=49+k_o.
\]
Thus there are 50 or 51 active pairs (a=1), and \(37+m+n\) or \(38+m+n\) positive quartics. Also \(-1\le p(S)\le1\) always.

For any pair e lying in no negative, the edge graph of its positive quartic completions on the other labels is simple and even at every vertex by integrality of T. The total edge count is \(4a_e+b_e\). Therefore the graph is empty, a 4-cycle or a 5-cycle. Indeed a nonempty even graph is a union of edge-disjoint cycles, and one edge or two cycles are impossible here. In particular every T containing such an e is binary, and inactive such e have no positive completions.

## Single-vertex link catalogs: pair1, coreclasses, hist

Mark Q, with ordered vertices 0,1,2,3. For a vertex i of Q consider all positive quartics through i as triangles on the remaining twelve labels, with three distinguished vertices \(Q\setminus i\). The other nine labels are exterior. Write \(\epsilon=m\bmod 2\), \(\rho=(m+\epsilon)/2\). If \(\epsilon=1\) adjoin the distinguished triangle as a **fictitious** face. Call this simple triangle set X. The signed link is X minus \(2\rho\) copies of that triangle. It has no other negative because Q and R are disjoint. Every edge of X has even face incidence. A distinguished vertex j has face degree \(4a_{ij}+b_{ij}+2\rho\).
* For m=1 or 2, inactive degree two is impossible: a simple nonempty even graph at j cannot have only two edges. Thus inactive degree is 3 and active degree is 6 or 7.
* For m=3, the corresponding choices are 4 or 5, and 8 or 9.

Every nonisolated exterior vertex has a 4- or 5-cycle for its link. With z inactive distinguished vertices, V used vertices including all three distinguished vertices, and \(L_i=V-z\), the positive-plus-fictitious face count is \(F=2L_i-4+2\rho\). The numbers of exterior vertices of degrees 4 and 5 are fixed by the degree sum. The catalog takes all sorted triples of the indicated distinguished degrees and all \(6\le V\le12\); every distinguished ordering is restored later.

Here is why pair1 is exhaustive up to exterior relabeling. Begin with the fictitious face when required and do not otherwise insert the distinguished face. Any edge involving an exterior vertex is in zero or two faces, so an edge now in one face must be completed. After these, any distinguished edge of odd incidence must be extended. In each step try every old vertex and the next unused label for the third vertex, apart from vertices already closed. A used exterior vertex with all edges even is closed: a nonempty even subgraph of its target single cycle is the full cycle. When no edge remains open but a distinguished vertex is unfinished, a missing face there must use either another distinguished vertex and one new vertex, or two new vertices. If the distinguished vertices are complete, a missing component starts with three new vertices. Thus even disconnected links are covered. Choosing a particular unfinished edge or vertex as the next one to extend does not lose any target: a face of that target can be emitted next, relabeling newly encountered vertices as needed.

Early checks use the face and degree quotas, parity (h incident odd edges require at least h/2 further faces at a vertex), the fact each further face contributes three incidences, and the requirement that any closed cycle already formed at an exterior vertex is its entire link. The test bounded requires \(|\Delta_i p|\le2\) on every subset of used vertices. In this derivative the constant is −1, linear coefficients are the activity bits, quadratic coefficients are minus half the face incidence plus \(\rho\) on distinguished edges, and cubic coefficients are the signed triangles. The fast subset transform computes their exact evaluations.

Restore all six orders of the three distinguished vertices. Record their inactivity flags and the half-incidences r of their three opposite edges in X. For each distinguished j the graph of X-faces at j has two further marked vertices (the remaining two of Q, in increasing order). All other nonisolated vertices have degree two. Its signature is the sorted list of path lengths between marked endpoints, including paths returning to the same marked vertex, and lengths of disjoint cycles without marks. The graph is the same at the corresponding vertex in the catalog rooted at j, so these signatures must agree. This uses the same fictitious edge convention on both sides.

For each of the nine exterior labels record a seven-bit code: bit zero is its activity with i; the next three are incidence flags on edges joining it to each of the distinguished vertices; the last three are flags for its face with each opposite distinguished edge. Isolated labels contribute zeros. Histograms are the sorted multisets of nine such codes. The grouping key includes the inactivity flags, all three edge half-incidences, all three signatures and the histogram. **All underlying face sets and all their distinguished orderings** are retained in raw, even when keys coincide.

## Joining the four links of Q

Write \(z_{ij}=1-a_{ij}\) inside Q. For \(Q_i=Q\setminus\{i\}\), put \(r_i=T_{Q_i}+\rho\). This is the half-incidence of a distinguished edge of X, so the number of positive quartics extending \(Q_i\) is \(2r_i-\epsilon\). We enumerate z and all \(r_i=0,\ldots,4\); the bound follows from even edge incidence and distinguished face degree at most nine, and is checked in the catalog. The internal p values F(S) follow from the polynomial above. Keep one representative of z under permutations of Q and of r under the stabilizer of z; require \(|F|\le1\) and matching link keys.

For an exterior label y record the column
\[
 A_y=(a_i(y),w_{ij}(y),s_i(y))=(a_{iy},T_{ijy},q_{Q_i+y}).
\]
Every component is binary. A nonzero w needs both corresponding a entries active. A positive s needs a positive extension slot and every w on pairs of \(Q_i\) set. Moreover
\[
 p(S+y)=F(S)-1+\sum_{i\in S}a_i(y)
     -\sum_{ij\subset S}w_{ij}(y)+\sum_{Q_i\subset S}s_i(y).
\]
Enumerate all columns satisfying these requirements and the p bounds. At vertex i its projection is precisely the seven-bit code just described. Repeatedly remove columns, histograms and signatures with no possible counterpart.

The tuples search selects four histogram classes with agreeing signatures. For each tuple the search joinStars constructs a multiset of nine columns whose projection histograms are exactly these four. It chooses a required code and branches on every column with that code for which all four residual counts are positive. Earlier alternatives at that node are blocked in later branches so the branch using the first available column present in any given target multiset covers that target. Repetition of the chosen column is allowed. A further symmetry test canonM keeps the least sorted column list under the stabilizer of z and r. It need not fix the four selected histogram classes, because all choices of those classes were enumerated.

To restore the actual faces, canonH tries every bijection of the nonisolated labels in each raw face list to slots of the sorted histogram with the correct codes. Hence **ties of code are fully permuted**, while permuting isolated labels does not affect any face. Only faces using at least two exterior labels need recording; all others are already specified. The function actual identifies these sorted slots with the actual labels in the column list, sorting by the projected code. Because all ties were tried, this fixed sorting choice is immaterial. The function match then selects one lifted variant for each vertex i, requiring exact equality of the sets of exterior pairs yz with \(q_{ijyz}=1\) in the links at i and j. This restores all positive quartics meeting Q. It also fixes every \(T_{iyz}\), binary because iy has no negative, as the flag for occurrence of its corresponding edge in the link at i.

## Checking the residual nine-label restriction

For \(S\subseteq Q\) and \(Y\subseteq Q^c\), the entire difference \(D_S(Y)=p(S+Y)-p(Y)\) is now known. Its constant in Y is F(S)−1. Its linear terms are from the column formula (omitting −1), its yz coefficient is \(-\sum_{i\in S}T_{iyz}+\sum_{ij\subset S}q_{ijyz}\), and its yzw coefficient is \(\sum_{i\in S}q_{iyzw}\). Thus every p(Y) must lie in
\[
 I(Y)=[-1-\min_S D_S(Y),\,1-\max_S D_S(Y)].
\]
This already includes the constraint from \(S=\varnothing\).

First use exterior pairs \(e=yz\). Their values are \(p(e)=-1+a_e\). The number v of known positive quartics through e is twice the number of nonzero \(T_{iyz}\), minus the positive quartics on ijyz, since the latter were counted twice. It cannot exceed \(4a_e+1+3\), allowing a second negative of magnitude at most three. Together with I(e) this gives a two-bit mask of allowable activities; pairCache only memoizes this calculation. A pair with \(v>5\), or with \(v>0\) forced inactive, must be inside R. The union of such pairs may use at most four labels. The possible activity counts must permit 50 or 51 total active pairs. Finally pAll requires every one of the 512 intervals to be nonempty.

This yields respectively 338, 46, 160 primary star records for m=1,2,3. These are lists with possible redundancies, not counts of realized derivatives.

## Transpose, the five untouched labels, and the final parity obstruction

Take each ordered pair of magnitudes (m,n). For each primary star, mark any four of its nine exterior labels as R. Repeat the pair-incidence bounds with the actual n only inside R, using \(v\le 4a_e+1\) elsewhere and forcing activity outside R whenever \(v>0\). For an exterior triple not contained in R, some pair lies in no negative; its positive incidence already known cannot exceed two. These are the first placement filters.

The four columns of Q viewed from R are determined: the a values transpose, the w values are the known \(T_{iyz}\) for y,z in R, and the s values are the known \(q_{iyzw}\) for y,z,w in R. For every permutation of R, look up this **multiset** of four column codes among all four-label selections from every n-star. Thus no ordering of Q relative to that star is assumed. Require the internal activity bits on R to lie in the first star's pair masks, its triple extension capacities \(2r_i-\epsilon\) to dominate known positives, and its internal values to lie in I. The surviving first-star restriction types have unique r at a given z for each magnitude, asserted by the checker before this lookup.

There are five untouched labels \(E=(Q\cup R)^c\). For each \(y\in E\), a possible R-column must meet the pair masks with R; on a triple consisting of y and two R labels the number of previously known positives cannot exceed twice its w bit. Every p(S+y), \(S\subseteq R\), must be in I(S+y). The second star's five remaining columns must match these five allowed sets by a bijection, including all ties. This is a necessary projection, not a claim that the mixed faces are jointly realizable. We deliberately do not need to align the two stars on every coefficient.

Finally set \(x_i=q_{E\setminus i}\) for the five unknown positive-or-zero quartics inside E. For each omitted pair i,j let \(d_{ij}\) be the number of positive quartics extending \(E\setminus\{i,j\}\) by a vertex of Q or R, read from the two stars under the selected bijection. The triple contains no negative, so its signed incidence is even:
\[
 x_i+x_j+d_{ij}\equiv0\pmod2.
\]
Fixing \(x_0=0\) determines all the others; any second solution is its complement. The script also enumerates all 32 bit vectors independently and checks equality of the solution sets. The positive count outside E is counted without duplication as all positives touching R (second star), plus those touching Q and avoiding R (first star).

Only (1,1) reaches this check: 2,048 candidate bijections, 512 parity-consistent. All have 38 known positives and the two solutions have weights zero and five. But 39 or 40 positives are required in this case. Thus only one or two of the five unknowns could be positive, impossible. Every ordered pair therefore fails.

## Replay ledger

In each row the first column of counts gives first-star placements after the initial placement filters; the second counts individual opposite star/subset choices including their R relabelings after the internal checks; the third counts such records with a full five-column matching; the final three are numbers of matched bijections, parity-consistent bijections and budget-consistent bijections. These are counts at different search stages, not comparable counts of functions. In particular the two mixed directions are separate controls, not cases to be added together.

| (m,n) | Initial | Four-label | Five-column | Bijections | Parity | Budget |
|:---|---:|---:|---:|---:|---:|---:|
| (1,1) | 8,137 | 536,198 | 2,048 | 2,048 | 512 | 0 |
| (1,2) | 8,637 | 288 | 0 | 0 | 0 | 0 |
| (1,3) | 8,814 | 0 | 0 | 0 | 0 | 0 |
| (2,1) | 5,292 | 288 | 0 | 0 | 0 | 0 |
| (2,2) | 5,292 | 864 | 0 | 0 | 0 | 0 |
| (2,3) | 5,296 | 23,328 | 0 | 0 | 0 | 0 |
| (3,1) | 576 | 0 | 0 | 0 | 0 | 0 |
| (3,2) | 576 | 0 | 0 | 0 | 0 | 0 |
| (3,3) | 576 | 0 | 0 | 0 | 0 | 0 |
