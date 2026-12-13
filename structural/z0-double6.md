# Two negative doubles with six negative units: current exclusions

**Current verification route.** Run `node structural/z0-double6-relaxed.cjs` from the package root. It replays all three finite terminal searches with the weaker guard 3 below. The original programs, JSON and tables in the sections that follow preserve the historical counts with a stronger guard; those counts are not needed for the conclusion. The connected-family and raw-capacity arguments are unchanged.

In each of the three programs, the final two entries of the support list N are the heavy supports A and B, including before insertion of the isolated unit in 3+2+1. In both the preliminary and final tests the wrapper skips guard 3 altogether at v when A∩B={v}. The source substitutions are checked and applied in memory only. The earlier guard cited an unavailable `privateIso2` argument. Its case, an isolated heavy derivative quartet opposite an intersecting heavy and unit, requires precisely this intersection of A and B: removing v leaves one heavy disjoint from the other. Thus the replay does not use that premise, even on a partial list. The preliminary test on a three-hit label only requires a further hit, which may be the isolated unit itself.

Relaxed results (counts of assignments, not isomorphism classes):

* 3+2+1: 42 unit systems. In residual kind 02 the final cuts are 8,439 private, 7,202 sole cubic, 1,692 convolution and 108 pair. In 11 they are 1,410 private, 372 sole cubic, 766 sole positive and 179 convolution; in 20 they are 128 private, 220 sole positive and 192 convolution. Kinds 01 and 10 have no terminal assignments. None is open.
* 4+2: 2,076 unit systems. The original ledger is unchanged: 91, 0 and 2 terminal placements for s=0,1,2, all excluded.
* 3+3: 873 unit systems. The updated counts are:

      s    negative placements    residual placements    2111    path    cap    lone    open
      0                31722                11163         6612    4397    142      12       0
      1                 3676                 5408         2707    2653     48       0       0
      2                 4756                 3743         2402    1301     40       0       0

This note covers all partitions of the six negative unit supports in the case of two negative doubles. Use the normalized all-pair-one setting. By z0-shadow.md, z0-122.md, z0-inventory.md and z0-double5.md we have d≥8, minimum degree at least 25 in every largest free G when d=8, and the pointwise guard and associated expense/concentration bounds. In this note A,B are the two negative double supports; U denotes the six negative unit supports. Connectivity is on U alone under four-point overlaps. The residual half-cost is R₁+R₃+R₅=2, where R_i refers to nonbaseline singleton, cubic, and positive quintic coefficients respectively. Thus each departure contributing residual is of cost one. Write δ_v for the number of all eight incident negative supports. Then

    λ_v = δ_v + r₁(v)+r₃(v)+r₅(v) ≥3,
    ∑_v(λ_v−3)=8−4R₁−2R₃.

Call the latter sum the available slack. Any partial list of negative supports with point degrees m_v consumes an expense of at least ∑_v max(0,m_v−3).

## Connected six

A connected unit family of m≥3 rows has expense at least 2(m−3). Order rows by connected growth. When adding a row from the fourth onward, a predecessor overlapping it in four labels belongs to a connected triple among the previous rows: one can always grow such a triple from that predecessor. A connected triple has at least three labels common to all three rows, so the next row contains at least two of these and raises the expense by at least two.

For six connected units the expense is at least six. Consequently R₁=0, and the residual consists either of two positive doubles or one positive double and one cubic. In both cases δ_v≥2 for every v. A point with no negative violates the pointwise λ bound. At δ_v=1 the point would have to receive both residual hits. With two positive doubles, the derivative exclusions are literature/positive/twoD.md for a negative unit and bool145-alternative-twoD2.md and -twoD3.md for a negative double. With one doubled positive and one cubic use bool145-alternative-posDB.md for either magnitude. These results apply with all other incident t,q baseline; they need no hypothesis on the nonincident departures.

