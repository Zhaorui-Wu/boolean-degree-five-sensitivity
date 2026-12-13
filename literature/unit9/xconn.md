# Nine unit negatives, residual five: connected selected task graph

Throughout, take the all-pair-one normalized self-dual case of structural/z0-shadow.md with exactly nine negative quintics, each of coefficient −1, and no other negatives. Write N for those nine five-sets. The half-cost left is \(R_1+R_3+R_5=5\), where these are exceptional singleton, exceptional cubic and positive quintic half-costs. We use the already established inequalities \(d\ge8\) (structural/z0-shadow.md), \(d_H(p)\le6\) on pairs (the radial h6 lemma cited in structural/z0-122.md), and for \(d=8\) minimum vertex degree 25 in **every** largest free subgraph (structural/z0-122.md). A quartet Q is bad when its count h of H-triples is ≥3, with H the 130 zero triples. We have
\[
h(Q)\le 2+\lfloor\mu_Q/2\rfloor,\qquad
\mu_Q=\#\{A\in N:Q\subset A\},\qquad h(A)\le7\quad(A\in N).
\]
Here h(A) counts triples, not quartets, within A. The bounds follow from \(q[Q]/2=2-h(Q)-f(Q)\) and the quintic inversion formula of z0-shadow.md. A repair is a set of H-triples meeting each bad quartet in at least \(h(Q)-2\) triples; its minimum size is d.

We will show that the graph X defined below cannot be connected. This **does not** say that N is disconnected under four-point overlaps: connectedness of X implies connectedness of N, not conversely.

## 1. A local incidence screen on the nine supports

Write \(u,n_1,n_2\) for the counts of original labels incident to 0,1,2 negatives respectively. We use
\[
 u\le5,\qquad u\ge4\ \Longrightarrow\ 3u+2n_1+n_2\le15. \tag{1}
\]
The baseline local bound from structural/z0-inventory.md level 2 is \(\delta_v+r_1(v)+r_3(v)+r_5(v)\ge3\) at every label v, where \(\delta_v\) counts incident negatives. The no-negative local guards used here are alternative/mixguard.md and alternative/positives.md: at a label with no negative, arbitrary singleton, the following incident patterns are impossible:

* one doubled positive with exceptional cubic cost ≤3, or two with exceptional cubic cost ≤2;
* one through four doubled positives and no exceptional cubic;
* one tripled positive with at most one other incident residual half-unit.

The unspecified positive coefficients and cubic coefficients there must be ordinary. For a tripled positive in this argument the most we assume is exactly the stated ≤1 allowance. A pair in one doubled positive and no other incident departure (except singletons) is impossible by the private-tip lemma. At two negative units plus a **sole** doubled positive we also use the local exclusion literature/positive/pos78.md together with alternative/pos56.md (all original overlaps 1 through 4). No one-cubic, two-negative guard is needed here.

Check (1) by positive half-cost.

* \(R_5=0\): at most \(3R_3+R_1\le15\) incidence units are available.
* \(R_5=1\): every zero-negative label needs at least three nonpositive residual incidences, by the one-double guard if applicable. At \(u\ge4\) all twelve nonpositive incidence units are already spent, so \(u=4\). A degree-one label cannot obtain two further units. A degree-two label would need a sole doubled positive, excluded above. Thus \(n_1=n_2=0\).
* \(R_5=2\): each zero-negative label again needs three nonpositive units, and at most nine are available.
* \(R_5=3\): every zero-negative label sees a positive departure. With one tripled positive such a label must see both remaining half-units by the tripled guard, so at most three labels qualify. With three doubled positives it must see all three by the one- and two-double guards. If four zero-negative labels are common to the three doubles, each of their four triples T has \(q[T]\ge6\), so \(t_T=4f(T)-q[T]\le-2\). Four cubic exceptions cost more than two.
* \(R_5=4\): at a zero-negative label there has to be a positive departure, and also an exceptional cubic, by the no-cubic guards and the tripled guard. There is room for at most one such cubic.
* \(R_5=5\): with a triple and two doubles, each zero-negative label belongs to all three departures by the guards. Three such labels would already have \(q[T]\ge7\) with no cubic exception. With five doubles a zero-negative label must see all five. If x,y are two such labels, each further label z in their positive supports must occur in at least two of the five doubles by private-tip on xz, but at most two by \(q[xyz]\le5\). This is impossible since the total remaining number of occurrences is \(5\cdot3=15\).

These cover all positive half-costs since a coefficient at least four costs at least six.

## 2. Assignment, matching, and the connectedness distinction

