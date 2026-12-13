# One zero pair: F is at most two

Start from z1-three.md: for the normalized self-dual one-zero-pair case, F=|W|≤3 and the minimum deletion distance d of H′ satisfies F+4≤d≤7. This note excludes F=3. It uses the component checker and incidence lemmas already proved in z1-four.md, z1-high.md and z1-petal3.md, plus the explicitly identified independent local finite lemmas below. It assumes neither the old all-pair-one existence reduction nor any unbundled derivative proof. The earlier external Markström–Talbot graph counts are still needed for the implication F=3 ⇒ d=7.

## Local guards

Write ab for the zero pair; X is the other twelve points, W={x∈X:f(abx)=1}. The low points are X minus W. A departure is a singleton outside 1/2, a cubic outside −1/0, or a quintic outside 0/1. Cost always means half-defect. At a low point v put p(Y)=f(Y+v)−f(Y) over the other thirteen coordinates. This is a complement-even ternary polynomial of degree at most four, with p(0)=1, p(e_i)=0. Its ordinary quadratic coefficient a_e=f(v+e)+1−f(e) is binary: even at e=ab this is one, since v is low. Set c=s_v, b_e=−t_{v+e}, q_D=q_{v+D} and T_r=(1/2)∑_{D⊃r}q_D. Then for pairs e, triples r, quartets D and arbitrary Y in the thirteen labels,

    16p = c − ∑ b_e χ_e + ∑ q_D χ_D,
    p(Y)=1−|Y|+∑_{e⊆Y}a_e−∑_{r⊆Y}T_r+∑_{D⊆Y}q_D,
    ∑_{D⊃e}q_D=4a_e+b_e,    ∑_{D∋i}q_D−∑_{e∋i}b_e=8,
    ∑_{D∋i}q_D=2∑_{e∋i}a_e−4,    ∑_e a_e=49+c.

These follow by character expansion and summation, and T is integral by ordinary inversion. Only local constraints on p are used. In particular, in all-pair-one presentations of the following lemmas replace a_e=f(v+e) by the displayed actual ordinary coefficients.

* With no departures through v apart from negatives, a low point is incident to at least two negative supports. Use the finite derivative lemmas literature/free/free.md and literature/single/single.md with their exact companions. At c=1,2, b binary and q baseline except two unit negatives sharing three labels, the finite lemma spectral/overlap4deriv.md rules out p. Thus a low point incident with exactly two unit negatives cannot have their ambient supports overlapping in four points. Only the two unit magnitude case is needed.
* With no negative through v and at most one other cost-one departure through v the same derivative is impossible. The singleton 0 or 3 case uses the independently enlarged baseline lemma literature/singleton/singleton.md. One exceptional b_e∈{−1,2} at c∈{1,2} uses literature/pair/specialpair.md. One doubled nonnegative quartic is excluded by the next paragraph. These are not transferred global no-free statements.

For completeness, the private-tip argument used for a doubled quintic is the local version of Towell, supplements/residual-six/THEOREM.md §3, pinned in z1-guards.md. If the only nonnegative departure is q_D=2, v∈D is low and u∈D minus v, then **some negative support contains both v,u**. Otherwise the ordinary triangle link of vu has exactly one doubled triangle xyz, other weights 0/1 and baseline cubics. Its ordinary point links have total weight 0,1,4 or 5 and even degrees. At x,y,z the unit residual is a triangle (weight two cannot be a nonempty simple even graph); elsewhere each link is empty or a 4/5-cycle. No unit triangle can contain two of x,y,z: if xyr were unit, the residual triangle at x forces xys,xrs for some s, and the residual at y forces yrs with the same s by counting unit cofaces of xy. Then the ordinary r-link contains a triangle, impossible. Thus the unit triangles give closed surfaces with exactly three degree-three vertices and all others degree four/five. With n active vertices the signed weight is 2n−4 by the ordinary pair-link count, so the unit triangle count is 2n−6 and χ=3. Each component has positive χ≤2. A χ=1 component has exactly six vertices, all of degree five: Euler forces ≥6 by the edge bound, curvature forces ≤6. On at most twelve vertices χ=3 therefore leaves a χ=2 component of at most six vertices containing all three degree-three points. Its curvature equation 9+2n₄+n₅=12 leaves the impossible cases of degree five on five points, or three degree-five universal vertices with three degree-three vertices on six points. In the latter, each degree-three point uses three distinct triangles and no two such points meet, exceeding the eight triangles available.

