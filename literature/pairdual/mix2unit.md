# Two unit negatives at actual intersection three and exactly one exceptional b

## Scope and positions

Use the hypotheses of mix2base.md, with **both** magnitudes m=n=1, including \(c\in\{0,1,2,3\}\). The 13-label derivative at o has exactly two negative quartics \(S\cup X,S\cup Y\), with S={0,1}, X={2,3}, Y={4,5}; its other quartics are bits, all a are bits, all b are bits except one pair e with value −1 or 2. The associated quintics have original intersection size three including o. The exceptional cubic is \(o+e\). No such bounded local derivative exists.

The exhaustive partition up to within-S, within-X, within-Y and whole-side exchanges is:

|pair location|representative e|checker|mode|
|---|---|---|---|
|exterior/exterior|two labels outside the six|mix2base|0|
|shared/shared|{0,1}|mix2base|3|
|shared/wing|{0,2}|mix2inner|5|
|same-side wings|{2,3}|mix2inner|12|
|shared/exterior|{0,v}|mix2outer|1|
|wing/exterior|{2,v}|mix2outer|4|
|opposite wings|{2,4}|mix2across|20 and 21|

Modes 20 and 21 partition an actual single location by whether the signed completion graph has a degree-four vertex. The masks in the mode names are binary subset masks, except the extra split 21.

## Replay

Each code file is standalone. For example:
~~~sh
node -e "console.log(JSON.stringify(require('./mix2outer.js')(1,1,4)))"
~~~
Compare against the receipt mix2outer-114.json. Use the checker and mode named in the table, followed by the analogous receipt suffix 11 and the decimal mode number. In a JS evaluator use eval(source)(1,1,mode). The aggregate receipt mix2unit.json lists all eight cases in the order below. The base projection, equations, changed exterior T domains, final parity and count tests are in mix2base.md. Each remaining proof extension is included below. None uses the old chart alignment code.

The five quantities under ‘lifts stages’ are simultaneous graph lifts, exterior triple-cap passes, sufficient remaining parity capacity, translated exterior pairs, and final activity-count viability. The last column counts cardinality-compatible tail words tested by finish7.

|checker|m,n|mode|joined|canonical|core|margins|wing trim|shared 1|shared 2|multisets|count|arc|lifts stages|parity|
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
|base|1,1|0|120342|15862|2355|1084|399|81|55|29987|2535|1937|4878 / 3800 / 1824 / 2 / 2|8980|
|base|1,1|3|120342|15862|2355|1646|631|69|30|689|104|69|122 / 118 / 101 / 0 / 0|0|
|inner|1,1|5|118960|60156|9971|4818|1329|208|104|11610|961|827|1674 / 1278 / 650 / 0 / 0|0|
|inner|1,1|12|87443|11677|2449|1132|261|45|28|638|267|196|512 / 505 / 354 / 0 / 0|0|
|outer|1,1|1|120342|30933|4515|2110|1021|366|176|28705|3817|2199|6057 / 4933 / 2073 / 0 / 0|0|
|outer|1,1|4|174454|45208|7683|3557|1255|285|182|40542|3333|2120|4932 / 4036 / 1731 / 0 / 0|0|
|across|1,1|20|81551|41468|7313|3538|832|176|104|4500|976|843|3157 / 2595 / 1346 / 0 / 0|0|
|across|1,1|21|55|55|55|30|6|1|0|0|0|0|0 / 0 / 0 / 0 / 0|0|

Only mode 0 has parity words and all 8,980 fail the exterior pair-count test. No checker terminates with a bounded derivative. These are traversal counts, not orbit counts. All finite search guards throw on exhaustion. The largest single-link DFS iteration count is 61,153, well below its 200,000,000 guard. The multiset steps are uncapped.

# Actual overlap 3, sole exceptional pair touching private wings in one side

Use mix2base.md throughout with \(c\in\{0,1,2,3\}\), side X negative of magnitude m, side Y negative of magnitude n, and exactly one exceptional signed pair b. In mix2inner.js the exceptional pair e is internal to the first negative quartic and meets X. Two modes:

