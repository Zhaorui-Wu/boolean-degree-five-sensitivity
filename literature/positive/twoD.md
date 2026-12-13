# A single negative unit and two doubled positives

## Local result

In a 13-label derivative \(p\) use
\[
 p(S)=1-|S|+\sum_{e\subset S}a_e-\sum_{t\subset S}T_t+\sum_{H\subset S}q_H,\qquad |p(S)|\le1
\]
with \(a_e,b_e\in\{0,1\}\), \(2T_t=\sum_{H\supset t}q_H\) even,
\(\sum_{H\supset e}q_H=4a_e+b_e\), and
\(\sum_{H\ni u}q_H=2L_u-4\), where \(L_u=\sum_{e\ni u}a_e\). Summing incident pair equations gives \(\sum_{e\ni u}b_e=2L_u-12\), so \(L_u\ge6\).

Suppose \(q_Q=-1,\ q_D=q_E=2\), the three quartets distinct, with all other q binary. **Impossible.** The singleton total is unused. This does not claim magnitude two for the negative, nor handle further departures of b or q.

## A triangle complex at a label outside Q

Take \(u\in(D\cup E)\setminus Q\), and write \(k\) for the number of doubled positives containing u. On the other 12 labels take only the ordinary positive triangles \(H-u\) for \(u\in H,\ q_H=1\); omit the doubled ones. This is a simple triangle family with even edge incidences: the full signed sum over a triple through u is even, and removing doubles preserves parity.

For another label v let j count doubles through u,v. The ordinary triangle count through v is \(4a_{uv}+b_{uv}-2j\). It is the edge count of a simple even graph, hence never 1 or 2. Thus
* j=0: zero if inactive, 4 or 5 if active;
* j=1: active and exactly 3;
* j=2: active and zero.

Every vertex used by the ordinary triangles therefore has a single cycle as its link: a simple even graph with 3 to 5 edges. Every used edge lies in exactly two triangles. If r vertices are used and F ordinary triangles occur, Euler characteristic is \(\chi=r-F/2\), with \(F=2L_u-4-2k\).

Here are the needed elementary details for each connected component. The identity \(6\chi=\sum_v(6-\deg v)\) gives positive integer \(\chi\). Also \(\chi\le2\): the triangles are connected via shared edges, since at any vertex its incident triangles form one cycle and the 1-skeleton is connected. Over \(\mathbb F_2\) their boundaries therefore have exactly one relation (the sum of all), lying in a graph cycle space of dimension \(\#\mathrm{edges}-\#\mathrm{vertices}+1\). If \(\chi=1\), a component on w vertices has \(3w-3\) edges, so \(w\ge6\) by simplicity. The curvature identity above then forces \(w=6\) with every degree five.

If k=1, then \(r=L_u\), \(\chi=3\) and exactly three vertices have degree three. There must be a component of characteristic one; all degree-three vertices are in a component of characteristic two (the only other component). The latter has at most six vertices since the first has six. Its three degree-three vertices consume nine of twelve curvature units. With degree four or five for the rest and at most six vertices, the only feasible count by the vertex-degree cap is six vertices with three of degree five. But the three degree-five vertices are universal, so each of the other three is joined to these three and no others. Their three-cycle links force the same edge between two universal vertices into three triangles, impossible.

Consequently every label in \(D\triangle E\) belongs to Q. Put \(J=D\cap E\). Then \(|J|=2\) or 3 and \(U=J\setminus Q\ne\varnothing\). For \(u\in U\) now \(k=2\).

* If \(|J|=2\), then \(Q=D\triangle E\), \(r=L_u-1,\ \chi=3\), and all four labels in Q have degree three. They must lie in the component of characteristic two and exhaust its curvature. This is a tetrahedron; for every triple t of Q, \(q_{t+u}=1\), true for both u in J. Every such t contains one of the two pairs \(D\setminus E,E\setminus D\). Each of these pairs already has signed incidence \(4+2-1=5\): four ordinary tetrahedron completions (two per u), one double and one negative. No further positive can meet the pair. Therefore \(2T_t=1+1-1=1\), impossible.
* If \(|J|=3\), write \(D=J+a,E=J+b\), so Q contains a,b. For \(u\in U\) the two degree-three vertices of the ordinary triangle complex are precisely a,b. They cannot be adjacent: if they were, their three-cycle links force a tetrahedron on a,b and their two common neighbors. The latter also have only these three neighbors since each has a single cycle link already containing the three-cycle. This contradicts there being just two vertices of degree three. Therefore no ordinary positive quartet contains u,a,b. Moreover none contains u and another vertex of J since j=2 there.

## Tiny remaining catalog

At label a, the link \(\Delta_a p\) has exactly one negative triangle \(S=Q-a\) and one doubled triangle J. Let \(h=|S\cap J|\). Generate every such link by the positiveLink and linkCases routines from pos78.js, now used only for magnitude one. In the abstract ordering \(S=\{0,1,2\}\), J uses the first h positions and the next \(3-h\) starting at 3. Permutations internal to \(S\cap J\) and \(S\setminus J\) allow sorted degrees, but **all** resulting positions \(h,\ldots,2\) of b are tried.

For completeness the triangle family of this generator takes the ordinary positives plus a fictitious S and omits J. It has \(2L_a-4\) faces, even edge incidences, and degree \(4a_{ai}+b_{ai}+2[i\in S]-2[i\in J]\) at i. The three types have degrees 4/5 on \(S\cap J\), 3/6/7 on \(S\setminus J\), and 3 on \(J\setminus S\), since degrees one and two are impossible. Every other used label is active and has degree 4/5; the rest are unused. Each such label can be introduced in order of first occurrence. Every edge incident to a vertex of face degree at most five has incidence at most two by its cycle link. Otherwise the even incidence cap is the smaller endpoint degree rounded down to even.

The DFS begins with S, prohibits adding S or J, and branches on completions of an odd edge by any eligible present or next new vertex. A vertex with no odd incident edges and positive degree can gain faces only in a batch of at least three, since the new link contribution must itself be a simple even graph. Hence a finished low-degree vertex is closed. If no edge is odd, choose an unfinished marked vertex and try its incident face with any two old or successive new labels; if no mark remains unfinished, start a disjoint component on three new labels. Residual incident degree and odd-count lower bounds are necessary (each remaining face fixes at most two odd edges at a given vertex, three overall), and the number of ordinary degree-five vertices is fixed by the sum of vertex degrees. At leaves check exact degrees, parity, and the bound two on the signed link via its subset transform: restore the coefficient of S by subtracting two, add two copies of J, and adjust the half-incidences accordingly. Unused labels do not affect this link.

Remove fictitious S. Reject any ordinary triangle containing a label of \(U=J\setminus S\) together with another label of J, then reject any containing such a label and b. These are exactly the two necessary exclusions in the last bullet above. Run `node twoD.js > twoD.json`; any surviving placement throws. The exact ledger is

| h | parameter calls | DFS visits | bounded links | b placements | after J exclusion | final |
|---|---:|---:|---:|---:|---:|---:|
|0|27|200427|138|414|90|0|
|1|41|22605|145|290|0|0|
|2|37|5151|11|11|5|0|

The catalog does not impose any further equality between the two doubles. The reasoning up to this finite test is independent of external private-tip exclusions.
