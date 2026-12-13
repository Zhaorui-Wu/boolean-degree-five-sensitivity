# One double, nine units: 8+1 and 7+2

Work under H9mark.md and H9strict.md. In each of these two partitions the large component Y of size j=8 or 7 must cost at least j−1 since the other component costs at most zero or one respectively. It cannot cost j: a full cycle of at least seven petals would put seven distinct H-triples through each core pair. For the eight-row component use the H9strict.md preliminary observation also here: union u≥10, and if u=10 then the total over Y's labels of max(0,δ_Y(v)−4) is at most five. This observation did not use e=6.

For any subsystem Y of the nine unit rows X, this excess is at most nine. Indeed
\[
 11+\sum_v\max(0,\delta_X(v)-4)=\sum_v\max(0,4-\delta_X(v))
 \le5+\sum_v w(v)+5+[\mathrm{SB}]\le20.
\]
Adding the five heavy incidences to the unit degrees accounts for the first five. The point guards give δ+w≥4 off A, with possible exception of the unique degree-one point which forces type SB, and δ+w≥3 on A. Residual volume is at most ten (only four in type SB).

## Pretesting a full nine-row unit placement

Partition its labels of X-degree below four into Z,L,H,M,Q: degree zero, degree one, degree two with adjacent rows, degree two with nonadjacent rows, degree three. Use lowercase for their sizes. The following alternative and placement restrictions are used by early and subset.

* If no point has final negative degree one, z=0 and L⊂A. At each point in L one residual is needed. At each H or M point two are needed outside A; inside A the H points still require one. At each Q point one is needed outside A. After using l places in A the other 5−l places can save at most 5−l+min(5−l,m) further residual incidences. Hence l≤5 and
  \[
   2l+2h+2m+q-5-\min(5-l,m)\le10.
  \]
* If a point has final negative degree one, its S+B uses the entire residual with S only there. Z⊂A, and at most one L point is outside A. Every Z,L,H point must be in B: even a degree-three mixed point from H∩A requires a hit. Moreover all H and M points must be in A (otherwise degree two would need two residuals). Every Q point must be in A or B. Thus z≤1, z+l+h≤3, z+l+h+m≤6 and 2z+2l+2h+m+q≤9, counting the possible single L shortage in A.

For each disjoint unit pair use the H9mark.md ten-set cancellation upper bound at two per available complement. If the units alone fail the bound then A must lie inside the ten-set. Denote the intersection of all such ten-sets by allow, taking all fourteen labels when there are none. Require at least five allowed labels, Z⊂allow and at most one L outside, that exception only if the second alternative above was possible. Try all A inside allow containing Z, and L also if the second alternative was impossible, otherwise missing at most one L. Use initial segments within equal X-incidence columns and distinctness from every unit.

## Exact verification

Call verifyHigh(), equivalently run node on bool145-alternative-H9high.js, and compare H9high.json. The arguments of verifyHigh optionally give a half-open size range within [7,9). Generate all connected j-row classes as in H9mark.md, bounding the union at intermediate stages in the eight-row case to permit at least ten finally. Filter by the degree-excess bounds and raw capacity ≥j−1. With caps only on quartets inside Y use the same projection enumeration exact, retaining a class if **any** projection has cost j−1. No cap away from Y is used to reject a projection. In particular a cyclic class is not discarded just because it also admits a higher-cost relaxation.

Attach the two adjacent units or one isolated unit via place as in H9mark.md, forbidding crossings of size four and requiring unit union ≥13. Apply early and subset above. Then use the H9mark.md point guards, negative ten-set bound with no quartet exclusions, and assignment of the two letters (catalog, domain, assign), with the same occupancy tests and symmetries. No residual placement survives; no terminal full-cycle or inferred-positive tests are needed.

    j    connected    raw   projections    Y    X joins    early   A     admitted  ten   nodes  leaves
    7         7539   5890            44   32      20603      10   380       140    90     200       0
    8        92985  10613             3    3        660       0     0         0     0       0       0

Here admitted counts A placements passing the point-domain tests for at least one residual kind. This eliminates both partitions only under the stated earlier reductions.