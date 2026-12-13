# A full-price unit 4-cycle taxes its core at least 20 incidences

Assume the hypotheses of pure14-true.md, including the minimum negative incidence four on all fourteen labels. The monomial coefficients of f on sets of sizes 1 through 5 are respectively \(1,-1,f(U),-v_Q,q_S\). Write \(L_e=12-d_e\) for the number of true triples on a pair e. Then \(L_e\ge6\) and \(\sum_{S\supset e}q_S=2L_e-4\); the latter follows by summing the triple identities through e and dividing by three.

Suppose a true triple T together with four distinct petals \(P=(0,1,2,3)\) gives the following configuration:

* The four supports \(T+p+p'\) on consecutive pairs of P, cyclically, are negative and form an isolated component of the negative supports joined on intersection size four.
* Each \(T+p\) contains the three false triples \(e+p\), for \(e\in {T\choose2}\).

These are the full-price unit 4-cycles in the separate Johnson classification. We claim that at least one of the three pairs e has **two or more** negative supports meeting T exactly in e. In fact all three have at least one. Thus with \(4+n\) negatives through T the total of the three label incidences on T is at least
\[
3(4+n)+8\ge20.
\]
In particular two such cycles cannot have disjoint cores: the other eight labels would then require at least 32 additional incidences beyond 40, versus only 70 available.

## The graph through T

On the eleven labels outside T consider \(G_{ij}=q_{T+i+j}\), and put \(v_i=v_{T+i}\). Its signed degree at i is \(2v_i\). Each petal has \(v_p\le-1\), yet exactly two negative incidences by isolation. Hence \(v_p=-1\) and there are no other edges there. On the remaining seven labels O the graph has total weight \(8+b_T\), so \(\sum_{x\in O}v_x=8+b_T\) and \(X=\{x\in O:v_x=2\}\) is nonempty.

By the upper-degree argument in pure14-true.md each x in X must occur with every pair e of T in some negative support not containing the third label of T. There are therefore at least three negatives meeting T exactly twice. Since \(3(4+n)+6\le70-4\cdot11=26\), we need only \(0\le n\le2\). On O this yields \(-1\le v_x\le2\).

Suppose toward contradiction that each e has exactly one such support, say \(e\cup U_e\). Then \(X\subset U_e\), so \(|X|\le3\). Also \(U_e\) contains no two consecutive petals, by isolation.

## Exhaustive single-pair links

The accompanying standalone pure14-four.js is a finite enumeration. For a fixed pair write \(r=T-e,\ U=U_e,\ a_i=f(e+i)\) for the eleven labels outside T, with \(a_r=1\).

1. In signedO the 21 edges on O are ordered by two-bit mask. The first 15 avoid label 6; assign these arbitrarily and force the last six by parity at labels 0 through 5. Parity at label 6 follows. The total number of edges is \(8+2n+b_T\); set \(k=2n+b_T\) and choose all n negative edges. Require the degree bounds and \(|X|\le3\). Order labels by nondecreasing tag \(10v_x+\#\{\text{negative neighbors at }x\}\). CanonicalO (spelled canonicalO in source) tries all permutations tying these tags and keeps a least signed edge word, recording **all** automorphisms for each retained graph.
2. In pivotO choose \(U\cap O\supseteq X\) up to this automorphism group. Under the dihedral group on P the remaining part is empty, a singleton or an opposite pair. The bit layout is P low four bits, O the next seven. Try all activity masks with zero on P, one on X and at least five ones on O since \(L_e=1+\sum a_i\ge6\) (sum over P and O). For \(i\in O-U\) with \(v_i\ge1\), require \(a_i=1\): in the graph at \(e+i\) the signed weight at r is \(2v_i\), while no negative edge avoids r. Thus the total \(4a_i+b_{e+i}\) is at least two.
3. For fixed data the remaining link through e consists of positive triangles W on the eleven labels, excluding U. The triangles containing r are already known from G (weight \(4+b_T\)); U has sign −1. Thus the exact size and degree bounds are
\[
 |W|=2L_e-7-b_T,\qquad
 \deg_W(i)=4a_i-2v_i+[i\in U]+b_{e+i}.
\]
Here the b term is 0 or 1. For each pair ij of the eleven labels the signed degree
\[
 d_{ij}=G_{ij}-[ij\subset U]+\#\{W\ni ij\}=2v_{e+i+j}
\]
is even and at most \(2(a_i+a_j)\) since \(h(e+i+j)\ge2-a_i-a_j\).
4. In test4 choose an open (odd-degree) pair whenever there is one, and branch over **every** unused allowed triangle on it. Upper bounds are monotone as triangles are inserted. With m triangles left there are at most 3m open pairs, and a vertex seeing j open pairs needs at least \(\lfloor j/2\rfloor\) more triangles (the weaker floor suffices). At each vertex also impose its degree lower deficit, and require the sum of lower and upper deficits to bracket 3m. When no pair is open, any nonempty remaining simple triangle family with even edge incidence has at least four triangles: each edge of one triangle needs a distinct further triangle. Branch through one vertex with a remaining requirement, or over all triangles if none. The DFS guard throws rather than silently truncating. At leaves compute the entire 12-variable second difference via subset sums, including r as bit 2048:
\[
 \Delta_e f=-1+\sum_i f(e+i)y_i-\sum_{ij}v_{e+i+j}y_i y_j
 +\sum_{ijk}q_{e+i+j+k}y_i y_j y_k.
\]
Discard if its absolute value exceeds two anywhere. Duplicate paths are harmless.

## Joining the three pairs

For each fixed G, join4 restores **all** oriented links by applying its O automorphisms and all eight dihedral symmetries of P to every surviving row. Only identical labeled rows \((U,a,\operatorname{sort}(W))\) are merged. This reversal of the separate single-pair quotients is necessary before comparing the three pairs.

For any \(Y\subseteq P\cup O\), set \(F_e(Y)=\Delta_e f(Y)\), with r absent, and
\[
 D(Y)=\Delta_T f(Y)=1-\sum_{i\in Y}v_i+\sum_{ij\subseteq Y}G_{ij}.
\]
The four values \(F_{12},F_{13},F_{23},D\) must occur as the three second differences at the empty vertex and third difference of a Boolean 3-cube on T with Y fixed. Tabulate all 256 cubes, as well as their projection omitting one second difference. The integer key \(x+5y+25z+125b+562\) for the four differences is injective, ranging from 0 to 1124: the first three lie between −2 and 2, the last between −4 and 4. First retain all pairs passing this projection at every one of the 2048 subsets. Then try all mutually compatible triples, requiring the full table at every subset. Nondecreasing row indices with repetition suffice by permutations of T, which act as all permutations of its three pairs. A true simultaneous solution cannot be lost.

## Exact ledger

Run `node pure14-four.js` and compare parsed output to pure14-four.json. Rows k=0 through 5 correspond to \((n,b_T)=(0,0),(0,1),(1,0),(1,1),(2,0),(2,1)\). Columns: signed O after tag order, canonical O, U slots, activity sets, DFS starts, DFS calls, leaves, range passes, distinct oriented rows, compatible pairs, compatible triples.

```
0 283 4 26 80 80 9662 27 24 56 596 0
1 176 5 14 24 24 1956 3 3 3 2 0
2 228 22 149 482 479 53166 194 157 190 1561 0
3 190 20 55 100 100 7267 15 15 28 12 0
4 845 86 482 1582 1560 134573 241 203 243 962 0
5 888 62 150 277 277 16247 31 24 24 24 0
```

The 10⁸ DFS guard per k is never approached. All 3,157 projected pairs lead to zero compatible triples. The exhausted case is exactly one additional negative per pair, not every full-price 4-cycle.