The unit union has at most ten labels. Hence at least four exterior labels belong to both A and B; there are exactly four or the two heavies would coincide. Denote the exterior four-set by X. The unit union has size ten. In any spanning tree of the connected unit family, every label occurs on a connected subtree. Indeed the total number of components of all label-induced forests is 6·5−5·4=10 by counting row incidences minus common labels along tree edges. Every label has at least one component, so equality holds pointwise. Each leaf row therefore has one label, outside its parent row, occurring only at that leaf. There are at least two such private labels, in distinct rows and not sharing any unit. Every private label must be in A or B by δ≥2. Thus there are exactly two, say x,y, and A=X+x, B=X+y.

The six units have 30 occurrences on ten labels, so the total deficit below three in the unit family equals its expense above three, at least six. The two private labels account for four deficit units. Thus at least two other labels z,w each occur in exactly two units and no heavy. They need residual hits. At either z or w, a single residual hit consisting of a doubled positive is impossible by bool145-alternative-pos56.md and literature/positive/pos78.md, the same unit-unit guard as z0-double5.md.

* With two doubled positives, z and w belong to both. Every point of X needs a residual hit as well. No point of X shares a negative with z, so the private-tip lemma forces each point of X into both positives. This would require at least six labels in a five-set.
* With a doubled positive and a cubic the available slack is six. Hence the unit expense is exactly six and z,w are the only two unit-only labels of degree two. In the eight-row negative family the eight points X∪{x,y,z,w} each have degree two and all others have degree at least three. Exactly eight residual incidences are available, one per such point. Both z,w must therefore be in the cubic. The doubled positive consists of five of the six labels X∪{x,y}. It must include both x and y, or it coincides with A or B. But this pair occurs in no negative and is not in the cubic, contrary again to the private-tip lemma.

## Four or five nonisolated units together in one component

The connected-family proof and checker z0-double5.md and z0-double5.js for four or five nonisolated units apply unchanged. In any number of isolated unit rows not a single one can contribute to a repeated unit quartet, and forgetting them in the expense bound is a relaxation. The total available slack is bounded by 8−4R₁−2R₃ just as there. The full C5 obstruction needs only the same upper bound eight, expenditure at least six on the C5 core, and the fact that none of its required petal quartets is internal. Thus 5+1 and 4+1+1 are excluded.

## Other partitions

The raw capacity argument in z0-double5.md requires total repeated unit-quartet capacity at least four. This excludes 2+2+2 and all smaller distributions. It excludes 3+1+1+1 as well. The only partitions not addressed by this note so far are 4+2, 3+3 and 3+2+1.

## Exclusion of the 3+2+1 unit partition

The wrapper runs the relaxed version of z0-double6iso.js, a modification of z0-double5-csp.js. The table below and z0-double6iso.json give the historical counts. The isolated unit I cannot participate in any repeated unit quartet. Therefore all of the 3+2 geometry, heavy cost and touch proof from z0-double5.md is unchanged, including the 42 unit systems for the five nonisolated units, the full unit three-cycle T,P, d=8, and the forced singleton at every label of touch∩T. Available slack is reduced by 4R₁+2R₃ as before and the full three-cycle requires at least three units of expense. Thus a second exceptional singleton is impossible.

Initially place only the five nonisolated units and A,B; call this seven-row list N₀. Forgetting I is valid for all expense lower bounds, since its later appearances can be handled as new incidence hits. The complete negative list N is the five units, then I, then A,B. For the two cost-one residual departures use these kinds, the first digit counting doubled positives and the second counting exceptional cubics; supply a singleton if the digits sum to one:

    20, 11, 02, 10, 01.

In the code the first bits of the masks place I; then come doubled positives, then cubics. Place the singleton separately, respecting touch as in the five-unit checker. A label v with d hits among N₀ needs at least 3−d among the remaining slots, or at least 4−d nonsingleton hits on T including I. A singleton can supply one missing slot outside T. Require I a five-set distinct from every previous row, not sharing four points with any other unit. It may share four with a heavy. As before all residual and negative supports of a given size must be distinct, column symmetry is applied only within identical columns including singleton status, and total-hit and remaining row-capacity tests are lower and upper bounds. For pairs in doubled positives, the private-tip test can now also be met by shared membership in I.

### Exact additional guards

