# Minimum 26: a near-uniform reduction to ten labels

Assume G is free on 14 vertices with 122 triples, minimum degree 26 and pair degrees λ_{xy}≤6. This note concerns G only; H and the Boolean equations are not used. Write d_i for vertex degree. The sum of degrees is 366, so either one high vertex has degree 28 or two high vertices have degree 27; the rest, called low, have degree 26.

If a pair has loss d_x+d_y−λ_{xy}≤47, some endpoint x is low (two highs give loss≥48). Then G−x has 96 edges and a vertex of degree at most 21, so after one more minimum-degree deletion at least 75 edges remain. This case is handled by the completed lowloss.js test below. Hereafter assume every pair has loss at least 48. Then λ_{xy}≤4 on low pairs, ≤5 from a 27-vertex to a low one.

**Claim.** There is a four-set Q such that G−Q has at least 42 triples. More specifically one may use either

1. four low vertices with all six λ=4 and no triple in Q;
2. one degree-27 high vertex and three lows of pairwise λ=4, the three high-to-low degrees being 5,5,5 (zero, one or two triples in Q), or 5,5,4 (zero or one triple in Q).

Indeed the number of triples lost by deleting Q is the sum of its four vertex degrees minus the sum of six pair degrees plus h_Q, the number of triples within Q. The listed losses are 80, 78+h_Q and 79+h_Q respectively. For the proof assume no such Q exists.

## Empty quartets of low labels

Let L be the low labels. Call a pair of L deficient if its λ is below four and let its deficit weight be 4−λ. Write k_xy for its codegree inside G[L], and e for the edge count of G[L]. The number of empty quartets of L is exactly

    E = C(|L|,4) − (|L|−3)e + ∑_{xy⊂L} C(k_xy,2),

by inclusion-exclusion since a quartet contains at most two edges. Write φ(k)=(k−3)(k−4)/2≥0 for integer k, so C(k,2)=3k−6+φ(k).

For one high vertex, |L|=13 and e=94. Then E≥153. The sum of low-pair deficits is just two: summing the excess above four of codegrees toward the high vertex gives 56−4·13=4, twice that deficit. At most 2·55 empty quartets can contain any deficient pair, a contradiction.

For two high vertices a,b let t=λ_ab and |L|=12. The total deficit at x∈L is ρ_x=λ_ax+λ_bx−8≤2. Its degree in G[L] is 18−ρ_x+1[abx∈G]≥16. The total deficit weight on L is m=6−t, and

    E = 99 + ∑_{xy⊂L} φ(k_xy).

For a deficient pair xy let U_xy count empty quartets containing this pair, k=k_xy. The other two vertices must be outside its k neighbors in L. Among the possible pairs of such labels at least d_{G[L]}(x)−4k are ruled out by a triple through x: at most 4k triples through x can hit those k neighbors, which include every completion through xy. Hence

    U_xy−φ(k) ≤ C(10−k,2)−max(d_{G[L]}(x),d_{G[L]}(y))+4k−φ(k)
               ≤ 23−2k.

For a unit deficit, k=3−1[axy∈G]−1[bxy∈G], so the last upper bound is 17 plus twice the number of the two high links containing xy. It improves by at least one more if either endpoint has ρ≤1.

Every empty quartet must contain at least one deficient pair. Therefore

    99 + ∑_{regular xy⊂L} φ(k_xy) ≤ ∑_{deficient xy} (U_xy−φ(k_xy)).     (1)

This is impossible with at most four deficient pairs (4·23<99). Hence t≤1. For each high h let S_h={x∈L:λ_hx=5}; since the sum of λ_hx over L equals 54−t we have |S_h|≥6−t. The simple graph R of deficient pairs has maximum degree two, and R[S_h] has no independent triple, else Q of type 2 with 5,5,5 exists. Thus |S_h|≤6 by a greedy independent-set bound. If |S_h|=6, R[S_h] must be two disjoint triangles: its complement is triangle-free, at most nine edges by Mantel, and equality forces K₃,₃.

## t=1

There are exactly five deficient pairs, each weight one. Each S_h has size exactly five (six would require six deficient pairs), so every λ_hz outside S_h is four. The graph R[S_h] is either a five-cycle or the disjoint union of a triangle with an edge: it needs at least four edges by applying Mantel to its complement, and the other graphs of maximum degree two with four edges on five vertices have an independent triple.

