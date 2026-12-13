# A by-hand replacement for the small link test, and an optional local z=2 reduction

Keep the original z2 and z2-direct routes independent of this note. Only the first part below is entirely by hand. The optional z=2 argument removes its dependence on 13-point graph counts but uses previously certified 13-variable derivative guards. No z=0 global exclusion or global pair bound is used.

## Small link lemma (by hand; replaces link-test.js)

In a family of distinct triangles suppose at each active vertex the triangles through it form a single cycle of length four or five after that vertex is removed. Write V,E,F for the numbers of active vertices, used edges and triangles. Assume V≤8 and F=2V−4, as in z1-high.md for ordinary links. Then the endpoints of each used edge have exactly two common neighbors in the used graph.

Indeed each edge is used twice, so E=3V−6. The graph is connected since each component needs ≥5 vertices. The triangles are connected under sharing an edge: those at any vertex are connected by its cycle, then use graph connectivity. Work over GF(2). The only nonzero relation among triangle boundaries is their total sum, as a subfamily summing to zero must contain both triangles on every edge it uses. Their span therefore has dimension F−1=E−V+1 and is the entire graph cycle space (whose dimension follows, for instance, from any spanning tree).

If some graph triangle xyz is absent from the family, its boundary is consequently the sum of the boundaries in a proper, nonempty subfamily. The complement has the same sum. At any vertex outside xyz all incident faces belong to just one of the two sides, since all its edges have even incidence on either side and its link is a single cycle. Thus the exterior vertices partition by side. Each side needs at least three exterior vertices: zero is impossible because xyz is missing; one would have degree at most three. With exactly two p,q both have degree four on p,q,x,y,z and hence both are adjacent to all the other four. Say pqx,pqy are the two triangles on pq. The 4-cycles at p and q force pxz,pyz,qxz,qyz, so xz and yz each have two uses on this side, impossible for its boundary. Therefore V≥3+3+3=9, a contradiction.

Every graph triangle is a chosen face, proving the lemma. Two adjacent degree-five vertices have neighbor union of size eight; they cannot occur at V=7, and cover the graph at V=8. No topological classification theorem was used.

## Optional z=2 via the local no-negative and one-negative tests

Use the self-dual normalization and elementary identities of z2.md §1, written z for the false-pair count. Assume z=2. Let I be the set of endpoints of the two false pairs and X its complement. As in z1-high.md a point is dirty if some incident singleton, cubic or quintic differs from the respective baseline sets {1,2}, {−1,0}, {0,1}. A pair is regular if its incident cubics and quintics are baseline. The global half-cost is two.

We first show **every w∈X is dirty**. Suppose not. Say w is high at a false pair ij if f(ijw)=1. For other pairs use no such designation. Because w∉I, every triple wij has at most one false pair and m_ij=f(wij)+z(wij) is 0,1 or 2; precisely the high cases have value two.

* If w is high nowhere, the derivative at w has the ordinary data of upstream.md §B: in particular a_ij=f(wij)+1−f(ij) is binary even at both false pairs, where a_ij=1. All incident coefficients are baseline, contradicting the zero-negative derivative theorem in literature/free/free.md. This invokes only its local tests on p, not the ambient interpretation of a_ij as f(wij).
* If w is high at exactly one pair ab, the clean-high proof in z1-high.md applies word for word to the links of wi: every such pair is true, so q[wi]=8−t[wi]; m equals two at the sole marked ab, and is at most one elsewhere. Also −t[w]=20+2s_w≤24. The just-proved small link lemma supplies the two small-order facts of that argument. No restriction on q through labels avoiding w enters.
* Suppose the two false pairs ab and cd are disjoint and w is high at both. In the link of wa the only special point is b. Put η=−t_wab and let n count the ordinary active points. Each edge at b has multiplicity 0 or 2 by its ordinary other end, so b has exactly 8+η distinct neighbors. If N=−t[wa], summing face degrees gives 3(8+N)=8+4n+N, hence N=2n−8≥8. Similarly each of wb,wc,wd has N≥8. In summing these four N's every repeated triple is w plus two endpoints, so at most six are overcounted. Thus −t[w]≥32−6>24, impossible.
* Suppose instead the pairs ab and ac meet in a and w is high at both. In the link of wb there is only the special point a; as above a has ≥8 neighbors in that link. At least seven are different from c, and they are all active ordinary points in the link of wa, by the same incident quintics. But if that link has n active ordinary points, N=−t[wa] satisfies 3(8+N)=16+4n+N, so N=2n−4≤n+2. Thus n≤6, impossible.

If the pairs meet, |X|=11 and at most two departures, each on at most five points, cannot cover X. In the disjoint case |X|=10 and equality forces two quintic departures with disjoint supports partitioning X, each of value −1 or +2. Every endpoint is clean.

Fix one false pair ab, the other being cd. Put F=∑_{w outside ab} f(abw), A=f(abc)+f(abd)∈{0,1,2}, g=F−A. For each w∈X high at ab, the pairs aw,bw are regular and each has just one point with m=2. In the aw link the ordinary active count n equals d=8−t_abw: we proved n≥d above, and N=2n−8≤n−t_abw gives n≤d. Hence ∑_{l outside abw} f(awl)=d, and likewise with b. Every quartet abwl has just one false pair since w∈X. Summing the quartet identity gives
    d=∑_l q[abwl]/2=F−1+2d−∑_l f(abwl).
Thus the last sum is ≥7+F. Summing over the g high points and allowing double counting of pairs among them, z2.md §1 gives
    g(7+F) ≤ 6F+s_a+s_b−7+C(g,2) ≤ 6F−3+C(g,2).
With F=g+A this requires g²+(3+2A)g+6−12A≤0. In particular g≤2. The same applies to cd. At most four outside points are high at either pair.

Choose an outside point w high at neither. Its derivative has binary a as before, ordinary s,b, and a sole quartic departure. If negative, it is a unit and literature/single/single.md gives the contradiction. If +2, the private-tip proof in z1-two.md applies to any pair through w in that support: the pair has ordinary cubics, ordinary quadratic activity data and exactly one doubled positive with no negative. This too is impossible. Thus z=2 is excluded.

The only finite local inputs specific to the alternative are the no-negative and one-negative derivative tests, which also occur in the standard global argument. The 38-class proof in z2-direct.js is an independent small finite option requiring instead the published graph census; no point-level certificates are needed there.