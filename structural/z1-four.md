# One zero pair: F is at most four

This proof assumes the published unrestricted Markström–Talbot extremal number 126 on 14 vertices and counts 1,5,75 at 126,125,124 edges, respectively. It uses no older local derivative exclusion, no manifold catalog and no assumption that any coordinate is clean. It applies to any normalized self-dual representative with exactly one zero pair ab. See z2.md for the existence-preserving normalization and the signed Fourier identities; z1-near.md for the one-pair formulas, classification source and attribution of the 75 literal free graphs. Put X=[14] minus {a,b}, W={x∈X:f(abx)=1}, F=|W|. Recall H is the graph of zero triples, and H′ removes all triples of H containing ab. The graph H′ has 126+F edges.

## 1. Component certificate through cost eight

A quartet is bad if h′(Q)≥3. No bad quartet contains ab. Write d for the fewest triple deletions making H′ free, i.e. making every quartet have at most two surviving triples. As in z1-repair.md, one has

    h′(Q) ≤ 2+floor(μ_Q/2),   μ_Q=∑_{S⊃Q, q_S<0}|q_S|.

Group distinct negative quintic supports into connected components under four-point intersections. All negative supports containing any given Q lie in a single component. For a component C let c(C) be its contribution to the half-defect, ∑ m(m+1)/2 over negative magnitudes m. Let d(C) be the smallest number of triples to delete to repair just the bad quartets touched by that component. Then d≤∑d(C). The entire half-defect is eight.

The independent finite lemma implemented in z1-components.js is:

* For each connected C with c(C)≤8, one always has d(C)≤c(C).
* Equality requires all magnitudes one, and C consisting of the sets T+x+y with a common triple T and edges xy of a simple cycle on j=c(C) petals, j≥3.

The checker is run with node z1-components.js; it is standalone. The exact coverage and pruning proof for z1-repair.js in z1-repair.md applies verbatim, with threshold c(C)−1 as the initial best: this asks only whether any assignment can attain or exceed c(C). The sum over quartets of min(2,floor(μ_Q/2)) is an initial upper bound, as deleting independently for each quartet always suffices. A hit is checked for d=c(C)=number of distinct supports, three common vertices, and exactly j petals each of support degree two. Each support outside the core is a pair of petals. Distinctness and connectedness give a single cycle, and the checker also confirms the only possible bad quartets are the j sets T+x, all with μ=2. Assigning weights uses one row per unit of magnitude, and all nonunit assignments respecting cost eight are generated for n≤6 (each doubled support costs two more than its single copy). Seven or eight distinct supports can only be units. Counts of connected unit classes by number of supports 1 to 8 are

    1, 1, 3, 10, 52, 496, 7539, 167168.

At each j≥3 exactly one unit class reaches j in the relaxation. Nonunit class counts with (support count, cost, mass) are

    (1,3,2):1   (1,6,3):1   (2,4,3):1   (2,6,4):1   (2,7,4):1
    (3,5,4):4   (3,7,5):4   (3,8,5):4   (4,6,5):20  (4,8,6):30
    (5,7,6):176 (6,8,7):2407.

None attains its cost. The checker relies on no isomorphism hash: equal canon keys directly witness a row/column relabelling by equality of sorted column masks.

## 2. Eight deletions are impossible, without any older local theorem

Suppose d=8. Every component must attain its cost; there are no other departures at all. In particular t_T∈{−1,0} for every triple, each q is 0 or 1 except for the eight unit negatives, and for any pair ij other than ab

    d_H(ij) = 6+z_i+z_j+t[ij]/2 ≤ 7,

where z_i is one on a,b only. A pair avoiding both has degree at most six.

For each equality component with core T all j possible bad quartets T+x must be bad, each with exactly three triples and q[T+x]=−2. They all avoid ab. If T were present, deleting just T would repair them all. Thus T is absent from H and H′, and all triples consisting of two core points and one petal are present. Each pair of T therefore lies in at least j H-triples. Some such pair avoids both endpoints, so j≤6. This precludes the single 8-cycle. The only remaining partitions are 5+3 and 4+4. Write T,P and U,R for their respective cores and petal sets, taking j=|P|≥4. No H-triple can serve two bad quartets, since otherwise deleting that triple first and one per remaining quartet would repair everything in at most seven steps. In particular |T∩U|≤1: a common pair would lie in eight distinct H-triples, impossible.