Here and below δ, support magnitudes m,n and intersections refer to the **original negative quintics**, so e.g. overlap four means that after differentiating at the common point the two negative quartics have three common labels. On local derivatives we use the hypotheses in z1-two.md with ordinary binary quadratic a, b_e=−t_{v+e}, c=s_v. An exceptional cubic is b_e=−1 or +2. All statements about exactly one or two further departures mean that all other coefficients incident at that point are baseline. No excluded template is applied to a derivative having an unspecified additional departure.

1. If δ=1 and a doubled positive occurs at the point, both residual departures must occur there by λ≥3. Two doubled positives are excluded for negative magnitude 1 or 2 by literature/positive/twoD.md and bool145-alternative-twoD2.md, -twoD3.md. A doubled positive plus one exceptional cubic is excluded for either magnitude and both signs by bool145-alternative-posDB.md. A doubled positive plus a singleton is impossible by the private-tip lemma: all four other labels of the positive would have to belong to the sole negative. In particular whenever the global kind includes a positive, δ≥2 at every point: a δ=1 point needs both residuals. This is also used while assigning the masks, directly on d+1[v∈I].
2. At δ=2 with a *single* further departure, a doubled positive is excluded at actual overlaps 1,2,3,4 for weights 11, at overlaps 3,4 for weights 12 and at overlap 4 for weights 22. These are precisely bool145-alternative-pos56.md (11 at 3,4 and 12 at 4), literature/positive/pos78.md (11 at 1,2), bool145-alternative-pos6mix.md (12 at 3), and bool145-alternative-pos5dub.md (22 at 4). A single exceptional cubic is excluded here only for actual overlap four and e wholly outside both negatives, for all of 11,12,22 and both signs by literature/pairdual/mix3free.md. The script does not use any δ=2 single exceptional singleton exclusion. For the early membership-mask test when d=2 we test a mask consisting only of one doubled positive, with I absent and no singleton. When d=1 from one of the former units, a mask of I and just a doubled positive with no singleton would give weights 11 and is excluded too.
3. At δ=3 with no residual departure, except when the two heavy supports intersect exactly at the label being tested, exclude whenever any negative A among the three has |A∖(B∪C)|≥3. This is exactly the disconnected-isolated or connected three-private local guard. For the connected cases use spectral/private3.md and spectral/privateMix.md for all weight choices. In the disconnected cases an isolated unit is handled by literature/tri/tri111.md or tri1mixed.md; an isolated double with two opposite units by tri211.md. An isolated double together with another double is outside this test by the stated exception. If all three are disjoint after differentiating, there is an isolated unit since there are only two negative doubles. When this test already applies to d=3 among N₀, one extra hit of any kind (including I or a singleton) is therefore necessary. Recheck the exact condition on N after placing I.

### Degree-ten cancellation test

For every ten-set D, the character coefficient at D of the square of 16(1−2f) is zero. Only two disjoint quintics can contribute. Thus the sum of q_X q_{D∖X} over unordered complementary pairs of five-sets in D vanishes. For each union of two disjoint negative supports or two disjoint doubled positives, the code computes an upper bound on the magnitude of cancellations minus a lower bound on the positive products. It subtracts the actual products for complementary negative pairs and four for a complementary doubled-positive pair. For each remaining negative of magnitude m in D it credits at most 2m if its complement is a doubled positive, or m otherwise. A negative balance is impossible. At the earlier stage, if two disjoint members of N₀ have union D and every member of N₀ inside D already has a negative complement in N₀, the only possible additional negative for any cancellation is I. Require I⊂D, intersecting these domains before deciding its labels.

Finally the same pair, core, tip, cycle and parity tests as z0-double5.md apply to the full support list. Only the first of these tests is reached: there is no assignment past it. Exact final counts (without isomorphism claims) are:

    kind   private   sole b   sole +2    convolution   C3 pair   open
    01         0        0         0           0            0       0
    02      9035     7170         0        1212           12       0
    10         0        0         0           0            0       0
    11      1532      312       574         161            0       0
    20       108        0       208         192            0       0

The frequency of singleton choices at the final tests is zero, with no δ=2 singleton guard used. Thus the 3+2+1 partition is excluded. The two partitions remaining here are 4+2 and 3+3.

