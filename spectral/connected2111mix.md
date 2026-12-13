# Mixed supplement for connected Venn type 2111

Under the same 13-variable derivative conditions as connected2111.md, consider three negative quartets, with magnitude multiset **112 or 122**. Their pair intersections are all three and the triple intersection two. The previous all-unit checker and its geometric proof are in connected2111.md. Here we give the precise changes; no ordinary single-negative catalog is used.

The three masks 15,23,27 are transitive under permutations of the three noncentral labels. Put the unique differently weighted negative on 15; the other two have equal weights. The label group used to take representatives of the marked q, activity and T records must now stabilize mask 15. This leaves exactly four permutations: interchange 0,1 or interchange 2,3 independently, fixing label 4. The canonicalization checks that size. The local histogram existence cache may still rename the other four local labels arbitrarily, since its parameters are already the complete local projections and signed quota and its graph subproblem mentions no further weights.

With magnitudes \(m_D\) and \(M=\sum m_D\), the marked reconstruction always uses actual signed \(q_D=-m_D\) in the internal polynomial, \(C_t=2T_t-\sum q_D\), and the vertex quota
\[
 n_i=2L_i-4-\sum_{D\subset B,D\ni i}q_D-\sum_{v,j\in B-i}w_{ij}(v).
\]
All marked T integers consistent with the bounded three-label values are tried; in particular negative T are not discarded. For \(N_j\) the positive counts meeting the marked five labels in j labels, the aggregate identities become
\[
 N_2=\sum_{e\subset B}(4a_e+b_e)+6M-6N_4-3N_3,\qquad
 N_1=2(2A_B+A_M)-20+4M-4N_4-3N_3-2N_2,
\]
\[
 N_0=36+k+M-\sum_{j>0}N_j.
\]
Every negative is already in the marked core; thus the eight exterior labels still have only clean pairs with all labels, and their column and triangle graph rules are unchanged. The DFS over remaining positive quartets is unchanged. It throws rather than asserting exclusion if a candidate reaches final triple parity, or if either search guard is exceeded.

Run node connected2111mix.js for both counts of doubles, or append 1 or 2 as an argument selecting the corresponding count. The two-element receipt is connected2111mix.json.

**Ledger.** For magnitudes (2,1,1) the 1,472 canonical marked profiles give 83 after the joint link projections, 1,085 column multisets, 369 passing total counts and 56 passing graph arc consistency. Of 2,734 simultaneous graph choices, 1,517 pass the exterior triple maximum test, 45 allow parity repair by count and three pass the two-column and activity tests. The maximum tail is four quartets; 45 terminal visits all fail parity. Largest mult and covers searches: 50,888 and 2,664.

For (1,2,2) the 2,533 canonical marked profiles give 84 after the joint link projections, 623 column multisets, 145 passing counts and 23 passing graph arc consistency. All 54 simultaneous graph choices pass triple maxima, 20 allow parity repair by count and zero pass the two-column test. Largest mult and covers searches: 122,873 and 2,338. Neither case reaches either budget; both are excluded under the stated normalization.