At most two quartets can have h=4. Indeed each would require at least four negative supports. Two distinct quartets can share at most one support. With three such quartets all pairwise intersections of the support lists must have size one, no support lies in all three, and their union is exactly N, by inclusion-exclusion. Thus the quartets pairwise intersect in three labels, but are not all within one five-set (the three unions would coincide). They share a triple T: for the first two \(T+x,T+y\), a third not containing T would be contained in \(T+x+y\). Every negative then contains T. Every bad quartet is an intersection of two negatives and therefore contains T as well. Since T is in H, deleting it repairs all h=3 quartets and reduces all h=4 demands to one. At most four such remaining demands exist, since each requires four incidences and each support containing T has only two quartets containing T. This gives \(d\le5\), impossible.

As in structural/z0-repair.md put \(h(Q)-2\) tasks at each bad quartet and assign two different negative supports containing Q to each task. At the same quartet no support is reused. Distinct tasks sharing a support have **distinct** quartets. No two tasks have the same pair of assigned supports, since that pair determines the quartet by intersection. A support has at most four tasks by \(2h(A)\le14\).

Let Γ be the graph on tasks joining those that share an assigned support and whose quartets share an H-triple. Unlike the general z0-repair proof, include also the edge between two count-four tasks if this occurs. It is harmless here: there are at most two h=4 quartets and they have at most one common negative support, so there is at most **one** such edge in Γ. For any matching, request one deletion for each matched pair (the common triple), and any incident H-triple for each unmatched task. At a fixed requested triple t, form the graph on requesting quartets with one edge per matched pair. Every cycle, including a parallel pair, would require at least two count-four-to-count-four edges since a count-three quartet has just one task. Hence this graph is a forest. If there are a pair requests and b single requests for t, then at least \(a+1\) distinct quartets request it when any request exists. Deleting t once and supplying the duplicate requests by other incident H-triples costs at most \(1+2a+b-(a+1)=a+b\) deletions. Thus with L tasks the maximum matching size ν gives \(d\le L-\nu\).

By the Tutte–Berge formula choose a minimum-cardinality subset Y maximizing
\[
 F(Y)=|Y|+\operatorname{odd}(\Gamma[Y])=2(L-\nu)\ge16.
\]
Here odd counts odd-order components. Every component of Γ[Y] is odd: removing any vertex of a nonempty even component would leave at least one odd component there, without decreasing F.

X is the simple graph **on all nine supports** with one edge per task in Y, joining its assigned supports. A Γ[Y] component lies entirely in one X component. Within a support the incident tasks induce at least a complete graph minus a matching in Γ[Y]: a quartet misses at most one triple, and the intersections with its fellow quartets are distinct. Thus all edges incident at an X-vertex of degree ≥3 belong to the same Γ[Y] component.

For an X component on k supports, write e for its number of edges and o for the number of its odd Γ[Y] components. Then
\[
 4k-2e-2o=4m_0+2m_1+
 \sum_C\left(n_1(C)+2n_2(C)+n_3(C)-2\right)\ge0.       \tag{2}
\]
Here \(m_i\) counts supports of X-degree i, \(n_i(C)\) counts supports of degree i within C's edges. A degree-two support either contributes two locally or is split into two contributions of one each, while higher degrees do not split. This proves the identity by adding the degree deficiencies. Each local bracket is nonnegative since \(2|C|\equiv2\pmod4\) and the sum of distances to \(4\mathbb Z\) dominates the distance of a sum. Across X the left hand sides sum to at most four. Thus on each component \(m_1\le2\) and \(v=(e+o)/2\in\{k-1,k\}\); at most one component has the lower value.

A split means a degree-two support whose two incident X edges are in different Γ[Y] components. Their two quartets then share a triple **not** in H, necessarily the unique missing triple of each. Along any chain of such splits this triple is the same T. All the involved supports contain T. Also all the associated task quartets are distinct because h=3 at each. At every pair of T these quartets supply distinct H-triples, so there are at most six such edges in the chain, by \(d_H(p)\le6\). This argument also covers a closed chain of splits.


## 3. Enumerating the selected component

Run the standalone verifier using
~~~sh
node -e "console.log(JSON.stringify(require('./xconn.js')()))"
~~~
or use eval(source)() and compare with xconn.json. All numerics are exact small integers (the degree formula may use a half-integer as an exact parity test). No solver, randomization, iteration cap, or external file enters the executable.

For each \(2\le k\le9\) the function supportGraphs takes each possible nonincreasing degree array with entries 1 through 4, at most two entries 1, and even degree sum \(2e\ge2(k-1)\). At step i the remaining degree is assigned to neighbors to its right. Among the latter vertices having a fixed prescribed degree and identical neighborhoods to the left, permuting them preserves the already fixed rows, so the chosen members of each class can be the initial segment. Every such length is tried subject to degree budgets. Retain connected graphs only. This covers at least one representation per isomorphism class; uniqueness is unnecessary.

