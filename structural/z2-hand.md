# Two false pairs are impossible: an elementary proof

This alternate route uses z2.md §1 only for the elementary identities, the by-hand small link lemma of upstream-link.md §1, and free-hand.md. The argument does not require a published classification or a finite checker. The original z2-direct.js is independent.

Use the self-dual normalization. Suppose exactly two pairs are false. Let I be the union of their endpoints and X the remaining labels. The total half-cost is two. Call a vertex dirty if any singleton, cubic or quintic containing it deviates from {1,2}, {−1,0} or {0,1} respectively. A pair is regular when no such cubic or quintic contains it. We first show every w in X is dirty.

## Links at an exterior coordinate

Suppose not, and fix a clean w∈X. Say w is high at a false pair ab if f(abw)=1. If it is high at neither pair, the 13-variable derivative p(Y)=f(Y+w)−f(Y) has p(∅)=1 and p(i)=0, is bounded by one and is complement-even. Its ordinary quadratic a_ij=f(wij)+1−f(ij) is binary even at each false pair, where it equals one. Its other local data are ordinary: s_w∈{1,2}, b_ij=−t_wij and q_D=q_{w+D} binary (here D is a local four-set). The identities of upstream.md §B follow just as there, by expanding the derivative; a second false pair does not affect them. This contradicts free-hand.md.

For any regular **true** pair uv consider the triangle system of q_{uvxyz}=1 on the twelve other labels. Put N=−t[uv]. There are 8+N triangles. Each edge is used an even number of times, and x belongs to 4m_x−t_uvx triangles where m_x=f(uvx)+z(uvx), z counting false pairs. Here each triple considered below has m≤2. A point with m=0 is unused with t=0, since a simple nonempty graph of even degrees needs at least three edges. A point with m=1 has as its link a 4- or 5-cycle, by evenness and size. In particular every edge through such a point has multiplicity zero or two. Call the m=1 points the ordinary active points, of number n; the points of value two will be called special. Summing triangle degrees gives:
  
* With no special point N=2n−12, hence n≥6; the small link lemma applies for n≤8.
* With one special point x set η=−t_uvx. Then N=2n−8≤n+η. Also x has 8+η distinct neighbors (the edges through x all have multiplicity two when used), hence n≥8+η. Thus n=8+η and t=−1 at all ordinary active points.
* With two special points N=2n−4≤n+2, hence n≤6.

If w is high only at ab, the links of aw and bw have the one-special form. Let η=−t_abw and d=8+η. The special points b and a respectively have the same d neighbors K since these are precisely k with q[abwk]>0. There are no other ordinary active points. In each link of wk for k∈K, no point is special, and a,b are adjacent degree-five points by the one-special rule and q[abwk]=2. Thus the order is at least eight by the small link lemma and N≥4. Counting the negative cubics at w, triples abw, awk, bwk contribute η+2d; the other ≥2d incidences from wk contribute ≥d distinct triples. Hence
    24≥20+2s_w=−t[w]≥η+3d.
Equality holds with d=8, η=0 and all wk links for k∈K have order eight. The common-neighbor assertion of the small link lemma then shows that the union of the neighborhoods of a,b in each such link contains all eight points. An edge ax there implies x is active in the link of aw by the same positive quintic; similarly for b. Thus every wk link uses only {a,b}∪K. Pick l outside {a,b,w}∪K. By the identical positive-coface argument the link of wl uses none of {a,b}∪K, leaving just two potential active points although at least six are required.

If w is high at both disjoint pairs ab,cd, the links of wa,wb,wc,wd each have exactly one special point and N≥8. Summing these four N's overcounts at most six triples (w with two endpoints). This gives −t[w]≥32−6>24. If instead w is high at both adjacent pairs ab,ac, the link of wa has two special points and n≤6. But in the link of wb there is only one special point a, which then has ≥8 neighbors. At least seven are different from c and must be active in the link of wa by the same quintics. Again a contradiction.

Every exterior w is therefore dirty. If the pairs meet, eleven points must be covered by departures, impossible with two half-units allowing supports of size at most five. For disjoint pairs the ten exterior points exactly exhaust the maximum coverage, so there are two disjoint quintic departures partitioning X and all endpoints are clean.

## The disjoint-pair contradiction by endpoint links

Fix one false pair ab, the other being cd. Put F=∑_{w outside ab} f(abw), A=f(abc)+f(abd), g=F−A. For each w∈X high at ab the pairs aw,bw are regular and each has just one special point. By the one-special rule the two ordinary active counts are d=8−t_abw, and ∑_{l outside abw} f(awl)=∑_{l outside abw} f(bwl)=d. Each abwl has just one false pair. Summing the quartet identity gives
    d=∑_l q[abwl]/2=F−1+2d−∑_l f(abwl),
so ∑_l f(abwl)≥7+F. Summing over those g exterior points counts at most C(g,2) quartets twice. Since the total number of true ab quartets is 6F+s_a+s_b−7 (z2.md §1),
    g(7+F) ≤ 6F−3+C(g,2).
This is impossible if A=0 and F=g. Therefore A≥1, and similarly f(acd)+f(bcd)≥1.

Assume f(abc)=1 after interchanging c,d if needed. Then f(acd)=f(bcd). Indeed, if not, say the former is one. In the link of ac the points b,d are special, so n≤6. In the link of bc only a is special and has ≥8 neighbors. At least seven of them lie in X, forcing ≥7 active ordinary points in the link of ac. This is impossible. Since at least one of the equal values is one, both are one. Applying the same argument with the two false pairs exchanged gives f(abd)=1. Thus all four endpoint triples are true.

Each of the four regular cross pairs ac,ad,bc,bd now has two special points, hence at most six ordinary active points. On the other hand
    q[abcd]=2(4−f(abcd))
counts distinct exterior labels x with q_{abcdx}=1. Each is active in all four links. This forces f(abcd)=1 and exactly six such x, all four cross triples on any such x being true. For each of the six, the edge bx in the link of ac has multiplicity at most two since x is ordinary there. The quartet identity gives
    1≥q[abcx]/2=2+f(abx)−f(abcx).
Hence f(abx)=0 and f(abcx)=1, and similarly f(abdx)=1.

We now have thirteen true ab quartets (abcd and these twelve), none involving any of the g exterior points high at ab. Counting their contributions separately gives, with F=g+2,
    13+g(7+F)−C(g,2) ≤ 6F+s_a+s_b−7 ≤ 9+6g.
The left exceeds the rightmost side by (g²+7g+8)/2>0. This excludes the last case.
