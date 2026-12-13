# One double and ten units: initial incidence and connectedness

Use H9mark.md point guards. The ten unit negatives X and one negative double A have residual cost one, a single S, B or P. Every label has at least two negative incidences (δ=0 or 1 needs more than one residual half-unit). In particular all 14 labels appear in X. Write L,H,M,Q for points of unit degrees one, two on adjacent rows, two on nonadjacent rows and three respectively. Then
\[
 L\cup H\cup M\subseteq A,\quad L\cup H\subseteq D,\quad Q\subseteq A\cup D,
\]
where D denotes the sole residual support. This is immediate from the clean δ=3 unit and mixed-adjacent exclusions, and the impossibility of δ=2 with two units and at most one local residual. A point in L rules out D=S. If D=P, each v∈L satisfies
\[
 A\cap X_v=\{v\},\quad |P\cap A|=3,
\]
by the mixed guard H8332.md late step 2, where X_v is the sole incident unit.

## Connected X impossible

A connected growth order adds at most one new label per row. As every label occurs, each addition after the first introduces a fresh label. Draw a tree by joining each added row to an earlier adjacent one. Then all rows containing any fixed label form a connected subtree (induction). Each leaf has a private label, in L.

Every leaf whose neighbor has tree degree two gives a further label: take the label of that neighbor outside its next neighbor. Its subtree lies in the leaf and its neighbor. Hence either this label too is private (at the neighbor), or it belongs to H and occurs also at the leaf. All these further labels are distinct from the leaf-private ones and from one another for such leaves: the degree-two neighbors are distinct in a tree on ten vertices and the two-row terminal subtrees are disjoint.

If the tree has two leaves, it is a path and both leaves give a further label. If it has three leaves, its only branching vertex has degree three; at least one arm has length ≥2 and its leaf gives a further label. With four or more leaves the private labels alone suffice. Thus |L∪H|≥4, forcing D=P. But in this case no further label can be in H, since that would put two A labels in the leaf unit carrying its private label. This forces |L|≥4 despite |A∩P|=3. Contradiction.