Consider a regular pair x,y∈S_h with neither endpoint incident to a deficient pair going outside S_h. For each of the seven z∈L∖S_h, hxyz has exactly two triples, else Q of type 2 with 5,5,4 works. If hxy is not a triple, summing over z requires a total 14 incidences of hxz, hyz and xyz. Their individual bounds 5,5,4 force equality, and x,y are isolated in the link of h induced on S_h.

In the five-cycle case regular pairs on S_h also form a five-cycle. If the link lacks any such pair both endpoints are isolated and this propagates around that cycle. Otherwise the link contains the regular cycle. In either case the link contains none of the five deficient pairs since it is triangle-free. This makes the right side of (1) at most 5·21−10=95.

In the triangle-and-edge case choose an endpoint u of the isolated edge with no external deficient neighbor (at most one more deficient pair is available). For every x in the triangle, xu qualifies for the preceding observation. If the link misses one xu, u is isolated, so it misses them all and all triangle vertices are isolated too. Otherwise u is adjacent in the link to the whole triangle. Either way all three deficient triangle edges are absent from this link. Since ρ_u=1, the right side of (1) is at most 5·21−6−1=98, again impossible.

## t=0

The two S_h are the same six-set S, and the deficient graph consists of the two disjoint triangles X,Y on S. This follows because both S_h need six deficient edges, exhausting m. Put Z=L∖S; all high-to-Z codegrees equal four. For every x∈X, y∈Y and z∈Z both axyz and bxyz have exactly two triples by the excluded Q case 5,5,4.

Let A and B denote the triangle-free links of a and b restricted to S, with degrees p_i,q_i respectively. They each have at least three edges: the sum of high-to-S degrees is 30, of which at most 24 incidences can be to Z, and t=0. Summing the preceding quartet identities over Z gives

    ∑_{z∈Z} 1[xyz∈G] = 2 + p_x+p_y − 6A_xy
                       = 2 + q_x+q_y − 6B_xy.

In particular any missing cross edge in A has p_x+p_y≤2, since λ_xy=4, and similarly in B. Moreover A and B agree on every cross pair X×Y. For if A_xy=1,B_xy=0 then p_x+p_y≤6 by triangle-freeness, forcing equality and q_x=q_y=0. Suppose p_x≥3. Then x is adjacent in A to all of Y by the missing-cross-edge bound. Comparing again, B must isolate x and every vertex of Y. This leaves two vertices for its at least three edges, impossible. The other orientations are symmetric.

Let c be the common number of cross edges. The restriction of either link to the interiors of X and Y together has at most two edges: if X contains two such edges with common point x then x is adjacent to every nonisolated point of Y by the missing-cross-edge bound, precluding any internal edge of Y. For each z∈Z the high-link indicators on xz,yz satisfy

    (1[axz∈G]−1[bxz∈G]) + (1[ayz∈G]−1[byz∈G])=0

for every x∈X,y∈Y. Thus either these links agree throughout S at z, or one selects all of X and the other all of Y (possibly reversed).

Every common edge of the two high links on a regular low pair has k=2, hence contributes one to the sum on the left of (1). If the high links agree at every z, there are at least c+30−2(c+2)≥17 such edges by counting S–Z and cross incidences. The right side of (1) is at most 6·17+2·4=110, less than 99+17. If they differ at some z, orient them so a selects all X, b all Y there. Then triangle-freeness forbids internal X edges in A and internal Y edges in B. From cross agreement and the displayed sum formulas, p_x−q_x is constant over X and p_y−q_y the opposite constant over Y. Thus B[X] and A[Y] are each regular triangle-free simple graphs on three labels: degree one has odd degree sum, degree two forms a triangle. Both must therefore also be empty. Each link selects 30−2c pairs from S to Z, and the disagreeing z use at most 3·6 of those. Common regular edges therefore number at least max(c,12−c)≥6. Now (1) requires 99+6≤6·17=102, also impossible.

This proves the claim. The finite lifts from its four-label and three-label subcases are described below.

## Two common-link extension tests

Both common-link tests have been completed. The scripts use the identical linked-minimum generator as g97.js (see g97-proof.md for completeness, canonical choices and the exact link enumeration). In particular every free graph in the size ranges used here that is compatible with vertex cap 30 and pair cap six occurs up to isomorphism; all induced subgraphs considered have these caps. We do not assume that deletion endpoints chosen below are canonical: only the smaller unmarked base graph is looked up by this generator.

In either computation, R denotes a base graph of size n. For each inserted point x let A_x denote the graph of pairs uv of R with xuv∈G. It is an eligible link: it is triangle-free and never has two edges on a triple of R. It uses no pair already of codegree six and has graph degrees at most six. Conversely all links satisfying these tests and a specified edge count are enumerated by links (via extend12).

