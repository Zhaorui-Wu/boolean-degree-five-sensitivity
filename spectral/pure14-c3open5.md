# Core degree five with a single extra row on each side

## Scope

Let \(o\) be a label in the normalized all-pairs-true Boolean problem, and write \(p=\Delta_o f\). Use the ordinary local identities in pure14-c3one5.md, i.e.
\[
 p=1-\sum_i x_i+\sum_{ij} a_{ij}x_i x_j-\sum_{ijk}T_{ijk}x_i x_j x_k+\sum_D q_D x_D,\qquad
 2T_t=\sum_{D\supset t}q_D,\qquad
 4a_e+\beta_e=\sum_{D\supset e}q_D,
\]
with a,β binary, \(a_e=f(o+e)\), \(T_t\) integral, q a signed unit or zero, and p ternary. For \(L_i=\sum_{e\ni i}a_e\) assume \(\sum_{D\ni i}q_D=2L_i-4\) and \(\sum_{e\ni i}\beta_e=2L_i-12\). Also \(\sum a=49+\kappa,\ \sum q=36+\kappa,\ \kappa\in\{1,2\}\). These are all local conditions at o. In particular the result is unaffected by a negative double missing o.

Fix two derivative labels b,c and a three-set of petals P outside them. Require
\[
 a_{bc}=1,\qquad a_{bi}=a_{ci}=0,\qquad T_{bci}=-1\quad(i\in P).
\]
Suppose the **only** derivative negatives are the three quartets \(bcij\), \(ij\subset P\), and the two quartets \(b+U,c+V\). U,V are triples on the eleven labels outside b,c, each meeting P in at most one point. U and V need not be distinct. This note excludes exactly that case. It imposes **no lightness assumption** on bc or any other pair. To apply to a full-price isolated ambient unit triangle of core obc, the missing-face and sign assumptions yield the displayed guards, and the petal intersections are automatic by isolation.

## The eleven graph classes

Let \(G_{ij}=q_{bcij}\), \(v_i=T_{bci}\), and \(\beta=\beta_{bc}\). Signed G-degrees are \(2v_i\). The only negative edges are the P triangle; the prescribed degree −2 forbids all other edges at its labels. On the remaining eight O labels G is a simple positive graph with \(7+\beta\) edges. Its degrees are 0,2 or 4 by parity and \(v_i\le2\), the latter also following from ternarity at bci. Every vertex of degree four lies in U. Indeed otherwise the graph of signed completions of bi on pairs of other labels has no negative edge, and at most five edges by \(4a_{bi}+\beta_{bi}\). All degrees are even by the triple identity. It cannot have a vertex of degree four, as it would need a further two or more edges to repair the four neighbors' parities. Likewise these degree-four vertices lie in V.

Write X for the set of O vertices of degree four, Z for degree zero. Thus \(x=|X|\le3\) and \(|Z|=1+x-\beta\). Order O by degree. For each of the eight choices of \(\beta,x\), graphs enumerates every edge subset with these degrees. At the least vertex having remaining demand it chooses exactly the still-required higher neighbors in increasing order, decrementing both endpoint demands. Each signed graph encodes its O edges by a 28-bit integer. The routine act tries all permutations preserving the prescribed degree classes, marking all images of a retained graph and storing every automorphism. Equivalence here is exact equality of adjacency under a recorded permutation, not a vertex invariant alone. Include all six permutations of P independently. This gives 11 graph representatives.

## Single stars and their simultaneous placement

For each G, the single-star enumeration of pure14-c3one5.md now applies to **both** b and c. For clarity the adjusted parameters for b are as follows.

* \(A_b=\{i\in O:a_{bi}=1\}\), with \(L_b=1+|A_b|\ge6\). Every i of positive G-degree outside U must be active since its pair total is at least two. Degree four forces activity even on U, since at worst one unit can be subtracted. Therefore enumerate the inactive subset of \(((U\cap O)\cup Z)\setminus X\).
* The signed triangles away from c comprise the unique negative U and exactly \(2L_b-7-\beta\) positives. This follows by subtracting the full G weight \(4+\beta\) from \(2L_b-4\) and allowing for the one negative. The positive degree at i is \(4[i\in A_b]-2v_i+[i\in U]+\beta_{bi}\).
* Require the pair totals inclusive of G and U even, at most \(2([i\in A_b]+[j\in A_b])\). Solve the triangle choices by the open-pair branch rule and degree bounds in pure14-c3one5.md, including the strengthening from pure14-c3double5.md: if a vertex has no open pair, a nonempty remaining link there is even and needs at least three edges. Require \(|\Delta_b p|\le2\) on all \(2^{12}\) inputs.
* The single-star search first restricts U to a minimum under the full group at G. It then restores every orientation of every solution by that same group, exact-uniquing records consisting of U, activity mask and sorted positive list. There is no lost tie.

