# A two-private double and two intersecting quartets

## Scope

Adopt the normalized 13-label derivative assumptions and notation of twoQ.md. There are exactly three negative quartets. Let \(Q=A+x+y\) have coefficient −2 and exactly two private labels A, meaning the remaining negatives G,H avoid A and cover x and y between them. Assume \(G\cap H\ne\varnothing\), equivalently \(|G\cup H|\le7\), and \(q_G,q_H\in\{-1,-2\}\), with **at least one of G,H having coefficient −1**. Neither negative is designated as the unit in advance. There is no assumption of symmetry of the Boolean function or about other negatives outside the derivative.

For the Venn code let d be the triple intersection and let a,b,c be the pair-only sizes for QG,QH,GH, with \(a\le b\). Exactly two private labels gives \(d+a+b=2\); the two remaining quartets meet iff \(d+c>0\). Their distinctness and order four give the following exhaustive table:

| d | a,b | c |
|---|---|---|
|0|0,2|1,2|
|0|1,1|1,2,3|
|1|0,1|0,1,2|
|2|0,0|0,1|

In the sorted uncolored convention these include 0012 and 1001 previously covered by privateMix.md, together with 0022, 0111, 0112, 0113, 1011, 1012, 2000, 2001. The location of the double matters; the theorem applies if **some** double can be selected as Q. In the convention D or M followed by d, the two sorted pair-only sizes involving the unique double or unique unit respectively, then the other pair-only size, the additional covered roles are:
D0022, D0111, D0112, D0113, D1011, D1012, D2000, D2001;
M0022, M0220, M0111, M0121, M0131, M1011, M1110, M1021, M1120, M2000, M2010.

For this ledger run node Dnull.js 0 38 on the two heaviest initial-null roots and node Dfull.js with the list of all the other root indices (1–37 and 39–86) on those 85 roots. Dfull.js can also search 0 and 38 without the additional cut but its counters there need not match those of Dnull.js. The command node Dfull.js range i lo hi covers the half-open interval [lo,hi) of tied lift indices within root i. All rows and their entire ranges are required for coverage. When adding split receipts of the same root, keep the identical head and tie fields just once, take the maximum peak, and add the remaining counters. The standalone checker includes the generation of all local catalogs. Its common double-link, signed margin, ordinary completion and null-vertex arguments are in twoQ.md.

## Signed margins and required labels

Use the two private links and the residual-state construction in twoQ.md. The represented edge graphs are the known positives and residual odd support S. Neither the known −2 at Q nor any further negative double supplies a represented face. A future unit does. Therefore use \(P\le44\), \(K=44-P\ge0\) and do **not** impose \(r_e\ge n_e\), which could incorrectly charge an omitted double.

The mask Z records labels required in \(G\cup H\), starting with x,y; it is carried through successive steps. A triple with \(c_t>2\) must lie wholly in the union. If no edge row permits \(n_e=0\), its endpoints belong there as well. When \(|Z\cup e|>7\), only \(n_e=0\) is possible. Positive lower bounds on \(n_v\) also add v to this mask. Check all the edge, vertex and global margins in twoQ.md. For each triple t a possible \(n\in\{0,1,2\}\) must satisfy
\[
 \max\{a_{\min}(t)-2-\max I(t),\lceil(c_t-2n)/2\rceil\}
 \le \min\{a_{\max}(t)-2-\min I(t),2\}.
\]
The activity extrema bound the sum on t; use \(p(t)=-2+\sum a-T_t\), the two possible further contributions of magnitude at most two, and \(T_t\le2\). If no n is possible reject; if n=0 is impossible mark t. Tighten the intervals by \(p(\varnothing)=1\), \(p(i)=0\), and the remaining edge activity ranges. If \(|Z\cup t|>7\), t has an ordinary label and hence \(1_{c_t>0}\le T_t\le1\), giving the further interval \(a_{\min}(t)-3\le p(t)\le a_{\max}(t)-2-1_{c_t>0}\). No exact argument that individual bounds can be achieved simultaneously is required. More than seven marked labels, or a marked label already removed as ordinary, is a contradiction.

## Ordinary link compatibility and search

