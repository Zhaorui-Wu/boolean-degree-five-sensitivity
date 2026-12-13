# Guarded two-common-label path of three unit negative supports

## Hypotheses

Use the normalized derivative on 13 Boolean coordinates as in private3.md: it is a polynomial
\[
 p(S)=1-|S|+\sum_{e\in{S\choose2}}a_e-\sum_{t\in{S\choose3}}T_t+\sum_{D\in{S\choose4}} q_D,\qquad |p(S)|\le1.
\]
Here \(a_e,b_e\) are bits, \(T_t\) integers, and the signed incidences of quartets at a triple, edge, vertex and the whole set are respectively \(2T_t,\ 4a_e+b_e,\ 2L_i-4,\ 36+k\), where \(L_i=\sum_{j\ne i}a_{ij}\ge6\) and \(\sum_e a_e=49+k,\ k\in\{1,2\}\). Exactly three \(q_D\) are negative and equal to −1, namely
\[
 xy\alpha u,\qquad xy\alpha\beta,\qquad xy\beta v,
\]
for six distinct labels. Every other \(q_D\) is 0 or 1. The following additional hypotheses define the guard:
\[
 a_{xy}=1,\qquad
 a_{x\alpha}=a_{y\alpha}=a_{x\beta}=a_{y\beta}=0,\qquad
 T_{xy\alpha}=T_{xy\beta}=-1.
\]
The signature is 2011 in the convention "common size then the three sorted pair-only sizes." This proof does **not** exclude this signature without the extra hypotheses.

## The two overlapping stars

At a pair e take the graph whose edges are its completing pairs of positive quartets and a fictitious edge for each negative containing e. This is a simple even graph with \(4a_e+b_e+2n_e\) edges, where \(n_e\) counts incident negatives: replacing each negative by a fictitious +1 changes triple sums by even numbers. In particular at a clean pair (\(n_e=0\)) the graph is empty or a single 4- or 5-cycle. Every triple containing a clean pair therefore has \(T=0,1\), and every clean pair in a triple with \(T=1\) is active.

The graph for \(x\alpha\) has four or five edges, with \(uy,y\beta\) among them. It is one cycle. Thus \(T_{x\alpha u}=T_{x\alpha\beta}=0\) (one fictitious and one genuine edge at each endpoint), and similarly at the three other inactive pairs. The guard value \(T_{xy\alpha}=-1\) is automatic, as is \(T_{xy\beta}\). The triple inequality at \(x\alpha\beta\) gives \(-2+a_{\alpha\beta}\ge-1\), forcing \(a_{\alpha\beta}=1\).

In the represented star at \(\alpha\) the triangles consist of all positive triangles and two fictitious ones \(xy\beta,xyu\). The vertices \(x,y,\beta,u\) have degrees 4/5, 4/5, 6/7 and 3/6/7 respectively; all other used vertices have degree 4/5. Indeed at the pair \(\alpha u\) there is a fictitious edge, ruling out size two. Every star edge occurs zero or twice: incidence at x or y follows by their cycles, and all others follow from a clean pair in the original triple (even \(\beta u\) is clean). If there are V used vertices, \(L_\alpha=V-2-[d_u=3]\). There are exactly \(F=2L_\alpha\) represented triangles, since replacing the two negative triangles increases the signed sum by four. Hence \(8\le V\le12\). The degree sum \(3F\) fixes how many ordinary vertices have degree five.

Function link2011 fixes bits 1,2,4,8 for \(x,y,\beta,u\), seeds the two marked triangles and branches on an edge of current incidence one. Its completing vertex is an existing vertex or the next fresh one, since unused ordinary vertices are permutable. If a vertex of positive degree d has r incident open edges, its final degree is at least \(d+r/2\). The sum of remaining degree deficits cannot exceed three times the remaining face budget. Binary edges cannot be repeated in a triangle already present, and no edge can end at incidence above two. When no edge at a used vertex is open, its link is already a union of cycles and growth requires a further disjoint cycle of length at least three. Thus x,y and all ordinary vertices with no open edges are final; the two other vertices must be final or have deficit at least three. If there are no open edges anywhere but some unfinished marked vertex, start a fresh triangle at one such mark: it must use the other unfinished mark and a fresh vertex or two fresh vertices. With no unfinished marks, restart with three fresh vertices. This handles disconnected complexes. At closure test \(|\Delta_\alpha p|\le2\) on all subsets by summing its coefficients: constant −1, activity at the vertices, minus half the signed edge counts at the pairs, signed triangles at triples. Unused vertices have zero coefficients. The star at \(\beta\) is identical after \((\alpha,u)\leftrightarrow(\beta,v)\).