For u outside T write v_u=q[T+u]/2. The identity ∑v_u=q[T]=4−t_T≥4 holds since T is true and avoids ab. For each x∈P one has v_x=−1, with the two unit negatives through T+x leaving **no positive quintic** through that quartet. Therefore the positive excess above one at nonpetals satisfies

    ∑_{u outside T∪P} max(0,v_u−1) ≥ 2j−7.

We detail when v_u≥2 is possible. For every pair ij⊂T such that iju does not contain ab, the signed graph of q on extensions of iju by two further vertices has total weight q[iju]=4f(iju)−t_{iju}≤5. Its signed vertex degrees are even; the degree at the remaining point of T is 2v_u≥4. Thus that graph requires a negative edge: a simple nonnegative even graph with at most five edges cannot have degree four. This negative must come from the other component U+R+R, since u is not in T∪P.

First let T+u avoid ab. Then the preceding requirement holds for all three pairs of T. If T and U share a point p, the other two points y,z of T must be adjacent petals of R and u∈U, because some U-support contains yzu. But puy and puz then both lie in H, making v_u=2−h(T+u)−f(T+u)≤0, a contradiction. If T and U are disjoint, all three points of T must be mutually adjacent petals of R; hence R=T and |R|=3, and u∈U.

In the 5+3 case the required excess is at least three. At most one u can make T+u contain ab, and then v_u≤3 by the quartet formula. So there is a nonexceptional excess point. We have just proved R=T, with disjoint cores. In this situation U∪T cannot contain ab: U itself avoids ab, and every U+x with x∈T is bad and avoids ab. Any exceptional excess point u completing ab with T is also impossible: choose ij⊂T avoiding both endpoints; the requirement of a U-support through iju forces u∈U since i,j are both petals. Consequently all three u∈U must have v_u=2, so T+u has neither an H-triple nor true quartet value. Choose distinct u,v∈U and S=T+u+v. Its only H-triples are the three uvx with x∈T. Each quartet ij+u+v with ij⊂T has two H-triples and is contained in just one negative quintic, U+i+j. Thus its value under f is zero by the quartet formula. All five quartets inside S are now false, whereas h(S)=3. Ordinary quintic inversion gives

    q_S=5+f(S)−h(S)−∑_{Q⊂S, |Q|=4} f(Q)+z(S)=2+f(S),

impossible.

In the 4+4 case each core requires an excess point, which must complete ab as the opposite case would require a 3-cycle. Thus both cores contain an endpoint. They cannot both contain a: every support then omits b, and choosing the two nonendpoints of the first core shows a negative through them and b would be required. The same holds with a,b reversed. So T contains a and U contains b. No support of either component contains both endpoints. If the cores share x, write T=aix,U=bjx. The required negative through bix comes from the second cycle and requires i among its petals. Hence bix∈H, and q[bix]=−t_{bix}≤1. Exactly two negative supports contain bix, leaving at most three positive ones, contradicting q[T+b]≥4.

Finally suppose T=aij and U=bkl are disjoint. The same requirement through bij shows i,j are adjacent petals of R, and similarly k,l are adjacent petals of P. The signed graph through bij has sole negative edge kl. Its signed total weight is at most five, so there are at most six positive edges. The vertex a has signed degree at least four. It cannot be positively adjacent to k or l, since T+k and T+l are bad and admit no positive quintic. Thus at least four distinct neighbors of a and the two vertices k,l all need odd residual degrees after removing a and the negative edge. This requires at least three more positive edges, exceeding six in total. This last contradiction proves d≤7.

## 3. Simultaneous extension and common-link test

Take a free G⊆H′ of maximum size. Put

    K=∑_Q max(0,h′(Q)−2),    N_ab=∑_{S⊃ab, q_S<0}|q_S|.

