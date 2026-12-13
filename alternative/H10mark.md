# One negative double, ten unit negatives: marked internal quartet

Use H10tree.md and H1091.md including the excess bound \(b≤9\), the normalized point guards in H9mark.md, and the global bound \(d≥9\). For d=9 use minimum free degree 24 as in H9three.md.

## Erasing the four faces

Suppose W⊂A has all four H faces. Thus k≥2 negative units also contain W, and A and these units have distinct tips outside W. Let X be the remaining n=10−k units. As in H9mark.md, erasing the four faces of W leaves H′ whose quartet cap uses only X. Let e be the sum of the individual component minimum numbers of deletions on H′ as there, and E the sum of their separate projection maxima in the same relaxation. Thus \(E≥e≥5\). Components have size ≤8, so e≤n by structural/z1-four.md. Every label outside W must occur in X since no label can have negative degree one. Thus \(u=|\cup X|≥10\), excluding k=5 since then a full C5 of union size eight would be necessary.

Outside W write O,M,Q for the X-degree one, two and three labels, o,m,q for their counts. Put w=14−u if k=2, otherwise zero. In the former case the w points of W unseen by X have the mixed clean-forbidden degree-three type with two adjacent units, so D contains all those points. Thus u≥11 for k=2: otherwise the residual is a doubled positive through all of W, impossible as \(q[W]≤−4\) with the three prescribed negatives summing to −4.

Every O label must be the heavy tip, since no label has negative degree one and two incident units alone are impossible with at most one departure. Every M label also needs a tip. Thus \(o≤1, o+m≤k+1\). Each O point needs the departure and each M point other than the heavy tip is of degree three among units and also needs it. The Q labels not tips likewise need the departure. Hence
\[
 V=w+o+\max(0,o+m-1)+\max(0,o+m+q-k-1)\le r=|D|≤5.
\]
After the tip set is fixed one can replace the final maximum by the actual count of Q labels not tips. Also
\[
 L=\sum_{v\notin W}\max(4-\delta_X(v),0)
 \ \le\ k+1+1+r-w.
\]
Indeed, after the k+1 tips, negative degree plus departure incidence is at least four off A and at least three on the heavy tip. The sum of X incidences on W is then at most \(12-4k+r-w\), by summing the same inequalities over the ten exterior labels. When k=2 the sum of positive deficits below four on the u covered labels equals \(4u-40+b(X)\). Removing at most \(3(u-10)\) from covered W points gives \(L≥u-10+b(X)\). Therefore \(b(X)≤5\) in this case.

When w>0 and D is a doubled positive, it is contained in W together with the tips. Indeed, no pair sharing only that positive can occur by the private-tip guard; use a W point unseen by X. Consequently every Q label outside W is then a tip. In particular \(o+m+q≤6-w\) when w>0: either all are tips (at most three), or r≤3 and V≤3. All these checks are necessary only, not assertions that D can be placed.

## When e=5

Let F₀ be the faces of W contained in any X row. If |F₀|≤1 there is a fixed repair of the internal quartets of A of size ≤3 containing F₀, and every component cover in H′ combines with it to repair the original family. This is the H7mark.md touch argument used in H9mark.md. Since d≥9, we would need e≥6. Therefore e=5 requires |F₀|≥2; this forces W⊂∪X and ≥6 X incidences on W, since distinct faces belong to distinct rows. Thus \(u=14,k=2,r≥2\) and D is not a singleton departure.

Two of those faces share two labels which both have X-degree at least two. Hence at most three X-degree-one labels in all (including at most one exterior). Moreover no one unit can contain two W labels that are both of X-degree one: every W face contains at least one of them, so two distinct W faces could not be touched. Thus on deleting an isolated unit the other seven must still cover at least twelve labels. In particular 7+1 cannot have e=5.

