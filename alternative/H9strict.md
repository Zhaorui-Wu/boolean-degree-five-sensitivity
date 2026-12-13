# One double, nine units: connected exclusion and sum of component costs at least seven

Assume H9mark.md throughout, including its point guards. Perform any minimum internal repair of A, now of cost h≤2. Write X for the nine units, H′ for the graph after that internal repair. As in H8part.md, H′ obeys the quartet cap using X alone. Connect unit rows meeting in four. Let e be the sum of the minimum numbers of H′ deletions to repair each component's bad quartets individually. Then d≤h+e and e≥6. A point uncovered by X has δ≤1, hence must lie in A with both S and B incident. In particular |∪X|≥13.

## Connected case, before projection

A connected growth order allows at most thirteen labels. Hence there are exactly thirteen, all additions use one fresh label and the single uncovered label z has both S and B. Draw an edge from each new row to a previous row it meets in four. The rows containing each given label form a connected subtree, by induction at each addition. Every leaf of this tree has a private label (its one label not in the neighboring row). Any such label must lie in A, else a second degree-one point; it must also lie in B since then it has negative degree two and cannot see a singleton. Thus at most two labels can be private and the tree is a path, with private labels at both ends and no residual incidence left elsewhere. From one end write the first three rows R,S,U. The label in S outside U must also belong to R, since otherwise it is private to S. By the subtree property its unit degree is two, on adjacent rows R,S. With or without membership in A this rules out zero incident residual, by the degree-two or degree-three point guard. Hence X is disconnected.

## If e=6

We must have d=8, h=2, and every combination of individual minimum choices after the fixed internal repair is globally optimal with no overlaps. Write M_Y(v) for the maximum number of hits at v over the individual minimum repairs of a component Y. The six internal hits leave
\[
 \sum_{Y,v}M_Y(v)\le 20,\qquad
 \sum_{Y,v}\phi(M_Y(v))\le 2,\quad
 \phi(a)=\binom{\max(0,a-2)+1}{2}.
\]
Indeed a possible maximum of a hits in an optimal repair requires s_v≤3−a and hence singleton cost at least φ(a). Maxima for a fixed v combine independently, and φ is superadditive on nonnegative integers. Also the original excess K is at least 14. The five internal quartets together contribute at most four, since they have at most three H faces apiece and the sum of their H counts is even. Thus the sum of all raw capacities
\[
 c(Y)=\sum_Q \min(2,\lfloor\mu_Y(Q)/2\rfloor)
\]
is at least ten, since an external quartet only sees unit negatives and can involve at most one component if repeated.

Each component costs at most its number of rows, with equality possible only for a full petal cycle by structural/z1-four.md (component sizes at most eight). As in H8part.md such equality is impossible if e=6, because individual optimum choices vary a core point's hits by at least three, whereas optimal free degrees lie between 26 and 28. Consequently there are two or three components, each losing at least one from its size.

For three components the costs must all be their sizes minus one. A singleton contributes zero maxima; a pair costing one contributes four. For sizes 3,4,5,6 the lower bounds on sums of maxima from H8part.md are 8,10,14,18; a four-row component costing three has at least two labels with three attainable hits. Thus 3+3+3, 4+3+2, 5+2+2, 5+3+1, 6+2+1 exceed twenty; 4+4+1 exceeds singleton budget two. For 7+1+1 the seven rows alone have raw capacity at least ten, so the size-seven projection below applies.

For two components of sizes 8+1 a separate preliminary observation is useful. Let u be the union size of the eight rows Y, I the isolated unit. All 14−u exterior labels have X-degree at most one and hence need a residual hit. A point of negative degree one forces SB, allowing only three different labels to see any residual at all. Hence if u≤10 every exterior label must lie in both I and A. As these are distinct, u≥10. At u=10 each of the four exterior labels sees I and A meeting in four, so it must see a B or both P's: at such a point neither a sole S nor a sole P is possible, the latter by pos56.md at actual intersection four. Thus the kind is BB or PP, since each B can cover at most three such labels. At most two residual incidences are left on ∪Y. In addition just one incidence each of I,A lies there. Using δ+w≥4 off A except at a possible degree-one point (absent here), and ≥3 on A, gives
\[
 \sum_{v\in\cup Y}\max(0,\delta_Y(v)-4)
 =\sum_{v\in\cup Y}\max(0,4-\delta_Y(v))\le 2+1+1+1=5.
\]
For u≥11 in a connected growth order at most one row after the first introduces no fresh label. Exactly as for the connected seven-row subcase in H9mark.md, the first nonfresh addition repeats at most two distinct quartet faces; each other addition repeats at most one. This gives c(Y)≤8, contradicting c(Y)≥10 when e=6.

## Projection receipt

Run node bool145-alternative-H9strict.js or call verify9strict(), comparing the whole H9strict.json. As in H9mark.md generate all connected classes under row additions and canonical sorted incidence keys. At eight rows use only prefixes with union 9 or 10 at seven rows and final union 10; the nonnegative degree excess above four is nondecreasing, so it must be at most five also at seven rows. At each size the checker uses a raw-capacity filter, then exact as in H9mark.md with caps just on the component and minimum covers including ties. The table lists minima for the sum of M and the sum of φ(M) separately; they need not be achieved simultaneously.

    size   classes  required c  classes passing    cost:projections:min M:min φ
    3           3         2            2              2:4:8:0
    4          10         3            8              3:29:10:2
    5          52         3           50              3:5606:9:1, 4:152:14:3
    6         496         7           44              4:16359:12:0
    7        7539         9          158              5:2870:16:3, 6:3:22:12
    8         324        10            0

This disposes of all cases at e=6 as follows.

* 8+1 was reduced to the last line since I contributes no capacity. At 7+2 or 7+1+1 the seven-row component must cost five or six and have raw capacity at least nine; the singleton cost alone is prohibitive.
* At 5+4 the cost split (4,2) requires at least three singleton half-units from the five-row component, and (3,3) requires at least one plus two.
* At 6+3 the split (5,1) needs maximum-hit sum at least 18+3=21, using H8part.md for the unrestricted six-row component. The split (4,2) requires c≥7 in six rows (the other three supply at most three) and maximum-hit sum at most 12 there. The 945 projections with sum exactly twelve all have union size six; at three rows all four cost-two projections have union six or seven. To cover at least thirteen labels the two components must therefore be disjoint and have union sizes six and seven. The seven labels of the three-row component consist of a common triple and four other labels of degrees one, one, two, two with both degree-two pairs adjacent. Indeed the rows in connected order are a three-vertex path unless all share a quartet (then cost at most one). All four labels require residual incidence: a degree-one unit label has δ≤2, and a degree-two adjacent label, even in A, is subject to the degree-three clean prohibition. This is impossible as the uncovered fourteenth label forces SB, leaving at most two such incidences.

We conclude that e≥7, not necessarily that the joint minimum equals the separate sum. With full projection cost possible only at cycle lengths three to six (pair degree bound), the remaining candidate partitions are
\[
 8+1,\ 7+2,\ 6+3,\ 6+2+1,\ 5+4,\ 5+3+1,\ 5+2+2,\
 4+4+1,\ 4+3+2,\ 4+3+1+1,\ 3+3+3,\ 3+3+2+1.
\]
This reduction does not itself eliminate those partitions.