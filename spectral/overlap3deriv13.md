# Independent six-label core check: actual overlap three, magnitudes (1,3)

Assume the normalized coefficient hypotheses at the start of overlap4deriv.md. In particular f is Boolean, self-dual, of degree at most five on 14 variables, is zero at zero and one on singletons and pairs; the singleton numerators are 1 or 2, the cubic numerators −1 or 0, and the nonnegative quintic numerators 0 or 1 in the expansion of \(16(1-2f)\).

**Proposition.** A coordinate o cannot lie in exactly two negative quintics of magnitudes 1 and 3 with original intersection of size three. The derivative quartics have intersection of size **two**. The proof uses no restriction on the placements of negative quintics not containing o.

The standalone checker is overlap3deriv13.js. Its receipt is overlap3deriv13.json. It uses the same pair1 single-link DFS and local graph reconstruction as overlap4deriv.md; it is a different six-label projection from a search based on aligning complete opposite wings. No catalog data are read from either search.

## Derivative and labels

Use the derivative equations and notation of overlap4deriv.md:
\[
 p=\Delta_o f=1-\sum_i x_i+\sum_e a_e x_e-\sum_t T_t x_t+\sum_B q_B x_B,\quad |p|\le1,
\]
where a is binary, \(q_B=k_{B+o}\), and
\[
 2T_t=\sum_{B\supset t}q_B,\quad
 \sum_{B\supset e}q_B=4a_e+b_e,\quad
 \sum_{B\ni i}q_B=2L_i-4,\quad
 \sum_{e\ni i}b_e=2L_i-12,\quad L_i=\sum_{e\ni i}a_e.
\]
The T are integers, b are bits. A clean pair (in neither negative) has an empty positive completion graph if inactive and a 4- or 5-cycle if active. In particular all pairs touching an exterior label are clean.

In the 13 derivative labels, take six marked labels \(B=A\cup X\cup Y\) with A={0,1}, X={2,3}, Y={4,5}, negative quartics \(A\cup X\) and \(A\cup Y\) of weights −1 and −3, and seven remaining exterior labels. Call 2,…,5 the wing labels. There is no symmetry interchanging X,Y because their magnitudes differ.

## Four wing links, including all placements of the other wing

Each wing label i belongs to exactly one negative quartic. Enumerate its positive triangle link by pair1, with three distinguished labels consisting of A and the other member of its own wing. If the magnitude is m, adjoin the fictitious core face and subtract \(m+1\) copies for the true signed system. The details and exhaustive search justification are in the single-negative link section of overlap4deriv.md. For m=1 the core degree choices are 3,6,7; for m=3 they are 4,5,8,9. Outside the core every used vertex has a 4- or 5-cycle as link.

Restore all six orders of the three core vertices. For both remaining marked vertices (the opposite wing), try every ordered placement at two of the nine exterior positions, including omitted isolated vertices: 72 choices. The local order of the five marked neighbors of i is [0,1,own mate,opposite wing in increasing order]. Record all marked values involving i: five \(a_{ij}\), ten \(T_{ijk}\), ten \(q_{ijkl}\). The marked T are half the edge incidences, subtracting \((m+1)/2\) on edges between core vertices. For each of the other seven exterior points v record the 16-bit projection
\[
 (a_{iv},\ (T_{ijv})_j,\ (q_{ijkv})_{j<k}),
\]
using the order of neighbors just given and their pairs in increasing **local mask** order. Keep the entire set of possible unordered seven-code histograms for each marked record; identical histograms can be merged.

Two wing profiles from the same side must agree on all marked entries containing both of their labels. These are exactly the local entries containing the own mate, which are indexed identically on both sides. Match all pairs satisfying this equality. Now match the two sides by all marked entries on sets meeting both X and Y. All marked coefficients are thereby fixed except \(a_{01}\). No complete graphs on exterior labels are fixed at this step. Keep the least marked representative under the eight independent swaps within A, X, Y. The omitted \(a_{01}\) is fixed by this group, so it can be tried later.

Try both values of \(a_{01}\). Evaluate p on every subset of the six labels by subset transform and enforce its bounds. For marked triples t and pairs e set
\[
 C_t=2T_t-\sum_{D\subseteq B,\ |D|=4,\ D\supset t}q_D,\qquad
 K_e=4a_e-\sum_{t\subset B,\ t\supset e}T_t.
\]
Thus \(C_t\in[0,7]\) counts positive extensions by a remaining point. The exterior T bits on e have sum \(K_e+b_e\), so \(K_e\in[-1,7]\). For t containing e, \(C_t\le K_e+1\) and the sum of the \(C_t\) over those t is at most \(2(K_e+1)\): one positive extension requires its exterior T bit and that bit supplies at most two incidences.

## Projecting the seven columns

