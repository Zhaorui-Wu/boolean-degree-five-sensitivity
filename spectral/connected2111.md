# Connected three-unit coordinate stars: classification and type 2111

**Scope.** Use the derivative assumptions and notation of overlap4deriv.md. For this packet replace the two negative quartics by **exactly three**, all of magnitude one. No condition on negative quintics avoiding the derivative coordinate is needed. This packet classifies the Venn types and excludes type 2111 only. It is not a proof for every type listed.

## Complete classification

For three distinct four-element sets take d common labels, and let \(x\le y\le z\) be the numbers of pair-only labels, ordered by permuting the three sets so that set 1 misses x of these, set 2 misses y, set 3 misses z. The three private counts then are
\[
 (4-d-x-y-z)+(x,y,z).
\]
The exact feasibility tests are \(d+z\le3\) (distinct sets) and \(d+y+z\le4\) (nonnegative private counts). The union order is \(U=12-2d-x-y-z\); all remaining derivative labels are outside. The disjoint Venn atoms of these sizes realize the type and determine its orbit. The intersection graph is connected exactly when d or y is positive. In signatures dxyz the complete list is:

* U=5: 2111.
* U=6: 0222, 1112, 2011, 3000.
* U=7: 0113, 0122, 1012, 1111, 2001.
* U=8: 0013, 0022, 0112, 1002, 1011, 2000.
* U=9: 0012, 0111, 1001.
* U=10: 0011, 1000.

The disconnected types are 0000, 0001, 0002, 0003. Intersection counts refer to the quartics, i.e. after deleting the original marked coordinate.

## Exhaustive type 2111 check

Run node connected2111.js. The compact receipt is connected2111.json. The 13 derivative labels consist of \(B=\{0,1,2,3,4\}\) and eight exterior labels. Negative masks are 15, 23, 27, all with q equal to −1. Labels 0,1 occur in all negatives; each remaining marked label occurs in two. There is no assumption of a private label. We give the details including the acceleration not used by the two-negative check.

Use the following exact identities for \(p=\Delta_o f\):
\[
 p=1-\sum x_i+\sum_e a_e x_e-\sum_t T_t x_t+\sum_D q_D x_D,\quad |p|\le1,
\]
\[
 2T_t=\sum_{D\supset t}q_D,\quad
 \sum_{D\supset e}q_D=4a_e+b_e,\quad
 \sum_{D\ni i}q_D=2L_i-4,\quad
 \sum_{e\ni i}b_e=2L_i-12,
\]
where \(a_e,b_e\) are bits, the T are integers, and \(L_i=\sum_{e\ni i}a_e\). Total active pairs and total positive quartics are \(49+k_o,39+k_o\) for one \(k_o\in\{1,2\}\). Derivations are in overlap4deriv.md. The completion graph of a pair with no negative quartet is simple even with 0,1,4 or 5 edges, hence empty or a single cycle of length 4 or 5. In particular every T touching an exterior label is 0 or 1.

**Core.** Try both bits on each of masks 29,30 and all ten activity bits in B. For each internal triple t try all integers T making \(|p(t)|\le1\). Check the quartets and B as soon as their terms are known. Quotient by \(S_2\times S_3\) on the two common and three other marked labels: keep least q, then least a under the stabilizer, then least T under the joint stabilizer. For marked triples t and pairs e define
\[
 C_t=2T_t-\sum_{D\subset B,D\supset t}q_D,\qquad
 K_e=4a_e-\sum_{t\subset B,t\supset e}T_t.
\]
Each exterior column v has entries
\((a_i(v),w_{ij}(v),s_{ijk}(v))=(a_{iv},T_{ijv},q_{ijkv})\).
Their s sums are C and their w sums are \(K_e+b_e\) (sum the T identity over triples containing e). Require \(0\le C_t\le8,-1\le K_e\le8\), \(C_t\le K_e+1\) for \(t\supset e\), and \(\sum_{t\supset e}C_t\le2(K_e+1)\). Indeed s forces each incident w and each w permits at most two s.

**Columns.** Try every activity mask, every w on active pairs and every s on triangles of w, under that at-most-two test. For each active i the marked portion of the iv cycle has vertices the w-neighbors and edges given by s involving i. An induced subgraph on three such vertices has one or two edges; on four at least three and no triangle. For all \(U\subseteq B\) require
\[
 p(U+v)=p(U)+\delta_v(U),\quad
 \delta_v(U)=-1+\sum_{i\in U}a_i(v)-\sum_{ij\subset U}w_{ij}(v)+\sum_{ijk\subset U}s_{ijk}(v)
\]
to have modulus at most 1, so the increment has modulus at most 2. Enforce the C,K zero capacities and require the coordinatewise ranges over eight rows to permit their totals and the overall activity including the 28 unknown exterior pairs.

**Local histograms.** At i the code is \(a_i(v)\), the four w bits through i in increasing other-label order, then six s bits through i in increasing mask order of the other pair. Try every multiset of eight available codes, using exact C, the K or K+1 sums, suffix availability and remaining-count checks. Select a vertex with few available codes first. The activity count gives \(L_i\ge6\); the number of exterior b bits required at i is \(2L_i-12-\sum_{j\in B-i}b_{ij}\), which lies between 0 and the number of active exterior positions. The number of positives with i and three exterior labels must be
\[
 n_i=2L_i-4-\sum_{D\subset B,D\ni i}q_D-\sum_{v,j\in B-i}w_{ij}(v).
\]
Indeed the last sum counts every positive through i with both another marked label and an exterior label exactly once, since each such positive contributes twice to the doubled w incidences. For active v the number of completions of iv already touching another marked label is \(d_v=2\sum_j w_{ij}(v)-\sum_{jk}s_{ijk}(v)\). Thus remaining degrees are between \(\max(0,4-d_v)\) and \(\min(n_i,5-d_v)\), must sum to \(3n_i\), and at least \(n_i\) available triples must exist on positions with room.