For e=5 all four erased W faces and any individual optimal covers can be combined, necessarily optimally with d=9. A given point outside W can therefore attain at most four component hits and a W point at most one, since \(d_H(v)=29-s_v\), minimum free degree is 24 and \(s_v≥1\). This excludes 5+1+1+1 immediately, requiring a full C5 with five possible hits at each core label. When e=6 and |F₀|≤1 the fixed repair above similarly implies the bound of four component hits, except possibly five at the sole singleton departure.

## Projected-support checker

The checker to be run is H10markG.js. For connected sizes three through six, construct all support classes as in H9mark.md, allowing local minimum cost at least 1,1,2,4 respectively. These lower bounds are safe because any connected component of at least two rows can attain at least one in the relaxation (place three faces in one repeated quartet and no others); at size five the other three rows contribute at most three, and at size six a remaining pair at most one. At size seven use target six by the 7+1 observation and the requirement e≥6 at k=3; to allow a final union of ten even with an eighth isolated row, use prefix union bounds reaching at least nine at seven. Indeed every label outside the seven rows has X-degree one, and at most five such labels can occur. In size eight the only case needed is a connected X with union ≥11, admitting target six since F₀ cannot have two faces. For every size, recognize adjacent pairs of cost one and singleton components of cost zero without an extra search. For larger components use the H9mark.md exact projection and minimum-cover enumeration with caps only on quartets of that component, and keep support classes which admit a qualifying projection with their maximum E_j.

The array P indexes the 20 partitions listed below (a connected eight is separate). It contains all nonincreasing partitions with parts ≤8, total n=6,7 or 8, and nominal maximum ≥6 at n≤7 or ≥5 at n=8, except the separately tested connected eight. Index 12, 5+1+1+1, is excluded analytically. For the other indices, place in decreasing part size via Xset and place, using H9mark.md initial segments in equal-incidence classes, requiring cross-overlaps at most three. Fold by canonical incidence keys at full unions and at prefixes with at least two components. For future components of size j use union growth j+4 and nominal cost j (for a singleton zero and pair one). The sum E of individual maxima and the component decomposition are invariant under these symmetries. Target union ten, fourteen if the final E can only be five, and twelve before a final isolated unit with E=5.

In may count the number of labels of X-degree one, two and three, including those which might later lie in W. At most u−10 covered labels can lie in W; apply the exterior bounds on o, o+m, o+m+q after this allowance, as well as the global degree-one bound three for E=5. Apply the stated excess and union bounds. In markW, use exactly the preliminary ten-set cancellation test of H9mark.md, then place W requiring it to contain all labels absent from X, but not to be contained in an X row. Apply the outside tests above, including |F₀|≥2 if E=5. Mark the k+1 tips, trying all individual designations of the heavy one, all tested by the bounds above and the ten-set conditions of H9mark.md. The routine pick lists subsets extending fixed labels, choosing optional labels in increasing order and never skipping a predecessor within an equal-incidence bag. Both mandatory and permitted sets are invariant within each bag, so the symmetry is valid.

The point types and assignment routines are as in H9mark.md with the single letter S, B or P only. For residual assignments, use the following terminal disproof codes:

* Codes 8–12 at a point of degree two with one unit and A: sole P by H8332.md late step 2 (8), sole B at actual intersection one by literature/pairdual/mix0 (9), actual three with both other B labels either in both or in neither by mix2base (10), actual four with neither in either support by mix3free (11), actual two with neither on a private label by mix1free (12). In every case there is only the stated local residual.
* Codes 1–7 use precisely H9mark.md for retained full cycles and the signed postchecks. Here at most E−6 cycles can be skipped when |F₀|≤1 or k≥3, otherwise E−5. Every cycle has projected maximum its size in the relaxation as in H9mark.md.
* When E equals that required lower bound, every component attains its own maximum. The routine late calculates for each label the sum of the minimum over maximum-cost projections of the maximum minimum-cover hit there; this is a lower bound on the simultaneous attainable number of hits after choosing each component cover to favor that label. Apply the degree limits above (13). The common mandatory faces of those projections must lie in H, together with all four W faces. By five-set inversion any negative unit contains at most seven and A at most eight (14). A required bad quartet in just two negatives, neither the heavy, has no positive extension. Ban these alongside W when k=2 (15) and repeat the knownValid tests of H9mark (16). To recover each maximum it suffices to search at threshold the number of rows in the component minus n−E, or one if this is smaller, since total deficit is n−E.
* Code 17 recomputes an upper bound on the sum of costs by subtracting losses of individual cyclic components. A full cycle must pass cycleCheck and, for a C3 with two clean pairs, cleanCube as in H9432.md. A failure loses at least one. In the case of four petals, if every core pair is clean, a loss of just one forces three active petals and the partial4 condition of H9432.md code 18. The three active quartets keep their original faces: a clean core pair lies in no exceptional support through W, so no deleted W face contains a core pair. When the partial condition also fails, deduct a second unit. Reject when the resulting sum is too low.


### H10markI: last four partitions

In indices 16–19 use H10markI.js instead. The projected tables and checks are unchanged except as follows. The prefixes before the last component are generated by prefix, again requiring excess ≤5 (k=2), union high enough and E high enough after allowing future nominal gains, folding by canonical keys. The motions and attach rules of H9432.md and H9333.md are used at additions, except that splitting a component into the intersection and the rest is used only for the adjacent pair, C3, or three rows sharing a quartet. In those cases the unordered tips or petals and their common part reconstruct the rows. For the last isolated unit where union fourteen is required, pick all labels missing in the prefix plus optional labels, applying the same motions symmetry. Otherwise, use the usual attach. Do not fold the final family by canonical key in these four indices.

In tryMarks when E=5, choose W using two distinct touched W faces in separate X rows. For two such rows i,j the desired W consists of a label in i alone of the two, a label in j alone, and two labels in their intersection, as neither can contain W. Try all such choices; repeated instances of a W need not be considered twice. This covers all required W, even without any symmetry quotient on W. When the first four or three rows form a whole cycle component its core is excluded from W. Indeed its individual maximum cost must be attained, and this would give ≥3 hits at the core in addition to the three already through a W point. All the low-point and ten-set allowance tests are unchanged.

### Last direct checks

Only three leaves of index 17 survive those tests. Their complete N (last heavy), W and D masks are in H10markI-17.json (first range only). For these leaves, the check using H10markEnd.js appended to H10markI.js gives codes 32,31,31 in order. Here is the direct argument.

Refine F₀ to the W faces t which have either some X row containing t and a W-unit tip, or two X rows containing t and sharing a label outside W. Any external bad quartet involving t needs at least two negative-unit cofaces; there is at most one W-unit. Any other internal quartet with four faces needs two X cofaces besides A. Thus the same fixed internal repair argument works with this refined set in place of F₀. In each of the three leaves the refined set is **empty**, so e≥6.

In the second and third leaves, the components are a C3 on the first three units with core mask 28, a noncycle triple of maximum cost two on the next three units, and an adjacent pair. No nonsingleton auxiliary other than its own three units meets two points of core 28 (and the one residual is cubic). Thus the C3 cannot be full by structural/z1-petal3.md; e≤5, impossible.

In the first leaf both triples of units are C3s, with cores masks 28 and 448. No auxiliary meets a pair of the latter, so it costs at most two; e≥6 then forces the first C3 full and e=6. Now *any* minimum internal repair combines with the component covers, since the refined set is empty. Internal cost is exactly three. Complement the H triples in A to edges. This is a full star with centre the heavy tip plus a graph G on W of maximum degree two, since every other internal quartet has at most three faces. If at most two vertices of G have degree two, removing two appropriately chosen star edges repairs the graph. Therefore G is a triangle plus an isolated point or a four-cycle. In either case one may remove one G-edge and the two star edges at the two W points not on that edge. Each W label receives exactly two hits in this repair. The label of mask 16 is in W and in the full first core, so one can arrange \(2+3=5\) hits there in an optimal repair, although D is positive so \(s_v≥1\). This contradicts the minimum degree 24 bound.

