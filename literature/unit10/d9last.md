# The overlays 3;3,4 and 4;3,3

Use d9minor.md and d9one.md in full, with the changes below. Invoke d9last.js by eval(source)(eval(pieceSource).near(), [3,3,4]) and d9last433.js with [4,3,3], or the corresponding CommonJS exports. Use d9pieces.js for pieceSource. Compare d9last334.json and d9last433.json; counters have the same interpretation as in d9one. The guard ordering within a placement has no bearing on the proof.

For a C4 the final auxiliary test, as at a C3, uses the complete necessary list in pairCore.md, independently over the three pairs with ≤1 auxiliary. The allowed single negative with one petal, allowed single positive double and allowed single high cubic each force all exterior points active at this pair with some isolated point in the common exterior graph. At least one of the three pairs must fail this last forced condition, i.e. have ≥2 auxiliaries or a single admissible negative missing all petals.

The last two additional checks only concern a C3:

* When two pairs are clean, center.md requires a further three units at the common core label, counting only other negative supports and incident cubic cost. All negatives in this application are units. No external or ambient residual assumption is imposed beyond the setting of d9minor.
* The noEdge function tests exactly the hypotheses of Xedge.md. For each pair, ignore its own cycle negatives. Require one clean pair and for the other two just one auxiliary each, an extra unit negative on the pair plus the same exterior triple X. Let v be the remaining core point not in the clean pair. For each two-set xy in X require that vxy is in the near H-list, in exactly two negative supports, and in no positive departure nor exceptional cubic. Reject if all conditions hold.


## Additional tests at 4;3,3 only

The 3;3,4 checker never reaches signedTen, whereas 4;3,3 leaves 56 assignments after signedTen. The latter checker appends capTest immediately after that test.

If the same core T occurs in two full cycles with at least six different petals in total, the H degrees of each of its pairs are at least six, requiring \(t_T\ge18-15=3\) by structural/z0-122.md since T is true. This costs at least six and is impossible.

The remaining tests in capTest are only applied where all cubics are ordinary, no tripled positives occur, and at least three doubled positives occur. Through a triple t belonging to no negative there cannot be three doubles, as \(q[t]\le5\). With two doubles, no ordinary positive may contain t: the only room is for one ordinary edge, and removing the even-weight doubles leaves an even graph.

Here is one more source of required ordinary positives. If the doubled supports D,E meet in three labels and a pair p from their intersection is in no negative or other double, then every triple y inside \(D\triangle E\) forces \(q_{p+y}=1\). Indeed use the triangle family of **ordinary positive** completions through p, as in literature/positive/twoD.md (§A triangle complex). Its edges have even degrees. The common point of D,E outside p has degree zero in the triangle family; the four points in their symmetric difference have degree three; all other used points have degree four or five. This follows from the signed sums \(4a+b\) and the impossibility of one or two edges in a simple even graph. Each used vertex has a single-cycle link of size three to five. Writing L for active points, the family has \(L-1\) used points and \(2L-8\) faces, so Euler characteristic three. Each component has characteristic one or two by the same elementary curvature argument in twoD.md, and a component of characteristic one has all its degrees five. Thus the four degree-three vertices all belong to the unique component of characteristic two and exhaust its curvature; that component is a tetrahedron on these four vertices. The program rejects coincidence of any required positive with an exceptional support, as well as a required positive containing a triple through no negative and at least two doubled positives.

The last ledger entry of each sign row, formerly zero, now counts survivors of this additional test, and is zero. No case having an exceptional cubic uses the tetrahedron or ordinary triple tests.

Diagnostic extractions: for 3;3,4 there are 265,705 role overlays, 86,372 successful near/board tests, 130,527 cyclic assignments, and 102 distinct-mask placements before the last auxiliary filters. For 4;3,3 the cyclic count is 104,612. Exactly one surviving mask tuple of profile 02020 is rejected by the repeated-core condition, the other 55 all have profile 00040. The latter include two rejected even by the elementary three-double condition, and the tetrahedron test suffices on all the others.


For clarity the two diagnostic assignments that survive the tetrahedron test **if the three-double test is bypassed** are recorded in d9last433-diagnostic.json. They are not inputs to the checker and are not claimed inequivalent. In decimal bitmasks:

|all negative quintics|four doubled quintics|
|---|---|
|31,47,87,167,1952,3488,2976,4456,12584,8552|15872,7696,11792,12376|
|31,47,87,167,1872,3408,2896,4504,12568,8600|15872,7712,11808,12456|

In each row the first three doubles contain the entire triple \(t=3584=\{9,10,11\}\) (zero-based). These are the three petals of the first full C3. Its own three negative supports contain only two of them each; the four near supports and the second full cycle use none of them, as also verified directly by the mask list. Thus \(q[t]\ge6\), but \(q[t]=4f(t)-t_t\le5\). The actual checker tests this elementary obstruction *before* the tetrahedron test and checks all triples directly, so the diagnostic ordering and masks play no role in coverage. To reproduce the diagnostic, omit only the triple-loop test of capTest (the loop over a,b,c with a>b>c) and replace verify's final throwing callback with one recording the ten negative masks R and four residual masks arr on each surviving event.