For an exterior v write its column as six activity bits \(a_i=a_{iv}\), fifteen bits \(w_{ij}=T_{ijv}\), and twenty bits \(s_{ijk}=q_{ijkv}\). The local 16-bit code at i is exactly the restriction to entries involving i. Two histogram domains at i,j must admit identical projected multisets of their common bits \(w_{ij},(s_{ijk})_{k\ne i,j}\), reordered by the global labels k. Delete unsupported histograms to stability. Form each possible column by choosing a code from each wing label, requiring equality on all common bits. These four codes determine all entries except \(a_0,a_1,w_{01}\); try every choice, noting that \(w_{01}=1\) requires both activity bits. No s bit with \(C_t=0\), and no w bit with \(K_e=-1\), can be set.

Every set w requires both activities, and every set s requires the three corresponding w bits. At most two s bits can cover a given w pair. For each active i, its w neighbors are the marked vertices in the completion cycle for iv, and the edges of the induced subgraph are the s bits involving i. On three marked vertices this induced subgraph has one or two edges; on four it has at least three; on five it has exactly five. No triangle can occur. These necessary tests are implemented in colvalid. Require
\[
 p(U+v)=p(U)-1+\sum_{i\in U}a_i-\sum_{ij\subset U}w_{ij}
                       +\sum_{ijk\subset U}s_{ijk}\in[-1,1]
\]
for every U⊆B. Delete any histogram requiring an impossible column and any column lacking a compatible histogram at some included vertex. Repeat this and the common-bit tests to stability. Require that the coordinatewise minima and maxima over seven positions still permit the totals \(C_t\) and \(K_e+b_e\).

## Adding the two shared links

Repeat the following for i=0, then i=1, with the other five marked labels in increasing order. Function mult tries all multisets of seven current projected codes, prioritized by decreasing s count. The s bits must sum to the corresponding \(C_{ijk}\) and each w bit to \(K_{ij}\) or \(K_{ij}+1\). Pruning uses remaining slots, maximum remaining s count per slot, and suffix availability of required bits. The active count in the codes plus the known marked activities gives \(L_i\), which is at least 6. The w sums determine \(b_{ij}\) for marked j. Consequently \(2L_i-12-\sum_{j\in B\setminus i} b_{ij}\) must be between 0 and the count of active exterior positions.

The number of quartics through i with all three other labels exterior must equal
\[
 n_i=2L_i-4-\sum_{D\subset B,\ |D|=4,\ i\in D}q_D
             -\sum_{v,\ j\in B\setminus i} w_{ij}(v).
\]
The last sum counts quartics with both exterior and other marked labels exactly, since each contributes two marked-exterior incidences and the incidences per used edge are two. At an active v the number of known completions of iv meeting another marked label is \(d_v=2\sum_jw_{ij}(v)-\sum_{jk}s_{ijk}(v)\). Its required remaining incidence lies between \(\max(0,4-d_v)\) and \(\min(n_i,5-d_v)\). The intervals must permit total \(3n_i\), and at least \(n_i\) distinct triples can be formed on vertices with room.

Reconstruct the link locally by the graph procedure of overlap4deriv.md, now with five graphs on seven exterior labels. For each marked neighbor j enumerate every simple graph of edges uv with \(q_{ijuv}=1\), with degree at v equal to \(2w_{ij}(v)-\sum_k s_{ijk}(v)\). These degrees are 0,1 or 2; take the first unfinished vertex and try all subsets of later vertices supplying its remaining degree. Over the five graphs no edge may occur more than twice. Add \(n_i\) distinct exterior triples uvw with \(q_{iuvw}=1\) so every exterior edge has final incidence 0 or 2 and every exterior vertex has total degree 0 if inactive or 4/5 if active. Fill any singly covered edge by trying all possible third vertices. If no edge is open, every nonempty partial completion graph for iv is already even, hence the whole cycle in any true solution. Thus any further triangle must use three untouched active vertices. Trial counts are bounded by quotas and the fact that a new triangle fills at most three open edges or degree deficits. Sorted code labels are valid because every labeled completion is tried, including all possibilities on ties.

Only histograms admitting a local reconstruction are retained. Reapply the common-bit and column compatibility tests after each new link. These tests are necessary: any true derivative supplies a histogram at every vertex, its seven columns and the required graph placements. If no collection passes these tests, no global matching or tail enumeration is needed.

## Ledger

* Magnitude 1: 104 generated single-link representatives, 44,928 marked placements, 1,021 distinct marked profiles, 9,919 distinct profile/histogram records. Magnitude 3: 520 representatives, 224,640 placements, 2,445 profiles, 16,267 records.
* Joint four-wing records: 205,969. After the eight marked swaps: 27,206. After the \(a_{01}\) choice and core bounds: 2,242. After margins: 1,574.
* After the four-wing projection and row tests: 104 core records, totaling 2,321 possible column types across these records (peak 134 for one core).
* After adding the first shared link: 5 records. After adding the second: **0**.

All masks fit in at most 21 bits. pair1 runs 70 and 140 degree/order cases respectively, with peak DFS visits 2,634 and 17,253 below its 200,000,000 guard. The 109 calls to mult total 29,721 DFS visits, maximum 4,852 below its 10,000,000 guard. A guard violation throws; none occurred. This excludes the stated conditional branch only.