There are at least four ordinary labels in the initial eleven. For every unmarked exterior candidate with previous activity, compute its possible full ordinary links as in twoQ.md. Null candidates are wildcards until selected. With a link through v fixed, another precomputed ordinary label w can coexist only if its candidate link describes exactly the same positive quartets \(vw+e\) on the residual labels. Compare a 36-bit integer word for the pairs on the other nine positions. Each link keeps the mask of itself, potential partners and wildcards. It requires all absent exterior labels to be marked. Up to five rounds of this filtering cannot remove a true assignment: its true ordinary partners are still present and compatible at every round. Fewer than four possible ordinary labels is impossible. A link's requirement mask may include additional labels from an earlier round; when iteration stops with extra inconsistent choices they only enlarge the search.

Branch on the first ordinary label in the current order, requiring earlier skipped ones to be marked. Test precomputed candidates before wildcards. A candidate must meet the matching words at every previously chosen precomputed label, and cannot require one of these removed ordinary labels marked. A lookup by one such word merely supplies a short list in which to test the others. Once dynamic wildcard selection starts, every unselected precomputed candidate has been marked, and no later precomputed candidate is needed. With no earlier ordinary label selected and all nonnull ones skipped, the first null can be selected by the exchangeability argument in twoQ.md. Later wildcard choices are tried in full order.

