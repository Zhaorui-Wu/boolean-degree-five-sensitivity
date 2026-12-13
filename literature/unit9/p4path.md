# A low label with three signed cubic exceptions along a path

Use the derivative notation and proof of literature/pair/twopair.md and its predecessor literature/pair/specialpair.md, now with \(c=s_v=1\), all \(L_i\ge6\), all q binary and exactly three exceptional b pairs of value −1 or 2, forming a path on four distinct vertices. Other b are binary. The hypotheses are local at v. In our all-pair-one problem, \(L_i=12-d_H(vi)\ge6\) follows from the pair bound in the radial h6 lemma. This derivative cannot exist.

Each triple contains an ordinary pair because the exception graph is triangle-free, so T is binary. The positive completion graph of an exceptional pair is simple even, size 3 or 6, with nonisolated vertices of degree two. Each endpoint has at most two exceptional partners. The link enumeration in twopair is therefore unchanged, including both disconnected cycles. The minimum degree d is now 6 or 7 by \(L_i\ge6\) and 50 active pairs. All roots of these sizes are used, including exceptional endpoints. The paths are not explicitly aligned between anonymous exterior slots, which only relaxes the conditions.

The only changes to the twopair proof are:

* In stars the number of distinct exceptional edges incident with the root and the current neighbor, counting a common edge once, is at most **three** instead of two. No link has more than two exceptional neighbors.
* In tuples keep up to three charged exceptions. An internal N edge is charged at its smaller endpoint, any N-to-U edge at its N endpoint, and the root edges at the root. Exceptions internal to U can be forgotten. Require exactly 50 active pairs, and use the same pointwise bound and simultaneous exterior columns.
* An index by a single shared signature accelerates tuple generation. Each next row must lie in all matching buckets from earlier rows. Iterate one smallest bucket, then verify every earlier equality. No tuple is lost.

Use eval(source)() on p4path.js or
~~~sh
node -e "console.log(JSON.stringify(require('./p4path.js')()))"
~~~
Compare with p4path.json. All four retained roots have zero simultaneous matches:

|d|special neighbor degrees|tuples|activity|core|raw columns|bounded columns|simultaneous|
|---|---|---:|---:|---:|---:|---:|---:|
|6|none|509332|2283|2268|13320|7806|0|
|7|none|694247|1590|1570|8020|2620|0|
|7|3|45495|176|176|886|359|0|
|6|3,3|1192|48|48|252|156|0|

## Application to five unsupported labels

If nine unit negatives avoid all labels of a five-set U, and the entire residual cost five is in cubics, the local incidence lower bound at every member of U is three. This spends every one of the 15 cubic incidences on U, exactly three at each label. No cost-three cubic is possible: its three labels would be saturated, leaving the remaining two cubic units supported on only two labels. Hence there are five distinct cost-one cubics. Their complements in U form a simple 2-regular graph on five vertices, necessarily a 5-cycle. At any label v of U, the three cubics through v become three exceptional b pairs on the other four labels. Their complementary pairs on those four labels form the path obtained by deleting v from the 5-cycle. Complementing the three edges individually within four labels still gives a path (12,23,34 go to 34,14,12). Singletons are baseline, with exactly two at value 2 since they sum to 16. Thus at least one v in U has \(s_v=1\), excluded by this checker.