By z1-high.md every high point and at least one endpoint are dirty. Thus the union of **all** departures covers at least thirteen points in the present setting: the total nonnegative residual is at most one because d=7 and negative cost must be at least seven. Every low point lies in a negative, and in the residual-zero case the stronger incidence tests above also hold.

## Complete cost partition

Write c⁻ for total negative cost. Since 7=d≤∑d(C)≤c⁻≤8, at most one cost unit can be lost between the components and the repair. A component attaining its cost is called full. By z1-four.md it must be a unit j-cycle (j≥3) with core T, petals P and negative supports T+xy for the edges of a simple cycle on P. Every T+x, x∈P, is bad, with exactly the three H′ edges other than T, and q[T+x]=−2. A full cycle has j≤6: some pair ij of T avoids the endpoints, so d_H(ij)=6+t[ij]/2≤6 even with one residual cost-one exceptional cubic (at most +1 and the degree is integral).

If c⁻=7, every component is full. Thus the only partition is 4+3, with a residual singleton 0/3, cubic −2/+1 or quintic +2. If c⁻=8, the union of the negatives alone covers at least thirteen vertices. No connected family can do this: starting from one 5-set each new overlapping set adds at most one point, and there are at most eight supports.

Consider nonunit weights at c⁻=8. A nonunit component cannot be full. It therefore has d(C)≥c(C)−1 and all other components must be full, so c(C)≤5. The exact weighted table in z1-repair.md leaves only a single doubled negative at cost three and repair two. The remaining cost five must be a full 5-cycle. Their combined union is at most 5+8=13, so they are disjoint. The clean pair petal inequality of z1-repair.md rules out this full 5-cycle: any core pair avoiding both endpoints is untouched by all other departures outside the cycle.

All remaining c⁻=8 weights are units. With exactly two components, at least one is full, of size j=3,4,5,6. The other is a connected family of size 8−j whose relaxed repair maximum is at least 7−j. With at least three components at least two must be full; the only possibilities are 4+3+1 and 3+3+2. In both cases all components must attain their respective repair maxima (0 at a singleton, 1 at the size-two component). In both these cases and the c⁻=7 case the two indicated full cycles cannot share a mandatory H′ triple, since deletion of that triple repairs a bad quartet in each, reducing the total bound by at least one. In the two-component c⁻=8 cases the checker designates only one full cycle; no such disjointness assumption is made between it and the undesignated family.

## Necessary tests for a marked full cycle

1. No T+x can contain ab.

2. For j≥4 put v_u=q[T+u]/2 at each nonpetal u outside T. From q[T]=4−t_T and v_x=−1 on every petal,

       ∑_{u outside T∪P} max(0,v_u−1) ≥ 2j−7−1[t_T=+1].

   Also v_u≤2+z(T+u). For e a pair of T and r=e+u, let m=f(r)+z(r), ν the number of negative supports containing r, and I indicate the sole residual departure contains r. We use

       3v_u ≤ 4m+1+2ν+2I.

   To see this when v_u≥1, the signed graph through r has total weight 4m−t_r and unsigned weight 4m−t_r+2ν. At the remaining point of T its signed degree is 2v_u, so at least 2v_u units of unsigned weight are incident there. At least 2v_u−2I neighbors have odd incident-edge weight since all magnitudes are one except possibly one doubled edge. Even weighted degrees require at least v_u−I units elsewhere. Using −t_r≤1+I gives the bound. The test uses the known m at ab-triples, zero on mandatory H′ triples, or the upper bound one otherwise. In the c⁻=7 case a nonendpoint pair of the four-cycle core must be hit by another departure, else the bound is at most one for all u and t_T cannot be +1. This is the early pairs(7) filter.

3. For j=3 call a core pair clean here precisely when it satisfies the hypotheses of z1-petal3.md. That is, the pair must not consist of an endpoint and a high point, must be contained in no other negative, and must avoid being contained in the sole residual departure. With any such clean pair, there is exactly one exterior point o with v_o=0; each other exterior point has v_u=1. Every exterior u is active for every clean pair e, hence eu is true if it avoids ab. Among the three triples e+u, e⊂T, count minimum and maximum possible H-members using these facts, the mandatory values from both designated cycles, and the known values at triples through ab. By v_u=2+z(T+u)−h(T+u)−f(T+u), a possible o needs maximum ≥1+z, and any point with minimum >1+z must be o. In all cases minimum ≤2+z and maximum ≥z.

4. If two clean pairs meet at i, the common octahedral four-cycle of z1-petal3.md requires for each of its edges uv that iuv either completes ab with a high point, or lies in a negative support or the residual departure. The required positive supports Tuv and eouv for clean e cannot be negative. The test asks whether, for any permissible o, the graph of allowed edges contains a four-cycle. This is equivalent to some two vertices having at least two distinct common neighbors.

