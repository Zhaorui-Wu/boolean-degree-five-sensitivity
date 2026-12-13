# A degree-two coordinate: intersection four in the original quintics

## Precise scope

Suppose f takes values in {0,1} on 14 bits, is self-dual with f(1−x)=1−f(x), has real degree at most five, f(0)=0 and f=1 on all inputs of weights one and two. Write \(16(1-2f)=\sum k_S\chi_S\) in Walsh characters. Assume
* the singleton numerators are 1 or 2;
* the cubic numerators are −1 or 0;
* the nonnegative quintic numerators are 0 or 1.

These hypotheses hold in particular at zero residual defect (see unit.md). A negative quintic is a support B of size five with \(k_B<0\).

**Proposition.** No coordinate o lies in exactly two negative quintics with intersection size four with both magnitudes in \(\{1,2,3\}\). The two quintics share o and three further labels. They become quartics in the coordinate derivative, with intersection size **three**. No restriction is imposed on the other negatives not containing o. Two receipts together cover all six unordered magnitude pairs. In particular this is not an inventory-wide claim or a reduction from arbitrary functions to the present normalization.

The standalone finite checker is overlap4deriv.js, output overlap4deriv.json. It uses exact integer masks and finite exhaustive searches; ordering scores are only for speed. The three complementary cases involving magnitude 3 use overlap4deriv3.js with only CASES changed. Run node overlap4deriv.js > overlap4deriv.json, node overlap4deriv3.js > overlap4deriv3.json, and then node fourier147.js for a separate terminal check on both lists. No package or solver is required. The local single-link DFS follows the companion disjoint-case code. The proof below describes the executed search. The auxiliary scripts used for exploratory two-core triangulations or earlier trial indexing are not part of the proof.

## Coordinate derivative and margins

Identify inputs with subsets. Put \(p(U)=f(U\cup\{o\})-f(U)\) for subsets of the 13 remaining labels. Necessarily \(|p|\le1\). In derivative coordinates write
\[
  a_e=f(e+o),\quad b_e=-k_{e+o},\quad q_B=k_{B+o},\quad
  T_t=\tfrac12\sum_{B\supset t}q_B
\]
on pairs e, quartets B and triples t. Both a and b are bits. Comparing ordinary monomials with the Walsh expansion gives
\[
  16p=k_o-\sum_e b_e\chi_e+\sum_B q_B\chi_B,
  \qquad p=1-\sum_i x_i+\sum_e a_e x_e-\sum_t T_t x_t+\sum_B q_B x_B .
\]
Indeed \(\chi_i=1-2x_i\), \(x_U=\prod_{i\in U}x_i\); the constant and linear terms are fixed by values at the empty set and singletons of the derivative. Its ordinary pair coefficients equal f on triples through o, and all the T are integers by Möbius inversion. Comparing gives
\[
 \sum_{B\supset e} q_B=4a_e+b_e,\quad
 \sum_{B\ni i} q_B-\sum_{e\ni i} b_e=8,\quad
 k_o-\sum_e b_e+\sum_Bq_B=16.
\]
Writing \(L_i=\sum_{e\ni i}a_e\), summing the first over e at i and combining with the second yields
\[
 \sum_{B\ni i}q_B=2L_i-4,\qquad \sum_{e\ni i} b_e=2L_i-12,\qquad L_i\ge6.
\]
Summing again and using the constant coefficient gives
\[
 \sum_e a_e=49+k_o,\qquad \sum_B q_B=36+k_o.
\]

Call a pair e clean if no negative quartic contains it. The ordinary graph of its positive completions has even degrees by integrality of T. Since its edge count is \(4a_e+b_e\), it is empty if a=0, and is a single cycle of length 4 or 5 if a=1. Indeed any simple even graph is a union of edge-disjoint cycles of length at least three. Hence T on any triple containing a clean pair is a bit. All pairs involving a label outside both negative supports are clean.

Label the five marked variables \(B=A+\{x,y\}\), where \(A=\{0,1,2\}\), x=3, y=4, and write E for the eight other variables. Thus \(q_{A+x}=-m\), \(q_{A+y}=-n\), \(m\le n\). Reversing these two labels covers the opposite order; for unequal magnitudes no later symmetry is allowed to exchange x,y. Five-bit masks use integer order for the pairs, complementary order for the triples, and the omitted vertex order for the quartets.