The common represented graph at \(\alpha\beta\) has 6 or 7 edges and is a union of cycles since every star edge has incidence 0/2. It contains xy; orient its first cycle starting x then y, so the corresponding orientation in the second star is forced. There is at most one further cycle, of size 3 or 4; try all its rotations and reversals. Complete the remaining matches by arbitrary bijections, requiring the terminals u and v to be distinct. By simultaneous interchange of the two owners and two terminals we may order the star indices \(i\le j\). The first star is fixed on eleven positions W with x,y,u at bits 1,2,4 and the second mapped onto it by m, with \(v=m[4]\). Unused nonterminals in either star are exchangeable. Choose the lexicographically least image sequence under both permutations: then unused second-star slots have increasing images, and unused first-star images occur in increasing order. This is not a symmetry hypothesis on the function.

## Signed margins and subset intervals

Write \(c_I\) for the signed incidence of known quartets, initially those meeting \(\{\alpha,\beta\}\), and \(A_i\) for the number of previously removed active neighbors. Only positive quartets can remain. The remaining number is \(K-1\) or \(K\), and the remaining number of active pairs B or \(B+1\) respectively, where initially, for represented graph size d,
\[
 K=41-[2(L_\alpha+L_\beta)-3-d],\qquad B=51-L_\alpha-L_\beta.
\]
Indeed \(2L_\alpha-2\) positives meet \(\alpha\), similarly \(\beta\), and \(d-1\) positives meet both. The known signed counts at a pair or vertex in W are obtained by adding the owner contributions \(2T_{\alpha e}+2T_{\beta e}\) or \(4A_i+b_{\alpha i}+b_{\beta i}\) and subtracting the overlap \(q_{\alpha\beta e}\) or \(2T_{\alpha\beta i}\). At a triple t use \(q_{\alpha t}+q_{\beta t}\). Every negative meets at least one owner.

Compute possible intervals \(I(S)\) for \(p(S)\) on all subsets of W. The already determined differences give the four translates at \(S,S+\alpha,S+\beta,S+\alpha+\beta\). Intersect the four resulting translates of \([-1,1]\); on the empty set and singletons we may use 1 and 0. Function quick tests the two-label translates directly, using \(p(e)=-1+a_e\). Stage2 computes the full intervals. 

For a remaining pair e the number of new edges in its represented graph is \(r_e=4a_e+b_e-c_e\). The known graph has \(h=c_e+2n_e\) represented edges; its odd vertices are exactly the remaining j for which \(c_{e+j}\) is odd. Removed vertices cannot be odd. If their number is \(2d_e\), require \(r_e\ge d_e\). When \(d_e=0\) further edges themselves form an even graph, forbidding totals one and two for the new edges, and forbidding positive additions if \(h>0\) and \(h+r_e\le5\). Total graph sizes one and two are impossible in every case. These are the tests of edgeFilter. In quick the odd-vertex set is obtained by XOR of the two lists of completing ordinary third vertices at the owners.

On each remaining position i use
\[
  \sum_{j}(b_{ij}-2a_{ij})=6A_i-12-3c_i+\sum_j c_{ij},\qquad
  r_i=2(A_i+\sum_j a_{ij})-4-c_i.
\]
Sums over j are over other remaining positions. The first identity follows by evaluating \(\sum_j r_{ij}=3r_i\). Bound the left side by the possible edge rows; bound \(r_i\) also by a third of the sum of the incident row minima and by \(L_i\ge6\), rounding up to the parity of \(c_i\). The sum of the minima for \(r_i\) cannot exceed \(4K\), nor those for \(r_e\) exceed \(6K\). In the latter bound, if fewer than B pairs are forced active, add the cheapest increments from the optional rows to attain at least B. The sum of all triple parity deficits cannot exceed \(4K\), since one quartet toggles four triples.

Initially \(0\le T_t\) on W because at most one negative contains t. Its maximum is one, except at xyu and xyv where it is two by the triple inequality. Use \(2T_t\ge c_t\). Stage2 propagates these intervals, ordinary clean-pair implications and \(p(t)=-2+\sum_{e\subset t}a_e-T_t\in I(t)\). Function triple enumerates all three edge-activity bits and the permitted T range, retaining only coordinatewise bounds. For a pair e also require
\[
  \sum_{t\supset e}(2T_t-c_t)=2r_e.
\]
Intersect the intervals for \(r_e\), taking account of the gap between \(4a_e+b_e=1\) and 4, and propagate to each T by the minimum and maximum contributions of the others. Each deletion follows from a necessary inequality. Stopping after at most six rounds only weakens the test. For the following search these temporary tightened T and activity intervals may be forgotten.

## Peeling the ordinary stars

The seven labels outside \(x,y,\alpha,\beta,u,v\) occur in no negative. At each step choose one such unpeeled label w, preferring many known incident pairs and quartets (the ordering has no logical effect). All pairs through w are clean. The positive-triangle link of w is a simple closed two-dimensional triangular complex on its \(L_w\) active neighbors. Here closed only means that each used edge is in exactly two triangles. Each used vertex has degree four or five. There are \(2L_w-4\) triangles. The triangles meeting removed positions are known; their number is \(c_w\), their vertex and edge degrees on the remaining positions are \(c_{wi},c_{wij}\). Unremoved nonincident positions remain eligible as new vertices. Previously removed positions cannot occur in new triangles.