* **5:** e={0,2}, one shared label and one wing of X.
* **12:** e={2,3}, both wings of X.

These realize all such positions by renaming the two shared labels and the labels within X. In mode 5 only the Y-wing exchange is used in the marked core quotient. In mode 12 all three within-class swaps are allowed. No exchange of X,Y is made in the search; the ordered magnitudes in the receipt always put the side containing e first.

## Modified wing links

As in the magnitude-1/2 cases of the cited spectral proofs, the unsigned triangle link of a wing i comprises the positive faces and the fictitious marked face if m=1. Subtract two copies of the marked face to restore the signed coefficients. Every vertex j of that face has unsigned degree \(4a_{ij}+b_{ij}+2\), and the number of unsigned faces remains \(2L_i-2\). At an ordinary neighbor the possible degrees are 3,6,7. At the exceptional partner, degrees are 1,4,5,8, with 1 impossible since the simple link graph is even. Thus the ordinary inactive degree is 3, the exceptional inactive degree is 4, and activation is always degree at least five **on these three marks only**. Unmarked used vertices are active as before.

At each affected wing put its exceptional partner at abstract marked slot 2. Sort only the other two degrees. In mode 5 the first wing places this partner at ordered position 0 (the first shared label); in mode 12 both wings of X place it at ordered position 2 (the own mate). Every permutation of the other two positions is restored. The remaining nine slots and both opposite wing placements are exhaustive exactly as before. The two unexceptional wings of Y and, in mode 5, the second wing of X have ordinary catalogs. The pair1 search uses the unchanged quota, parity and closure tests, with inactive count and the signed Boolean bound computed using the updated threshold. No edge between true marks is capped at two.

Match the two profiles on each side on their own-mate signature, allowing different catalog types for the two X wings in mode 5. The crossed projections then determine the same entries as in mix2base. The exterior T domain \(\mathcal W_e\) uses the two values \(K_e-1,K_e+2\); other pairs use \(K_p,K_p+1\). This also gives the correct signed b sum at any shared link containing e. Since every marked-to-exterior pair is ordinary clean, all subsequent column and graph tests are exactly those of mix2base mode 3 (no exceptional exterior pair). Only levels uses c. No chart or opposite-link alignment table enters this proof.

# Actual overlap 3, sole exceptional pair meeting exactly one exterior label

Use mix2base.md with the same \(c\in\{0,1,2,3\}\) derivative equations. Here e has one marked endpoint i and one exterior endpoint v among seven. The two placements, after renaming, are:

* **1:** i=0, a shared label;
* **4:** i=2, a wing in X.

The mode mask is the marked portion of e. Restrict the within-class swap quotient to permutations preserving that mask. In mode 1 exchanging X,Y preserves the hypotheses with magnitudes swapped. In mode 4 the ordered magnitude m always denotes the side containing i; both orders are needed for different weights.

The pair e is clean (in neither negative), so \(a_e=1\) and the positive completion graph has three or six edges. Each vertex of that graph has even degree at most two: for any third label j, the pair vj is ordinary and clean. Thus one triangle, one 6-cycle, **or two disjoint triangles** are allowed. In particular every triple meeting an exterior label has T a bit. All marked pair weights are ordinary. No location of v among the exterior columns is fixed.

## Catalog modifications

In mode 1 no wing uses e, so all four catalogs are ordinary. In mode 4 the first X wing has a fourth distinguished partner, exterior, placed at abstract slot 3 and degree 3 or 6. It counts as active even at degree three. The other three marks are the true negative marks, still with degrees 3,6,7 and all six orders restored. Count inactive labels only among those true marks. In pair1 do not impose the ordinary single-cycle closure on the fourth mark. Its edges have incidence at most two by the preceding argument. If every open edge is closed and a mark needs an additional face, try a face on that mark and two other marks as well as faces using fresh vertices, even when all labels have been introduced. The negative triangle itself remains forbidden as an ordinary positive. Place both opposite wings in every ordered pair of slots other than slot 3, including isolates. Keep the exceptional partner as a member of the anonymous exterior histogram; dropping its identity does not exclude genuine lifts.