For each G, pairsOf labels these records by their orbit representatives in the full group. Since b and c may be interchanged, take the first record in the orbit having the earlier representative, and use the group to place that record at its representative. Among second records of no earlier orbit, quotient only by the stabilizer of the **placed first record**. These include repeated records. The image routine throws if any complete image were missing, and no later tie is discarded.

## Joint tests

Compute \(F_b,F_c,D\) as in pure14-c3one5.md, with the current \(v_i\) and G. The cube table projects the differences in the two pairs ob and oc and all of obc. At a two-label input e the table pro2 also stores as a two-bit mask which values of \(f(o+e)=a_e\) are possible, with \(f(e)=1\). At a singleton the empty and three singleton extensions are known true. Test all 2048 translations.

Before that complete test the routine early uses the singleton and pair masks to reduce the workload. At a pair e outside b,c, let n be its known signed sum from the two placed records plus G. Let \(2s\) count the triples extending e by another outside label whose current signed incidence is odd. These are precisely the XOR of the two sets of third labels in the triangle lists, including their negative triangles. The rest of this pair link is positive, so it needs at least s edges to repair parity. Hence \(n+s\le5\); if \(n+s>1\), activity is mandatory. If \(s=0,n=3\), an additional nonempty even graph is needed but has at least three edges, also impossible. Check the possible number of activities against \(48+\kappa-|A_b|-|A_c|\), admitting both singleton values.

For surviving placements, apply the translated-interval peeling and positive parity tail of pure14-c3one5.md with no remaining negative. In go the ordinary labels available for removal are exactly outside \(P\cup U\cup V\), since every negative is known. For each i the initial signed contribution from G is \(2v_i=2-2D(\{i\})\). Put \(f_*=|A_b|+|A_c|\). The remaining activity and positive quartet counts are
\[
 48+\kappa-f_*,\qquad 44+\beta+\kappa-2f_*.
\]
In fact the known signed quartets through b or c have total \((2L_b-4)+(2L_c-4)-(4+\beta)=2f_*-8-\beta\). The code recovers \(\beta\) by summing G and subtracting four. The positive-tail branch checks integer capacities, triple parity and translated intervals; if the recursion guard were ever reached the program would throw.

## Exact coverage

Run node pure14-c3open5.js or eval(source)() for all G, or pass the G index as the first argument, followed optionally by a half-open interval of first-record indices. The stand-alone outputs for G indices 0 through 10 appear in pure14-c3open5-0.json through pure14-c3open5-10.json. Each was run on the full first-record range. The aggregate pure14-c3open5.json contains tabs (the entries below), sums (excluding the leftmost G index), and tails (G, first-record index, positive tail starts and nodes for the nonempty tail batches).

    G labeled first raw early match calls tries pass tail nodes leaves hits
    0 2361 47 17954 1860 1397 40438 591472 37644 18 674 0 0
    1 1680 49 23796 2263 1705 29654 249618 26244 2 12 0 0
    2 654 54 9022 1087 914 63690 277574 61862 0 0 0 0
    3 426 14 704 193 128 81306 289436 81050 12 12 0 0
    4 0 0 0 0 0 0 0 0 0 0 0 0
    5 448 4 1000 45 45 536 7796 446 2 2 0 0
    6 112 8 447 29 29 688 5738 630 0 0 0 0
    7 140 28 1224 135 126 2948 23278 2696 0 0 0 0
    8 136 14 665 79 79 1412 14286 1254 0 0 0 0
    9 106 12 326 97 87 2184 12062 2010 0 0 0 0
    10 0 0 0 0 0 0 0 0 0 0 0 0
    Σ 6063 230 55138 5788 4510 222856 1471260 213836 34 700 0 0

Here raw counts pairs after symmetry, early after pair activity bounds, match after all cubes. Calls count go invocations, tries all offered ordinary links, pass those followed to the next translated interval. No branch meets the recursion guard or reaches a feasible tail leaf. Author wall time for the eleven separate calls was about 793s, including overhead for printing and saving interim output. The most substantial final tail tests are: G0/index 1 (6 tails, 376 nodes); G0/index 5 (10 tails, 274 nodes); G0/index 26 (2 tails, 24 nodes); G1/index 3 (2 tails, 12 nodes); G3/index 4 (12 tails, 12 nodes); G5/index 3 (2 tails, 2 nodes).