## The two single-negative links and the five-label core

At x the only negative quartic in the derivative is \(A+x\). Treat the positive quartics at x as triangles on the remaining twelve vertices. With \(\epsilon=m\bmod2\), \(\rho=(m+\epsilon)/2\), adjoin one fictitious triangle A when \(\epsilon=1\). The signed link is this simple triangle set minus \(2\rho\) copies of A. Edges have even incidence. For \(i\in A\) the face degree equals \(4a_{xi}+b_{xi}+2\rho\). For m=1 or 2 the inactive degree 2 is impossible by the even simple graph at i, leaving 3 when inactive and 6 or 7 when active. For m=3 the analogous degree list is 4,5,8,9. An exterior vertex of this link (including y) is isolated or has a 4- or 5-cycle as its link. Dropping isolated vertices, write z for the number of inactive members of A and V for the used order. There are \(2(V-z)-4+2\rho\) faces and \(6\le V\le12\).

The search pair1 tries every sorted degree triple at A and every such V. The degree sum fixes the numbers of degree-4 and degree-5 exterior vertices. Insert the fictitious triangle iff required; it cannot be inserted again. Fill any unfinished edge touching an exterior vertex and otherwise any odd core edge. Every possible previously introduced third vertex and the first unused vertex are tried, omitting saturated vertices and duplicate faces. A partial link at an exterior vertex that has closed a cycle must already be the full required cycle, so its size and absence of further edges are checked. If no edge remains open, all previously used exterior vertices are closed in any completion. An unfinished core vertex then needs a face involving another core vertex and one new exterior, or two new exterior vertices. A new entirely exterior component starts with three fresh vertices. Thus all completions are covered up to exterior relabeling: introduced vertices are unrestricted, new labels can always be assigned in order of first use. Bounds are the degree and face quotas, the requirement of at least half as many further faces at a vertex as its current odd edges, and at most three incidences per further face. The function bounded verifies \(|\Delta_xp|\le2\) by the subset transform on the used vertices. It uses constant −1, linear terms given by activity, quadratic terms minus half the edge incidence plus \(\rho\) on core edges, and the signed triangles as cubic terms. All six orders of A are restored.

All possible positions of y among the nine exterior labels, including omitted isolates, are tried. The marked data at x are \(a_{xi}, T_{xij}\) for i,j in A and the seven-bit special code \((a_{xy},T_{ixy},q_{ijxy})\). The T on edges entirely in A is recovered by subtracting \(\rho\) from their half-incidence at x. The remaining eight projected columns at x are detailed below. The same procedure applies at y with n. Identical marked data use the union of their histogram records.

Function rootgen matches the two special codes, tries the three remaining activity bits inside A and \(T_A=-3,\ldots,2\). This range follows from \(|p(A)|\le1\). It checks all 32 p values on subsets of B. For marked t require the remaining count
\[
 C_t=2T_t-\sum_{B'\subset B,\ |B'|=4,\ t\subset B'}q_{B'}
\]
to be between 0 and 8. For a marked pair e the sum of exterior \(T_{e+v}\) equals \(K_e+b_e\), with \(K_e=4a_e-\sum_{t\subset B,\ t\supset e}T_t\), by counting each quartet twice in the T sum. The interval \([K_e,K_e+1]\) must meet [0,8] and \(C_t\le K_e+1\) for each t containing e, since a positive extension forces the exterior T bit. Keep a least marked record under the six permutations of A and, **only if m=n**, exchange of x,y. The signature tests compare all variable marked data except \(T_A\), which is invariant under these permutations.

For each \(i\in A\), its positive triangle link has four marked vertices, the other two of A followed by x,y. For a marked edge jk in that link its positive incidence equals \(2T_{ijk}\) plus the magnitudes of the omitted negatives containing i,j,k. In order of edge masks 3,5,6,9,10,12 on these four vertices the additions are \(m+n,m,m,n,n,0\); call the resulting incidences e. The two possible positive marked faces, the first or second vertex with x,y, have known bits F. Function quick checks nonnegative residual edge counts after those faces, and checks that these mandatory faces fit within each vertex's maximum degree. The required positive degree of a marked j in this link is \(d_j+b_{ij}\), where \(d_j=4a_{ij}\) plus the magnitude of each negative containing i,j. Thus
\[
 \sum_{v\in E} T_{ijv}
 =d_j+b_{ij}-\tfrac12\sum_{k} e_{jk}
 =W_j+b_{ij}.
\]
The sum of incident e is even, and \(W_j\le8\). This formula uses positive edge incidences, not fictitious faces, in these two-negative links.

