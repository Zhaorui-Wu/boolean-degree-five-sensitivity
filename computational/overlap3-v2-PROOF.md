# A coordinate incident to exactly two negatives overlapping in three vertices

## Scope and verification

This is an exact local exclusion in the self-dual all-pair-one branch on fourteen Boolean variables. Write
    16(1−2f) = Σ k_S χ_S,   χ_S(x)=(−1)^{|S∩x|}.
Assumptions: f(∅)=0, f=1 on singletons and pairs, f is Boolean, self-dual and of real degree at most five. On supports containing a marked coordinate o assume the zero-residual restrictions: k_o∈{1,2}, cubic coefficients in {0,−1}, every nonnegative quintic in {0,1}. Suppose o belongs to exactly two negative quintics and these intersect in three vertices including o. We exclude the ordered magnitude combinations in the verified ledger below; exchanging the two named blocks makes these unordered cases. This does **not** classify an unrestricted Fourier inventory, and it does not assume no-free, private-coordinate or other geometric exclusions.

The complete standard-library verifier is overlap3-v2.js. Use
    node -e "console.log(JSON.stringify(require('./overlap3-v2.js')(1,1)))"
and similarly with the other ordered magnitudes. In an isolated JS context, eval(source)(1,1) etc. No auxiliary inputs. The single-link pair1 routine is adapted from dual0.js (the disjoint-two-root checker); its coverage is given again below. The ordinary-link surface generator also appears in private3.js. All proof calculations use integer data; divisions by two appearing on even incidences are exact; other half-count inequalities are implemented by the indicated bounds. All mask widths used in bitwise operations are at most 16 relevant bits. Packed strings are internal exact arrays of small code units, not hash approximations. There is no solver, numerical tolerance or timeout conclusion. Diagnostic limits in subsidiary routines are overridden by Infinity by run; any unresolved leaf throws or is reported, not silently dropped.

## Equations

On the thirteen labels other than o define p=Δ_o f, a_{ij}=f(oij), b_{ij}=−k_{oij}, q_S=k_{o+S} for quartets S. Denote the two negative quartets
    Q={a,b,c,d},  R={a,b,e,f},   q_Q=−m,  q_R=−n.
The letters c,d and e,f will be called the two pairs of wings. The shared labels are a,b. Denote the seven other labels by O. The symbols a_{ij} and b_{ij} always mean the indicated bit arrays, never the shared labels. With T_{ijk}=½Σ_{S⊇ijk} q_S, comparison of the two expansions
    16p = k_o−Σ b_{ij}χ_{ij}+Σ q_S χ_S,
    p(X) = 1−|X|+Σ_{ij⊆X} a_{ij}−Σ_{ijk⊆X} T_{ijk}+Σ_{S⊆X} q_S
gives
    Σ_{S⊇ij} q_S=4a_{ij}+b_{ij},     Σ_{S∋i} q_S=8+Σ_{j≠i} b_{ij}.
The constant, linear and quadratic terms in p follow directly from f on levels 0,1,2 and on the triples through o. The coefficients in the multilinear form of p are integers, so every T is integral. Summing the displayed equations and evaluating at the origin gives, for L_i=Σ_{j≠i}a_{ij},
    Σ_{S∋i} q_S=2L_i−4,    Σ_{j≠i} b_{ij}=2L_i−12,
    Σ_{i<j}a_{ij}=49+k_o,    Σ_{i<j} b_{ij}=20+2k_o,    Σ_S q_S=36+k_o.
Thus there are 37+m+n or 38+m+n positive quartets. Always |p|≤1.

A pair contained in neither negative has a simple positive completion graph: its edges are all two-set extensions to a positive quartet. The graph is even at every vertex by triple integrality, with 0,1,4 or 5 edges. It must be empty, a 4-cycle or a 5-cycle. Therefore every triple containing such a pair has T=0 or 1. A positive incidence at a clean pair forces a=1, and in the 5-cycle case b=1.

## Enumerating a single wing link

