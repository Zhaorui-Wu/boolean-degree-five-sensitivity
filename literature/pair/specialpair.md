# One exceptional signed pair, no negative quartic

## Local statement

In the 13-variable derivative of free.md, keep \(c=k_o\in\{1,2\}\) and all \(q_D\in\{0,1\}\). Permit one \(b_e\in\{-1,2\}\) instead of 0 or 1. This corresponds to the original Fourier triple \(k_{o+e}=+1\) or \(-2\). Such a bounded derivative is impossible. This is a local extension of the independent no-free check, with no restrictions on nonincident coefficients and no appeal to a prior no-free certificate.

Specifically, we use integer T, binary a and q, all b binary except the allowed one, and
\[
\begin{aligned}
 p(S)&=1-|S|+\sum_{e\subseteq S}a_e-\sum_{t\subseteq S}T_t+\sum_{D\subseteq S}q_D,\quad |p(S)|\le1,\\
 2T_t&=\sum_{D\supset t}q_D,\quad
 \sum_{D\supset e}q_D=4a_e+b_e,\\
 \sum_{D\ni i}q_D&=2L_i-4,\quad L_i=\sum_{e\ni i}a_e,\qquad \sum_e a_e=49+c.
\end{aligned}
\]
These equations follow exactly as in free.md in the self-dual all-pair-one setting. They also imply \(\sum_{e\ni i} b_e=2L_i-12\). This is even and at least −1, hence nonnegative, so \(L_i\ge6\) as before. Total activity 50 or 51 gives minimum degree d=6 or 7.

Run the independent executable by

~~~sh
node specialpair.js > specialpair.json
~~~

The rest of the argument details how the proof of free.md changes.

## The exceptional graph

At every ordinary pair the positive quartic completion graph is still empty, a 4-cycle or a 5-cycle. Every triple contains an ordinary pair, so **every T is binary**, including at triples containing the exceptional pair. The exceptional pair is active: otherwise its number of positive completions would be −1 or 2, impossible in a simple even graph. Its graph has \(h=4+b_e=3\) or 6 edges. By the T bound, any nonisolated vertex has degree two. Thus possibilities are a triangle, a 6-cycle or two disjoint triangles. Two triangles meeting at one vertex would give T=2, contrary to the ordinary-pair argument. The code does not require the graph to be connected. Inactive pairs still have no nonzero incident T or q, and the nonneighbors of any fixed vertex are a clique by the independent-triple test.

## Complete ordinary and distinguished link catalogs

For an endpoint y of the exceptional edge, the triangle set on its V active neighbors has \(F=2V-4\) faces as before. Distinguish its partner as vertex 0. That vertex has degree h in the face set. The remaining vertices have degree 4 or 5, with
\[
 n_5=3F-h-4(V-1),\qquad n_4=V-1-n_5.
\]
Every used edge of the triangle set occurs in two faces by the T bound. For each ordinary vertex the link is a 4- or 5-cycle. At vertex 0 use only the prescribed face count and evenness with incidence at most two, which allows multiple components.

The algorithm normal(V,h) uses h=0 to mean the unchanged ordinary catalog. In the distinguished case begin with just label 0 present. An incidence-one edge is completed exactly as in free.md, using old available vertices or the next unused label. A closed ordinary vertex cannot be touched again. The distinguished vertex is **not** closed if all its used edges have incidence two but its face count is still below h. If no edge needs completion and this vertex is unfinished, the remaining faces there can use only new vertices, so add the distinguished vertex with two new labels. This also covers the initial face and permits a second component of its link. Once all used labels are closed, any missing component starts on three new labels. For the distinguished vertex, its exact number of missing faces substitutes for the ordinary missing-degree lower bound. The single-cycle pruning in possible(f) skips this vertex. These rules cover all triangle sets by relabeling the newly encountered vertices only.

Raw leaf counts, including repeated isomorphic leaves:

|h|V=6|7|8|9|10|11|12|
|---:|---:|---:|---:|---:|---:|---:|---:|
|ordinary|1|3|9|7|6|0|2|
|3|0|1|0|0|0|0|0|
|6|0|0|0|3|2|3|0|

## Root, signatures and columns

As in free.md let i be a minimum-degree vertex, K its link on N, C=N+i and U the remaining labels. All leaves at d=6,7 from **all three** catalogs are used. Thus we include minimum roots that are exceptional endpoints, not only ordinary ones.

* If i is an exceptional endpoint, its partner is label 0 in N. For that label, choose a distinguished neighboring link of the same h, mapping its distinguished vertex back to i. Every other neighbor uses an ordinary link.
* Otherwise i is ordinary. For each \(y\in N\), permit an ordinary link or either distinguished link, with i mapped to a nondistinguished vertex. All bijections of the shared link on iy and all injections or omissions of the remaining N labels are tried as in free.md. If the distinguished partner of y has not been named by this assignment, it is one of the still-anonymous U labels. Its precise identity is not needed in this relaxation.

Include h and the partner position in the row key. Add h to the pair signature on yz when z is that partner; otherwise add zero. This enforces agreement on which exceptional edge, if any, is internal to N. Allow at most one exception: charge an edge within N once at the smaller endpoint, one leaving N for U once at its endpoint in N, and one incident to i once at the root. An exceptional edge hidden entirely in U is possible on rows with no visible exception, which are retained. Forgetting the position of an exceptional partner within U cannot discard a genuine function: the row histogram still contains the partner's ordinary a,T,q column code, and its true placement would be an admissible match in the projected column search.

Check total activity, the restriction of p on C, the common one-exterior columns, and the simultaneous histogram matching exactly as in free.md. No case uses a single-cycle assumption at the exceptional vertex.

## Ledger

Counts are per raw minimum-link leaf; d=7 ordinary has three leaves with the same counts.

|d|root h|compatible tuples|after activity|after C bound|single columns|after column bound|full multisets|
|---:|---:|---:|---:|---:|---:|---:|---:|
|6|ordinary|6104|308|305|1904|1396|0|
|7|ordinary|11734|140|135|705|430|0|
|7|3|318|14|14|70|44|0|

The reference JSON also groups the columns by the distinguished degree observed on neighboring rows and the number of those distinguished rows. Columns are counted separately per retained tuple. The final zero counts give the stated exclusion.
