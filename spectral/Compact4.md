# Compact four-negative derivatives with two private endpoints

Use the ordinary 13-label derivative hypotheses of twoQ.md: the polynomial
\(p=1-\sum x_i+\sum a_e x_e-\sum T_t x_t+\sum q_D x_D\)
is ternary on the cube, \(a_e,b_e\) are bits, \(T_t\) are integral, all positive quartets have value one, and
\[
 2T_t=\sum_{D\supset t}q_D,\qquad
 4a_e+b_e=\sum_{D\supset e}q_D,\qquad
 2L_i-4=\sum_{D\ni i}q_D,\qquad
 \sum_{e\ni i}b_e=2L_i-12,\qquad
 \sum a=49+k,\quad\sum q=36+k
\]
for \(L_i=\sum_{e\ni i}a_e,\ k\in\{1,2\}\). In particular \(L_i\ge6\). There are exactly four negative quartets and all their magnitudes are 1 or 2. Suppose their union has size at most seven and two **distinct** negative supports Q,R have respective private vertices u,v (contained in no other negative). The remaining negatives G,H avoid both u and v; they are distinct four-sets so their union has at least five elements. Therefore the union has exactly seven elements \(B=B_0+u+v\), where \(B_0=G\cup H\) has size five. Set E to be the other six labels.

The code implements these hypotheses. **Only the specific magnitudes and shapes with complete numerical ledgers are claimed.** This is not a proof for general four negatives, in particular not if the designated two private endpoints are absent.

## Geometry and root enumeration

Let \(t_A=Q-u,\ t_B=R-v,\ h=|t_A\cap t_B|\). Up to relabeling, in five-bit masks
\[
 t_A=7,\qquad t_B=25,11,7\quad\hbox{for }h=1,2,3
\]
respectively. Bits 32 and 64 represent u,v. The other two negatives have masks \(31\oplus 2^i,\ 31\oplus 2^j\) for distinct \(0\le i,j\le4\). Code \(m_A m_B m_G m_H\) lists the magnitudes at Q,R,G,H; take \(m_A\ge m_B,\ m_G\ge m_H\). The group on the five inner labels preserves the two triples in order or, if \(m_A=m_B\), exchanges them (in which case also exchange u,v). Use the least ordered pair of omission indices in each orbit under this group, additionally sorting the indices if \(m_G=m_H\). The code checks total orbit size ten for equal G,H magnitudes and twenty otherwise. In each class, among all assignments of the other three inner quartet bits take the lexicographically least ones under its stabilizer; take least inner pair activities among all 1,024 choices under the stabilizer of these q, and least inner T records under the joint stabilizer. Each step is a relabeling preserving the problem; records are compared on all coordinates of the respective size.