**Reconstruction and its pruning.** For each other marked j, try every simple graph \(G_{ij}\) on the eight positions with
\[
 \deg(v)=2w_{ij}(v)-\sum_k s_{ijk}(v).
\]
These graph edges uv encode \(q_{ijuv}=1\); the graph DFS takes the first positive remaining degree and every set of later neighbors supplying it. No exterior pair may be used over twice among the four graphs because \(2T_{iuv}\le2\).

While selecting graphs in increasing domain size, the union of the already used exterior neighbors at v plus its marked w-neighbor count cannot exceed five. The number of exterior edges through v used exactly once cannot exceed the future graph incidence there plus \(2(5-d_v)\), since each additional all-exterior triangle at i touching v supplies at most two. The variable d here includes all prescribed graph incidences, even those not yet selected.

After graph selection, fill \(n_i\) distinct exterior triangles with i. Fill any singly used edge by trying all possible third points. Reject repeated triangles, edge count above two, degree larger than 5, or any incidence at an inactive position. Require remaining degree deficits to 4 and open-edge count each at most three times the remaining triangle count. For v with current completion count d, an open incident edge count above \(2(5-d)\) is impossible, and zero open incident edges with \(0<d<4\) is impossible: the partial completion graph of iv would be a nonempty even subgraph of a single 4- or 5-cycle and so must be the entire cycle. By the same argument when no edge at all is open the only possible new triangle uses three fresh active positions. One can choose any particular fresh active position and try all pairs of other fresh positions since it still needs incidence. At the quota, all open edges and deficits must vanish.

For the Boolean test of whether such a completion exists, any permutation of the four other marked labels together with sorting the eight codes preserves the graph problem and the quota; a canonical cache and early exit at the first completion are used. Later reconstruction on actual columns calls the unrestricted enumeration, restoring all placements including every possibility on equal codes. No graph choice at that stage is fixed by the earlier cache.

**Simultaneous columns and links.** Delete histograms needing an unavailable code and columns lacking support in any histogram family already constructed; iterate and reapply the range checks. After five links, for every pair i,j require the same projected multiset on \(w_{ij},(s_{ijk})_{k\ne i,j}\) with k ordered globally. Delete unsupported histograms to stability. Enumerate all multisets of eight remaining whole columns. The search in covers adds them in a fixed nondecreasing order. It retains at each vertex every histogram supplying each code at least as often as already used. When skipping the last occurrence of a code in the column order, a histogram still needing that code is impossible. At length eight these lower bounds are equalities.

Let \(N_j\) be the positive count with j marked labels. \(N_4,N_3\) are known. With \(A_B\) the internal active count and \(A_M\) the active count from B to the exterior, the marked pair and vertex totals give
\[
 N_2=\sum_{e\subset B}(4a_e+b_e)+18-6N_4-3N_3,\quad
 N_1=2(2A_B+A_M)-20+12-4N_4-3N_3-2N_2.
\]
Require nonnegative totals and feasible \(N_0=39+k_o-\sum_{j>0}N_j\) and \(49+k_o-A_B-A_M\) exterior activities. Restore each of the five links as above. Require the exact same graph on each common marked pair. Remove unsupported graph records and enumerate all consistent choices using this equality.

**Tail.** The remaining unknowns are entirely exterior. Reject any exterior triple with more than two known incidences or more than \(4N_0\) odd triple counts altogether. For each exterior pair e=uv the known positive count is \(2\sum_i T_{iuv}-\sum_{ij}q_{ijuv}\) with indices in B, which cannot exceed five; any positive forces \(a_e=1\). Try both possible activity bits and check on every \(U\subseteq B\)
\[
 |p(U)+\delta_u(U)+\delta_v(U)+a_e-\sum_{i\in U}T_{iuv}+\sum_{ij\subset U}q_{ijuv}|\le1.
\]
The available bits must admit the required number of exterior activities.

Finally choose \(N_0\) distinct exterior quartets. If a triple has odd incidence choose any such triple and branch over all quartets containing it; otherwise branch over all remaining quartets. Reject counts above 2 at triples, above 5 at pairs, too few slots for odd triples, or a positive pair count unable to reach four. This may generate permutations but cannot miss a suitable set. The checker throws if any final set has all triple incidences even or if either DFS budget is exceeded.

**Ledger.** 536 canonical q/a records, 488 complete core records after bounds, margins and symmetry; histogram attempts by stage 488,241,172,142,109. There are 93 post-projection profiles, 6,319 eight-column multisets, 3,142 passing counts and 857 passing graph arc consistency. Of 1,518 simultaneous graph choices, 1,202 pass triple maxima, 690 allow parity repair by count, 13 pass two-column ranges, 9 also pass activity totals. At most six exterior quartets remain. There are 332 final tail multiset visits and zero passing parity. Largest mult and covers visits per call are 20,590 and 5,807; no budget was reached. All counts and masks are exact. Ordering scores influence search order only.