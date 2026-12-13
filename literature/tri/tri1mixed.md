# Isolated unit with a mixed pair of opposite negatives

Use the same hypotheses as tri111.md, but now \(q_Q=-1,\ q_R=-n,\ q_S=-s\), with \((n,s)=(2,1),(2,2),(3,1)\). The quartic Q is disjoint from R and S, while R and S are distinct and can overlap in \(j=0,1,2,3\) labels. There are no other negative quartics. All other assumptions are unchanged. These cases are impossible.

Run

~~~sh
node tri1mixed.js > tri1mixed.json
~~~

The first star and exterior screening are exactly as justified in tri111.md. In particular \(n+s\le4\) and the preplacement pair allowance of 4 includes the case when both opposite supports contain a pair. For \(|R\cap S|=3\) the common triple t uses \(M_t=n+s\) and \(B_t=2\). All 433 primary stars are run. With distinct magnitudes we enumerate all \(126\cdot125\) ordered placements because R is defined to carry the larger magnitude; otherwise use \(R<S\) to avoid exchanging equal magnitudes.

## Remaining integer test

A few placements leave nonempty intervals after envelope. For each such placement, program adds the exterior q variables on the 126 quartets of E. These are \(-n,-s\) at the specified positions and binary elsewhere. Let x be the number of exterior activities needed to reach total 50, and let P be the number of known positive quartics touching Q. All sums below are over **exterior** pairs, triples, or quartets unless indicated.

* The activity sum lies in \([x,x+1]\). The signed exterior q sum lies in \([r,r+1]\), where \(r=37+1-P\): the signed global sum is 37 or 38, and the signed sum already determined is \(P-1\). Their difference, q sum minus activity sum, equals \(r-x\), so the same singleton choice applies to both.
* For \(y\in E\), let \(A_y\) count its active pairs into Q, and let \(P_y\) count its positive quartics meeting Q. These are read directly from the primary columns and the mixed masks. For the latter, add the number with three labels in Q (the s-mask of that column), the number with two (the e-masks for exterior pairs through y), and the number with one (the b-masks for exterior triples through y). Use
\[
 \sum_{D\ni y}q_D-2\sum_{e\ni y}a_e=2A_y-4-P_y.
\]
* Use \(2T_t-\sum_{D\supset t}q_D=H_t\). At each exterior pair e, require
\[
 \sum_{t\supset e}T_t-4a_e\in[-K_e,1-K_e],\qquad
 \sum_{D\supset e}q_D-4a_e\in[-V_e,1-V_e].
\]
The quantities H, K, V are defined in tri111.md.
* For every \(Y\subseteq E\) of size at least three, impose
\[
 \sum_{e\subseteq Y}a_e-\sum_{t\subseteq Y}T_t+
 \sum_{D\subseteq Y}q_D\ \in\ [|Y|-1+l_Y,\ |Y|-1+h_Y].
\]

These are necessary integer constraints only. The search uses exact interval arithmetic. For \(L\le\sum c_i z_i\le H\), bound the other terms using their current individual minima and maxima. Intersect the resulting interval for \(c_i z_i\) with its current range, dividing by the signed \(c_i\), reversing inequalities if negative, and rounding inward. The only nonunit divisors are 2 and 4; all computations are exact in binary arithmetic. Whenever a bound changes, requeue all constraints containing that variable. Reusing the sum bounds from the beginning of one row scan is conservative for the other variables, since each variable occurs at most once per row. If no interval empties, branch on the first nonfixed variable and try every integer in its interval. The branch starts with its incident constraints because all other constraints were already at a fixed point. A noncontradictory complete assignment would stop the script with an error. No time or branch limit treats an interrupted calculation as an exclusion.

## Ledger

For each magnitude pair and j, the JSON ledger gives placements, forced-cover/budget passes, pair passes, individual-triple passes, survivors of envelope, integer-search nodes, nodes at a noncontradictory fixed point, and complete assignments. Here are the decisive suffixes:

|n,s|j|after envelope|nodes|nonempty fixed points|complete assignments|
|---|---:|---:|---:|---:|---:|
|2,1|0|28|28|0|0|
|2,1|1|198|198|0|0|
|2,1|2|274|274|0|0|
|2,1|3|86|86|0|0|
|2,2|0|34|34|0|0|
|2,2|1|216|216|0|0|
|2,2|2|358|372|7|0|
|2,2|3|139|139|0|0|
|3,1|0|31|31|0|0|
|3,1|1|204|204|0|0|
|3,1|2|275|275|0|0|
|3,1|3|136|136|0|0|

A nonempty fixed point is not a witness: seven such nodes in the (2,2), j=2 case split into two branches each, all of which ultimately contradict a necessary condition.
