# One zero pair: clean high vertices are impossible

Use z2.md and z1-near.md notation, in particular the normalization, integer Fourier numerators s_i,t_T,q_S, and W={k outside ab:f(abk)=1}, F=|W|. An occurrence of an exceptional coefficient at v means any of:
 
* s_v outside {1,2};
* t_T outside {-1,0} for a triple containing v;
* q_S outside {0,1} for a quintic containing v.

Then v is dirty. A clean vertex is one with no such occurrence. This definition uses the **whole** spectrum, not just negative coefficients. A pair is regular if all t and q containing both its vertices belong to the indicated two baseline sets, with no condition on either singleton.

## Pair links

For a regular pair ij different from ab, use the 12-point ground set excluding i,j. Its link is the set of triangles xyz such that q_{ijxyz}=1. At each point x put m_x=f(ijx)+z(ijx), where z(ijx) indicates whether that triple contains ab. Its number of incident triangles equals 4m_x−t_{ijx}. For every edge xy its number of incident triangles is q[ijxy], even by the quartic identity. The graph of the triangles through x (with x removed) is a simple graph with all degrees even and size 4m_x−t_{ijx}. If m_x=0 this graph is empty, since a nonempty simple even graph has at least three edges. If m_x=1 it is C4 or C5, because disjoint cycles require at least six edges and a vertex of even degree at least four also requires at least six edges. In either case all edges through x in the triangle link have multiplicity zero or two.

If all m_x≤1, let n be the number of active vertices, meaning vertices incident to triangles. Let N=−t[ij], the number of t_{ijx} equal to −1. The number of triangles is q[ij]=8+N. Summing the triangle incidences at vertices gives 3(8+N)=4n+N, so N=2n−12 and n≥6. In its underlying graph each active vertex has degree 4 or 5, with exactly 2n−12 vertices of degree 5. Every graph edge belongs to exactly two chosen triangles.

The companion link-test.js proves exactly the two further facts needed: for n=7 no two degree-5 vertices can be adjacent, and for n=8 any two adjacent degree-5 vertices have exactly two common neighbors. It does not assume flagness, orientability, connectedness or even that the triangle set is a surface. The graph is labelled with the marked adjacent pair as 0,1, followed by the other degree-5 vertices then degree-4 vertices. The search tries all simple graphs with that prescribed degree sequence and the marked edge. Each is tested by selecting subsets of its 3-cliques with exactly two selected triangles through every edge. It is safe to ignore any stronger restrictions. The V8 output is 155 order-7 graphs, none feasible, and 4,831 order-8 graphs, 48 feasible, all 48 with two common neighbors. These are labelled counts, not isomorphism classes.

## The high obstruction

Fix w in W and assume it is clean. In the link of aw, the only point with m=2 is b. Write η=−t_{abw}, d=8+η. The point b lies in d triangles, and its incident edges have multiplicity zero or two because every other point is ordinary (m≤1). Hence b has d distinct neighbors K. Let n be the number of active ordinary vertices and N=−t[aw]. As above 3(8+N)=8+4n+N, so N=2n−8. Since N≤n+η, we have n≤8+η=d. Also n≥d, so n=d and all ordinary active vertices in this link have degree 5 and lie in K. The same applies to bw, with exactly the same set K as q[abwk] is independent of which link was used.

For k in K, the regular link of wk has no point with m=2, and contains adjacent degree-5 points a,b. This follows from t_{awk}=t_{bwk}=−1 and q[abwk]=2. Thus its order is at least 8 by the order-7 exclusion and N=2n−12. In particular at least four of its t_{wkx} equal −1, two from x=a,b and at least two from other points.

Count all negative t through w. The triples abw, awk and bwk for k in K contribute η+2d. The remaining requested incidences from the links of wk for k in K add at least d distinct triples, since a triple can meet at most two such k. Therefore

    20+2s_w = −t[w] ≥ η+3d.

Because s_w∈{1,2}, this forces d=8, η=0, s_w=2 and equality. All wk links for k in K have order exactly 8. In each such link a and b are adjacent degree-5 vertices with exactly two common neighbors, so their combined open neighborhoods cover all 8 vertices. Every neighbor x of a belongs to {b} union K: the positive triangle giving the edge ax in the wk link also shows that x is active in the aw link. The same reasoning works at b. Consequently the active vertices of every wk link, k in K, are confined to {a,b} union K.

Among points outside {a,b,w} union K there are three points. Choose one, l. The ordinary link of wl cannot have a or b active by the aw and bw descriptions, nor any k in K by the wk conclusion; these implications use the same positive quintic in either link. Only two possible active points remain, in contradiction with the lower bound six. This proves **every w in W is dirty**. The same argument also excludes s_w≤2 with all incident t,q baseline, not just s_w=1,2.

## Endpoint constraint

In fact for any w in W for which just the pairs aw and bw are regular, the first paragraph of the high argument still applies. Let P_w=∑_{l outside abw} f(abwl). In the two links the number of l with f(awl)=1 and f(bwl)=1 is in each case d, since activity for an ordinary point is equivalent to m=1. Summing the quartic identity over those 11 points gives

    d = ∑_l q[abwl]/2
      = ∑_l ( f(abw)+f(abl)+f(awl)+f(bwl)−1−f(abwl) )
      = F−1+2d−P_w.

Thus P_w=7+F+η. Put s*=s_a+s_b, and let g be the number of w in W with both aw,bw regular. Summing incidences of pairs outside ab gives

    g(7+F) ≤ ∑_{w in W} P_w ≤ s*+6F−6 + C(F,2).

The last bound uses the total number of true ab-quartets from z1-near.md and allows double counting when both outside points lie in W. If both a and b were clean, then g=F, s*≤4 and the inequality would require F(F+3)/2 ≤ s*−6 <0. Therefore **at least one endpoint is dirty**, including when F=0.

## Scope and counting

No claim that the defect D=16 forces some clean w is valid merely from the budget. Each exceptional support costs at least 2 but a quintic can touch five different w. Indeed, abstract placement of eight exceptional quintics could cover all W irrespective of the existence of a Boolean realization. The result instead constrains every such placement: the union of exceptional supports covers W and at least one endpoint. The displayed g inequality can in addition force incidence with specific endpoint pairs.

For any of the other 12−F points v the derivative Δ_v f is even under complement, ternary, equals 1 at 0, vanishes at unit inputs, and has ordinary quadratic coefficient f(vij)+1−f(ij), binary because f(vab)=0. Thus the hypotheses of genuinely local derivative lemmas for ordinary binary quadratics can be tested there. If one accepts a local exclusion of a completely baseline derivative (not re-proved here), those 12−F points must also be dirty. Under that explicit additional premise the union has size at least 13; in particular eight exceptional quintics cannot form a single component under four-point overlaps, since such a component covers at most 5+7=12 points. No global exclusion is claimed.