# Two exceptional signed pairs, no negative quartic

Use the local hypotheses in specialpair.md on thirteen labels: binary activity a and quartics q, integer T, \(c\in\{1,2\}\) and both signs \(b_e\in\{-1,2\}\) allowed on each of exactly two distinct exceptional pairs. All other b are binary. Such a bounded derivative is impossible. Run

~~~sh
node twopair.js > twopair.json
~~~

## Local graph constraints

Every triple still contains an ordinary pair, so T is always binary. Both exceptional pairs are active, since an inactive exceptional pair would need −1 or 2 edges in a simple even graph. Their positive completion graphs have size \(h=4+b_e\), hence three or six edges; each nonisolated vertex has degree two. Multiple components are allowed. Ordinary inactive pairs have no incident positive, and the independent-triple argument in free.md still shows that the nonneighbors of any vertex form a clique.

The two exceptional edges may be disjoint or share one endpoint. The vertex equation
\[
 \sum_{e\ni i}b_e=2L_i-12
\]
now allows a minimum degree of **five**: the right side is even and at least −2, with equality possible only at a common endpoint when both exceptional values are −1. The total activity 50 or 51 implies the minimum d is at most seven.

## Link catalog

A vertex of degree V has a triangle set on its V active neighbors with \(F=2V-4\) faces. If it has B exceptional partners, give them the first B labels and prescribe their degrees as the sorted list h. Use all six lists
\[
 (),\quad(3),\quad(6),\quad(3,3),\quad(3,6),\quad(6,6)
\]
at every V from five through twelve. The other vertices have degree 4 or 5 with
\[
 n_5=3F-\sum h-4(V-B),\quad n_4=V-B-n_5.
\]
The link search is that of specialpair.md, starting with all B distinguished labels present, allowing any old available or the first unused vertex to complete an odd edge. All used edges have final incidence two. A distinguished vertex with no remaining odd edge may remain unfinished, since a six-edge graph may contain two components. If no odd edges remain, any further face incident to the first unfinished marked vertex must contain it and either two new vertices, or the second unfinished marked vertex and one new vertex. The latter choice requires their common edge to be unused. This is because old ordinary vertices have already closed, and B is at most two. Try both legal forms. With no unfinished marked vertex, a further component can start with three new labels. Relabeling the unused ordinary vertices by first encounter covers every completion.

The shapeKey routine only merges leaves whose relabeled face sets and marked degree assignments agree exactly. Each ordering is obtained by seeding an ordered face, walking through the faces across their shared edges and explicitly numbering every encountered vertex, restarting on another face if needed. A key records the complete transformed face set and the sorted numbers \(16h_j+\mathrm{label}(j)\) for the marks. Because V is at most twelve, equal keys supply a concrete bijection preserving the faces and prescribed degrees, irrespective of whether all isomorphisms were found.

For the two-marked links the raw and retained leaf counts are:

|h|V5|V6|V7|V8|V9|V10|V11|V12|
|---|---:|---:|---:|---:|---:|---:|---:|---:|
|3,3|1/1|3/1|0|1/1|0|0|0|0|
|3,6|0|0|0|2/1|2/1|0|0|0|
|6,6|0|0|0|2/2|12/2|34/6|20/3|23/3|

## Neighbor alignment and simultaneous columns

Let i be a minimum-degree vertex, N its d active neighbors and U the remaining \(12-d\) labels. Use every retained root at \(5\le d\le7\). For a neighbor y enumerate its candidate links of degree at least d. If the root has r marks and y has s, there are at least \(r+s-[iy\text{ exceptional}]\) distinct exceptional edges, so this value may not exceed two. The image of i must be distinguished with the same h precisely when iy is exceptional. The remaining i-link is embedded by trying every permutation of its used cycle graph vertices, testing all its edges; all optional N labels are then included or omitted in every possible way.

A row records h and all its partner positions, using the common anonymous code for a partner in U. A pair signature for yz includes the marked degree if z is an exceptional partner, so both aligned rows agree on that information. Charge each exception once: those at i by the root count; those within N at their smaller endpoint; those from N to U at their N endpoint. Charge at most two, allowing hidden exceptions within U. Anonymizing a partner in U cannot lose a real solution, since the true columns still give a choice of common exterior labels. All other tuple and histogram tests are exactly those of specialpair.md: total activity, p bounds on \(N\cup\{i\}\), pairwise agreement of projections, individual one-exterior column bounds and simultaneous matching of all row codes. As before the nonneighbors U contribute a clique to the total activity.

|d|h at root|compatible tuples|after activity|after core bound|raw columns|bounded columns|full multisets|
|---:|---|---:|---:|---:|---:|---:|---:|
|6|ordinary|79052|1406|1379|9062|5644|0|
|7|ordinary|106332|1055|1050|5610|2550|0|
|7|3|5520|90|90|500|249|0|
|5|3,3|18|3|3|18|15|0|
|6|3,3|45|6|6|38|28|0|

No surviving simultaneous choice remains. Both overlap types and all signs are covered. This proof does not itself treat an additional exceptional singleton or any nonbinary q.