At c use all positive quartets through c as triangles on the remaining twelve labels. Its three distinguished vertices are a,b,d, with nine exterior slots (including the as yet unnamed e,f). Let ε=m mod 2 and M=m+ε. If ε=1 add a fictitious distinguished face abd. The signed link is this unsigned system minus M copies of abd. Every edge of the unsigned system is even. Distinguished vertex j has degree 4a_{cj}+b_{cj}+M. If M=2, degree 2 is impossible by evenness of its simple link graph, so the choices are 3,6,7. If M=4 the choices are 4,5,8,9. For each other vertex its link is empty, a 4-cycle or a 5-cycle. With z inactive distinguished vertices and V nonisolated vertices including the three distinguished, L_c=V−z. The unsigned face count is 2L_c−4+M, and the numbers of exterior vertices of degrees four and five follow from the degree sum.

oneWing loops over every sorted triple of allowed distinguished degrees and V=6,…,12. In pair1 start with the fictitious face if required and never otherwise add it. Whenever an edge involving a used exterior vertex lies in only one face, complete such an edge. When none does, any odd distinguished edge must be completed. Try all available old labels and the next unused label as third vertex; fresh labels may be permuted freely. A used exterior vertex already even on every incident edge is closed, since a nonempty even subgraph of a single cycle must be that whole cycle. If no edge is open, an unfinished distinguished vertex must receive a face using either another distinguished vertex and a new label or two new labels. No entirely distinguished face is available. If the distinguished vertices are all complete, a missing component starts on three fresh labels. Thus this enumeration covers disconnected possibilities as well. The cuts use degree and face quotas, the lower bound of half the number of odd incident edges for missing faces at a vertex, and closure of every exterior link as a single 4- or 5-cycle. Finally bounded evaluates Δ_c p on every subset of the used vertices and requires absolute value at most two. Its constant is −1, its linear coefficients a_{cj}, the quadratic terms minus half the unsigned edge incidence plus M/2 on distinguished edges, and its cubic coefficients the signed triangles. This follows by differencing the formula for p.

orientedCatalog restores all six orders of the distinguished vertices, with slots 0,1,2 assigned a,b,d respectively. It groups used exterior labels by degree, distinguished adjacency and distinguished-edge faces, and tries every tie permutation of these labels to choose a lexicographically minimal sorted face list. Unused slots have no incident face. This loses nothing because **neither** opposite wing label has been selected yet. Only identical canonically labeled face lists are coalesced. The catalog at d similarly uses distinguished vertices a,b,c. The other wing pair is treated identically with magnitude n.

## Aligning the two links on one side

The two unsigned links agree on their common graph G of quartets through cd, with the same fictitious ab edge convention. G is on a,b and the nine exterior slots. First discard pairs of link records disagreeing on the number of nonisolated exterior vertices of G, either marked degree in G, or a_cd. Exchanging c and d preserves the marked configuration, so use weakly increasing records. pairSearch tries every isomorphism of G fixing a,b, with these explicit symmetry conventions:
* In the first link the nine slots are assigned in an order prioritizing graph adjacency and activity. Slots with a_cx=0 are last: they are entirely unused in that link. Order the images of these unused slots increasingly.
* Unused slots on the second side can always be taken in their order of first appearance. This is compatible with the previous rule: first map the used slots of the first link, choosing the first available unused target whenever needed. Then sort the remaining targets for the unused first-side slots. All such unused labels are interchangeable until the later selection of the opposite wings.

For a subset X of the eleven common labels write
    D_c(X)=p(X+c)−p(X),   D_d(X)=p(X+d)−p(X),
    H(X)=p(X+c+d)−p(X+c)−p(X+d)+p(X).
decode computes the full tables by subset summation using the signed links (take converts the incidence counts). All four values are p(X) plus one of
    0, D_c(X), D_d(X), D_c(X)+D_d(X)+H(X).
In particular start with p(X) in [−1,1], except the empty set is 1, singletons 0 and pairs in [−1,0]. Intersect with [−1−D_c,1−D_c] to give [l,r]. Necessarily
    −1−r−min(0,D_c+H) ≤ D_d ≤ 1−l−max(0,D_c+H).
check tests these necessary inequalities for every subset of the partially assigned common labels. Any genuine complete alignment passes every prefix. No unknown monomial involving only common labels is set to zero.

### Ordinary-vertex projection during alignment