For each inserted pair xy define W_xy={u in R: xyu∈G}. Then W_xy is independent in **both** A_x and A_y. Also for any u∈W_xy the two neighborhoods A_x(u),A_y(u) are disjoint. Indeed these statements follow exactly by testing xyuv for each u,v of R. In particular the sum of the two degrees at u is at most n−|W_xy|. In all cases below even two equally sized link graphs cannot coincide: otherwise W_xy consists of isolated vertices, and a triangle-free graph on n−|W_xy|≤7 points has at most 12 edges, fewer than any required link. This is why the diagonal is omitted in equal-list pairing.

### Low loss, lowloss.js

Suppose d_x+d_y−λ_xy≤47. Relabel so x is low. Then y is also low and r=λ_xy is 5 or 6, or y has degree 27 and r=6. (A point of degree 28 cannot be this endpoint y; it could still be elsewhere.) Deleting x,y gives the following complete list:
    
    d_y    r     |R| (on 12)   (|A_x|,|A_y|)
     26    5          75          (21,21)
     26    6          76          (20,20)
     27    6          75          (20,21)

The script generates both base sizes from the 42,677 size-ten generator by layers 11,12, and finds the indicated links. For each candidate A=A_x (or symmetrically A_y), with d_R(u) the vertex degree in R, discard if d_R(u)+d_A(u) is outside [20,28]: the remaining contributions through the other inserted point are at most six. For u∈W, we also require d_A(u)≤5, d_R(u)+d_A(u)≤27, and d_R(u)≥13+r. This last bound follows from

    26 ≤ d_R(u)+1+d_{A_x}(u)+d_{A_y}(u) ≤ d_R(u)+1+(12−r).

The routine buckets enumerates all independent r-subsets W of the remaining available labels by increasing point masks in each eligible link. Pair links appearing in the same W bucket, requiring disjoint neighborhoods at all w∈W, and testing the old vertex degrees d_R(u)+d_{A_x}(u)+d_{A_y}(u)+1[u∈W] in [26,28] and old pair degrees λ_R(uv)+A_x(uv)+A_y(uv)≤6. On size 75 bases the additional 20-edge links need only be generated when some 21-edge partner has an eligible six-subset. A surviving G would be printed as a thrown exception, not silently rejected.

### Larger loss, near26.js

Now all pair losses are at least 48; apply the claim. It gives one of the following reduced alternatives.

* Q: a ten-point base with exactly 42 triples, and four omitted labels. All their links on the base have 14 edges. Either the four form no triple and all six W sizes are four (four regular lows of type 1), or there is one triple on the four, with all W sizes four except one of size three. More precisely, in the latter case label the 4-set x,y,h,z where h has degree 27 and λ_hx=λ_hy=5, λ_hz=4. The internal triple is hxy and W_xy has size three. All other omitted pairs have λ=4 except hx and hy as stated.
* N: an eleven-point base with exactly 57 triples and omitted labels x,y,h. They form no triple, x,y low, d_h=27, λ_hx=λ_hy=5, λ_xy=4; their links all have 17 edges, and W_xy has size four, W_hx and W_hy sizes five.

To see this, in the 555 case of type 2 one can pick two of the three neighbors x,y with hxy absent since the quartet contains at most two triples. This gives N by deleting x,y,h. In the 554 case use the two degree-five neighbors x,y; if hxy is absent use N, otherwise it is the sole internal triple and one gets Q by deleting all four. The sizes in Q and N follow by subtracting the pair degrees to the other omitted labels from d_x for an omitted x, adding back once each omitted triple through x, and by subtracting the omitted triples through each pair from its pair degree to obtain the W size. The four low labels of type 1 immediately give Q.

For Q and N respectively call W size 4 and 5 big; the size one smaller is called small. On each root R the code forms a graph E of links, joining two when there is at least one big W satisfying the independent-set and disjoint-neighborhood tests. Routine cand(A,B,size) first intersects the eligibility masks for disjoint neighborhoods and degree sum at most n−size. Its bit loops enumerate all increasing independent subsets of the indicated size in A∪B. The leftmost set bit is always the next vertex; passing the suffix excluding both neighborhoods ensures independence. PC supplies exact popcounts of masks on up to eleven points. No candidate buffer overflows since binom(11,5)≤2048.