For a precomputed link only its triangles still entirely on the remaining labels are new: every previously assigned common quartet has been counted. The difference on the current subsets is the precomputed one with removed positions absent. For a wildcard, generate a fresh completion on the then-current labels. Apply the interval and state updates of twoQ.md. For any residual pair, \(c_e\le4a_e+1+2n_e\le9\); when \(a_e=0\) use the upper bound five, and \(c_e>5\) requires both labels marked. With c updated, the number of odd triples is bounded by four times the remaining K. Equivalently if the current candidate contributes r new positive quartets through v and h of the corresponding residual triples had odd c before, the new odd count on \(W-v\) is the previous count there plus \(r-2h\). The prefilter tests the identical inequality \(5r-2h\le4K-\#\{\text{odd triples in }W-v\}\) with K before the step. Some branches reapply all signed margins during the search; skipped checks only weaken these necessary tests.

## Additional test before dynamic null branches

This sharper projection was adapted from the complementary three-unit search. It is applied only when a null candidate remains and every unselected nonnull candidate has been skipped. The skipped labels actually belong to \(G\cup H\) along the branch representing a genuine solution: that branch selects the **first** true ordinary vertex at each step. Thus Z is a required subset of the true union, not a chosen superset. This also holds when the membership was inferred from a missing ordinary link or a failed compatibility word: the true ordinary links, if present, would supply a simultaneous match.

**Geometries.** Function rolePairs tries all unordered G,H in W with \(Z\subseteq G\cup H\), union size five, six or seven. Require every pair to have an allowed value of \(n_e\) in edgeGeo, as described in twoQ.md. Both choices of which block g is a unit are considered; write h for the other block. Since one is a unit the total number of positives is at most \(36+2+2+1+2=43\). For \(t\subset g\) we have \(T_t\ge\lfloor c_t/2\rfloor-[t\subset h]\), allowing h to have magnitude two. Also \(p(g)=-4+\sum a_e-\sum T_t\). Use this to test that the maximum can reach \(\min I(g)\). Each \(v\in(g\setminus h)\cap E\) lies in exactly one negative, that unit g (it is outside Q), so there are \(2L_v-3\ge9\) positive quartets through v. Of these \(c_v\) are known; thus \(P+9-c_v\le43\). These are necessary conditions on the chosen unit role. If both choices fail every geometry, the null branch is impossible.

**Single-unit projections.** For a v as just described with \(A_v>0\), its full signed link has positive triangles F and the one negative triangle \(T=g-v\). Generate the single-negative catalog with pair1 of magnitude one, exactly as in private3.md. This time the represented system **includes** the fictitious distinguished face 7. Delete it to obtain F, and the signed link is F minus that one face. Restore the derivative \(\Delta_v p\) by subset summation: the constant is −1, linear coefficients are the signed vertex counts shifted down by two bits (since they are \(4a+b\)), quadratic coefficients are minus half the signed edge counts, cubic coefficients are the signed triangles.

Any previously removed label j makes vj a clean pair, as the only negative containing v still lies wholly inside W. Therefore j is used in the link if and only if that pair is active. The set U of previously removed active slots in a single-link template avoids the distinguished triangle and has size \(A_v\), at most five before four ordinary pivots are finished. Try all such subsets of the used exterior slots. Precisely the triangles of F meeting U are already known. Hence their number is \(c_v\). For a remaining link vertex i the count of these incident triangles is \(c_{vi}\); for a pair i,j it is \(c_{vij}\).

Match the multisets of these projection signatures, separately remembering the signatures at the three distinguished vertices:
\[
 K_i=2^{24}c_{vi}+\sum_{j\in W\setminus\{i,v\},\ c_{vij}>0} 2^{4(c_{vij}-1)} .
\]
Include \(A_v,c_v\) in the key. Unused zero signatures can be dropped. The sum is a histogram of positive edge counts. An actual match agrees term by term up to relabeling, so collisions would only retain further cases. In particular \(K_i=0\) at a genuine single-unit match means no previous triangle traverses i. The checker caches membership by g and v after the first computation within a fixed state; the undetermined other negative h is irrelevant for this one-link test.

**Restoring the previous triangles.** With at least nine labels remaining, a finer check is made. The actual previous triangles through v are retained in ph: private labels occupy bits 11 and 12; positive quartets meeting both owners use the mixed quadratic coefficients, those meeting one owner the corresponding unmixed cubic coefficients, and further ordinary links add their new positive quartets before recursion and pop them on return. The test first uses an invariant of the known triangles. Color the link vertices as removed, distinguished or other. For each used vertex in the known triangles count its incident faces by the numbers of removed and distinguished vertices among the other two. Compare the sorted colored signatures (touchKey). Every true relabeling preserves them.

In exactSingle, use all six assignments of the distinguished triple and then try the remaining physical labels onto distinct remaining used template vertices, allowing unused labels if there are more physical slots than used vertices. Check the \(K_i\)'s and every \(c_{vij}\) on assigned pairs, and require \(P+|F|-c_v\le43\). For each newly determined subset B require
\[
 \min I(B+v)-\max I(B) \ \le\ \Delta_v p(B)\ \le\
 \max I(B+v)-\min I(B).
\]
The already removed labels may be set absent. Finally try all bijections from the removed active labels to U; every previous triangle must map to F. Their count equals the number meeting U by the projection key. All these tests are necessary even though the retained links need not fit each other simultaneously.

One shortcut in assigning slots is purely a relaxation. Place last the nondistinguished labels other than x,y having \(K_i=0,\ A_i=0\). None occurs in a previous triangle through v. For fixed earlier slots and each count of these last labels in a subset, replace the displayed lower bounds by their minimum and upper bounds by their maximum over all placements of that count. Therefore at the end an arbitrary order of the remaining used template slots followed by unused slots suffices: any true assignment can be permuted to that order without changing known face or signature data, and the permutation need only meet the weaker interval envelope. No symmetry of unknown labels was assumed in the original derivative.

## Signed recovery on seven labels

Stop after four ordinary pivots. On the seven remaining labels choose the last as parity pivot. For either \(k=1,2\), enumerate binary odd supports S of size \(w=42+k-P\). The fifteen quartets avoiding the pivot have free bits z. The twenty containing it are forced by the parity of the twenty triples avoiding it. If B is the latter triples' initial parity vector and \(V_i\) the four-triple incidence vector of nonpivot quartet i, the forced bits are
\[
 y=B\mathbin{\mathrm{XOR}}\bigoplus_{i:z_i=1} V_i .
\]
The minimum additional weight for the suffix is precomputed by the recurrence
\(d_{15}(y)=\operatorname{popcount}(y)\),
\(d_i(y)=\min(d_{i+1}(y),1+d_{i+1}(y\mathbin{\mathrm{XOR}}V_i))\).
This simply tries both values of bit i. Branch on all suffixes whose minimum does not exceed the remaining budget and require equality at the end, caching by B and w.

For every e put \(u'_e=c_e+\#\{D\in S:e\subset D\}\). Since \(u'_e=4a_e+b_e+2n_e\), it lies between zero and nine. Values 1 and 2 are impossible except at xy, where the graph size is actually \(u'_e+2\). The bits \(\lfloor u'_e/2\rfloor\bmod 2\) encode the edge XOR of G,H. This is injective on the 595 pairs of distinct quartets, both by an explicit collision check and because the common vertices have positive even degree, the exclusive vertices have degree three and the others degree zero. After common and outside vertices are deleted two exclusive cliques remain, allowing singleton cliques. Require the recovered pair to cover x,y. The checker can forget additional required marks at this terminal test.

Recover all signed counts by subtracting twice each negative incidence. Every \(q_D=1_{\{D\in S\}}-2[ D\in\{G,H\}]\), with no assumption that the true negatives occur in S. Check the signed pair counts, their activity intervals and sum; triple integrality; and the polynomial against every remaining interval by subset summation. Any survivor throws, as does any guard failure.


## Receipt format

The arguments cover root indices 0 to 86 in the same first-star order as D1011.js. Head gives z, r as four digits, initial multiset count, canonical multiset count, canonical multisets admitting a simultaneous lift, raw lifts and maximum lifts for one multiset. Tie counts lifts passing the equivariant ordering. The bad vector has entries 1–3 for rejected first-star positive budget, interval and xy tests. The n and arc fields count initial margin survivors and those retaining link data. Depth vectors count recursive entries (calls), dynamic null-link requests (dyn), individual tested candidates (tested) and interval survivors (range). Peak is the largest tested-candidate count for one tied lift, with a failure guard at one billion. The terminal vector counts calls, odd supports of correct size, pair-size checks, XOR keys, coverage of x,y, signed pair/activity checks, integral triples and fully bounded residual polynomials.

The equivalence of the nonnull rows of Dseven.js and Dfull.js is direct. On such a row nMask is empty, so the extra test geoSingle is never called. The only other changes are maintaining ph for this extra test, a cache-size policy and CLI support. Cache eviction only changes which previously computed values must be regenerated. The list of 39 nonnull roots and its verification are given at the end of D1011.md. Their first-star choices and tie ordering are the same.


## Addition for initial null pivots in Dnull.js

Dfull.js is the base verifier. For roots 0 and 38 we use Dnull.js, with this additional cut. Other differences are only smaller cache lifetimes. The additional cut is complete only together with the first-null symmetry argument; it is **not** a bound on every ordinary link independently.

Call the exterior labels with zero activity at both removed private owners null. At the initial state an exterior label i that is null has no known signed quartets: any pair of i with a removed owner is clean because the only negative meeting either owner is Q, which does not contain i. Such an inactive clean pair has an empty positive completion graph. Consequently no initial starred coefficient involving i is nonzero (including owner-containing triple coefficients by the signed triple identity). In particular \(A_i=c_i=0\) and the settled data are invariant under every permutation of null labels. The intervals obtained from the private stars inherit this property before optional necessary tests. Subsequent deductions by margins remain necessary for every permuted true lift.

The wildcard bitmask nMask comprises just null labels that were not already forced to belong to \(G\cup H\): pruneD sets a forced label's list to an empty list, and sets an initially unforced null label's list to the distinct wildcard value null. No list for a nonnull label is a wildcard. Consider specifically a true lift represented on the branch in extend with d=0 and about to use the initial null selector. This branch has skipped all nonnull candidates. The skip is a genuine requirement along the branch representing a true lift, since the search follows the first ordinary candidate in the current order; labels without a surviving ordinary list are necessarily nonordinary as well. If a true lift has an ordinary nonnull label, it is represented earlier by a precomputed pivot and this cut is not used there. Of the eleven remaining labels, at least four are ordinary since \(|G\cup H|\le7\); x and y belong to the union. Thus on the initial-null branch all these at least four ordinary positions belong to nMask, and all their previously settled activities and signed incidences are zero.

Choose a minimum-\(L\) ordinary position among the true remaining ordinary positions. Permute the nMask slots to put it at the first null chosen by the algorithm. The other null permutations used by nullLinks0 to order the active slots and assign any remaining images can still be performed. Nonnull skipped labels keep their marked status, previously forced labels can be fixed, and the identities of any other true ordinary slots among the unforced nulls may change. This is valid even if some unforced nulls really belong to one of the negatives. The fixed data have not changed, and all one-sided deductions on those fixed data hold for the relabeled lift. Thus whenever the initial selected null has degree L, each later true ordinary candidate can be required to have degree at least L. Such later pivots on this branch are necessarily also dynamic null pivots. The checked degree is their total: previously exposed active neighbors plus active neighbors on the currently remaining labels. No second ordering of the remaining slots is presumed.

Take four of these true ordinary labels O including the first, set \(S=\sum_{i\in O}L_i\), and let R be the number of remaining positive quartets. With P known positives, \(R\le43-P\) since at least one of G,H is a unit. The sum of their residual vertex degrees is \(2S-16\). Count residual positive pair incidences crossing from O to its complement in the eleven labels. These pairs have no negative and no previously known quartet. Their active count is at least \(S-12\) by subtracting at most six internal pairs twice. The sum of their b bits is at least \(\max(0,2S-60)\) since the total incident b-degree at O is \(2S-48\), the internal pairs cost at most twelve more, and edges to removed owners have \(a=b=0\). Thus the crossing count is at least \(4(S-12)+\max(0,2S-60)\). A remaining quartet using j members of O contributes exactly \(j+j(4-j)\le6\) to the degree plus crossing count. Since \(S\ge4L\),
\[
 6(43-P)\ \ge\ 24L-64+\max(0,8L-60).
\]
This is the initial maximum-size test in nullSelect. An ordinary fresh null link of degree L has exactly \(2L-4\) faces.

After seeing that first link at v there is a sharper test. Try all possible three-element subsets T of the other nMask positions as \(O-v\), in particular the one from the true lift. Let r and b be the numbers of active and b-edges from v to T respectively. The first link determines both: r by its vertex set, and b by the total incidences of T in its faces minus \(4r\). The internal O pairs now have at most \(3+r\) active and \(3+b\) b-edges. Furthermore a positive face in the first star containing zero or three vertices of T gives a remaining quartet contributing only four instead of six (j=1 or 4). Let m be the number of these faces. Repeating the count gives
\[
 6(43-P)\ \ge\ 24L-40-8r+\max(0,8L-54-2b)+2m.
\]
If every T fails, the proposed link is unnecessary. The proof uses no independence assumption between first-star labels and future ordinary positions. These cuts apply only at the initial pivot and to the resulting inherited degree floor, not to an arbitrary later null selected after some nonnull pivots. They do not impose a duty to be ordinary on any specific three unselected nulls. 

## Combined exhaustive receipt

Dfull.json records all 87 roots, with no missing tied-lift interval. Dnull.js is used only for the two roots 0 and 38; all other counters are those of Dfull.js. The 39 rows without nulls are the identical computations in Dseven-N.json as explained above. Smaller cache capacities for the 32 and 84 runs affect eviction only, not the domain or traversal order. The split records were added after checking the half-open intervals are consecutive from zero up to each full tie count and that the common head and initial dropout counts match the common prefix D1011.json. No result of the separate D2001 specialization was assumed.

The catalog has 1,606 double-link representatives. There were 149178 tied lifts, bad-vector entries 0, 0, 119388, 0, 16513 initial signed-margin survivors and 6979 with viable ordinary-link data. Depth entries 6979, 303731, 719490, 295060, 52313. Dynamic null requests 72, 21547, 132556, 110162. Candidate tests 461017, 7877298, 6626484, 1372198; surviving interval intersections 460949, 4163241, 1650058, 455099. The largest candidate count for any one tied lift, 1268792, remained below the one-billion guard. All run guards completed without interruption.

Only rows reaching the terminal routine appear in the following table.

|root|visits|odd supports|pair size|XOR|covers xy|signed pairs|triples|bounded|
|---|---:|---:|---:|---:|---:|---:|---:|---:|
|0|248|3983|2770|84|84|0|0|0|
|4|1|6|4|0|0|0|0|0|
|8|3|18|18|0|0|0|0|0|
|13|12|186|162|0|0|0|0|0|
|20|62|30772|21908|6|6|0|0|0|
|21|48|5322|1476|0|0|0|0|0|
|23|48|1056|240|0|0|0|0|0|
|26|148|11828|7994|12|4|0|0|0|
|30|486|297968|209900|51|39|0|0|0|
|32|14077|3915974|2005265|2649|1934|0|0|0|
|38|35|282|206|0|0|0|0|0|
|43|390|2148|1434|0|0|0|0|0|
|44|48|1238|699|0|0|0|0|0|
|45|433|14528|4786|0|0|0|0|0|
|52|16|284|255|0|0|0|0|0|
|53|933|29405|20068|5|1|0|0|0|
|63|669|166817|101598|232|154|0|0|0|
|70|612|44586|36586|16|16|0|0|0|
|71|216|13056|6114|54|30|0|0|0|
|72|184|30652|11494|4|2|0|0|0|
|74|3674|83052|33252|240|240|0|0|0|
|75|4027|425633|309871|1082|216|0|0|0|
|78|1106|95898|54828|20|14|0|0|0|
|82|4546|647341|432937|708|500|0|0|0|
|84|20291|2469551|1464309|1779|1391|0|0|0|
|total|52313|8291584|4728174|6942|4631|0|0|0|

No bounded signed completion survives. This proves the stated mixed two-private exclusion for the specified incident weights and derivative assumptions only; it is not a global exclusion of any ambient inventory on its own.