## Exterior single-column information

For \(v\in E\), record \(a_i=a_{iv}\), \(w_{ij}=T_{ijv}\), \(s_{ijk}=q_{ijkv}\), for marked indices i,j,k. These 5+10+10 entries are bits. A positive w requires both endpoints active; a positive s requires all three w entries. Also \(\sum_k s_{ijk}\le 2w_{ij}\). For the clean pair iv, the marked part of its completion graph has d vertices selected by the w entries and edges given by s. It is the induced subgraph of a 4- or 5-cycle on these d vertices if active. For d=3 it therefore has one or two edges. For d=4 it has at least three edges and no triangle. The generator rows uses these necessary checks. It also tests the increments
\[
 \delta_v(U)=p(U+v)-p(U)=-1+\sum_{i\in U} a_i
   -\sum_{ij\subset U} w_{ij}+\sum_{ijk\subset U}s_{ijk}
\]
on the 32 subsets U of B. We require \(|\delta_v(U)|\le2\), \(|p(U)+\delta_v(U)|\le1\). No s may use a triple with zero remaining allowance \(C_t\); if \(K_{ij}=-1\) then \(w_{ij}=0\).

The code for v at a marked vertex i consists of its activity \(a_i\), the four \(w_{ij}\), and the six \(s_{ijk}\) with i fixed, in order of the remaining four labels and their increasing pair masks. For the x and y links the code is read from the corresponding positive triangles and incidences, after the special vertex has been fixed. The remaining eight codes are stored as an unordered multiset; every marked placement and relative order is included. Link codes concern edges with an exterior label, so the fictitious triangle does not affect them.

The procedure pre.trim repeatedly drops any histogram requiring a code not present in a current column and any column whose projected code is absent from all current histograms at some vertex. At each stage every s coordinate must admit its total \(C_t\) and every w coordinate a total in \([K_e,K_e+1]\), using the extreme possible bits of the remaining columns. The total active pairs must meet 50 or 51 using the core, eight columns and 0 to 28 possible active pairs wholly in E. All these conditions are necessary; we do not claim independent column choices suffice.

## Reconstructing each link from a histogram

Here is the local reconstruction used both for filtering the three shared links and later for all five links. At a fixed marked i, suppose codes have been assigned to the eight exterior labels; denote their four w bits by \(w_j(v)\), six s bits by \(s_{jk}(v)\).

For each other marked j, the ordinary graph \(G_{ij}\) on E of positives \(q_{ijuv}=1\) must have degrees
\[
 \deg_{G_{ij}}(v)=2w_j(v)-\sum_{k}s_{jk}(v).
\]
These are 0, 1 or 2. Function graphs takes the first still-positive degree, tries every subset of the required size among later positive-degree vertices, and recurses on the remaining degrees. Earlier choices are undone; it lists all labeled simple graphs. The four graphs of the link are tried jointly; no exterior edge uv may occur in more than two of them, since it contributes to the signed incidence \(2T_{iuv}\) and no negative contains u,v.

The other unknown faces through i are a set \(R_i\) of triples uvw in E with \(q_{iuvw}=1\). We know their required count \(n_i\) from the signed degree \(2L_i-4\) minus the signed marked-only contributions at i, minus the positive contributions involving one or two exterior vertices. For every exterior pair uv, the current number of graphs \(G_{ij}\) containing uv plus the number of those triples containing uv must end at 0 or 2. The current number of faces through i and v before \(R_i\) is
\[
 B_v=2\sum_j w_j(v)-\sum_{jk}s_{jk}(v).
\]
If inactive it must end at zero; otherwise at 4 or 5.

Function local starts with the chosen graphs, then fills any edge currently counted once by trying every admissible third vertex. No duplicated triangle, excess edge count or excess vertex degree is allowed. The open edge total and the sum of lower degree deficits are each at most three times the remaining face count. If no edge is open, any already used exterior vertex cannot receive further faces in a genuine solution: its partial completion graph for iv is a nonempty even subgraph of a single cycle, hence that full cycle. Parity at each marked neighbor already holds by construction of \(G_{ij}\); parity at exterior neighbors follows from no open edge. Thus an untouched active vertex must be used if faces remain and any next face there can use only two other untouched active vertices. The final test checks all degrees and edge counts. The resulting variants store the four \(G_{ij}\), the triples \(R_i\) and the binary adjacency \(T_{iuv}\).

