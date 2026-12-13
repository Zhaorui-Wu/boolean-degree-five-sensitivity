# Pure fourteen-unit inventory requires three incident uncharged pairs

Scope: all pairs of the normalized f are true and there are fourteen unit-negative quintics, so the half-defect budget is exhausted. In particular at each label v, s_v is 1 or 2, cubic coefficients are 0 or −1, and quintic coefficients are 0 or 1 except the fourteen −1s. We use d≥8 (z0-shadow), d=8 ⇒ K≥14 (g97-proof), and the small-component repair theorem (z1-near): among components of at most eight unit negatives, the minimum cost to repair all their bad quartets is at most m for m rows, with equality only on a full m-cycle (m≥3). We also use the local ordinary pure-three exclusions (δ_v≥4, ledger of 25 unit signatures), four143.md (including four-unit.md), five43.md and fiveiso7.md. There is no dependency here on G121, near26 or lowloss.

## Incidence count

Join two of the fourteen negative five-sets, called rows, when they share a four-set. Write e=14 minus the number of components of this graph. At each point v let δ_v be the number of its incident rows and t_v the number of components among just those incident rows, using the same adjacency, not connectivity via missing rows. Each such component with r rows contributes at most 4+(r−1) neighbors of v since after its first row each connected addition can introduce at most one new label. We actually show some v with δ_v≤6 has three incident uncharged pairs. Otherwise all v with δ_v≤6 have at least eleven charged neighbors, i.e. neighbors co-occurring with v on some row. Hence

    11≤δ_v+3t_v.

For δ_v=4, no adjacent incident rows are possible by four143, so t_v=4. For δ_v=5, the case t_v=2 forces equality: the two local components are disjoint after deleting v and each contributes r+3 labels. Sizes 2+3 are excluded by five43; sizes 1+4 are excluded by fiveiso7, since the four-row component is connected by three-label intersections on seven derivative labels. Thus t_v≥3. When δ_v=6 the displayed inequality gives t_v≥2, and for δ_v≥7 the bound t_v≥1 is automatic. Thus always t_v≥8−δ_v. Put m_v=δ_v−t_v. Then

    ∑m_v ≤ ∑(2δ_v−8)=28,             ∑(2t_v+m_v−8)=28−∑m_v.

Conversely ∑m_v≥4e: fix a spanning tree per global component and restrict to the incident rows at v. Each restricted tree edge contributes a merger there, the restrictions are forests, and each original tree edge appears four times. Consequently e≤7 and every global component has at most eight rows. Call one full when its own repair cost equals its row count. By the small-component theorem it consists of a three-label core T together with the m edges of a cycle on m petals, one row per edge. It contributes 3(m−1)+m=4(m−1)+1 to ∑m_v because the two rows at each petal are adjacent. If there are c full components, we have

    4e+c≤28,             8≤d≤e+c,             2c≤e.

The repair upper bound follows by combining the component repairs; every bad quartet has at least two negative rows through it, hence belongs to one component. The inequalities give e=6, c=2 or 3.

If c=2, d=8. Each full component contributes at most its size to K, since each repeated quartet is an intersection of adjacent cycle rows and has multiplicity exactly two. Write L for their combined size, 6≤L≤8. All remaining components have 8−L nonanchor rows in total and contribute at most binom(9−L,2) to K: a quartet with μ rows costs at most floor(μ/2)≤binom(μ,2), and a row pair shares at most one quartet. Thus K≤9, impossible. Hence c=3, all full components are three-cycles, and there are five remaining singleton rows. A full C3 has three distinct h=3 bad quartets T+x with x a petal, signed quartet sum −2 and T true: these also follow from no shared repair at equality, since T would repair all three if in H. Its three rows cover every pair within its six-point set B=T∪P.

## Three tiny templates