Then K+N_ab≤16. Indeed, K≤(1/2)∑_{Q bad}μ_Q. A unit negative S avoiding ab has at most seven H-triples by the quintic inversion above, so at most four of its five quartets are bad (five would require ≥15 incidences compared with 2h(S)≤14). It contributes at most two to the bound. A heavier S avoiding ab contributes at most 5m/2≤m(m+1). An S containing ab can meet at most two bad quartets, so contributes at most m plus a further m to N_ab. Each negative contributes at most twice its half-cost in total. If K+N_ab≥15 all eight half-units must be spent on negatives, in particular all s_i are baseline.

The intersection L of the links of a,b in G restricted to X minus W satisfies |L|≤N_ab by z1-near.md. For a missing triple e define c_G(e) to be the number of points x outside e with h_G(e+x)=2. Each addition e∈H′ minus G has c_G(e)>0 by maximality. Also

    ∑_{e∈H′ minus G} c_G(e) ≤ K.

A quartet with two G-triples contributes exactly h′−2 to the left, including the case of two added triples. No other quartet contributes. In particular the price sum of the d smallest positive prices plus |L| cannot exceed 16.

For F=6 and d≤7, G has 125 or 126 edges. The six smallest prices at 126 sum to 24, the seven smallest positive prices at 125 sum to at least 22. A zero-price addition cannot occur by maximality. For F≥7 the same price bound at 126 or ex=126 suffices; alternatively use z1-repair.md. For F=5 and d≤7, G must have 124,125 or 126 edges. The joint test in the checker below excludes all of these. It also excludes F=3 or 4 whenever G has at least 124 edges.

When price plus |L| is at least 15, the baseline singleton values imply the degree ceilings

    d_H′(x) ≤ 23+F for endpoints, 29 on W, 28 otherwise.

Indeed the exact degrees are 24+F−s_x at the endpoints and 29−s_x+1[x∈W] elsewhere. In the search first require that G obeys the ceilings. An addition must avoid containing ab and all vertices already at their ceilings. After this filter the price bound still holds. Finally enumerate all d-element sets of allowed additions by increasing position in the positive-price list, charging used degree at the three vertices. If the cheapest remaining price times the number still needed would take the bound above 16, no completion is possible. After all additions every ceiling must have slack zero or one. No other requirements are needed.

## 4. Verification and scope

Run these from one directory:

    node z1-components.js
    cat z1-near.js z1-cost.js | node
    cat z1-near.js z1-joint.js | node

The latter two start by checking all 75 supplied free size-124 classes and their distinct isomorphism invariants as described in z1-near.md. They independently generate one free 126-graph and five pairwise inequivalent free 125-graphs by deleting one edge. Their completeness uses the published counts, not a claim about a universal blowup structure. For every graph use every unordered zero-codegree pair as ab, and every F-element subset of its twelve other vertices as W. No orientation of the endpoints is relevant. The 126/125/124 price prefixes and the joint checks are all small-integer computations.

Joint checker V8 results, counters ordered as total markings / pass price / pass vertex caps / pass filtered price / nodes entered through an addition / complete addition lists:

    F   size  classes  counters
    3   126     1      880 / 0 / 0 / 0 / 0 / 0
    3   125     5      5060 / 0 / 0 / 0 / 0 / 0
    3   124    75      71500 / 0 / 0 / 0 / 0 / 0
    4   126     1      1980 / 0 / 0 / 0 / 0 / 0
    4   125     5      11385 / 0 / 0 / 0 / 0 / 0
    4   124    75      160875 / 15 / 3 / 0 / 0 / 0
    5   126     1      3168 / 0 / 0 / 0 / 0 / 0
    5   125     5      18216 / 0 / 0 / 0 / 0 / 0
    5   124    75      257400 / 40 / 38 / 10 / 748 / 0

No price-plus-|L|≤14 case reached the degree step: the checker would report such a marking as unexcluded rather than assume a baseline there. This proves F≤4, and if F=4 the minimum deletion distance is exactly seven, giving an extremal repaired size of 123. Nothing in this proof excludes a residual F≤4 case in general. No novelty claim is made.