The cache key is the **ordered** eight codes and \(n_i\); the same constraints apply for any fixed core projecting to these data. To use one sorted representative and pull it back, sort by code and apply its inverse permutation to every edge and every triple. This cannot lose variants under tied codes: graphs and local enumerate all assignments on the labeled sorted list, not one representative modulo its stabilizer. The triple relabeling acts on the **three-element mask** before converting back to a triple index. All local reconstruction is necessary-condition filtering; later agreement is still required.

## Projecting the three links with two negatives

For the link at \(i\in A\) try every multiset of eight allowed projected codes, in nondecreasing order of an ordering prioritizing larger s counts. Each s slot must sum exactly to its marked edge incidence e minus the incidences of F. Each w slot must sum to \(W_j\) or \(W_j+1\), the extra bit being \(b_{ij}\). The link's \(L_i\) is the number of active positions in the multiset plus the number of active marked neighbors. At least six are required. The remaining incident cubic sum \(2L_i-12-\sum_{j\text{ marked}} b_{ij}\) must be between zero and the number of active exterior positions (an inactive clean pair has b=0).

The total positive face count is \(2L_i-4+m+n\). The number meeting both a marked and an exterior vertex is \(\sum_{v,j}w_j(v)\): each such face accounts for two marked-exterior incidences, each used marked-exterior edge has incidence two. Thus the required exterior-only face count in this link is
\[
 n_i=2L_i-4+m+n-\sum F-\sum_{v,j}w_j(v).
\]
It is nonnegative. Active v needs between \(\max(0,4-B_v)\) and \(\min(n_i,5-B_v)\) further faces. The sum of these demands must permit \(3n_i\), and the number of triples on vertices having room must be at least \(n_i\). Finally require a nonempty local reconstruction. Function mult implements these tests. Its early exits only use remaining space, the most s bits still available per position, and absence of still-needed bits from the eligible suffix.

After adding each shared link histogram family, repeat trim. For every pair i,j of marked vertices the projections from either side to the common bits \(w_{ij},s_{ijk}\) (k any of the three other labels) must agree as multisets. Iterate this deletion test to a fixed point, then keep columns supported by all current histogram families. This is hjoin.

## Combining the five marked links

The procedure covers enumerates multisets of eight actual columns v in a fixed sorted order, allowing repeated types. For each link retain the domain of histograms that supply each projected code at least as often as used so far. Once the last eligible column index carrying a code is skipped, a histogram requiring another copy of that code cannot survive. At depth eight all projected counts agree exactly. The ordering scores are for speed alone. The labels in E can be assigned in this order because they have no prior distinguished roles; later reconstruction covers all ties. Histogram index masks in this search use arbitrary-width integers.

For a chosen multiset let \(A_B\) denote the activity count on pairs in B, \(A_M\) the count with at least one member in B and \(N_j\) the positive quartet counts with exactly j labels in B. The internal \(N_4\) and the one-exterior \(N_3\) are known from the core and s bits. Then
\[
 N_2=\sum_{e\subset B}\sum_{t\supset e}T_t
      +6(m+n)-6N_4-3N_3,
 \quad
 N_1=2(A_B+A_M)-20+4(m+n)-4N_4-3N_3-2N_2 .
\]
The first formula follows by counting marked pairs in signed quartics, the second by summing \(2L_i-4\) over marked i. For \(k_o=1,2\) require
\[
 A_E=49+k_o-A_M\in[0,28],\quad
 N_0=36+k_o+m+n-\sum_{j=1}^4 N_j\in[0,70].
\]
All positive counts must be nonnegative.

Reconstruct each of the five local placements on these same eight labels as above. The exact number of exterior triples at i now uses its actual signed marked-only incidence, its s counts, and the four graph edge counts (fixed by their degrees). Iteratively prune variants lacking a counterpart at another marked vertex with the same \(G_{ij}\). Then eachassignment tries every simultaneous choice with agreement on all shared graphs. In particular, local compatibility alone is not taken as evidence of simultaneous realizability. All positive quartics meeting B are now known.

## Completing the exterior