## Exclusion of the 4+2 unit partition

The relaxed version of z0-double642.js reproduces z0-double642.json. The local derivative guards are exactly those just listed for 3+2+1, including no single exceptional singleton exclusion when δ=2. The global premises and sign-convolution equation are likewise the same.

### Negative placements

Get all four-row components by the connected generator of z1-components.js (ten classes), retaining those of raw repeated-quartet capacity at least three: the remaining component can contribute just one. Add a fifth and sixth row in order. At each step try every five-set up to permutations of the identical membership columns of the rows already placed, forbid a four-point overlap with the first component, and require a four-point overlap of the sixth with the fifth. Distinct rows are required. Delete duplicates only using the full row/column canon key of z1-components.js, which certifies isomorphism. The starting component remains identifiable by size. Reject partial expense above eight. This yields 2,076 systems.

Let X,Y denote labels occurring in zero or one unit, respectively. In the complete negative system N every point has δ≥1. If S={v:δ_v=1} is nonempty, both residual rows pass through each label of S, and no positive departure is possible, by the previous section's guard 1. Thus only a pair of distinct cubic supports, or a cubic and a singleton, can occur: in particular |S|≤2, and expense is at most four. Try all S⊆X∪Y of size s=0,1,2. Every point of X outside S lies in both A,B, and each in X∩S lies in exactly one of them. Try every assignment of these private exterior points. Points of Y∩S may belong to neither heavy; the others in Y need at least one. Complete A then B by any available labels respecting these conditions and the five-point sizes, including in B every unmet demand of Y. Order A<B as integer masks and exclude equality with a unit.

Let M be the labels of unit multiplicity at least three. The full negative expense is exactly the unit expense plus

    |A∩M| + |B∩M| + |(A∩B)∖(M∪X∪Y)|,

the last term accounting for labels originally of multiplicity two. Apply the same upper bounds on expense. Before residual supports are chosen, relax the degree-ten cancellation test by allowing any complement of a negative not already negative to have positive weight up to two (up to one if s>0), and omit products of two positives. When X is nonempty and s=0 both heavies contain exterior labels, so neither can fit in the union of a disjoint pair of units; the corresponding relaxed test on the six units alone is then valid.

### External repair cost arrays

Fix a minimum internal repair; H* denotes its result. For each component L make a list Q of its quartets of unit multiplicity at least two. For each mask m of that list enumerate the assignments with exactly these selected quartets bad in H*, using every possible three-face choice, or all four at multiplicity four. Check forced presence/absence consistency, at most seven present triples in any unit, and at most two present faces of each unselected quartet of every unit of L. Every unselected quartet lying in such a unit really is free: a bad H* quartet needs at least two units sharing it, and those units are in this component. No freeness test elsewhere is used.

Obtain the exact minimum deletion count for the selected requirements by branching over every remaining face of the first quartet where more than two faces survive. For each mask take the maximum of these minima (zero if no assignment), then maximize over all submasks. Thus D[m] is an upper bound when only those quartets may be bad. These computations are on H*; unselected quartets originally bad but repaired by the first step cause no problem.

If D is queried using the external quartets of each list, write d₄,d₂ for the resulting upper bounds, s_ext=d₄+d₂ (unrelated to |S| above). Use

    h_max = 4 + 1[∃Q in either list inside A but not B]
              + 1[∃Q in either list inside B but not A].

Indeed these are necessary mark positions on the respective sides, h≥5 requires at least one, and h=6 requires both, by z0-double5.md. Reject h_max+s_ext<8. At equality, the actual h and both projected minimum external covers must attain their respective bounds for *every* minimum internal repair. If d₄=4 in this equality case, the four-unit component attains the unit bound in z1-four.md and z1-components.js, applied to H*: every H* quartet in the component obeys h*≤2+floor(μ_unit/2), and the same unit-local seven-triple bound holds. Thus the four supports form a full C4 with common core triple T. The only candidate bad quartets are the four T+x; all must be bad, each has three H* faces, and none contains T as a present face, since deleting T would then repair all four. For each fixed core vertex we can choose four deletions through it, choosing the internal repair and other projected cover independently. All three core labels would consequently have s_v≤0 by the concentration rule for d=8. This would cost at least three singleton units in a total residual of two. This justifies the equality-and-d₄=4 rejection in boardinfo.

