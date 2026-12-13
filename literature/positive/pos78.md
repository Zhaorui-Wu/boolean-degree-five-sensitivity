# A doubled positive quartic covered by two unit negatives, union size seven or eight

## Claim and exact scope

On thirteen labels use the local identities of disjoint/dual0.md:
\[
 p(Y)=1-|Y|+\sum_{e\subseteq Y}a_e-\sum_{t\subseteq Y}T_t+\sum_{H\subseteq Y}q_H,\quad |p|\le1,
\]
where a,b are binary on pairs, T integral on triples, q on quartets, and
\[
 \sum_{H\supset t}q_H=2T_t,\quad
 \sum_{H\supset e}q_H=4a_e+b_e,\quad
 \sum_{H\ni i}q_H=2L_i-4,\quad
 L_i=\sum_{e\ni i}a_e,\quad
 \sum_e a_e=49+c,\quad c\in\{1,2\}.
\]
These give \(L_i\ge6\) by summing through incident pairs, and \(\sum_Hq_H=36+c\) by summing through vertices.

Assume \(q_U=q_V=-1,\ q_D=2\) for three distinct quartets, other q binary, \(D\subset U\cup V\), and \(|U\cup V|=7\) or 8. Then no such p exists. In an application to an incident doubled-positive quintic, the separate private-tip lemma supplies the containment assumption; it is not silently inferred by this checker. It does not cover further local coefficient departures or higher negative magnitudes.

Run the independent executable:

~~~sh
node pos78.js > pos78.json
~~~

## Geometries

Use D as labels 0,1,2,3. A private D-label belongs to only one negative. Put \(a=|D\cap(U\setminus V)|,\ b=|D\cap(V\setminus U)|\), using a,b without subscripts for these counts only. Neither can be zero since otherwise D equals one of the negatives. There are at most one common label and four D-labels, so, after naming the sides of equal magnitude, the ordered types are
\[
 (a,b)=(1,3),(2,2),(1,2).
\]
Give U-private labels positions \(0,\ldots,a-1\), V-private labels the next b positions. In the last case only, label 3 is shared; call it x. When all four labels are private, the two negative supports outside D can have zero or one label in common, and both possibilities are permitted. With x inside D the exterior parts must be disjoint. These cases cover all placements without assuming that the actual function has an automorphism exchanging the negatives.

## Link catalogs at private D-labels

For each private label i, the link \(\Delta_i p\) contains one negative triangle S, from its own negative, and one doubled positive triangle B from D. Write \(r=|S\cap B|\). The link generator positiveLink is the one-negative/doubled-positive construction. Its triangle family consists of the ordinary positive triangles together with a fictitious S, **omitting B**. Its signed coefficients are restored by subtracting two copies of S and adding two of B.

Its vertex j has degree
\[
 d_j=4a_{ij}+b_{ij}+2[j\in S]-2[j\in B].
\]
Every edge incidence in the family is even; therefore at every vertex the graph of triangles through it is simple even. Size one or two is impossible. The alternatives for marks are 3,6,7 on \(S\setminus B\); 4,5 on \(S\cap B\) since the fictitious face precludes zero; and 3 on \(B\setminus S\). Every used unmarked vertex has degree four or five, and conversely such vertices are exactly the active unmarked labels. The number of faces is \(2L_i-4\), since the two corrections cancel. The number of degree-five unmarked vertices follows by subtracting the marked degrees and four per unmarked vertex from three times the face count.

The code fixes S at local labels 0,1,2 with the r shared vertices first, and \(B\setminus S\) at the next \(3-r\) labels. Degrees sort only within the two interchangeable sections of S. It starts with the fictitious face and completes an odd edge by any old vertex still eligible or the first unused unmarked vertex. Edge incidences are at most the smaller endpoint degree rounded down to an even number. A vertex of degree at most five has a graph with at most five edges, hence no vertex in that graph can have degree four: a simple even graph with such a vertex needs at least six edges. Thus every edge touching that mark is used at most twice. The search charges half the number of odd incident edges to the missing degree and a third of the total degree deficit to the remaining faces. When a vertex has all used edges even, a nonempty further addition at it requires at least three new faces, since the new graph must itself be simple even. This justifies both closure tests and the all-even restart. Every already introduced unmarked vertex is then complete. If a mark is unfinished, choose one further face on it with any permissible old or new vertices in first-use order. Otherwise start another component on three fresh labels if necessary. Check \(|\Delta_i p|\le2\) on all subsets of used labels with the signed corrections restored. No connectivity hypothesis is made. Raw bounded counts are 138, 145, 11 for r=0,1,2.

## Joining projections

Let C be the private D-labels; the shared x, if present, is not an anchor. For each anchor i, project each link under every bijection of its shared S,B labels to their specified D positions and of its other B labels to the other D positions. The \(3-r\) labels of \(S\setminus B\) occupy initial anonymous exterior slots; arbitrary placements of the nine exterior labels will be recovered by matching the slots. The signed link gives all coefficients touching i. Record:
* on D the pair codes \(2a_e+b_e\), triples T and \(q_D=2\) incident to i;
* for every exterior y, its membership in i's negative, the code \(2a_{iy}+b_{iy}\), all \(T_{ijy}\) with \(j\in D\setminus i\), and all \(q_{ijky}\) with j,k in those remaining D-labels.