## Receipts

* H10markG-a.json: verifyMark(a,b) in H10markG.js on ranges [0,2),[3,7),[8,10),[10,12),[13,14),[15,16), in that order. Index 12 is excluded analytically. 
* H10markG-b.json: single(14,a,b), endpoints 0,3,5,6,7,10 in the first-component table. For speed these were generated by the exactly equivalent staged run H10markF.js (same calls, individual JSON with start index suffix), applying the G addition of cleanCube inside remC to all F survivors. There are 2,8,0,0,4 such full records respectively, each giving code 17. The F files retain every such record; the G ledger incorporates these final moves.
* H10markI-16.json, H10markI-17.json, H10markI-19.json: in H10markI.js call verifyHigh(index,a,b) on consecutive half-open ranges up to the prefix count. Widths and counts are 900/3955, 120/876, 800/6560 respectively. For the three assigned leaves see the direct argument above. The connected and index 18 runs are detailed below.

### Two identical-petal cycles

In the range starting at 1800 of index 18 there are six remaining leaves, all with empty refined touch set. Their first eight rows are identical:
\[
 31,62,61,\quad482,481,451,\quad1564,3008.
\]
The two cycles have common petals mask 35 and cores 28 and 448. In all six leaves W has only one of the core-free petal labels, and the two isolated rows meet W in at most two points; hence even F₀ is empty. Therefore e=6 and both cycles must be full. For core T=28, the signed departures meeting two or three core labels, other than its three cycle units, are exactly the singleton component 1564 = T+512+1024. Neither the heavy nor the sole doubled positive nor any additional unit is incident to a core pair; there is no cubic departure. The analogous sole unit is 3008 for core 448.

Apply literature/unit10/pairCore.md at each of the three pairs of core 28. Each has a single negative unit auxiliary of type T+XX. The statement is local: its triangle-system identities apply since all negative cofaces at the pair are units, and the quartet k-petal and consecutive-petal caps apply exactly as in H10basic.md (there is no off-pair hypothesis needed). For this type all exterior triples through the pair are true and some exterior x has \(q[T+x]=0\). The same zero is a property of the common quartet, while T is true and all three pairs with x are true by their respective conclusions. This would force \(q[T+x]≥2\), impossible.


### Remaining receipts

* H10markI-18.json: verifyHigh(18,a,b) on successive width-300 half-open ranges ending at 14484; the last has width 84. The six leaves above are all the remaining records.
* H10markK-7.json: check7() in H10markK.js, which appends a joint call for G indices 2 and 7 to the G source. The 6,057 support classes give 39 projections of cost six and one of cost seven across 28 classes. The connected-seven assignment has no admissible union, and 7+1 reduces from 6,972 trials to 14 classes, four W placements and four tip placements, none passing ten-set cancellation.
* H10markK-8.json: verifyMark8() in G or K. The 24,113 connected classes of union at least eleven give just 80 preliminary degree and incidence candidates, all of raw capacity ≥6 but none with any cost-six-or-higher projection.

Final occupancy-ledger lines (not numbers of isomorphism orbits). Entries count assigned residual leaves before terminal disproofs. Group G-a uses the range list above. Index 12 is the analytic case. The labels at left are partition indices, not numbers of unit rows.

    0,1               0,0
    2                 0
    3,4,5,6           0,0,3193,8155
    7                 0
    8,9,10,11         54,0,442,5
    13                15236
    14                7757+6729+0+48723+54273
    15                29750
    16                385
    17                20671 (three direct)
    18                261540 (six direct)
    19                553
    connected eight   0

All leaves are rejected. Thus no quartet in A can have all four H faces in this one-double ten-unit family. The case with no such quartet is separate.