### Residual assignment

Use codes P,B,S for a doubled positive, exceptional cubic of either sign, or exceptional singleton. This S in a two-letter code is not the private-label set. Reject codes violating the expense budget, the restrictions for s>0, or the combined hit demands below.

* low comprises the labels of δ=2, requiring one hit. hard3 comprises labels of δ=3 with three or more private labels in some incident support, requiring one hit by guard 3. Labels of δ=1 need both hits. Thus the minimum number of residual incidences is |low|+|hard3|+2s.
* The subset double of low for which a sole positive hit is forbidden by guard 2 needs both positive supports in PP, adding one demand per such label. In PB or PS all these labels must belong to the nonpositive support.
* For each surviving code enumerate residual supports of sizes 5,3,1 as indicated, respecting the preceding demands, with both supports through all labels of δ=1. Equal-size supports are ordered as integer masks. Require distinctness from fixed supports. For a positive support, both endpoints of every pair which it contains but which no negative contains must also be in the other nonsingleton support (the private-tip lemma). Recheck the full guards 1–3 of the preceding section and degree-ten cancellation with the actual doubled positives.

### Terminal coverage and concentration

The script verifies that every surviving assignment has no singleton departure, |A∩B|<4, h_max+s_ext=8, d₄=3, and that no repeated quartet of the four-row component lies in either heavy. Put W equal to the intersection of the two-row component.

* At h_max=4, W is external and d₂=1. There is no internal four-count quartet, so both heavy costs are two. For any designated vertex of A or B, the edge replacement argument of z0-double5.md lets us choose an optimal repair on that side containing a deletion through that vertex. These choices can be combined independently as there is no shared four-count quartet and the cost sum is four. Each label of W can also receive a deletion by choosing one of the three surviving faces of W through it; if the first step already fixed W we would not have d₂=1.
* At h_max=5, W is internal and is the only possible mark, hence a four-count quartet. The two heavy costs are three on its side and two on the other. As in the preceding bullet each heavy label is touchable: for cost three regardless of four-count vertices, and for cost two because that side has no four-count vertex. The union of any chosen minimum repairs has cost at most five, hence exactly five here. Every label of W is touched by the compulsory two distinct deletions of its faces.

It follows that for every v∈A∪B∪W some choice outside the four-row component touches v. The H* pattern inside the four-row component could depend on this choice. This is why the checker uses a uniform intersection across *all* assignments of projected cost three, even allowing different bad masks.

In each cost-three assignment, take the union over all minimum three-deletion covers of the intersection of the labels in their three deletion triples. This is the set of vertices individually eligible for three hits. Intersect these sets over all such assignments to obtain capAll. Likewise in one assignment, recognize all full C3 subfamilies: require three unit rows with common core T of size three, six labels in union, every T+x selected bad of unit multiplicity exactly two, and T forced absent. Take the union of their core labels; intersect these unions over the cost-three assignments to get starAll. A nonempty family of assignments is explicitly required. The recognized T+x have three H-triples originally, since each is external with unit multiplicity two.

If capAll meets A∪B∪W, first choose an outside hit at that vertex and then a compatible three-hit cover in the resulting H*. This contradicts minimum degree 25 since the singleton is baseline. If a vertex in starAll has negative degree three and no residual support through it, it is an otherwise untouched core vertex of a full C3, contradicting z1-petal3.md. These tests exhaust the terminal assignments.

The receipt counts by s are:

    s     negative placements after prefilters    residual placements    cap contradiction    C3 contradiction
    0                    1425                            91                    71                   20
    1                       2                             0                     0                    0
    2                       2                             2                     2                    0

The terminal four-row masks are [31,62,61,59] and [31,62,61,91]. This excludes the partition 4+2. Only 3+3 remains at this stage.


## Exclusion of the 3+3 unit partition

The wrapper runs the relaxed version of z0-double633.js. The table below and z0-double633.json give the historical counts; use the updated table at the start of this note.