The second record is a multiset. Each code uses base eight with signed entries shifted by three. Pair codes are 0 through 3, these q lie in \(\{-1,0,1\}\), and each T is between zero and three by the one-negative link and the bound on its second derivative (in particular, \(-1+a_{ij}+a_{ik}-T_{ijk}\ge-2\)). No truncation or approximate hashing occurs. Keep every raw embedding under its projected key.

Require exact agreement of the shared pair information, including the projected multiset of \(T_{ijy},q_{ijky}\) and same-side membership when applicable. Choose one projected row for every anchor. Every pair and triple of D contains a private label, even in the shared-x case. Reconstruct p on D and require its bound. A candidate exterior column chooses one code in every row, enforcing common T and q as well as common membership for rows on the same side. Test p on every \(X+y,\ X\subseteq D\); when x is shared try either activity \(a_{xy}\), forcing activity if y is outside both negatives and some \(T_{ixy}\ne0\). Indeed then xy has a simple even completion graph of size zero, four or five.

Solve the simultaneous row counts by exhausting all multisets of nine such columns. At a step choose a still-required row code with the fewest compatible options, try each option in turn, and forbid earlier options in later siblings. A solution takes the branch of the first available option it contains, allowing repeated uses of that option; thus no feasible multiset is lost. Enforce at most one common exterior negative label, or none if x is shared.

Restore positive quartics touching i and at least two exterior labels from each raw embedding. Enumerate all permutations among tied row codes for slots appearing in these positive faces. Unused tied slots can be matched arbitrarily because they do not alter the faces. The own-negative membership bits already locate all negative faces, and the other positive coefficients were explicit in the columns. Match all shared positive faces of two anchored labels exactly; the bitsets of the 36 exterior pairs use exact integers below \(2^{36}\). At this stage every q meeting C is fixed, including the two negatives and doubled D, and every missing q lies entirely in \(W=C^c\) and is binary.

## Signed interval and integer checks

Write \(D_J\) for the sum of **known signed** quartics containing J, and s for their total. For pairs and triples touching C these are the complete signed sums, determining the corresponding a and T. Reject \(s>38\). Let \(A_0\) count the active pairs touching C. The remaining active count is \(50-A_0\) or \(51-A_0\), with only the latter allowed if \(s=38\). For an exterior pair e require \(D_e\le5\), and force activity if \(D_e>1\) or if e lies in neither negative and has a positive known completion. Here and below a pair in W cannot lie in D. Check the count bounds.

For \(X\subseteq C,\ Y\subseteq W\) the difference \(d_X(Y)=p(X+Y)-p(Y)\) is known. Transform the coefficients touching C by subset summation. Check the core and singleton slices and retain each possible activity \(a_e\) only if \(|-1+a_e+d_X(e)|\le1\) for every X. On each Y take the simultaneous interval
\[
 l_Y=-1-\min_X d_X(Y),\qquad h_Y=1-\max_X d_X(Y)
\]
and reject inverted intervals.

For surviving stars use integer variables a,T,q purely inside W. Start the activities at the masks just obtained; all missing q are binary. For triples t set \(T_t\ge\lceil D_t/2\rceil\). The upper bound is two by \(p(t)\ge-1\), or one if t contains a clean pair, meaning a pair in neither negative. In the latter case also require \(0\le T_t\le a_e\) for every such pair e. The clean-pair completion graph is empty or one cycle of size four or five. These conclusions do not require all pairs of W to be clean.

In the following rows all variable sums are restricted to W. Use the two activity totals above, \(37-s\le\sum q\le38-s\), and the exact difference \(\sum q-\sum a=38-s-(51-A_0)\). For each \(v\in W\), with z active neighbors in C, require
\[
 \sum_{H\ni v}q_H-2\sum_{e\ni v}a_e=2z-4-D_v,\qquad 6-z\le\sum_{e\ni v}a_e\le12-z.
\]
For each triple \(2T_t-\sum_{H\supset t}q_H=D_t\). For each pair e put \(Z_e=\sum_{i\in C}D_{e+i}/2\). The two expressions
\[
 D_e+\sum_{H\supset e}q_H,\qquad Z_e+\sum_{t\supset e}T_t
\]
are equal, and each is between \(4a_e\) and \(4a_e+1\). Their equality follows by summing the triple equations in the full derivative. Finally enforce \(l_Y\le p(Y)\le h_Y\) by its ordinary polynomial for every Y of size at least three.

For each two-sided integer row compute its minimum and maximum over the current intervals. Reject disjoint ranges. For a variable of either sign, subtract the other terms' minimum and maximum and divide, rounding inward to integers; intersect with its current interval. Revisit every affected row. This only removes impossible values. No branching or external solver is needed; any surviving fixed point would abort the verifier.

## Receipt

Type here is (a,b). The two column counts distinguish zero or one shared exterior label.

|type|compatible D tuples|columns 0/1|full lifts|signed budget|pair count screen|pair slices|all slices|after integer rows|
|---|---:|---:|---:|---:|---:|---:|---:|---:|
|1,3|588|0/78|792|432|0|0|0|0|
|2,2|90|0/0|0|0|0|0|0|0|
|1,2|838|5676/0|28286|27326|2121|156|148|0|

Of the last 148, twenty already have an inverted initial triple interval and 128 contradict an integer row during propagation. The counters are search records and need not be isomorphism-class counts. This proves the stated exclusion.
