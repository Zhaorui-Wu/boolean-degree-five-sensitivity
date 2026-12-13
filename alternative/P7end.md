# Two negatives containing a common derivative label and one doubled positive

## Scope and notation

Work with a 13-label derivative at o under the hypotheses of literature/positive/p110130-core.md: the polynomial p is bounded by one in absolute value, a,b binary, T integral, q binary except q_Q=−m,q_R=−n,q_D=2, with |Q|=|R|=|D|=4. The signed quartet incidences through each triple, pair and singleton are 2T_t, 4a_e+b_e and 2L_i−4 respectively, L_i=Σ_j a_ij. Also Σa=49+c with c=1 or 2, so Σq=36+c and Σ_j b_ij=2L_i−12, in particular L_i≥6. We assume m=1 and n=2 and |Q∩R|=1, i.e. actual overlap **two** between negative quintics Q+o and R+o, with derivative union size seven. Distinguish the following two placements (common, unit only, heavy only) of D:

* (0,1,3): D contains one label of Q−R and all three of R−Q.
* (1,1,2): D contains the common label, one of Q−R and two of R−Q.

The single label on the unit side is essential. These are scoped cases, not their reversed dispositions. Write a=1 and b=3 or 2 for the two private counts when they are code parameters. Relabel D as 0,1,2,3; its private labels I are the first a+b, unit first. If b=2 denote the unanchored common label 3 by x. Let J be the complement of I, size nine or ten. Every nonordinary quartet meets I, and J contains at most one D label.

## Row generation and matching

The private-anchor catalogs, projections and joining are as in p110130-core.md. The ordinary unsigned triangle system in a private row i contains the fictitious triangle of its unique negative S only for magnitude one, and omits the doubled triangle B=D−i. The signed restoration subtracts two copies of S and adds two of B. The unsigned count is 2L_i−4. The overlap |S∩B| is 0 for the unit row in (0,1,3), 1 for that row in (1,1,2), and 2 for the heavy rows in either case. The same parity, degree and signed boundedness walk applies in all three cases. The row projection retains the codes 2a+b on pairs, T on triples, and signed q on quartets inside D or with one label outside D, together with the exterior membership of each slot in that row's own negative. All exact representatives are saved for lifting.

Use the shared row signatures and p on D, then try every multiset of nine columns. Unlike the disjoint case allow dual membership in Q and R outside D exactly once if b=3 and never if b=2. In particular column type s=3 means both memberships. When x exists, a_xy for y outside D is still unknown; try both values in testing p on the sixteen translates of y by D, recording an allowed bit mask. If y belongs to neither negative, an inactive xy has no quartet completion (its graph is simple even with at most one edge). Thus a nonzero T_ixy forces activity in that case. No value of b_xy or exact placement of a positive residual quartet is presumed.

## Signed budgets

Write S_i=2L_i−4, S_ij=4a_ij+b_ij, S_ijk=2T_ijk. SumProfile returns
\[
 s=\sum_{i\in I}S_i-\sum_{ij\subset D} S_{ij}+\sum_{ijk\subset D}S_{ijk}-2 .
\]
For y∈J set A_y=Σ_{i∈I}a_iy, B_y=Σ_{i∈I}b_iy. The signed mass meeting I through y is
\[
 g_y=4A_y+B_y-2\sum_{ij\subset I}T_{ijy}+\sum_{ijk\subset I}q_{ijky}
\]
by inclusion-exclusion. Thus the signed mass S meeting I is s if I=D and s+g_x otherwise: the terms in the two formulas involving x cancel. The residual quartets entirely in J are ordinary bits, with count r=36+c−S≥0. Reject S>38.

For each c and each y∈J enumerate necessary possibilities from L_y. There have to be α_y=L_y−A_y active pairs and β_y=2L_y−12−B_y pairs with b=1 through y in J. These counts are both in [0,|J|−1]. Also d_y=2L_y−4−g_y must be in [0,r], counting residual quartets through y, with Σ d_y=4r. Test the latter sum only by its possible range. When x exists, at xy the known signed mass meeting I is
\[
 v_{xy}=2\sum_{i\in I}T_{ixy}-\sum_{ij\subset I}q_{ijxy}.
\]
Try each allowed a_xy and both b_xy. Then d_xy=4a_xy+b_xy−v_xy residual quartets contain xy, so 0≤d_xy≤min(d_x,d_y). Require remaining pair counts α_y−a_xy and β_y−b_xy in [0,8]. For a given x option choose these possibilities for all nine y with totals Σ a_xy=α_x, Σ b_xy=β_x and Σ d_xy=3d_x. Again keep only the sum-range test on d_y. Every feasible derivative passes these projected conditions; retaining spurious solutions cannot make an exclusion unsound.

## Lifting and residual tests

For each projected row recover all ordinary faces using two or three exterior labels (outside D), from all exact representatives retained under its projection. For the labels in these faces try every injection into positions of the same full exterior row code, including membership in the row's own negative. Other labels can always be assigned to the remaining matching positions since the full code margins agree. Deduplication by the sorted face masks is injective on these ordinary face sets; the negative face and the doubled positive are restored explicitly. Match all shared ordinary faces q_{ijyz} in rows i,j∈I, represented by exact sums of powers of two on the 36 exterior pairs. This lifts every compatible assignment, including ties. At a lift all quartets meeting I are known: any with at most one exterior label was in the projection, two or three were restored, and all signed exceptions are known.