For the unmarked six unit supports start with the connected three-row classes by connected growth as before. Add a second connected triple in order, never allowing a four-point intersection with the first. Within each step take all orbits of five-sets under the permutations of identical membership columns, pruning expense above eight and deleting duplicate isomorphism keys as in the 4+2 case. At the final step the components may be interchanged without changing any test; at intermediate steps they are distinguished by size. Require at least four raw repeated-quartet capacity in total. This yields 873 systems. Neither component has multiplicity four on any quartet, so each repeated quartet contributes at most one and exactly its presence is counted. The negative fillings, expense, cancellation pretests, residual assignments and guards 1–3 are unchanged from the 4+2 script. In particular the private-label counts s=0,1,2 are exhaustive and no single exceptional singleton exclusion at δ=2 is assumed.

In boardinfo, use the same h_max as for 4+2. For each component take as external bound k the number of distinct repeated unit quartets outside both heavies. Only such quartets can still be bad in H*, and each has at most three present faces. As before discard h_max+∑k<8. In finish sharpen these bounds as follows. For one connected triple, let T be the intersection of its three support sets. A clean point i of T here means the **only** incident nonbaseline coefficients among s,t,q are these three negative units. In particular the quadratic coefficients a_xy=f(ixy) in the local derivative are binary and c=s_i is 1 or 2.

* With three distinct repeated quartets, the rows form a triangle T+uv,T+uw,T+vw on three petals. Indeed the rows are pairwise adjacent and do not all contain one common quartet; writing two as W+u,W+v, the third must contain both u,v and exactly three points of W. At a clean i the derivative negatives have Venn sizes 2111 (common two, each pair-only one), excluded outright by spectral/connected2111.md. No quartets need be assumed bad in this test.
* With two distinct repeated quartets the rows are a path T+αu,T+αβ,T+βv for distinct α,β,u,v outside the three-point T. Otherwise the first and last also intersect in four and either all share a quartet or there are three different repeated quartets. With a clean i, decrease k to at most one. To justify this, if both quartets require distinct deletions in H*, they are external, each with three faces, and T must be absent from H* since otherwise deleting it alone suffices. As their original negative magnitudes sum to two on each quartet, they already had exactly three faces in H, the same faces as in H*. Thus T={i,x,y} is true and each of the other three triples in T+α and T+β is false. This gives precisely a_xy=1, a_xα=a_yα=a_xβ=a_yβ=0. At i the only negative quartics are xyαu,xyαβ,xyβv. These are the hypotheses of spectral/U2011guard.md, impossible.
* With one distinct repeated quartet the original bound already gives k≤1.

After these tests the code checks that all residual placements not yet excluded have h_max=4, h_max+∑k=8 and no singleton exception. Thus for **every** minimum internal repair each external component must attain its sharpened bound. If |A∩B|<4, no internal four-count quartet is possible and both heavy costs are two, just as in the 4+2 case. Every point of A∪B can receive an internal hit in some minimum repair. If |A∩B|=4, it suffices to use points of A∩B: with no four-count quartet the same argument works, while with a shared four-count quartet any repair must take at least two of its faces, hitting all four points.

For any component with k=3 all petal quartets T+x are bad in H* with T absent, hence already so in H by multiplicity two and externality. Each petal deletion can hit a prescribed point of T. Thus T cannot meet the preceding set of internally touchable labels, by minimum degree 25 at d=8 and s_v≥1. Finally enforce the full three-cycle necessities in z1-petal3.md: there is some additional nonsingleton departure on a core pair and at least one on each core point. If some point i∈T receives just one further nonsingleton departure, meeting T at i alone, **both incident core pairs** at i are clean. In this case the lone departure must be a negative double by the final section of z1-petal3.md. The only such supports are A,B. This last test excludes the last twelve placements, which have code PP. The script checks that none remains.

    s    negative placements    residual placements    2111    path    cap    lone    open
    0                31722                11163         6612    4397    142      12       0
    1                 3255                 4850         2707    2095     48       0       0
    2                 3387                 2363         1501     862      0       0       0

Together these cases exclude every support family with two negative doubles and six negative units. No choice of sign on a cubic or singleton residual was fixed.