At each point the local components now coincide with the blocks containing it, namely these three six-sets and five singletons, since within a C3 any two rows are adjacent. No block contributes more than five neighbors, so every t_v≥3: a point in at most two blocks has δ_v≤6 and thus needs at least eleven neighbors. Their sum is 3·6+5·5=43 and exactly one point has t=4. Let a_v and b_v count the cores and petal sets containing v, so m_v=2a_v+b_v. The nonnegative integers 2t_v+2a_v+b_v−8 sum to 1. Thus the three cores are disjoint.

At all points with t=3, 2a+b=2 except possibly at one point where it is 3. At t=4 the point is on no core, and b is zero or one. Up to permutations the following are the only modes:
* 0: Four off-core points lie in two petal sets and the fifth lies in one. The latter has t=4.
* 1: Four off-core points lie in two petal sets and the fifth lies in none (t=4). One core label is a petal in a different block.
* 2: Three off-core points each lie in two petal sets, one lies in all three, and one lies in none (t=4).

Indeed sum b=9. In modes 0 and 1 let the petal lying in just one block be in block 3; in mode 1 it lies on the first core by exchange. The counts of doubly used petals in blocks 12,13,23 must solve x+y=3, x+z=3, y+z=2, hence are 2,1,1. In mode 2 all three such counts are one.

## Degree-ten obstruction

For every ten-set D, ∑ q_A q_{D∖A}=0, summing over unordered decompositions into two five-sets. This is the degree-ten coefficient in the square of the Boolean polynomial (or the sign polynomial), whose degree-ten contributions can only come from disjoint quintics. Thus any two disjoint negative rows must have a third negative row inside their union: otherwise their product is +1 and all others are nonnegative.