Function canon sorts the residual labels and caches a list by the complete resulting incidence data (number of positions, \(A_w,c_w\), every vertex count, every edge count). Even if two previous triangle lists are not isomorphic, they give the same necessary completion problem with this identical data. Function makeLC branches on an edge of current incidence one and tries all remaining third vertices respecting the degree ceilings, no repeated new triangle and no edge above two. At a used vertex d triangles already present and n open edges require \(d+n/2\le5\). When no edge there is open its link is already a union of cycles, so it is final and requires degree 4/5. The sum of unmet minimum vertex degrees cannot exceed three times the remaining face budget; use \(2(A_w+\#\text{remaining other slots})-4-c_w\) as the initial upper budget. When the boundary is empty, test closure exactly at \(L_w=A_w+\#\text{used remaining vertices}\ge6\), with \(c_w+\#\text{new triangles}=2L_w-4\).

The enumeration allows a fresh component at empty boundary. Any fresh component has at least six vertices and eight faces: a vertex of degree four or five requires at least five vertices, and order five would force the impossible triangle count \(5\cdot4/3\). At six or more vertices the count is at least \(6\cdot4/3\). Thus only restart when those budgets suffice. Choose a first triangle among the fresh positions; it may be the least numerical mask among **all** triangles yet to be added at that restart. Requiring later choices in that component to have masks at least that value loses no completion. Restart again if necessary. Identical new face sets are merged. The implementation asserts that if no still-ordinary position has previous activity, at most eight labels are left. Indeed \(L_\alpha\ge6\), of which at most three active neighbors are \(\beta,u,v\) (x and y are inactive). Initially at least three ordinary positions have an active neighbor \(\alpha\), and this cannot be forgotten until they are peeled.

After finding a candidate link, enforce active requirements on every pair through w and the odd-triple budget after removal. If r new triangles hit h previously odd triples of the other positions, the new odd total is the previous total there plus \(r-2h\). It must be at most \(4(K-r)\). The polynomial difference \(\Delta_w p\) on subsets of the remaining positions has constant −1, its active vertices, −1 on every used edge and +1 at each new triangle. Compute it by subset summation. Require
\[
 I'(S)=I(S)\cap(I(S+w)-\Delta_w p(S))\ne\varnothing.
\]
This tests both translates and carries their intersection to the next stage. The bound \(|\Delta_w p|\le2\) is necessary even before that intersection. Add the new triangles to the vertex, edge and triple incidences c, add one to the previous activity of each active unremoved vertex, subtract r from K and the number of newly counted remaining active neighbors from B. Reapply the signed margins at each stage. No condition that different ordinary links be extendable independently is used.

## Last seven labels

After four ordinary removals the seven remaining labels have no negative quartet left to assign. Designate one of them as the last. Enumerate all \(2^{15}\) binary choices on the quartets avoiding it. For a triple t among the other six, the bit on the quartet consisting of t and the last label is forced by parity: it is \(c_t\bmod2\) XOR the bits of all chosen quartets containing t. Vector masks and a subset recurrence compute these twenty bits. This covers every completion. With w additional quartets require \(w\in\{K-1,K\}\), each final signed pair count in \(\{0,1,4,5\}\) and exactly \(B+1+w-K\) active pairs, triple integrality, and the polynomial inside all remaining intervals. Any fully bounded survivor or exceeded guard throws instead of being counted as an exclusion.

## Reproduction and ledger

Run node U2011guard.js. To split by first-template index, use node U2011guard.js lo hi with half-open intervals, e.g. [0,12), [12,32), [32,90), [90,204). The stats field before splitting is identical in every batch. Keep it once and add all other counters to obtain U2011guard.json. All masks have at most thirteen bits except the twenty-bit parity vectors. No numerical solver or approximation is used.

There are 204 retained stars. Grouping by (length of xy component, total represented size of the shared graph), the counts are \(22,35,70,29,48\) respectively for \((3,6),(6,6),(3,7),(4,7),(7,7)\). There are 4,979 compatible ordered-by-index template pairs, 677,388 raw label maps with distinct terminals, 427,082 after ordering the unused slots. The nine quick counters give rejections for K too small, pair translates, edge rows, activity budget, edge sum budget, vertex b identity, impossible vertex range, vertex sum budget, then passes. Of these maps 19,416 pass. The six stage2 counters give rejections by subset interval, triple table, pair bounds, global budget, vertex activity, then passes. There are 6,628 passes.

At depths 0 through 4 there are respectively \(6628,106298,23734,675,108\) entries and \(6628,20404,1477,288,12\) passing prep4. The twelve terminal calls produce 144 parity-derived supports of an allowed size. None passes signed pair counts and the activity sum. Thus no derivative under the stated guard exists. The auxiliary stages are necessary tests only; no sufficiency of local compatibility is asserted.