Try every integer \(T_t\) making \(-1\le p(t)\le1\) on each inner triple, requiring the same bounds on the four- and five-sets once all their entries are known. For any such triple t or pair e set
\[
 C'_t=2T_t-\sum_{D\subset B_0,\ D\supset t}q_D,\qquad
 K'_e=4a_e-\sum_{t\subset B_0,\ t\supset e}T_t .
\]
Write \(r_s\) for the number of endpoint triples containing s (with multiplicities if equal), \(\mu_t=\sum_{j:t=t_j}m_j\) and \(d_e=\sum_{j:e\subset t_j}(m_j-1)\), j running over A,B. Then \(C'_t\in[-\mu_t,8-r_t-\mu_t]\) by counting its eight possible extensions.

A clean pair, one in no negative quartet, has a simple even positive completion graph with 0,1,4 or 5 edges. It must be empty or a 4- or 5-cycle; the size one is impossible. Any triple with a clean pair therefore has T a bit. For an inner pair e, the sum \(W=\sum_{z\notin B_0}T_{ez}=K'_e+b_e\) follows by summing the triple identities through e. Every summand is a bit except possibly at endpoints j with \(e\subset t_j\), where \(1-m_j\le T_{ez}\le2\) by triple incidence and ternarity. So \(K'_e\le8+r_e,\ M_e=K'_e+1\ge-d_e\). The number of quartets \(ezz'\) with both z and z' outside \(B_0\) and positive q is
\[
 F_e=W-\tfrac12\sum_{t\subset B_0,\ e\subset t} C'_t.
\]
All such quartets are nonnegative, so \(\sum C'_t\le2M_e\).

For each \(e\subset t\), we also have \(C'_t\le M_e+r_e-2r_t\). Indeed at any exterior z, \(q_{tz}\le T_{ez}\) by cleanness. The same holds at a nonexceptional endpoint. At an exceptional endpoint j, \(q_{tz}-T_{ez}\le-1\) if \(t=t_j\). Otherwise the difference is at most one: if \(q_{tz}=1\) then \(2T_{ez}\ge1-m_j\ge-1\), giving \(T_{ez}\ge0\); if \(q_{tz}=0\) use \(T_{ez}\ge-1\).

## Endpoint links

Use the single-negative procedure pair1 in overlap3deriv13.md and privateMix.md. At u represent the positive link triangles together with a fictitious distinguished triangle \(t_A\) in case \(m_A=1\), and just the positive triangles (no fictitious face) if \(m_A=2\). In either case subtracting two copies of \(t_A\) restores signed coefficients. The three distinguished represented degrees are 3,6,7: for the signed pair incidence \(4a+b\), adding two gives 2,3,6,7, but a nonempty simple even link cannot have two edges. The other represented vertices have degree four or five and unused positions remain as zeros. Use the same procedure at v with \(t_B\). Try all six orders of the distinguished triangle and every placement of the other two inner labels among the nine remaining slots, including unused ones.

A profile consists of \(a_{ui},T_{ue},q_{ut}\) for singleton i, pair e and triple t in \(B_0\). Choose any of the remaining seven slots as the opposite endpoint v. Its code \(\mu\) records \(a_{uv},T_{uvi},q_{uve}\) over \(B_0\). The six remaining slots record the following local code centered at u:
\[
 (a_{uz};\ (T_{uhz})_{h\in B-u};\ (q_{uhjz})_{hj\subset B-u}).
\]
These are a 22-bit number with blocks of lengths 1,6,15. Retain all six-code multisets by profile and opposite-endpoint code. In v's catalog the relabeling from the local distinguished triple to the prescribed one is applied (on indices 0 through 4 use the involution (1 3)(2 4), (2 3) or identity when h is respectively 1, 2 or 3) in the profile, the 16-bit opposite-endpoint code and every 22-bit residual code, yielding a common global coordinate order.

For an endpoint profile \(P\) write \(P_i,P_e,P_t\) for its activity, T, q entries. Its number of incidences in the exterior graph just counted is
\(d_e(P)=2P_e-\sum_{t\supset e}P_t\).
Require \(P_e\le M_e+d_e,\ d_e(P)\le M_e-\tfrac12\sum C'_t\). The first bound follows because the remaining endpoint and E contribute at least \(-d_e\) to W, the second because an incident count cannot exceed \(F_e\). Here \(d_e(P)\) denotes the profile count and \(d_e\) without argument the earlier magnitude correction. A positive endpoint term at t requires \(C'_t+m_{\rm other}[t=t_{\rm other}]>0\). If \(C'_t\) exceeds six plus the maximum possible opposite term, the profile must have its own term positive. For all subsets U of \(B_0\) require
\[
 |p(U)+\Delta_P(U)|\le1,\qquad
 \Delta_P(U)=-1+\sum_{i\in U}P_i-\sum_{e\subset U}P_e+\sum_{t\subset U}P_t.
\]
Join the two endpoints P,R by equality of \(\mu\). Require \(0\le C'_t-P_t-R_t\le6\) and, for every U,
\[
 |p(U)+\Delta_P(U)+\Delta_R(U)+a_{uv}
          -\sum_{i\in U}T_{uvi}+\sum_{e\subset U}q_{uve}|\le1.
\]
This determines all coefficients and polynomial values on B.

Define \(C_t,K_e\) by the primed formulas with B replacing \(B_0\). We have \(C_t\in[0,6]\). For each pair e, one of \(W_e=K_e,K_e+1\) must be valid by the following degree test. Five rows, one per possible third label of B, contain \(C_t\) ones on the six exterior columns. The nonempty columns are among the \(W_e\) exterior labels with \(T_{ez}=1\). Each such column has at most two ones, leaving residual graph degrees 2,1,0 according as the column is empty, single or double. Write r for the sum and m for the maximum of the five row totals. Require \(W_e\in[0,6]\), r even, \(r\le2W_e,\ m\le W_e\). A possible number j of double columns satisfies
\[
 \max(0,r-W_e)\le j\le \min(r/2,r-m).
\]
If \(r=2j\) there are no singly occupied columns; then the \(W_e-r+j\) active empty columns need a simple cycle system, hence their number cannot be one or two. The early test on e inside \(B_0\) uses exactly the same rows: the two endpoint rows are \(d_e(P)-q_{uv e},d_e(R)-q_{uv e}\), the others \(C'_t-P_t-R_t\).


## Additional cuts in Compact4plus.js only

The basic Compact4.js omits this whole section.

First, after the ten inner pair tests, quotient by the remaining stabilizer of the complete inner data. Try both choices to exchange or not exchange the endpoints whenever the image of the two triples and their weights permit it; in particular if the triples and weights agree both choices occur. Transform both endpoint profiles using every entry of their 25-entry tables on subsets of size 1, 2 or 3. The code looks up both IDs in the appropriate catalogs, throwing on an absent profile. Transform the common 16-bit \(\mu\) by the same inner permutation. Retain the least lexicographic tuple of the two profile IDs and \(\mu\), keeping every histogram within these profiles. A genuine complete assignment has a relabeled representative with least tuple.

Second, before searching individual columns, use the following aggregate bounds. At each marked vertex i, abbreviate
\[
 a=\sum_{j\in B-i}a_{ij},\quad
 q=\sum_{D\subset B,\ i\in D}q_D,\quad
 r=\sum_{t\subset B,\ i\in t}C_t,\quad
 k'=\sum_{j\in B-i} K_{ij}.
\]
Let x count active exterior neighbors, \(L=a+x,\ d=\sum_{j\in B-i}W_{ij}\). Then \(L\ge6\) and x is at least the largest minimum \(W_{ij}\) by the pair tests. Bound d by summing their lower and upper bounds. Put
\[
 b=2L-12-d+k',\qquad n=2L-4-q-d .
\]
These count the exterior neighbors with b bit one, and the quartets with i as only mark respectively, as shown in the histogram argument below. Require \(0\le b\le x,\ 0\le n\le\binom{x}{3}\). The number of positives meeting B in two marks including i equals \(d-r\). Every exterior pair is used at most twice in the link of i and each used endpoint must have active pair with i. Thus \(d-r+3n\le x(x-1)\).

At each active exterior neighbor the completion cycle has four or five vertices. Choosing which of its vertices are marked contributes to \((x,b,d,r)\) the tuple (1, length minus 4, number of chosen vertices, induced edge count). Add all possibilities for up to six slots by dynamic programming; require the resulting tuple. In particular \(r\le d\le5x\). The local memoization key contains a,q,r,k', total minimum and maximum d from the pair intervals, and largest pair minimum. Its mixed radices are safe: \(-8\le q\le20,\ 0\le r\le90,\ -6\le k'\le36\) after the pair tests, \(0\le d\le36\) by the pair intervals, and a largest single minimum is at most six. All keys are smaller than \(2^{53}\). Over marks, add minima and maxima for the eight forms \(x,n,x+n,2x+n,3x+n,x-n,2x-n,3x-n\); the corresponding forms on totals must lie in these ranges.

On E alone, by clean-sections.md, the complements of its positive quartets form the empty graph or one of \(P_2,P_3,P_4,C_4,C_5\) with any remaining vertices isolated. For each of these six shapes put \(N=N_0\) equal to its number of edges. Try all twenty exterior T bits extending its forced triples, and all fifteen activity bits extending those T's. This independent bound needs only unlabeled totals, so one representative per shape suffices. At each exterior pair, let d count active T's within E and f the positive quartets there containing the pair. The induced cycle restriction gives
\[
 (d,f)\in\{(0,0),(1,0),(2,0),(2,1),(3,1),(3,2),(4,3),(4,4)\}.
\]
Force b bit one for (3,1),(4,3), zero for (4,4) and for an inactive pair. Enforce ternarity on all subsets of E. For \(N=0,\ldots,5\), the tested activity records number respectively 956,298, 21,012, 942, 65, 16, 1; the numbers satisfying subset bounds are 29,536, 2,455, 250, 26, 9, 1.

Group by \(p(E),N,A_E\) where \(A_E=\sum_{e\subset E}a_e\), retaining the outermost bounds on \(B_E=\sum_{e\subset E}b_e\). The triple sum \(t=\sum_{T'\subset E,\ |T'|=3}T_{T'}\) is then fixed by \(p(E)=-5+A_E-t+N=p(B)\). The complement identity follows by expanding \(p(1-x)\), using the signed incidence equations at each size. Write \(N_j\) for the number of positive quartets with j labels in B. Then \(N_4,N_3\) are already known from the core and the \(C_t\)'s. For \(k=1,2\) use
\[
 \sum_i x_i=49+k-\sum_{e\subset B}a_e-A_E,\quad
 \sum_i n_i=N_1=2t-4N,\quad
 N_2=36+k+m_A+m_B+m_G+m_H-N_4-N_3-N_1-N.
\]
These totals must satisfy all eight linear form bounds, \(N_2\ge0\), and \(B_E=N_2+3N_1+6N-4A_E\) by pair incidence. At least one choice of k and one group must pass. The aggregate test only asks necessary conditions.

## Exterior columns

A column at z records its seven activities A, 21 T bits w and 35 q bits s on B. For i in B its local projection is the 22-bit code above with center i. If \(a_{iz}=0\), that projection vanishes. Otherwise the completion graph of iz is a 4- or 5-cycle. Its d used neighbors in B are indicated by w. The known internal edges are exactly the corresponding s bits: they must have both endpoints indicated, maximum degree two and no triangle. Require \(d\le5\). For d=3 there must be one or two edges, for d=4 three or four, and for d=5 exactly five, by restriction of the cycle. These necessary tests apply on any subset of B.

Generate all inner rows on \(B_0\) by trying any activity mask, any w on active positions, and any s supported on triangles of w. Check the cycle conditions and \(|\Delta_z p|\le2\) there. There are 1,405 rows. For each core, take an allowed local code at u and one at v agreeing on \(T_{uvz}\) and all \(q_{uviz}\), from endpoint histograms agreeing on the multiset of these common projections. Combining them with an inner row determines the whole column. Check the cycle conditions at the five inner positions and \(p(U+z)\in[-1,1]\) for every subset U of B. The calculation uses
\[
 \Delta_z p(U)=-1+|A\cap U|-\sum_{e\subset U}w_e+\sum_{t\subset U}s_t .
\]
The two higher blocks add the endpoint differences; their mixed correction is \(-T_{uvz}+\sum_{i\in U\cap B_0}q_{uviz}\). An empty A is impossible as there are only five other exterior neighbors and \(L_z\ge6\). Reject columns violating zero or saturated counts on \(C_t,K_e+b_e\). Also reject if the remaining columns cannot attain a necessary nonzero or nonsaturated total. The 35 s bits are split into 20 for triples avoiding v and 15 containing it. The bit represented at a triple is read from the appropriate submask. The checker reconstructs every retained 22-bit code from the combined column, and every seven-label polynomial value before column testing by subset summation; any mismatch throws.

For speed, the 1,405 inner rows form the bits of an arbitrary-precision integer. For each subset U of the five labels and each integer \(j\in[-3,3]\) precompute exactly the rows with \(|\Delta_z p(U)+j|\le1\). There can be no such row for j outside this range. Intersect these masks with j equal to the corresponding core value for each subset of B plus the endpoint contributions just described. This implements precisely the translated tests. Additional masks impose known activity and w entries from the endpoint codes and the necessary zero or saturated counts. Iterating the remaining bits in increasing order is equivalent to enumerating the inner rows.

## Local histogram feasibility

Proceed through the five inner labels, always selecting a label with the smallest currently available set of distinct column projections. Iteratively delete histograms containing unavailable codes, columns without support, and histograms lacking a partner at another processed label on their common pair projection. At labels i,j this projection is the multiset of the six tuples \((T_{ijz};q_{ijhz},h\in B-ij)\). Requiring the existence of a partner separately for each other label is only a necessary condition. Every genuine lift persists in this process.

At label i try every multiset of six supported projections in nonincreasing s weight and then code order, meeting the fifteen exact s totals and six \(K_e\) or \(K_e+1\) totals there. The branches use remaining multiplicity and available coordinate tests, including a maximum remaining s weight times number of remaining slots. The activity L at i now follows from its core activities and six activity bits. Require \(L\ge6\); the sum of b directed at the exterior, \(2L-12\) minus the six already fixed b bits, lies between zero and the number of active exterior slots. Write
\[
 n_i=2L-4-\sum_{D\subset B,\ i\in D}q_D-\sum_{h\in B-i,\ z\in E}T_{ihz}.
\]
This is exactly the number of positive quartets using just i of B: every mixed quartet through i with two or three marked positions contributes exactly one to the sum of T terms by the triple incidence formula. Similarly for each active exterior slot the known degree from mixed quartets meeting at least two marks is \(2|w_i|-|s_i|\), where the two weights are the integers counting bits set in its i-projection. Thus the total of the lower and upper residual degree requirements must bracket \(3n_i\); at each active slot the residual interval is obtained by intersecting the degrees needed to reach four or five with \([0,n_i]\). At least \(n_i\) distinct triples must be available among slots with a positive upper bound.

Restore the mixed quartets as in the local procedure of U2011.md, here with seven marks and six exterior slots. For each other mark j the unknown quartets \(ijzz'\) form a simple graph on E with degree \(2T_{ijz}-\sum_{h\in B-ij}q_{ijhz}\) at z. Enumerate each such graph by filling the first unfinished vertex with its required one or two higher-numbered neighbors, among vertices of positive remaining degree. Try all six graphs. An exterior pair may occur in at most two, since \(izz'\) has at most two completions. At any z the number of different occupied neighbors in those graphs plus \(|w_i|\) at z is at most five. A pair occurring once is open and needs another occurrence. At each slot their number is at most the total yet to be placed by the other graphs there, plus twice the remaining degree capacity for the eventual triples.

Finish by adding \(n_i\) distinct exterior triples with i. Fill an open pair by every permitted third position, never exceeding edge count two or degree five or touching an inactive slot. An open pair uses one of at most three incidences per remaining triple, and at a slot there can be at most twice its remaining degree capacity in open pairs. The missing degrees to reach four on all active positions sum to at most thrice the remaining count. A position of positive degree with no open incident pair is closed: all its links to the marked positions already have their final degree. The completion graph through i and that position is then a nonempty even subgraph of the final cycle, hence is the cycle itself. In particular its degree must be four or five. If no open pair remains anywhere, a new component can involve only fresh active positions, and one may choose any fresh position still requiring completion and try all possible triples through it. This proves completeness of the graph procedure. At the histogram stage stopping at the first feasible result is enough. Memoization uses a comma-delimited full tuple of \(n_i\) and all six sorted 22-bit codes.

## Matching labels and terminal check

Enumerate multisets of six full columns in a fixed order (the order scores affect only search order). For each i keep the histograms still permitting the used multiplicities. On passing the last available column supplying a given code, remove histograms wanting another copy. This cannot discard a genuine solution. At six columns all histogram totals agree exactly. Define \(N_j\) to count positive quartets with j marks. \(N_4\) comes from the core and \(N_3\) from the columns; mixed incidence gives
\[
 N_2=\sum_{e\subset B,\ z\in E}T_{ez}-\tfrac32N_3,\qquad N_1=\sum_{i\in B}n_i.
\]
For \(k=1,2\) require
\(N_0=36+k+m_A+m_B+m_G+m_H-\sum_{j=1}^4 N_j\) and
\(A_E=49+k-\text{(active pairs meeting B)}\)
both between 0 and 15. Restore **all** solutions to the local graph problem at each i, using the actual order of the six columns. Sorting the slots for cache lookup and remapping back preserves all placements including ties, as every graph was tried. A graph \(ijzz'\) must agree when reconstructed at i and j, so filter by available partners and then branch on all simultaneous choices, checking all such agreements.

The remaining quartet variables are only the 15 positive bits wholly in E. For each exterior triple its known count c must be at most two, and the number of odd counts at most \(4N_0\). For an exterior pair \(z,z'\) write W for the set of i in B with \(T_{izz'}=1\), and G for the set of pairs ih in B with \(q_{ihzz'}=1\). Its known incidence is \(2|W|-|G|\), which cannot exceed five; if positive, the pair is active. Check which choices of \(a_{zz'}\) permit
\[
 p(U)+\Delta_zp(U)+\Delta_{z'}p(U)+a_{zz'}-|U\cap W|+\#\{e\in G:e\subset U\}
 \in[-1,1]
\]
for all subsets U of B. The individual bounds must permit total \(A_E\).

If any simultaneous placement reaches the final parity routine, use the five quartets avoiding the last exterior position as free bits and force the ten remaining bits by the parities of the ten triples avoiding it. Try all 32 assignments. Check the exact \(N_0\), final pair incidences 0,4,5, their activity totals and allowed bits, and final triple incidences 0,2; then test the complete polynomial by subset summation. Any bounded survivor throws. The guards on link generation, histogram enumeration and column matching also throw rather than counting a truncated search as an exclusion.