Let K_t be the known signed sum over quartets meeting I that contain t. For each triple t⊆J with odd K_t at least one residual quartet must cover t, by the even-incidence rule. There are at most 4r such triples; at each y and pair e let o_y and o_e count the odd triples containing it. Necessarily d_y≥ceil(o_y/3), d_e≥floor(o_e/2) for the corresponding residual degrees. The code relaxes r to 38−S. A pair e⊆J not lying in either negative is ordinary: its entire graph is simple even and has 4a+b edges, hence empty or a 4/5-cycle. Its possible final sums lie in {0,4,5}; allow {0,1,4,5} otherwise. Choose the smallest permitted sum at least K_e+floor(o_e/2), subtract K_e to obtain a lower bound on d_e, and require their sum at most 6r. For d_y use the smallest integer at least max(ceil(o_y/3),8−K_y) of parity K_y, since K_y+d_y=2L_y−4 with L_y≥6; their sum cannot exceed 4r. No individual residual degree exceeds r.

If a triple in J is contained in neither negative, some pair in it is ordinary: two cliques meeting at a single label cannot cover all three edges of a triangle unless it belongs to one clique. J contains at most one D label, so the doubled positive never spoils the ordinary pair. The cycle bound gives K_t≤2 since residual contributions are nonnegative. This justifies the other early parity screen.

For coefficients involving I, signed pair incidences give the exact activities and the signed triple sums divided by two give T. On pairs internal to J, known sums above five are impossible; require activity if the known sum exceeds one, or if a clean pair has positive known mass. Check that remaining activity totals can reach 50 or 51, with 51 necessary if S=38. Using only terms meeting I compute p(X+Y)−p(Y), X⊆I, Y⊆J, by subset sums. At Y empty and singleton the reference p(Y) is 1 and 0, respectively. For pairs e try both admissible values p(e)=−1+a_e and check again the possible active count. Finally for each Y the range of all the differences must have width at most two; this is equivalent to a nonempty simultaneous interval for the as yet unknown p(Y).
## Integer residual propagation

For the remaining assignments take integer variables a_e,b_e on pairs in J, T_t on triples in J and z_H on quartets in J. The pairs and z are binary, with activities narrowed by the screen. On triples in neither negative use T∈{0,1}; otherwise start at ceil(K_t/2) through floor((K_t+|J|−3)/2), by the available quartets in J. Let a₀ count all fixed active pairs meeting I. Require

* 37−S ≤ Σz ≤ 38−S, 50−a₀ ≤ Σa ≤ 51−a₀ (51 necessary when S=38), and Σa−Σz=13+S−a₀.
* Σ_{H⊃y} z_H−2Σ_{e⊃y} a_e=2A_y−4−K_y for y∈J.
* Σ_{H⊃e}z_H−4a_e−b_e=−K_e and Σ_{t⊃e}T_t−4a_e−b_e=−Σ_{i∈I}K_{e+i}/2 for e⊆J. The second row follows by summing 2T over all triples through e; each quartet is counted twice. At ordinary pairs additionally b_e≤a_e.
* Σ_{H⊃t}z_H−2T_t=−K_t for triples in J.
* For every Y⊆J of size at least two, 1−|Y|+Σ_{e⊆Y}a_e−Σ_{t⊆Y}T_t+Σ_{H⊆Y}z_H lies in the simultaneous p(Y) interval just obtained.

All variable sums here are internal to J. Propagate integer intervals by each row: sum the minima and maxima of the coefficient-times-variable intervals, reject if disjoint from the allowed row interval, and bound each variable by subtracting the possible interval of the other terms and dividing by its nonzero coefficient, rounding inward. All row variables are distinct, so each row can use the pre-tightening totals and its as-yet-unmodified variable when tightening in place. Continue until contradiction or no change; this is a necessary test only.
## Receipt and precise conclusion

There is no such derivative in either of these two placements. Reproduce with `node bool145-alternative-P7end.js 3` for (0,1,3), or argument 2 for (1,1,2). Each command prints a single-element JSON array; its first entry is compared with P7end3.json or P7end2.json respectively. Direct function calls are verify7(3) and verify7(2). Omitting the argument runs both, in that order. All node guards throw on exhaustion, and no enumeration limit is supplied to join or joinV.

* (0,1,3): projected rows [21,100,100,100], compatible tuples 12,849, core p passes 12,417, signed-cap passes 3,615, compatible column multisets 5,271, after balance 108, lifted 210, after parity 0. The integer interval propagation is **not** needed for this placement.
* (1,1,2): projected rows [62,100,100], compatible tuples 11,056, core p passes 11,056, signed-cap passes 10,237, compatible column multisets 321,971, after balance 9,572. Exactly 7,554 of these admit a lift, giving 59,481 lifts. Parity leaves 391; further count and interval checks give 385, 73 and 57. Integer propagation on all 57 terminates after 108 total row sweeps including partial final sweeps, leaving zero.

The printed stats array records in order the lifts, signed-cap check, activity capacity, known pair and activity check, singleton translation check, pair translation and activity check, full-interval check, then parity. The parity test is executed between entries two and three, appearing last only for consistency with the preceding implementation. The printed all and hist keys use the partial sum s, **not** S when x is unanchored.