In mode 2 each pair of C3 blocks has exactly two common petals x,y and a ten-label union. No third C3 row lies in this union, since every such row contains the third core. Suppose no singleton row lies in it either. The two blocks give exactly two disjoint negative-negative pairs (choose x in one row, y in the other and include each block's unique petal). The remaining negative in each block uses x,y. Its complement is the opposite core plus that opposite block's unique petal and the other unique petal. This cannot be positive, because every quartet consisting of a core and a petal already has signed extension sum −2 saturated by its two cycle negatives, with no third negative possible from any other block. Thus both positive products +1 are unopposed. Every such union must therefore contain a singleton row. The point outside all three blocks has t=4, so only one singleton row avoids it. This row cannot lie in all three unions: their common intersection is the four used petal labels, fewer than five.

## Modes 0 and 1: finite test

Run pure14-triple.js, receipt pure14-triple.json. Bits 0..8 are the three successive cores, 9,10 the two 12 petals, 11 the 13 petal, 12 the 23 petal. The last petal is bit 13 or bit 2 in mode 0 or 1, respectively. Bit 13 always has t=4 and all others t=3. For each point i choose a five-bit mask M[i] of singleton rows containing it, with weight R[i]=t_i minus the number of six-point blocks containing i. At each column require exactly five incidences, using the necessary remaining-space bounds required and free in rec.

The six-point blocks already give the union of all neighbors there, with multiplicities removed. Its size plus 4R[i] minus 11 is the available duplicate budget D[i] from adding singleton rows. In mode 1 the lone δ_v=6 point (bit 2) is conservatively exempted from the eleven-neighbor minimum during enumeration; all other enumerated points have δ_v≤5. On each point pair ij the duplicate cost at both ends is the number of common singleton rows if already co-covered by a six-point block and one less (truncated to zero) otherwise. Reject when any budget goes negative. At the leaf require each singleton row to overlap every other row in at most three labels.

Use the lexicographically least tuple (M[0],…,M[13]) among permutations of the five singleton columns and among permutations within each interchangeable point class. Thus masks must be nondecreasing along each core (omitting the exceptional point 2 in mode 1), also at 9,10. And when two adjacent columns have equal prefixes, the higher bit cannot occur at the next point without the lower one; swapping the columns would give a smaller tuple. These necessary conditions do not require unique canonical generation.

The resulting counts are respectively 30 and 80, and none passes the degree-ten test on all disjoint pairs. This finishes the claim.

## Strengthening: the point can be chosen with δ at most five

This addendum uses G121low.md (the k=20,21,22 cases, giving minimum degree at least 23 in any optimal free G of size 121) and spectral/pure14-true.md (full C6 impossible). It still does not use lowloss or near26.

Suppose instead that only points with δ≤5 are required to have at least eleven neighbors. All preceding local bounds hold except when δ=6 and t=1; call such a point exceptional in this addendum only, and let b count these points. Then

    4e ≤ ∑m_v ≤28+b,     5b≤∑m_v.

Consequently b≤7 and e≤8. If b>0, each exceptional point has all its six incident rows in a single global component. These components must all be the same component U of size M≥6, since two such components would contribute ≥10 to e. Also M≤e+1≤9. In fact M≠9: a connected family on nine rows covers at most 5+8=13 labels, but a point outside U can then meet only five other rows and has no exceptional point among its neighbors. When e=8, b≥5 by the next paragraph, so it cannot see eleven neighbors.

In any connected order within each component let z count distinct four-faces of the new row already seen on earlier rows. Every nonanchor has z≥1 and adds at least four mergers to ∑m_v; if z≥2 it adds at least five because those two faces cover the whole row. As in z0-adjacent §1, the total K can be assigned to distinct later occurrences of each bad four-face, with at most four charges at any step. Thus if j steps have z≥2,

    4e+j ≤ ∑m_v,      K≤e+3j,     b≥4e+j−28.

In particular at e=8, if d=8 then K≥14 gives j≥2,b≥6; otherwise K≥9 gives j≥1,b≥5. This justifies the M=9 exclusion.

Suppose e=8. M=6 is impossible because at least five exceptional labels occur in all six rows, making the rows identical. If M=7 choose five exceptional labels. They consume 30 of the 35 incidences, but at least six distinct rows need a point outside those five, also impossible. For M=8, the one remaining nonanchor could make only a two-row block. To obtain d≥9, M=8 would have to be a full cycle, whose internal multiplicities are all two or eight, not six. So d=8, b≥6 and therefore b=6 by the 40 available incidences. These six labels consume 36 of them, so at least four of the eight other points occur nowhere in U. Each of these has at most seven neighbors, hence must occur in all six exterior rows to avoid δ≤5. But those six rows now have four common labels, impossible with only one remaining nonanchor.

Suppose e=7. There must be a full component since d≥8. If b=0, the original inequality 4e+c≤28 contradicts this. If d≥9 then c≥2, forcing M=6 full plus a full C3. The full C6 is impossible by pure14-true.md. If d=8 then K≥14 gives j≥3 and b≥3. M≥7 leaves at most one other nonanchor and thus forces the large component to be full, impossible with internal multiplicity six. If M=6, its six rows all contain the same three exceptional labels. The remaining two labels on each row describe distinct edges of a graph. Each repeated four-face must be the fixed triple plus a graph vertex of degree r and costs at most floor(r/2) in K. Summing gives at most six, plus at most three from the two other nonanchor steps, contradicting K≥14.

Thus e≤6. If b>0 then M≥6 leaves at most one more nonanchor, hence c≤1 and d≤e+c≤7, impossible. So b=0 and the original e=6 analysis holds, except for checking t_v≥3. If t_v≤2 and δ_v≤5 the earlier bound of five neighbors per block suffices. The only remaining case is two blocks both containing the point as core, δ_v=6. Here d=9, and making all three cycle deletions through this point in each of the two blocks is possible independently, since each petal quartet includes the H faces containing each core pair. The resulting G has degree at most 28−6=22 there (s_v≥1), contradicting G121low. The rest of the proof uses the unchanged mode tests: mode 1 already exempts the sole degree-six point, while mode 2 uses no neighbor cut. This proves the stronger conclusion.