For an exterior x other than e,f, the positive triangles in its link on the other twelve labels form a system on L_x active vertices with 2L_x−4 faces, every used edge of degree two and every vertex link a 4- or 5-cycle. Exactly 2L_x−12 vertices have degree five. surfaces enumerates all such systems for L_x=6,…,12. Fix a degree-four root when L_x<12 (one exists) or a degree-five root otherwise, and label its neighbors cyclically. Complete any open edge in turn, trying old vertices and the next unused label; add a triangle on three new labels when beginning a new closed component. A closed component uses at least six vertices: a vertex needs at least four neighbors and a five-vertex component would have total triangle incidence 20, not divisible by three. The cuts enforce open-edge, remaining-degree and degree-five quotas and exclude closed 3-cycles. This gives 1,2,4,2,1,0,2 representatives, with duplication allowed.

For two active vertices c,d of such a system let J be their common neighbors and r,s their degrees. checkSurfaces checks for every ordered pair in the generated systems:
1. If adjacent, |J|=2, or |J|=4 and r=s=5.
2. If not adjacent, |J|≠1, and |J|=0 or |J|≥4 requires r=s. The two vertex-link graphs induced on J coincide and have at least |J|−1 edges.

During matching, membership of x in G gives adjacency of c,d at x. The two wing catalogs give their links at x. For the partial assignment, the number h of identified common neighbors is a lower bound and h plus the smaller remaining unused neighbor count is an upper bound on |J|. compatible uses only the necessary consequences of 1 and 2 under these bounds. It compares induced edges on already identified common neighbors, enforcing the lower bound on edge count only when no further common neighbor is possible. A failure forces x to be e or f, so reject only after more than two such exceptions. The completed alignment records all required exceptions.

### Other forced opposite labels

For x among the nine slots and y any other common label, the edges of the completion graph at xy through c,d are already known. If xy is clean, any such edge forces p(xy)=0, so test the four translated values with that choice. If cd is an edge of this graph, c,d may not have an additional common neighbor (triangle). If cd is absent and both have neighbors, they must have a common neighbor: two nonadjacent active vertices of a 4- or 5-cycle do. collect applies these rules; when one fails, xy must be in the opposite negative, so every exterior endpoint belongs to {e,f}. Keep at most two required slots. The packed alignment retains the two catalog indices, required mask, and the entire nine-slot bijection.

## Opposite-wing matching

Do this construction separately for magnitude m (the c,d side) and n (the e,f side). On each side, choose any two of the nine exterior slots as the opposite wings, requiring the selected pair to contain the required mask. Initially name them by slot order. A placement now knows every positive quartet touching its own wing pair, as well as all monomials involving that pair.

To match placements use all eight choices of swapping the two shared labels, the two wings on the first side, and the two wings on the second side, when transposing the role names of the second placement into the first. These are relative alignments, **not** equivariance assumptions. The only other unknown labeling is a bijection of their seven residual slots. A crossing pair is one of ce,cf,de,df, and a crossing quartet contains a crossing pair. The following data must agree:
* the four activity flags of the crossing pairs;
* all crossing quartets within the six named vertices;
* at each residual slot y, the crossing triples within the six named vertices extended by y, and the four flags indicating which crossing pairs extend with y and some other residual slot;
* on each pair of residual slots, the exact crossing pairs completed by that pair.

The first three items, with the seven slot records sorted as a multiset, are the exact key transKey after the indicated action. The code encodes a crossing triple among 12 possibilities, a crossing pair among 4, and a crossing quartet among 13 in-core possibilities. There is no truncation. Every crossing coefficient is 0 or +1. Agreement of keys guarantees in particular equality of the crossing quartet count: the numbers in the first two types are direct, and for the two-residual type the number of edges at each vertex and color follows from the cycle degree after the specified core neighbors are accounted for. Alternatively this count is used only as a necessary estimate for a successful alignment, where equality is guaranteed. In assign every possible slot bijection with equal vertex records and the last, exact edge test is tried. Thus all mixed quartic coefficients agree. No unsupported coupling is inferred from a key collision.

