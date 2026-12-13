# Two negative units, three shared labels, one exceptional signed pair

Use the 13-label derivative conventions of spectral/overlap4deriv.md. Two distinct quartets \(Q=A+x,\ R=A+y\), \(|A|=3\), have coefficient −1; other q are binary. Exactly one pair e has \(b_e\in\{-1,2\}\), every other b is binary. The singleton \(c=k_o\) is 1 or 2; all activity variables a are binary. There are no further local departures. This is the case of actual intersection **four** of the two negative quintics. The inherited proof applies with the changes below. This document explains the algorithm for all modes. The separate result ledgers specify exactly which mode and magnitude runs have completed.

## The exceptional pair and all its possible orbits

The core uses bits 1,2,4 for A, 8 for x, 16 for y; the other eight labels form E. Every triple touching E contains an ordinary pair in no negative: it has two pairs through that exterior label and at most one is exceptional. Thus every such T is a bit. Every pair g in no negative has a simple even graph of completions by positive quartets. If ordinary, it has zero, four or five edges (when nonempty, a single cycle). If exceptional, its size \(4a_e+b_e\) cannot be −1 or 2, hence \(a_e=1\) and its size is three or six. The graph need not be a single cycle. The ordinary active-degree lower bound \(L_i\ge6\) still follows, since \(2L_i-12=\sum_{g\ni i}b_g\) is even and at least −1.

There are six orbits for the location of e. Their mode number is its core bit mask, except that one orbit has an extra mode:

* 0: e within E.
* 3: e within A.
* 9: e from x to the first label of A.
* 24,25: e=xy. Mode 24 has all \(T_{ixy}\le1\). Otherwise the graph at xy must have six edges and degree four at a unique label i. Indeed a simple even graph with at most six edges decomposes into edge-disjoint cycles, so a degree above two requires two triangles sharing exactly one vertex. The vertex must be in A. In mode 25 take it as the first label, and \(T_{ixy}=2\).
* 1: e from the first label of A to E.
* 8: e from x to E.

If e is not xy, the T on any triple ixy is binary by the ordinary graph at xy. In rootgen take a least signature only among permutations preserving the indicated pair type and, in mode 25, the distinguished first label. Thus among permutations of A, mode 3 fixes its third label, modes 1,9,25 fix its first label, and the others are unrestricted. Exchange x,y except in modes 8,9. There is no prelabeling of the affected exterior vertex or vertices of E.

## Wing catalogs

The single-negative links at x,y retain the fictitious triangle on A, signed correction −2, and the face count \(2L-2\). For an ordinary partner in A the possible unsigned degrees are 3 (inactive), 6 or 7 (active). An exceptional partner in A has degree \(4a_e+b_e+2\). Degree one would give a one-edge even graph; this leaves 4 (inactive), 5 or 8 (active). Thus inactivity of a true marked vertex is still degree at most four. Use these degrees for the link at x in mode 9. Assign the partner to abstract slot 2 and restore its place as the first label in the ordered core; sort and restore the two other degrees.

If the partner is outside A but in the link, mark it additionally in abstract slot 3 with degree 3 or 6, active; do not include its degree in counting inactive vertices. In mode 8 this occurs at x only and the other wing y can occupy any other exterior slot, including one of the omitted isolates. In modes 24 and 25 the two links each take the other wing in this extra marked slot. All other wing links are ordinary. All six orders of the true marks are allowed unless constrained as described above or by the next paragraph.

In pair1 the incidence cap of two on edges involving a vertex outside A remains valid except for mode 25 and the edge between the extra partner and the first label of A. In that mode take the first label in abstract slot 2, sort only the other two degrees, use signed partner degree six (no fictitious shift there), and require incidence four on abstract edge mask 12. The corresponding presence bit of the special code counts as two, not one, in rootgen. Activity and membership in an ordinary positive face still use their original binary meanings.

The special vertex in abstract slot 3 is not subjected to any single-cycle closure cut. The DFS uses only the marked degree quota and parity bounds there, even if all its current edges are closed. With no odd edge, a remaining face at an unfinished mark can use two other marked vertices (including when all labels have been introduced), another mark plus a new label, or two new labels. If no mark is unfinished, further components start on three new labels. Ordinary labels enter in order of first use as in the original proof. This includes disconnected three-cycles in the degree-six case. The link derivative is tested with the same signed correction. All orientation ties and positions of the opposite wing are restored in xstars.

## Core projection and reconstruction

For a core pair g let \(\ell_g,u_g\) be 0,1 if ordinary, and −1,2 if exceptional. At rootgen and pre the allowed interval for the exterior T sum is now \([K_g+\ell_g,K_g+u_g]\), using K from the original proof. All incidence and bit-capacity tests use those ends. Likewise, in the three shared links quick and mult use \([W_j+\ell_{ij}, W_j+u_{ij}]\). At full multiset depth the remaining upper allowance before adding \(b_{ij}\) is exactly \(-b_{ij}\), so for an exceptional core pair it must be 1 or −2. The test for a remaining incident exterior b sum is unchanged except for a shared mark affected by mode 1, where the interval is widened to \([-1, \#\text{active exterior}+1]\).

Each column still consists of the five activities, ten T bits w and ten positive bits s, with the original p checks. For an exceptional pair from a core vertex i to the exterior, the geometric test using an induced subgraph of a 4/5-cycle need not hold. In modes 1 or 8 omit this test for **every** column at that core index i. All T bits through an exterior label remain binary, and any positive w requires activity of both endpoints against that label; this remains true even for an exceptional endpoint. A distinguished shared link in mult may provisionally use the ordinary extension degree interval [3,6] instead of [4,5] for any active exterior vertex.

When reconstructing a single link at a core label i by local, set exc if it has a unique exceptional exterior partner. The projection does not specify which partner. In this case the initial graph degrees \(2w_j-\sum s_{jk}\) and the required number of exterior triangles are unchanged, as are the incidence caps of two on exterior edges. Among active exterior vertices exactly one must finish at degree three or six and all others at four or five. A current degree six consumes the exception, and the sum of positive deficits below four is at most three times the remaining face count plus one. At a leaf this deficit sum plus the number at degree six must be one. An inactive label is never used. The cache key includes the exc flag.

If no edge is open, ordinary vertices already used cannot gain faces: the current link there is an even subgraph of its unique cycle. The exceptional vertex can gain faces if it is currently unused or at degree three (a second disjoint triangle). Therefore if more faces are needed, there must be a fresh active vertex, since there is only one exception and each further face uses three distinct vertices. Start at any fresh active vertex; allow the other two to be either fresh active or currently degree three. This is the expanded restart rule in local. All choices of sorted-position partners and all ties are retained by the exhaustive labeled graph and triple reconstruction, not by assuming a unique partner from a histogram.

## Exterior residual

The positive and activity budgets use the same \(c\in\{1,2\}\) as usual. Mode 0 permits up to six positives at an exterior pair, and requires exactly one degree three or six, with all other exterior pair counts in \(\{0,4,5\}\). Other modes keep the original exterior cap. The bound on exterior T is unchanged. After completing the ordinary exterior quartets, reconstruct every signed pair count d independently. In the union of allowed ordinary and exceptional values
\[
 d\in\{-1,0,1,2,3,4,5,6\}
\]
one has \(a=[d\ge3]\), \(b=d-4a\). Require exactly one b outside 0,1, its value −1 or 2 and the prescribed core bit mask. Check every input by the full subset transform and by summing the Walsh expansion with these signed b, requiring entrywise equality. Any bounded survivor throws.