## Enumeration and tagged coverage

Run node z1-d7.js. It uses no external data. For two components profiles fixes one *designated* full cycle on three common low-order bits and the next j bits in cyclic order. The other component is generated with next and the exact repair bound of z1-components.js. Every injection of its vertices into reused or fresh labels is tried in attach, with fresh labels in first occurrence order. Distinct components cannot meet in four points on any two supports. The final union has size thirteen or fourteen. No quotient that may exchange the designated and undesignated components is used.

For the remaining cases append places an interchangeable core and interchangeable petals: a triangle cycle has core size three, the connected size-two pair core size four, and a singleton core size five. Every old point receives the role core, petal or absent; fresh labels complete the sizes. Within identical incidence columns of all earlier supports, roles can be required to occur in this order because the points are freely permutable and fix all earlier support rows individually. The same rule selects the sole residual support, when present. A residual singleton is conservatively given neither value-specific restriction. A doubled support cannot coincide with a negative or meet a fully charged bad quartet; any of its pairs not covered by a negative must have both endpoints among ab∪W by the private-tip argument. All points outside the negatives must also be among ab∪W, and at most one vertex can be outside the union of every departure.

Finally mark places exactly two unordered endpoints, three high points, and nine low points, in this order within identical columns of the now complete tagged incidence matrix. Uncovered points must be endpoints. The low incidence and private-tip masks must be accommodated by endpoints and high points. For F<3 the same argument can alternatively be applied by running a separate loop with fewer high points: one should not change actual W values at ab-triples without rechecking. The receipt below is specifically F=3.

V8 counts: profiles entering mark after early masks, then markings rejected by tests 1,2,3,4, then survivors. Counts include harmless redundant representatives.

    full 4 + arbitrary 4    9      0      36      0      0    0
    full 3 + arbitrary 5   20      0       0     80      0    0
    full 4 + full 3 + 1  2754    203   26829      0      0    0
    full 3 + full 3 + 2  7432    414       0  70654   4230    0
    residual cubic −2      69    560   22274     23      1    0
    residual cubic +1      69    560   21568    636     94    0
    residual quintic +2   479    342    1790     50      4    0

There are no profiles entering mark for the other tags. The F=3 contradiction proves F≤2. It is not a one-zero-pair exclusion.

## Extension to d≤6

The argument for d=7 itself (not the step forcing d=7 from F=3) used F≤3 only, except for the final exact marking cardinality. The stand-alone z1-d7-all.js repeats the identical enumeration with mark requiring exactly two endpoints and exactly F high vertices for each F=0,1,2,3. The earlier "≤5 needed" filters are retained unchanged as safe relaxations. All four runs have no survivors. This establishes d≤6 in every normalized one-zero-pair case. Exact receipts [profiles,rejected tests 1–4 then survivors] follow:

    [0,{"full cycles 4":[9,0,0,0,0,0],"full cycles 3":[20,0,0,0,0,0],"full cycles 4+3":[2754,0,0,0,0,0],"full cycles 3+3":[7432,0,0,0,0,0],"residual sign -2":[69,0,112,0,0,0],"residual sign 1":[69,0,103,8,1,0],"residual sign 2":[479,0,0,0,0,0]}]
    [1,{"full cycles 4":[9,0,0,0,0,0],"full cycles 3":[20,0,0,0,0,0],"full cycles 4+3":[2754,0,88,0,0,0],"full cycles 3+3":[7432,0,0,228,0,0],"residual sign -2":[69,14,1219,0,0,0],"residual sign 1":[69,14,1145,65,9,0],"residual sign 2":[479,0,8,0,0,0]}]
    [2,{"full cycles 4":[9,0,0,0,0,0],"full cycles 3":[20,0,0,0,0,0],"full cycles 4+3":[2754,0,2460,0,0,0],"full cycles 3+3":[7432,0,0,6573,123,0],"residual sign -2":[69,123,6469,2,0,0],"residual sign 1":[69,123,6183,251,37,0],"residual sign 2":[479,0,96,0,0,0]}]
    [3,{"full cycles 4":[9,0,36,0,0,0],"full cycles 3":[20,0,0,80,0,0],"full cycles 4+3":[2754,203,26829,0,0,0],"full cycles 3+3":[7432,414,0,70654,4230,0],"residual sign -2":[69,560,22274,23,1,0],"residual sign 1":[69,560,21568,636,94,0],"residual sign 2":[479,342,1790,50,4,0]}]
