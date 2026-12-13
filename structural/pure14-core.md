# A low center with multiple bad overlaps

Use pure14-bad.md and all hypotheses and named earlier inputs there. At a point a let δ count incident negative quintics, t their component count under bad common-quartet adjacency, and m=δ−t. In both inventories one may select a nonexceptional center with at least three uncharged neighbors and the following additional properties.

* When δ=4, there is at least one local bad edge.
* When δ=5, either t≤2 or a is on the three-label core of a full C3 component. In the latter case the three local rows from that component are pairwise adjacent on three distinct bad faces. In either case there are at least **three unordered pairs** of local negative quartics sharing three derivative labels.

In particular a bad quartet through a exists as before. The edge count in the t≤2 case follows by a spanning forest on five vertices; an unordered pair of rows cannot be counted twice. The number of distinct bad faces need not equal the number of adjacent row pairs. For the thirteen-unit + singleton variant the alternative of being on a full C3 is not needed: δ=5 can be required to have t≤2.

## Proof

Under the contrary hypothesis every nonexceptional δ=4 point has no bad edge, since four143 supplies the three clean neighbors as soon as it has one. A nonexceptional δ=5 point must have t≥3, since t≤2 automatically gives an incident bad edge and the eleven-neighbor equality case is excluded by five43/fiveiso7 exactly as in pure14-bad.md. Hence the local inequality, merger accounting and elimination through e≥7 all apply unchanged. For thirteen units and the exceptional singleton they already yield a contradiction, as the last paragraph of pure14-shared.md needs no restrictions when δ=5,t≥3.

In the fourteen-unit case the remaining three full C3s plus five isolated rows also give t≥3 at every point (the old argument here again invokes the eleven-neighbor test only when δ=4,5 and t≤2). Thus the three modes are unchanged. Mode 2 has no eleven-neighbor premise at the last step. In modes 0,1 every core label except the single δ=6 point of mode 1 has δ=5 and lies on a full C3 core; consequently these core labels have ≥11 neighbors by the new contrary hypothesis. No lower neighbor count is imposed on the other five labels. Run pure14-core.js (raw console output pure14-core.json), with the same incidence enumeration as pure14-bad.js but setting the lower bound to zero on all five off-core labels. Counts are 44 and 132 respectively, neither mode passing the disjoint-pair degree-ten necessary condition. This proves the strengthened choice.