## Modified exterior tests

Every marked-to-exterior pair except iv is still ordinary and clean. In colvalid omit the induced single-cycle test at i, retaining it elsewhere. A set w still needs both corresponding activities and any set s still needs its three w bits. In mult at i, if that routine is required (mode 1), relax the exterior b sum to between −1 and one plus the active exterior count. Relax the individual active degree interval there to [3,6]. At other marks keep the ordinary tests.

In the exact local graph routine at i (both when generating a shared histogram and when lifting all seven columns), the endpoint v need not be preassigned. Reconstruct all edge graphs on the seven exterior labels as before. For active exterior vertices use total-degree range 3..6 and at a complete local placement require **exactly one** such vertex to have degree 3 or 6; all others must have degree 4 or 5. The cache key includes this exceptional-vertex flag. At an open edge all possible third vertices are tried. With no open edge all partial completion graphs through a marked/exterior pair are even. An ordinary one must already be empty or its full cycle; the exceptional one can also have a closed triangle of degree count three and receive another disjoint triangle. Accordingly the eligible labels for a new face are active degree-zero vertices and (at i only) degree-three vertices. If any degree-zero active label remains, require the next face to touch one such label; any valid completion will have one. Otherwise no further triangle is possible: only the one genuinely exceptional exterior vertex could receive a further face, and a face requires three distinct labels. This argument does not assume connectivity.

All exterior-exterior pairs are ordinary, so the final count and parity checks are identical to mix2base mode 3. The method requires only compatibility, not that each recombined label already had the same distinguished identity in every preliminary projection. Any true system passes all these tests.

# Actual overlap 3, sole exceptional pair between opposite wings

Use mix2base.md on the same 13-label derivative with \(c\in\{0,1,2,3\}\). The exceptional pair e is {2,4}, taking one label from X and one from Y. This represents all choices by renaming wings. No other local departures are allowed. Both orders of magnitudes are covered by swapping X,Y in the mathematical hypotheses.

The completion graph at e is simple even and has size 3 or 6, so it is a triangle, a 6-cycle, or a union of two edge-disjoint triangles. In the last case the triangles can have at most one common vertex. A completion degree above two can therefore occur only as degree four at a single label. That label must be in S: otherwise its pair with at least one of 2 and 4 is ordinary clean, so its T on e is binary. There are two modes.

* **20:** all completion degrees on e are at most two.
* **21:** the completion degree at the first shared label 0 is four (rename the two shared labels if necessary). Here \(T_{\{0,2,4\}}=2\).

The quotient uses only within-class swaps preserving e, and in mode 21 also preserving 0. In particular both wing endpoints stay distinguished.

For the links at 2 and 4 put the corresponding opposite endpoint in an extra marked slot 3 of degree 3 or 6 (only 6 in mode 21), active. Its incidences are not subject to ordinary single-cycle closure. As in mix2outer.md restore all allowed all-marked restarts, not only those using a fresh label. In mode 20 sort all three true marked degrees 3,6,7 and restore all six orders. In mode 21 place label 0 at true abstract slot 2, sort the other two only and restore both of their orders. Permit incidence four on abstract edge mask 12 (bits 2 and 3) and require equality at completion. Every other edge touching this fourth mark has cap two. The distinguished opposite mate is chosen in every slot other than the partner, including unused isolates. The marked T is computed directly as half the actual unsigned incidence on edges involving this extra mark, thus correctly recording two in mode 21. The other two wing links are ordinary.

Assemble same-side pairs using their own-mate signatures even though the two catalogs differ. The two affected wings also match on their crossed fields. Only the e domain uses \(K_e-1,K_e+2\). Every pair involving an exterior label is ordinary and clean. Thus all subsequent histogram, graph and tail tests are those of mix2base mode 3.