Let K be the number of already specified positives: the two one-side counts minus their common crossing count. Reject if K>38+m+n and put M₀=38+m+n−K. The remaining nine labels Y are a,b and the seven slots; every unknown quartet lies entirely in Y and is binary. In part, A.cnt counts known positives through each singleton, pair and triple in Y from the first side. B.cnt counts those from the second side avoiding the first wings, so together they count positives once. Subtract m+n for signed counts at a,b and the pair ab, never on a triple in Y. Every triple in Y contains a clean pair, and all pairs except ab are clean.

### Range and assignment cuts

The two-wing difference tables also give all sixteen translates by subsets of the four wings. For X⊆Y and J⊆{e,f}, the second side gives p(X+J)−p(X). The first side then gives the four shifts from p(X+J) by c,d. Hence all sixteen differences D are known and
    p(X) ∈ [−1−min D, 1−max D].
baseValues and coreBound first do this for X⊆{a,b} alone; require p(∅)=1 and p(singleton)=0 and track the allowed possibilities p(ab)=−1 or 0. In residualFilter the calculation is performed for every nonempty X⊆Y after the seven labels have been matched. For a pair p(X)=−1+a_X; if a pair other than ab has known positives, a_X must be 1. A possible active pair needs the signed count to be able to reach 4. For a triple require some value in its interval between
    −3+Σ_{pairs in X} min a   and   −2+Σ_{pairs in X} max a−1_{known positive through X}.
These bounds use T_X∈{0,1}, necessarily 1 if there is a known positive. The total number of active pairs inside Y must be 50 or 51 minus the known activities touching wings. The count attributed to a side includes all activities touching its two wings, including the mutual pair; subtract the four crossing activities once.

For clarity, assign also makes the following early tests before or during the slot DFS. No such cut requires a decision on an unspecified coefficient.

* The signed count at ab must be able to reach one of {0,1} if inactive or {4,5} if active using at most M₀ additional positives.
* A known odd incidence on a triple in Y must be repaired. Before alignment the absolute difference of the two counts of odd triples is a lower bound on the number remaining odd. This and the count of odd triples among already matched labels are bounded by 4M₀.
* At a vertex with known signed incidence w, let h be its known activity with the four wings. Its final signed incidence is 2L−4=8+Σ b and L≤h+8. Thus w≤20, w≤2(h+8)−4, w+M₀≥8. No lower bound from a partial sum of b-flags is used.
* Clean pairs have positive count at most five, and triples in Y at most two. An odd triple cannot touch a saturated pair. Over the clean pairs already matched, every positive count forces activity and a final count at least four. The summed deficits cannot exceed 6M₀, and the number forced active cannot exceed the total available activities inside Y.

The use of the first two signed singleton counts for a,b is deliberate. Those two labels lie in both negatives, unlike the seven ordinary vertices.

## Completing the nine-label residual

For each aligned record surviving all these tests and each k_o=1,2, the number of positive quartets remaining is 36+k_o+m+n−K. Enumerate them without repetition among the 126 four-subsets of Y. The numbers of required active pairs, the range bounds, and signed incidences are used jointly.

Each triple of Y must have final incidence 0 or 2. Call it open when its current incidence is one. Adding a quartet changes the number of open triples by an even integer, and can correct at most four. If none are open, a nonempty completion needs at least five quartets: each of the first quartet's four triples needs a distinct companion. For positive remaining budget d:

1. A pair with current signed count w and t incident open triples needs final count at least w+⌊t/2⌋ (even the stronger ceiling bound is valid). Check that some admissible activity permits its final amount within the remaining d increments. Inactive permits only zero, except ab may also end at one; active permits four or five. Require enough and not too many possible active pairs. The total minimum required pair increments cannot exceed 6d.
2. At each vertex, combine its known wing activities with lower and upper residual activity counts for the interval of L. Its final signed incidence is even, equal to 2L−4 and at least eight. If t open triples contain this vertex, it needs at least ⌈t/3⌉ more increments. Check compatibility with d and that the total minimum increments are at most 4d.
3. Disallow a new quartet already used or saturating a previously saturated vertex, pair or triple. If an open triple exists, choose one with the fewest legal completions and try all of them. If none exists but there is a mandatory pair deficit, try the legal quartets containing one such pair; otherwise try all. In a branch starting with no open triple, previously tried alternatives are blocked for later choices at that level since every completion contains a first member of the branch list. Repetition of distinct orderings is otherwise harmless.

