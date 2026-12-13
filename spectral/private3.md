# Three unit quartics, one with three private vertices

## Scope and six types

This is a conditional finite exclusion in the normalized Boolean (14,5) problem. For a coordinate o, work on its 13 remaining labels with the integer polynomial
\[
 p=1-\sum_i x_i+\sum_{|e|=2}a_e x_e-\sum_{|t|=3}T_t x_t+\sum_{|D|=4}q_D x_D,\qquad |p(S)|\le1.
\]
Here \(a_e,b_e\in\{0,1\},\ k\in\{1,2\}\). The nonnegative q are bits. We use
\[
 2T_t=\sum_{D\supset t}q_D,\quad
 \sum_{D\supset e}q_D=4a_e+b_e,\quad
 \sum_{D\ni i}q_D=2L_i-4,\quad L_i=\sum_{e\ni i}a_e\ge6,\qquad
 \sum_e a_e=49+k,\quad \sum_Dq_D=36+k .
\]
The derivation from the self-dual all-pairs-one Boolean normalization, with singleton/cubic Fourier numerators in \(\{1,2\}/\{-1,0\}\), is in overlap4deriv.md. Only the stated derivative hypotheses are needed. A clean pair e is one in no negative quartet. Its graph of positive completions is simple even, by the T identity, with 0,1,4 or 5 edges. Thus it is empty if inactive or a single 4- or 5-cycle if active. Any triple containing a clean pair has T either 0 or 1, and T=1 requires activity of every clean pair it contains.

Assume there are exactly three negatives, all −1, and their intersection graph is connected. Suppose one negative is \(Q=A\cup\{x\}\) with three private labels A, so neither other negative meets A. Write the other negatives as G,H. They must intersect: otherwise both would have to contain x, contradicting disjointness. At least one contains x, and hence \(x\in G\cup H\), \(5\le |G\cup H|\le7\). The residual ten labels are \(W=\{x\}\cup E\), with nine E outside Q. At least three labels of W are ordinary, i.e. in neither G nor H.

This is precisely six connected Venn types in the convention of connected2111.md. If x belongs to just one of G,H, the pair overlaps are \(0,1,s\), where \(s=|G\cap H|\in\{1,2,3\}\); signatures 0011, 0012, 0013. If x belongs to both, common overlap is 1 and pair overlaps \(1,1,s\); signatures 1000, 1001, 1002. The exclusive A block Q may be chosen arbitrarily if there is a tie. No symmetry between distinct actual coordinates of a Boolean function is assumed. There is no conclusion here about other Venn types, other numbers of negatives at o, other coefficient patterns, or negative quintics avoiding o.

The standalone checker is private3.js. Run node private3.js for all eight first-star roots, or node private3.js i to select one root i from 0 to 7. The optional following integers lo hi select a half-open interval of the canonical multiset indices for that root. A certificate must cover the complete interval on every root. A budget violation or unresolved residual candidate throws, not an exclusion.

## First star and one-sided intervals

The part through scan is adapted from the one-shared-label first-star search of dual1.js; the allowance for two further unit negatives is critical. The three private links are used before the ordinary peeling, and no opposite single-link hypothesis is used.

For \(i\in A\), represent the link at i by its positive triangles and the fictitious triangle \(Q-i\); subtract two copies of that face to recover the signed link. Every edge then has even incidence. Of the other twelve labels, the three in \(Q-i\) are distinguished; all others used have degrees 4 or 5 with a single cycle for their links. A distinguished j has degree \(4a_{ij}+b_{ij}+2\) in the augmented system. Degree 2 is impossible (a simple even graph cannot have two edges), so degrees are 3,6,7. If V vertices are present including the three distinguished, and z of them have degree 3, \(L_i=V-z\), and the number of faces is \(2L_i-2\).