In Ypart try every subset of the degree-two vertices as possible splits. Join incident edges at every other vertex. This gives the Γ[Y] components exactly for the real split choice, since a Γ edge can occur only at a shared support and all edges incident at an unsplit support are in one component. Keep all components odd and \(v\ge k-1\). If a putatively split pair is nonetheless connected, record a split only where the two incident components actually differ. Duplicating the same split set cannot change the partition or v.

Yembed assigns actual negative supports to the k vertices. Start with bits 0 through 4 and choose the next vertex with the most assigned neighbors. Any candidate differs from its first assigned neighbor by exchanging one old label for an outside label, which may be a previously used label or the first fresh one. Two labels having the same membership in all rows assigned so far can be interchanged; this justifies keeping one representative of each incidence column, for drops and additions separately. No previously dropped direction at a row may be reused: that would assign the same quartet at that row twice. For every already assigned neighbor require intersection size four, and check distinct directions at both endpoints. Two vertices with a common neighbor need intersection at least three. At intersection three, any common neighbor uses the common triple and one further label from each side, giving at most two such neighbors with distinct drop directions at the first side. This explains the extra cutoff when common-neighbor count exceeds two.

Compute the connected groups of split vertices under adjacency in X. Include all neighbors of each group in its support mask; its edge count is twice the number of split vertices minus their internal edge count. As proved above the count is at most six, and the intersection of assigned supports in this mask must always have at least three labels. These checks suffice as necessary conditions. We then forget all edge and assignment markings: an actual support geometry suffices to test for any H satisfying the desired properties.

The incidence test (1) is applied only at k=9. The two relabeling keys quick and canon each explicitly sort the full list of incidence column masks after a row permutation. Equality of a key therefore supplies an isomorphism; no completeness of the canonicalizer is needed. The latter routine uses the structural/z1-components.js key. The table identifies each row by (k,v), and counts graph/split trials, raw embeddings, surviving (1), then representatives from the two keys:

|k,v|trials|embeddings|screen|quick|canon|
|---|---:|---:|---:|---:|---:|
|2,1|1|1|1|1|1|
|3,2|2|3|3|2|2|
|3,3|1|1|1|1|1|
|4,3|7|11|11|5|5|
|4,4|1|1|1|1|1|
|5,4|20|67|67|27|16|
|5,5|2|2|2|2|2|
|6,5|61|398|398|99|52|
|6,6|11|14|14|4|3|
|7,6|308|2594|2594|382|200|
|7,7|66|12|12|2|2|
|8,7|2412|18979|18979|1528|818|
|8,8|479|105|105|21|7|
|9,8|23356|173422|6249|875|597|
|9,9|3918|594|0|0|0|

The smaller k rows are input catalogs for a separate analysis of disconnected X. Only k=9 is subjected to the following board test in xconn.js.

## 4. Board and concentration

List all repeated quartets Q of the nine supports. Other quartets cannot be bad. A repeated quartet may be free (h≤2), have exactly three H-triples with one specified missing triple, or have all four when \(\mu_Q\ge4\). The search board visits all such options, propagating every forced present or absent triple. Free choices cap that quartet at two through the rest of the search. Track all quartet counts among used labels, all pair degrees, and the ten possible triples of each negative five-set; the cutoffs are those in the first paragraph. Ignoring unforced triples weakens these inequalities. In a genuine solution all H-triples in bad quartets have been specified by the end, which is sufficient for the exact repair problem.

The mask dem records quartets needing a deletion, with x2 the subset needing two. For each unsatisfied pivot quartet try any of its present still-undeleted H-triples. This satisfies one requirement in every incident bad quartet. An x2 quartet hit for the first time stays in dem but leaves x2. This exhausts all repairs by reordering a desired solution so that the next triple hits the pivot. A partial choice of bad quartets can be rejected if they admit a repair for at most \(7-\sum_{\rm unprocessed}(\operatorname{cap}(Q)-2)\) deletions: the rest can only cost the indicated sum. At a leaf retain every board without a repair of size ≤7.

On each retained board try **all** repairs of size eight; if none exists the board is reported as open, not rejected. Otherwise d=8. For each original label v let \(w_v\) be the greatest number of deleted triples through v over these repairs; maximizing separately is valid because every maximum free G has minimum degree ≥25. Since \(d_H(v)=29-s_v\), each v must satisfy
\[
 s_v\le4-w_v,\qquad \frac{(s_v-1)(s_v-2)}2
 \ \ge\ \frac{z_v(z_v+1)}2,\qquad z_v=\max(0,w_v-3).
\]
Reject if the sum on the right is greater than five. This test does not spend any residual cost on the other levels and does not use the stronger conjectural minimum 26.

The 597 geometries give 1,155,123 board visits, 1,121,107 partial/final repair checks, and 45 leaves reaching the concentration stage (41 support geometries with one leaf each, two with two leaves each). Every such leaf admits an eight-repair and has singleton lower bound greater than five. No open board remains. Thus **the selected task graph X cannot be connected**.