At a full leaf the pair counts give the binary coefficients and triple counts give T. The subset transform reconstructs p on Y and checks all previously obtained intervals. Independently terminal puts the nine residual labels at bits 0,…,8, the first wings at 9,10, the second at 11,12. It checks exact agreement of crossing quartets under that bijection, takes the union of the known positives with the residual list, and sets q_1539=−m, q_6147=−n. It derives k_o from the signed total and b from the pair sums. Direct character evaluation of
    k_o−Σ b_{ij}χ_{ij}(X)+Σ q_S χ_S(X)
must always lie in {−16,0,16}; any violating X certifies rejection on its own. Each receipt records these terminal positive masks and violations when there are any leaves. For the cases below no valid derivative remains.


## Final ledger

All six unordered cases m,n ∈ {1,2,3} are excluded by this verifier. The complete receipts are overlap3-v2-11.json, overlap3-v2-12.json, overlap3-v2-13.json, overlap3-v2-22.json, overlap3-v2-23.json, overlap3-v2-33.json. For each magnitude, the single-wing leaves, oriented classes, coarse pair comparisons, aligned records and retained aligned records are:
    
    m   leaves   oriented   comparisons   aligned   retained  [requiring 0,1,2 opposite slots]
    1      104       199        5298       47549      46294   [2795,10669,32830]
    2     1606       399        9643       61113      54750   [5194,19068,30488]
    3      520       406       11905       20241      15254   [403,3321,11530]

The joint ledger lists all keyed pack comparisons (r.raw), pass the positive count budget (r.ok), pass the restricted four-wing test (r.passed), exact seven-slot matches reaching the final range stage (r.stats[4]), pass that stage (hist[0]), number of residual recursive calls (counts[0]), terminal incidence candidates (counts[3]), survivors. Counts record actual visits, including any harmless multiplicity; they are not counts of inequivalent truth tables.
    
    m n       keyed    budget      core     matched     range      calls  leaves  survivors
    1 1     7137064   1864404   1357370       62670      3118     847608      16          0
    1 2     5440620   2607346   1630668      169248     54648    2166600       0          0
    1 3      411996     49452     35204        4680         0          0       0          0
    2 2    22768382  14315268   1558374     3311760       576      85536       0          0
    2 3     4531770    562272     50384       47712     34560     210816       0          0
    3 3     2124926   1461400    918752           0         0          0       0          0

For (1,1), all sixteen incidence leaves have k_o=2. For eight the direct Fourier check first gives −32 at mask 13, and for eight at mask 14. This contradicts the ternary derivative condition independently of other range checks. All six exception arrays are empty. No time, node, or matching cap is used.

The optional bounded-replay driver overlap3-batch.js is called as

    node -e "console.log(JSON.stringify(require('./overlap3-batch.js')(require('fs').readFileSync('overlap3-v2.js','utf8'),1,2,8)))"

For N right packed records, part i keeps [floor(Ni/p),floor(N(i+1)/p)) in record indices, each record being twelve code units. All left records are retained each time, and all eight relative orientations, bijections and recursive solves for a right record are processed in the same partition. This is a partition, not sampling. Fixed left counts A and distinct are checked equal; other counters add, mx takes the maximum, terminal records concatenate in order. Receipts for (1,2) and (2,2) used respectively 8 and 24 consecutive parts, with aggregation as in overlap3-batch.js. The separate per-part records overlap3-v2-mn-i.json have i=0,…,p−1 and store each partial result under D together with the exact interval and replay time. All other pairs used direct calls to run. The total matched count can include harmless symmetry multiplicities; failure at each terminal is verified on the exact signed data as above.

## Version note

Use only overlap3-v2.js, length 28,269 UTF-16 code units, diagnostic 32-bit FNV-1a 16bcfa0f, and the corresponding v2 receipts. In the original verifier a property-name collision in part() overwrote a proposed partial sum of known b flags with a vector of translated differences for coreBound. Thus one optional lower bound in assign could have rejected additional cases. The revised source removes that test entirely. The coreBound vector itself is still necessary and used with its intended interpretation. All six reported results are from fresh full runs after removal; the older assignment counts should not be relied on. The pairing enumeration before part() and assign was unchanged.