**pair1.** Enumerate V=6 through 12 and all sorted triples of distinguished degrees. Include the fictitious face. Fill an edge of odd incidence by trying every possible third label among the old labels and the next unused one. Each new ordinary label may receive the next name because no external names have yet been fixed. At an ordinary vertex the partially built graph of incident edges must lie in one 4- or 5-cycle. Each incident link vertex has degree at most two; closing a cycle short of four, or while another piece remains, cannot work. If all incident edges have even counts the ordinary vertex is finished. At distinguished vertices impose degree quotas, parity deficits and availability; there is no single-cycle assumption. When all edges are even but a distinguished vertex still needs faces, choose such a vertex; all ordinary labels already used are closed and the all-distinguished face is used. Thus one further distinguished and one fresh, or two fresh, exhaust the possibilities for its next face. With all distinguished vertices complete, a new component starts on three fresh labels. Require exact face, edge and degree quotas, including the numbers of degree-4 and degree-5 ordinary labels forced by the total degree. Test \(|\Delta_i p|\le2\) by subset summation on the active link with the distinguished corrections restored. The full proof of this single-negative link search is also in overlap4deriv.md.

Use local labels 0,1,2 for A and 3 for x. On Q let z be the six-bit inactive mask on pairs in increasing numerical mask order, \(Q_i=Q-i\), \(r_i=T_{Q_i}+1\). Every \(Q_i\) contains a private label, so \(r_i\) is half an augmented distinguished edge count in its link. It lies within 0 to 4 (the augmented graph has at most seven edges), and \(2r_i-1\) positive extensions of \(Q_i\) are required. Try all such z,r up to permutations of A preserving x and enforce p on all of Q. Restore all orders of the three distinguished link labels.

For each \(y\in E\) a column holds the bits \(a_{iy}\), \(w_{ij}=T_{ijy}\), \(s_i=q_{Q_i+y}\) for labels and pairs in Q. Every such triple ijy includes a private i or j forming a clean pair with y; s forces its three w bits. A set w forces activity at its private endpoints with y, not necessarily at x. On every \(U\subseteq Q\) require
\[
 p(U+y)=p(U)-1+\sum_{i\in U}a_{iy}-\sum_{ij\subseteq U}w_{ij}+\sum_{Q_i\subseteq U}s_i
\]
to be bounded. For each private i the code consists of the activity at i, the three w through i and the three s involving i (indices other than i). In a single-link catalog this is exactly the exterior position's activity, presence of each distinguished edge through that position and presence of each face through it and two distinguished labels. Unused slots have code zero. Keep a sorted nine-code histogram together with the possible full face lists. Two links on a private pair must describe the same augmented graph there. For each such graph collect the lengths of paths with the two other distinguished labels as endpoints, allowing returns, and of cycles disjoint from them. All other used vertices have degree two, making this an isomorphism invariant. Trim unsupported columns and histograms. Merge columns differing only on \(a_{xy}\), retaining the union of allowed bit values. These merges do not change any private code.

Choose one compatible histogram for each i in A. Enumerate all multisets of nine columns satisfying them by choosing a required code and branching on every column supplying it. Later alternatives at that node may exclude the previously tried column: a valid multiset containing it is already represented. Keep a least sorted multiset under permutations of A stabilizing z,r; all histogram choices are tried. Restore full face lists allowing every permutation of positions with equal code. Require exact agreement on every mixed \(q_{ijyz}\) with \(i,j\in A\). To remove ties among identical columns, require their ordered keys to be nondecreasing. Each key is the sorted list, over other positions, of their column type and the complete masks of values \(T_{iyz}\) for \(i\in A\) and \(q_{ijyz}\) for \(i,j\in Q\). This is an equivariant key and all tie permutations have been restored.

All monomials involving any label of A are now determined. For every \(S\subseteq W\), enforce that \(p(S)\) belongs to
\[
 I(S)=[-1-\min_{U\subseteq A}D_U(S),\;1-\max_{U\subseteq A}D_U(S)],
 \qquad D_U(S)=p(S\cup U)-p(S).
\]
The differences are known and include zero. The interval for an empty choice set rejects. Function pAll computes them by subset summation.