In N choose the link k of h, then two distinct neighbors i<j in E with at least one small W_ij. In Q with a small pair, first pick its opposite pair k<l, which is a big edge. Then i<j are common E-neighbors with a small W_ij. In Q with no small pairs one can choose k<l<i<j the four link indices in increasing order. All the required big adjacencies including ij are checked in this last case. The order of i,j is immaterial under swapping their labels, as is the order of k,l: in the small-pair Q case the final test tries both possible internal triples ijk and ijl.

For each candidate set of links, row[u]=d_R(u)+∑_x d_{A_x}(u). The old point u remains to gain the number of chosen W masks containing it, at most four in Q and two in N because among omitted labels the link at u is triangle-free. Reject when degree [26,28] is unattainable. Enumerate the W choices from their lists using only the further obvious upper and lower degree tests on partially chosen lists. From completed masks reconstruct all 122 triples, trying the stated internal triple choices. Directly check freeness, degree range, pair cap and all pair losses at least 48. A surviving graph would throw with its literal list.

### Replay

For each script define its named callback before evaluating it, e.g.

    function nearOutput(shard,run) {
      let roots=run(10,x=>console.log(JSON.stringify(x)));
      for(let k=0;k<40;k++) console.log(JSON.stringify(shard(roots,k,40)));
    }

Use lowOutput for lowloss.js. The same index-modulo-40 split as g97-proof.md applies. Cross-shard duplicates can only add work. Completion requires each k in [0,40) to return normally for each script; no timing or hash test affects rejection.

### Larger-loss full result

The file near26-parts.ndjson contains exactly one residue k for every k=0,…,39 with count=40 and each layer-11 stat identical to stats[0] in g97-parts.ndjson. Totals near26-aggregate.json are:

    side roots     links     link pairs   cliques   candidate   final
    Q   41,291  4,762,513   955,912,243     6,202       3,677      0
    N   53,905  3,721,679   882,661,283     5,347          34      0

Thus there is no free G of size 122 with all vertex degrees at least 26, all pair degrees at most six and all pair losses at least 48. This statement uses neither singleton values nor the H-to-G repair assumptions. At its application to H those assumptions enter earlier through the derivation of d=8 and minimum degree ≥26 on an optimum G. The smallest loss is an integer, so every other candidate falls under the loss ≤47 arm.


### Smaller-loss full result and combination

The file lowloss-parts.ndjson contains exactly one residue k for every k=0,…,39 with count=40, initial layer size and both layer statistics identical to the corresponding g97-parts.ndjson values, and the roots count in each case equal to the layer-12 sizes 75 and 76 combined. The aggregate lowloss-aggregate.json is

    roots   link lists   links      search nodes   buckets    trials     W memberships
    38,422  39,273       2,227,752  501,160,640    76,405     1,361,228  2,113,455

    max list   tested link pairs   pass degrees/neighborhoods   pass pair cap
    39,825     215,236,796         0                            0

The largest k=36 residue was checkpointed on consecutive layer-12 roots, lowloss-rescue36.ndjson: [0,300),[300,600),…,[10200,10500),[10500,10581). For restart convenience, the late segments used 75-root subblocks and loaded the same generated root table in blocks of 600; the cache format stores a graph as one line, with each triple mask t encoded as character U+3400+t and no other data. This encoding is one-to-one on masks in [0,4095]. The integrated replay above does not require intermediate files. See lowloss-end.txt for the metadata and interval checks. k=36 contributes 10,500 size-75/76 roots, 1,657,767 links, 118,048,652 pairs, and no survival of the degree/neighborhood test. The calculations are exact finite JavaScript enumeration; not every residue has a separate independent replay.

Because every integer loss is ≤47 or ≥48, the two results prove:

    No free 3-graph G on 14 labels with 122 triples, pair degrees ≤6 and minimum vertex degree ≥26 exists.

Here free means that no four-set spans three triples. For the normalized Boolean problem H is its 130 false triples, pair degrees ≤6 by the separate h6 lemma. If its optimal deletion count d were eight, a maximum free subgraph G would have size 122, inherit the pair cap and have minimum degree at least 26 by g97-proof.md. This is impossible. Together with d≥8 from z0-shadow.md, this strengthens the bound unconditionally in the normalized setting to

    d≥9.

This conclusion includes every residual inventory; it is not by itself an exclusion of d=9 or a proof of nonexistence.

As a cache-integrity cross-check, lowloss-compare.txt reran the generator through layer 12 in residue 36 from its initial root, then compared every decoded triple mask in all 10,581 rows with the cached table. Each matched exactly; lowloss-compare.json records the complete block boundaries.
