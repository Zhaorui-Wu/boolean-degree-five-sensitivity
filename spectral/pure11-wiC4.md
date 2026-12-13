# U11 selectors with nonsingleton residuals: preliminaries and the two-near C4 cases

Use the assumptions of pure12-common.md except there are eleven negative units and three departures, each B (cubic +1 or −2) or P (positive quintic +2). Use the same selectors O and P-only, actual Johnson adjacency and t, b, M, e, c as there. In this note take BBP, BPP or PPP. The conclusions for S-containing and BBB are separate.

Assume the selectors fail. We have 55 negative incidences; the bound M=110−Σ(δ+t) replaces the previous one. As before, ordinary points have δ≥4, δ+t≥8 except concentrated ones (δ=6,t=1) counted by b, and a point on just B has δ≥3 and δ+t≥4. A point on just P has δ≥3, δ+t≥6. A point on exactly two exceptions has δ≥2, hence δ+t≥3, by the same local guards. A point shared by all three has δ≥1, δ+t≥2 by the no-unsupported guard ../literature/unit11/conn11.md. We will also use the full-cycle conditions in pure12-common.md, all valid for these local roles, in particular fullpp for exactly two P at a shared point.

Let x,y,z count points belonging to exactly a pair of types BB, BP, PP respectively, and u the number with all three. In PP-pair positions count in z' just those whose two positive supports intersect in at least three labels. At any PP-pair point a on supports D,E all labels of D△E must occur in negatives containing a. Indeed each corresponding pair sees a sole double and no other nonsingleton departure except negatives, so use the private-tip graph argument. If |D∩E|≤2 there are at least six such labels, impossible with δ=2,t=1 (two adjacent negatives span only five labels beyond a). Thus the other z−z′ PP-pair positions have δ+t≥4. With these improvements,
\[
 M\le M_0+b,\qquad
 M_0=
 \begin{cases}
 32-3x-y-4u & BBP,\\
 30-y+z'-2u & BPP,\\
 28+z' & PPP.
 \end{cases}                                                    \tag{2}
\]
Indeed start at 110−8·14=−2. Credit 4 per B-only, 2 per P-only, 5 per doubly marked label (4 if PP and not counted in z′), 6 per triply marked label. The difference between the upper bound and the actual M is the sum of all individual nonnegative losses relative to the indicated lower bounds on δ+t. Always \(M_0\le34\): in BPP, z′≤4; in PPP, z′≤6 since if u≥1 then 2z≤15−3u, while at u=0 at most one of the three pair intersections can reach three, and each is at most four.

## wi52 and wi43

The components here are a full C4 and two near components, of sizes 5 and 2 or of sizes 4 and 3. Near means repair cost one below size. All three component costs sum to nine, so the simultaneous optimal-hit argument of pure12-common.md applies, and no label has total maximum hits above four. No component can contain a concentrated label. For each near component A of r rows let g_A=M_A−4(r−1). Then
\[
 M=4\cdot8+1+\sum_A g_A=33+\sum_Ag_A.
\]
Here the full C4 contributes 13. Consequently
\[
  (M_0-M)+\sum_Ag_A\le1.
\]

But each of the three C4 core labels costs at least one unit in this left side. Indeed it already uses four optimal hits, so it must have zero available hits at every other component. A nonordinary label loses at least one from its δ+t threshold: a B-only, shared or triply marked label has δ+t≥5, and a P-only label must have δ≥5 since δ=4 would have t=1 on this core. Such a P-only label also has t≥2. An ordinary core label has δ≥6 and t≥2. Its only lossless case is δ=6, t=2. Thus it has exactly one further role in a near component, with local degree two, one local component, and zero available optimal hits.

There are at most g_A such roles in each near component. To check this use pure11-wiC4.js with eval(source)(eval(pieceSource).near()), taking pieceSource from ../literature/unit10/d9pieces.js; compare pure11-wiC4.json. The local near-board scope, reconstruction of all optimal repair sets and computation of the local t and h are exactly as in pure12-common.md and pure12-near.js. For each r the following lists (g_A, number of these roles): count of boards.

* r=2: (0,0):4.
* r=3: (0,0):1, (1,1):3.
* r=4: (0,0):1, (1,0):2, (1,1):4, (2,0):22.
* r=5: (0,0):2, (1,0):8, (1,1):10, (2,0):22, (3,0):131.

Charging each lossless ordinary core label to its distinct local role thus proves a lower bound three instead of at most one, a contradiction. In particular both wi52 and wi43 force one of the two selectors in the stated inventories.