The fast pairTest first makes equivalent or weaker necessary interval checks. For \(e=yz\subset E\) the known positive count touching A is
\[
 c_e=2\sum_{i\in A}T_{iyz}-\sum_{ij\subset A}q_{ijyz};
\]
the analogous count for xy is \(2\sum_{i\in A}w_{ix}(y)-\sum_{i\in A}s_i(y)\). For \(p(e)=-1+a_e\), require \(c_e\le4a_e+3\), allowing *two* further negatives, and the interval. If yz were clean, additionally \(c_e\le5\), activity would be compulsory for \(c_e>0\), and \(0\le T_{xyz}\le a_{yz}\) with at least half the known positive incidence through xyz. Test that some such values and some permitted \(a_{xy},a_{xz}\) allow \(p(xyz)\in I(xyz)\). If not, y,z must belong to the union of future negatives. Similarly mark y whenever xy has known positive count above five or activity is forbidden despite known positives or a positive w through x. Any exterior triple with more than two known incidences must lie in the union because an ordinary label in that triple would give a clean pair. At most six labels of E can be so marked. The pair activity ranges must permit total 50 or 51.

The first-star cases are indexed by the surviving z,r. The array first contains z, r as a four-digit string, total histogram/multiset choices, total canonical choices, choices in the specified interval admitting a lift, number of lifted simultaneous face lists, peak lifts, and eight counters. The first five counters are disjoint early failures; counters at indices 5,7,6 count passing pairTest, passing the tie order and passing all intervals, respectively.

## State after projecting links