For an exterior triple t let \(c_t\) count the known positive quartics through it. Require \(c_t\le2\), and at most \(4N_0\) exterior triples currently odd, by the remaining parity and incidence bounds. For an exterior pair e=uv let \(w_e=\{i:T_{iuv}=1\}\) and \(g_e=\{ij:q_{ijuv}=1\}\) on marked labels. Its known positive count is \(2|w_e|-|g_e|\), since the two-marked quartics occur twice in the first count. This cannot exceed five; a nonzero count forces \(a_{uv}=1\). For each U⊆B,
\[
 p(U+u+v)=p(U)+\delta_u(U)+\delta_v(U)+a_{uv}
            -|w_e\cap U|+\#\{ij\in g_e:ij\subset U\}.
\]
Try both possible activities of uv consistently over all 32 such evaluations. Their pairwise masks must allow the total \(A_E\).

Now enumerate subsets of \(N_0\) of the 70 possible exterior-only quartics. Use only upper bounds on triple and pair counts, and reject prefixes whose current odd triples cannot be covered by the remaining quartics. At completion every exterior triple count must be 0 or 2, every exterior pair count 0, 4 or 5. These counts fix T and a respectively, and the latter must agree with the allowed activity mask of each pair and the required total.

The resulting complete monomial table of p is evaluated on all 8192 inputs by the subset-sum transform. An independent check uses only the quartic supports and their signs. For positive count N recover \(k_o=N-m-n-36\), and on every pair recover \(b_e\) as the low bit of the signed incidence, which must be 0, 1, 4, or 5. Direct evaluation of the Walsh expansion of \(16p\) is required to agree with the monomial calculation at every input. The lists of positive masks for all terminal checks are stored in residual, preceded by m,n; the negative masks are always 15 and 23. A separate implementation fourier147.js computes the entire unnormalized Walsh-Hadamard transform from these signed supports, without using the monomial table or any earlier enumeration.

## Exact replay ledger

Column headings:
* core = canonical five-label records after core and capacity tests; quick = after the shared-link marked-face test; xy = after the two single-link projections;
* shared = after adding all three two-negative links; sig = after hjoin;
* sets = full eight-column multisets; count = count-compatible multisets; arc = after simultaneous support pruning of graph assignments; lifts = actual compatible mixed quartic choices (several may apply to one multiset).

    m n   core  quick   xy   shared  sig   sets   count   arc    lifts
    1 1     97     97   93     45     45  38978   10059  2499   13236
    1 2    418    418  330     34     33    614     121    20      23
    2 2    948    817  537     26     25   1571    1421   670    2074
    1 3    418    418  349     13     12     11       4     0       0
    2 3    829    829  441     12     10    130      87    18      22
    3 3    218    213  107     27     20     73      46    25     211

The next columns show mixed lifts left after the exterior triple bound, odd-triple budget, pairwise p and capacity bounds, and pair-count bounds. Complete tests counts the trial exterior quartic lists reaching a terminal subset; the following columns count the parity-compatible, degree-compatible and fully bounded completions. None of the intermediate counts are counts of actual Boolean functions.

    m n  triple  odd   pair  count   complete tests  parity  degree  bounded
    1 1   12774  4277   167    157          4340       145     145      0
    1 2      23    17     0      0             0         0       0      0
    2 2    2058  1015     0      0             0         0       0      0
    1 3       0     0     0      0             0         0       0      0
    2 3      22    20     0      0             0         0       0      0
    3 3     199   196     4      4           210         2       2      0

All 147 degree-compatible records are distinct as ordered signed supports on the labeled variables. All attain maximum absolute Walsh value 32, i.e. \(\max |p|=2\), contradicting the Boolean derivative bound. This was verified by both the exact entrywise comparison and the separate Walsh-Hadamard checker; fourier145.js checks only the first receipt, while fourier147.js checks both.

No interrupted branch is treated as an exclusion. The single-link calls for magnitudes 1,2,3 use 70,70,140 parameter triples/order choices respectively, with peak DFS visits 2634, 47856, 17253, each below the per-call guard of 200,000,000. The shared multiset procedure mult and the eight-column search covers both have per-call guards of 10,000,000. Their respective peak visits per magnitude pair in the displayed order are
(14140,135176), (17440,4696), (18215,20586), (25693,57), (22213,412), (45375,177).
The guard on the number of exterior-only quartics is 5; the largest tried was 3. All guards throw before any receipt on violation. Every listed case completed without an exception.
