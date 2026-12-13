# Ten units, disconnected J and d≥9: individual components

Use the definitions and local guards of d9conn.md and u10-low2.md. Here J is disconnected and \(d\ge9\). For a J component C, size k, let \(d_C\) be the minimum repair cost of its own bad quartets; put \(d_*=\sum d_C\). A bad quartet is necessarily assigned within one such component. The matching and deficiency argument of d9conn.md §1 applies within each component, giving \(d_C\le k\). In particular the exclusion of three count-four quartets containing the same H-triple there was a global argument using \(d\ge9\), not connectedness. Thus \(9\le d\le d_*\le10\). Every component is tight (\(d_C=k\)) or near (\(d_C=k-1\)); there is at most one near component.

## A nine-support component

Such a component must be tight, and the tenth negative support B is isolated. The union of the nine supports must have size at least nine. Otherwise there are at least six labels off that union, of which \(u\le2\) are unsupported and all others have negative degree one from B. If \(u=2\), at least four degree-one labels violate \(w\le6\) in u10-low2.md. If \(u=1\), B consists of five degree-one labels and there is one unsupported label x. Use the following two local guards at a degree-one label with ordinary singleton: two doubled positives as the sole departures are impossible by literature/positive/twoD.md, and one doubled positive plus one cost-one cubic as the sole departures are impossible by alternative/posDB.md. The latter also allows arbitrary singleton.

As proved in u10-low2.md, a remaining positive cost \(R_5\) can only be 0,1 or 3 when \(u=1\).

* At \(R_5=0\) the six labels require \(3+5\cdot2=13\) incidences, above 12.
* At \(R_5=1\) label x needs all three nonpositive units, so no label of B has a singleton departure. Each such label needs at least two cubic incidence units, since a singleton doubled positive alone is insufficient and it cannot be accompanied only by a cost-one cubic. At most six cubic incidence units are available outside x.
* At \(R_5=3\) the departures are three doubled positives and one cost-one cubic, all through x. Each of the five other labels needs at least three units by the two local guards, exceeding \(3\cdot4+2=14\) available outside x.

Thus the claimed lower bound on the union holds. The case \(u=0\) clearly cannot leave six labels off that union since B has size five. The verification below eliminates every tight nine-support component with union size at least nine.

## General component census

For \(k\le8\), tight components are full petal cycles as in structural/z1-four.md §1, and in this setting have length at most six by the pair bound. After the preceding nine-support branch, a size-eight component is impossible as well: it must be near, leaving only two supports to form one or more tight components, each of size at least three. Thus a near component in the remaining branches has size 1 through 7.

The verifier d9pieces.js does two jobs. It excludes tight size nine under the union bound, and gives local boards for all near sizes through seven. Run eval(source)() or call require('./d9pieces.js')() and compare d9pieces.json. Its function verify.near(), accessible as eval(source).near(), returns the actual local boards used downstream. Their representation is one object per support family, with A its negative masks and hits listing triples [K,Q,H] where K is total local demand, Q the list of all its bad quartets, H the list of their H-triples. On a listed bad quartet **all** its H-triples are fixed, so its demand is determined. No unspecified H-triple is asserted absent outside those bad quartets.

For a component of cost at least \(k-1\), use the selected assignment graph X of d9conn.md §1 on that component alone. The supports in X need not form a connected graph, but each selected piece contributes its size or one less; only one piece may have the lower value. For a tight component all pieces contribute full size. Here the bound \(e\le k+3\) and the connected-ten union cut of d9conn.md do **not** apply. Instead:

1. Enumerate connected pieces with all possible edge counts and no lower union cut, using supportGraphs, Ypart and Yembed as justified in literature/unit9/xconn.md §3. Retain degree sequences in 1 through 4 with at most two ones, all odd blocks and the required contribution. The isolated piece is supplied separately. The code is \(10r+v\) for a piece on r supports of contribution v. Tight size nine only needs pieces of sizes 3 through 6 or 9: if an X-piece of size at least seven is proper within that component there are at most two supports left, insufficient for any tight piece. This last size argument uses the elementary fact that a tight piece requires at least three vertices, not the full-cycle theorem.
2. joinAll generates nonincreasing lists of piece codes of the prescribed total size and total deficit at most one, restricted to tight codes for the size-nine test. Start with the largest piece; try every order of the others, counting a repeated type once when choosing the next type, and all ordered choices of actual members of each type. Each next piece must have a four-overlap with some previous support, possible in an ordering because the actual component is connected. Use the transposition-class overlay of literature/unit9/xjoin.md, and deduplicate only by quick, the exact incidence-column multiset up to a fixed row ordering. Distinct codes or assignments are no longer needed after a support family has been assembled.
3. The same board verifier detailed in d8disc.md considers every possible local bad-quartet set and status, respecting all forced H-triples, local quartet ceilings (only where the quartet belongs to a support of this component), the pair bound six and \(h(A)\le7\). The repair threshold and task threshold are both the target cost. For size nine any hit would trigger an exception. For the near test the exact hit recursion at \(k-1\) distinguishes that cost from larger costs. The returned rows record precisely the former within the relaxation. The size-one instance has no demands and the empty repair.

The nine-support census tries X partitions 9, 6+3, 5+4, 3+3+3. After the union and incidence-column filters, fresh boards by partition are 5,402,284,1625. There are 1,094,251 visits and no leaf reaching cost nine. For k=1 through 7 the numbers of retained near support rows are 1,1,2,5,21,56,120; the corresponding local bad-quartet assignments number 1,4,4,29,173,316,153. Some rows may be equivalent by more general permutations, which is harmless.

## Remaining partition list

Only the following remain, using 0 for no near component, otherwise listing its size first, then lengths of full cycles:

* \(0;4,6\), \(0;5,5\), \(0;3,3,4\).
* \(1;3,6\), \(1;4,5\), \(1;3,3,3\), \(2;3,5\), \(2;4,4\).
* \(3;3,4\), \(4;3,3\), \(4;6\), \(5;5\), \(6;4\), \(7;3\).

The first group has \(d_*=10\), not necessarily d=10. In every other case \(d=d_*=9\). The component census by itself does not exclude these remaining partitions.