In the residual computation, bits 0 through 8 denote E, bit 9 denotes x. After removing A and possibly some ordinary vertices, W denotes the remaining labels, always including x. Keep the intervals \(I(S)\) on all subsets of W. A known quartet touches a removed label. The only known negative is Q. Keep:
* P = number of **positive** known quartets (known in the code);
* \(A_v\) = number of active pairs from \(v\in W\) to removed labels;
* \(c_Z\) = signed known quartet incidence through \(Z\subset W\), \(1\le |Z|\le3\);
* \(B=50-\#\{\text{active pairs touching removed labels}\}\) (base in the code);
* a required mask of labels in \(G\cup H\), including x.

Only \(c_x\) can have a known negative contribution. In particular \(c_e,c_t\) are ordinary nonnegative counts for pairs and triples in W. In start, count the known positives by their 3,2,1 labels of Q: these are the s masks on single exterior labels, the mixed mask on exterior pairs, and the private mask on exterior triples. Each is counted once. Decrement \(c_x\) by one for Q. The unknown nonzero quartets inside W are at most \(K=43-P\) in number because their exact count is \(41+k-P\), including G and H. The number of active pairs wholly inside W is \(B+k-1\). All these statements remain true after each step below.

### Necessary margins before each step

For an exterior pair in the current W, write \(h=c_e\), and
\[
 d=\tfrac12\#\{t\subset W:e\subset t,\ |t|=3,\ c_t\text{ odd}\}.
\]
This counts half the odd-degree vertices of its known completion graph: at removed vertices the graph is final and even. Try the number n of future negatives through e from 0 to 2, activity a with \(-1+a\in I(e)\), and a bit b. The unsigned total and number of remaining edges in this graph are
\[
 u=4a+b+2n,\qquad r=u-h.
\]
Both the whole graph and, when d=0, the future subgraph are simple even graphs, excluding sizes 1 and 2. The future graph must have \(\max(d,n)\le r\le K\). If \(h>0,d=n=0\), the known graph is a nonempty even subgraph of a single clean cycle, hence \(r=0\). These are precisely the fast edgeBound restrictions. The memo key clamps K at nine because \(u\le9\). Empty domains reject.

Over all e, the sum of n must be 12 and the active total either B or B+1. Check the ranges. The sum of minimum r, raised by the cheapest necessary increments to make at least B pairs active, cannot exceed \(6K\). Any forced n>0 requires both endpoints in \(G\cup H\), and a triple with known count above two likewise requires all three labels there. The total odd triple count cannot exceed \(4K\).

For \(v\in W\), write \(n_v\) for the number of future negatives containing v and \(u_v\) for all unsigned, unknown quartets through v. Then
\[
 u_v=2L_v-4-c_v+2n_v,\qquad
 L_v\ge L_v^*=\max(6,A_v+\#\{\text{forced active pairs in W at }v\}).
\]
Since \(\sum_{e\ni v,\ e\subset W}n_e=3n_v\), bound \(n_v\) below by the ceiling of the sum of edge minima divided by three (and by one for a required label), above by two, by the floor from the edge maxima, and by
\(\lfloor (K-2L_v^*+4+c_v)/2\rfloor\).
The \(n_v\) ranges must permit sum eight. Bound \(u_v\) below by the formula with \(L_v^*,\min n_v\), and by the ceiling of the sum of through-v edge minima of r divided by three. Round up to parity \(c_v\bmod 2\). Each bound is at most K, and their sum at most \(4K\). Include labels with positive minimum \(n_v\) in the required mask, rejecting if its size exceeds seven; a label with maximum zero is necessarily ordinary.

## Peeling three ordinary labels

While \(|W|>7\) there is an ordinary label of W. Order all labels not required in the future union. Branch on the first ordinary label v in that order, adding earlier skipped labels to the required mask. Stop that loop once a necessarily ordinary label has been tried or the required mask exceeds seven.

For v ordinary, all pairs vi are clean. The goal is to add every still-unknown positive quartet touching v. These are triangles on \(J=W-v\). Initialize vertex counts \(D_i=c_{vi}\) and edge counts \(E_{ij}=c_{vij}\). A triangle adds one to three D and three E counts. Require final D either zero or 4 or 5, and final E either zero or two. If the active set \(C=\{i:D_i>0\}\) is final, require \(L_v=A_v+|C|\ge6\) and the triangle count
\[
 r=2L_v-4-c_v .
\]
The search makeLC works as follows:

* At a vertex i of positive D, the number of incident open edges (E=1) cannot exceed \(2(5-D_i)\). If there are none then \(D_i\ge4\) and it is finished: the partial vi graph is a nonempty even subgraph of its cycle. Previously removed link vertices are already even. Sum the deficits to degree four at nonempty vertices and count the open edges. Each is at most three times the maximum further triangle count from the quota above, even allowing every label to become active.
* When an edge is open, choose one and try every allowable unused triangle covering it. Do not exceed edge count two, degree five, or touch a finished vertex. When none is open, record the current triangle set if the quotas hold. Any further triangles then use solely untouched vertices. Any nonempty fresh part needs at least six labels and at least eight triangles: each used vertex has at least four distinct neighbors, and on five labels the sum of vertex degrees would have to equal 20, not divisible by three. Six labels of degree at least four require at least eight faces. For a fresh part try every possible least triangle as seed and require the subsequent triangles of that growth not to precede it. There is always an ordering starting with the least triangle and then filling an open edge while one exists.
* The cache orders J by a score and keeps the **entire** tuple \( |J|,A_v,c_v,(D_i),(E_{ij})\) in that order as key, not only the score. It tries all labeled local triangle sets and maps back under the same order. Different unknown future roles on J are not identified by this cache.

One optional symmetry is used. Among candidate ordinary labels, a null label has no past activities or known incidences, and its presence or absence leaves every interval identical. The code checks those facts explicitly. All null labels are exchangeable in the residual state. They are ordered last (only x could have negative \(c_v\), and x is required). Thus at most the first null candidate need be tried as v. For each v the remaining such labels are still exchangeable before selecting its local triangle set. Function quotient only deletes a triangle set if transposing two such labels gives a lexicographically smaller sorted list: it compares the least element on each side of the symmetric difference. Every orbit has a least member, whether or not this test leaves more than one.

For every candidate link require that the chosen activity agrees with the pair interval ranges; known positive incidences at vi force that activity. Keep the positive budget at most 41. For \(S\subseteq J\) the difference is determined:
\[
 D_v(S)=p(S+v)-p(S)=-1+|C\cap S|
      -\sum_{ij\subset S}E_{ij}/2+\#\{\text{selected triangles in }S\}.
\]
Compute it by subset summation. Require modulus at most two, then intersect
\[
 I'(S)=I(S)\cap \big(I(S+v)-D_v(S)\big).
\]
An empty intersection rejects; this is tested first by the equivalent upper and lower bounds on \(D_v(S)\). An interval difference of width four is already exactly [−2,2]. Add the new triangles to the c counts on their subsets of sizes one to three; increase the past activity by one for each chosen active label; add r to P and subtract \(|C|\) from B. Recurse with W replaced by J. These tests are necessary even though an interval-feasible partial lift need not extend.

## Seven-label parity and sign recovery

At seven labels total there are 35 unordered quartets, 21 pairs and 35 triples. Relabel with x last. For either k, the future **unsigned support** size is \(w=41+k-P\). Enumerate the \(2^{15}\) binary choices on the six labels other than x. Each triple t there has just one remaining possible extension, \(x+t\), so
\[
 1_{\{x+t\ \mathrm{used}\}}\equiv c_t+\#\{\text{chosen quartets containing }t\}\pmod2 .
\]
This forces every remaining unsigned bit. Keep choices of size w. The memo for tails is indexed by w and the 20-bit vector of the non-x triple parities. It does not fix signs.

For a pair e now let \(u_e=c_e+\#\{\text{chosen quartets containing }e\}\). Reject 1,2 or values above 9. Since
\[
 u_e=4a_e+b_e+2n_e ,
\]
the bit \(\lfloor u_e/2\rfloor\bmod2\) equals the XOR of membership of e in G and in H. The checker builds a table of the 21-bit XOR masks for the \(\binom{35}2=595\) unordered pairs of distinct quartets and checks that there is no collision. There is also a direct proof of injectivity. In the edge XOR of G and H, common vertices have positive even degree \(2(4-|G\cap H|)\), exclusive vertices have degree three and all others degree zero. Removing the common vertices and all those outside the union leaves the two disjoint exclusive cliques, including the case of two singletons. Thus the unordered pair is recovered uniquely. These bits identify the candidate negative pair if it exists. Both quartets must be used and their union must contain all required labels.

The remaining tests restore signed pair totals, activity ranges and sum, triple integrality and p on every subset against its intervals. Any survivor throws. The eighth entry of z.tail is the unresolved count; a completed run has zero. No null assumption or orientation is imposed on the final unknown negative pair. A sign candidate that could realize any of the six stated types would appear in this check.

## Full ledger

All eight canonical root intervals were exhausted. The following columns count the multiset choices before and after symmetry, those admitting any lift, the individual lifts, and the numbers of state calls before the pruning of that stage (after 0, 1, 2 or 3 ordinary vertices have been added).

|root|z,r|choices|canonical|liftable|lifts|0|1|2|3|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
|0|0,2111|1257|682|180|255|105|1834|3873|248|
|1|0,1112|13760|2408|1869|6189|1946|72819|49875|709|
|2|1,1111|169387|84947|30385|567332|9026|23425|1115|0|
|3|8,1111|2374|1275|214|594|85|2719|113|10|
|4|8,2111|514|285|147|382|79|2169|11378|1942|
|5|12,1111|34172|17169|12105|853817|11488|48849|6196|42|
|6|24,1111|272|158|51|391|26|85|13|1|
|7|56,1111|349|83|32|464|26|71|8|0|
|all| |222085|107007|44983|1429424|22781|151971|72571|2952|

Tail counts: passed seven-label margins; parity-compatible unsigned supports of the required weight; allowed unsigned edge counts; matching an XOR key; and having both recovered negative quartets actually used with their union containing the required mask.

|root|margin|support|edge|key|marked|
|---|---:|---:|---:|---:|---:|
|0|7|115|64|0|0|
|1|73|4311|2661|3|0|
|2|0|0|0|0|0|
|3|2|8|8|0|0|
|4|118|24410|10609|6|0|
|5|2|13|13|0|0|
|6|0|0|0|0|0|
|7|0|0|0|0|0|
|all|202|28857|13355|9|0|

All later counters are zero. Thus the six listed types are excluded under the stated hypotheses. No completion survives even to the full signed pair and polynomial tests. Each root covers [0, canonical) in the receipt private3.json; the results were assembled by root in increasing order. The single-link generation takes 70 degree/order calls, 14,956 DFS visits total (maximum 2,634 against a 200,000,000 guard), and returns 104 representatives before distinguished orderings. Peak local candidate visits for one first-star instance are 126,273 against a 100,000,000 guard. Neither guard was reached. Integer masks and arrays are exact; the 36-bit pair incidence words in the first-star step are encoded by powers of two and decoded by integer division, not by truncating bitwise operations.
