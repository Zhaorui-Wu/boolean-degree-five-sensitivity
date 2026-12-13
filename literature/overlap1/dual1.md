# Two negative quartics sharing one label in a coordinate derivative

## Statement

Use the self-dual, all-pair-one branch on 14 variables and the zero-residual coefficient restrictions from dual0.md: \(f(0)=0\), f Boolean of real degree at most five, f=1 on singletons and pairs, and \(16(1-2f)=\sum k_A\chi_A\) has singleton k in {1,2}, triple k in {−1,0}, and nonnegative quintic k in {0,1}. A coordinate o cannot lie in exactly two negative quintics whose intersection has size **two**. Their magnitudes m,n here may be any of 1,2,3. This statement does not require a lower bound on the negative incidence of any other coordinate.

Write \(p=\Delta_o f\) on the other thirteen labels, and denote the two negative quartics of p by \(Q=A\cup\{x\}\) and \(R=B\cup\{x\}\). Here A,B are disjoint triples, and E, of size six, is the complement of \(A\cup B\cup\{x\}\). The original negative quintics intersect at o and x. We name the larger magnitude m and its block Q; if the magnitudes agree either block may be called Q. This is the reason only the six unordered magnitude pairs are needed. We do **not** identify the distinct vertices of B or suppose that exchanging two prescribed blocks is a symmetry of the full function.

Run the standalone script with no arguments for all six cases:

~~~sh
node dual1.js > dual1.json
~~~

The optional arguments m n, or m n rootIndex, or m n rootIndex lo hi (half-open indices of the canonical column-multiset list), select partial checks. Only the complete ledger certifies the full stated coverage. No solution of any unrestricted branch is implied.

## Basic equations and ordinary vertex links

For reference, on the thirteen labels define \(a_{ij}=f(oij)\), \(b_{ij}=-k_{oij}\), \(q_D=k_{o+D}\) for quartics D, and \(T_U=\tfrac12\sum_{D\supset U}q_D\) for triples U. Then
\[
 p(S)=1-|S|+\sum_{ij\subset S}a_{ij}
       -\sum_{U\subset S,\ |U|=3}T_U+\sum_{D\subset S,\ |D|=4}q_D,
 \qquad |p(S)|\le1.
\]
The equations in dual0.md apply independently of how the two negatives intersect. In particular T is integral,
\[
 \sum_{D\supset ij}q_D=4a_{ij}+b_{ij},\qquad
 \sum_{D\ni i}q_D=2L_i-4,\qquad L_i=\sum_{j\ne i}a_{ij}\ge6.
\]
The total number of active pairs is \(49+k_o\); that of positive quartics is \(36+k_o+m+n\). A pair in no negative has a positive completion graph which is empty or a single 4- or 5-cycle, because its simple graph is even and has 0,1,4 or 5 edges. Consequently any T containing such a pair is 0 or 1, and is zero if that pair is inactive.

Each i in A belongs to a **single** negative quartic Q in this derivative, and likewise each j in B only belongs to R. For these six vertices we use the same single-vertex link catalog as in dual0.md, whose completeness proof applies verbatim. No such catalog is used at x. Briefly, set \(\epsilon=m\bmod 2,\rho=(m+\epsilon)/2\). At i∈A, take the triangles of positive quartics through i together with the distinguished face \(Q\setminus i\) if \(\epsilon=1\). Subtracting \(2\rho\) copies of that face gives the signed link. Every edge has even incidence; the distinguished vertex degrees are 3,6,7 if m=1 or 2 and 4,5,8,9 if m=3. Every other nonisolated vertex has a single 4- or 5-cycle as its link. The face count including the fictitious face is \(2L_i-4+2\rho\).

The routine pair1 completes edges of odd incidence, using old labels and the next unused one; an exterior vertex with all edges even is closed because its target link is one cycle. When all edges are even but a distinguished vertex is unfinished, a further face at it may use one other distinguished and one new vertex, or two new vertices. Once the distinguished vertices are complete, any further component starts on three new labels. The code uses the degree and face quotas, parity deficits, cycle closures and \(|\Delta_i p|\le2\). It restores all distinguished orderings, keeps every underlying face list under its histogram key, and permutes all nonzero histogram ties during lifting. The unused labels in a histogram have zero code and no faces.

## The first star: what changes at the shared vertex

Within Q use local bits 0,1,2 for A and bit 3 for x. Record the inactive pair mask z, \(Q_i=Q\setminus\{i\}\) and \(r_i=T_{Q_i}+\rho\). Every \(Q_i\) lies in Q alone among the negatives, so its number of positive extensions is \(2r_i-\epsilon\). Every \(Q_i\) contains an ordinary i′ in A and its r is a half-incidence of a distinguished edge in that vertex's catalog, at most four. The internal p values F are computed exactly. Enumerate z and r up to permutations of A **fixing x**.

For each of the nine exterior labels y outside Q record
\[
 a_i(y)=a_{iy},\quad w_{ij}(y)=T_{ijy},\quad s_i(y)=q_{Q_i+y}.
\]
All are bits: every pair ij inside Q contains some i′ of A, so \(i'y\) is in no negative. A positive w forces activity of incidences with A, but we do **not** force \(a_x(y)=1\) from it while y might be in B. A positive s uses a positive extension slot and forces the w bits on its internal pairs. For all \(S\subseteq Q\) use
\[
 p(S+y)=F(S)-1+\sum_{i\in S}a_i(y)-\sum_{ij\subset S}w_{ij}(y)
                         +\sum_{Q_i\subset S}s_i(y).
\]
The projected codes for the three ordinary links do not depend on \(a_x(y)\). After ordinary-column support pruning merge rows differing only in that bit, keeping the **union** of the allowed bit values as pMask. Thus no choice of the unknown activity with x is lost.

Select one compatible histogram per vertex of A, requiring agreement of the marked graph signatures on each pair within A. Each signature records the lengths of paths between the two further distinguished vertices (including returns) and of separate cycles. The two links describe the same graph, using the same fictitious-edge convention. Enumerate a multiset of nine merged columns whose code counts give those three histograms. A required code is selected at each node, trying all possible columns supplying it, allowing repetitions. After trying a column all later alternatives at that node may exclude it: a target multiset containing it was already considered. Keep a least sorted column list under the stabilizer of z and r. All compatible histogram triples are tested, so no fixing of their individual choices is needed in this symmetry test.

As in dual0.md, restore the full links under every relabeling consistent with each code. Check exact agreement on the mixed quartics ijyz with i,j in A. The values with j=x are read solely from the link at i. These records determine **every monomial involving A**, but not monomials involving only x and labels outside Q. In particular, the unknown negative R is not set to zero. For exterior labels y,z,w let
* t[yz] record \(T_{iyz}\) for i∈A as a three-bit mask;
* e[yz] record \(q_{ijyz}\) on the six pairs of Q, including pairs with x;
* b[yzw] record \(q_{iyzw}\) for i∈A. This implementation variable is distinct from the Fourier pair bit \(b_{ij}\).

Within a tied class of identical merged columns, order the labels by the sorted list of triples (other column type, t[yz], e[yz]) as z runs over the other eight labels. That key is invariant under renaming the exterior labels. All tie permutations have been restored, so choosing this order cannot remove an orbit; equal keys need not be broken.

## Feasibility of the unknown restriction

Write \(Y\subseteq Q^c\), \(d=0,1\), \(Y_d=Y\cup\{x:d=1\}\), and \(S\subseteq A\). The difference
\[
 D_{S,d}(Y)=p(S\cup Y_d)-p(Y_d)
\]
is known. In the polynomial in Y, its constant is \(F(S)-1\) if d=0 and \(F(S+x)\) if d=1. The linear coefficients are those of the column formula evaluated on \(S_d\), omitting the contribution \(a_x(y)\) which cancels. The yz coefficient is \(-\sum_{i\in S}T_{iyz}+\sum_{ij\subset S_d}q_{ijyz}\), and the yzw coefficient is \(\sum_{i\in S}q_{iyzw}\). The interval
\[
 I(Y_d)=[-1-\min_S D_{S,d}(Y),\,1-\max_S D_{S,d}(Y)]
\]
must contain p on that input. The case \(S=\varnothing\) is included. Pair and triple restrictions are used first for speed; pAll then computes all 1,024 intervals exactly.

For an exterior pair yz the number v of known positive quartics through it is \(2\sum_{i\in A}T_{iyz}-\sum_{ij\subset A}q_{ijyz}\). Note that the subtraction involves **only pairs in A**, not pairs containing x. The analogous number for xy is \(2\sum_{i\in A}w_{ix}(y)-\sum_{i\in A}s_i(y)\). Each formula counts a known positive once by inclusion-exclusion. For any such pair P, we must have \(v\le4a_P+1+3\), and \(p(P)=-1+a_P\in I(P)\). If \(v>5\) or the pair is forced inactive with v positive, P must be inside R. The union of the exterior labels thereby required in B has size at most three.

Suppose y,z are **not both** in B. Then yz is in no negative, \(T_{xyz}\) is binary, vanishes when yz is inactive, and twice its value is at least the number of known positive quartics ixyz. Require some viable choices with
\[
 p(xyz)=-2+a_{xy}+a_{xz}+a_{yz}-T_{xyz}\in I(xyz).
\]
If there is no choice, y,z must both be in B. Likewise if more than two known positives contain an exterior triple, it must be B. The possible activity counts must allow 50 or 51 in total.

Now try each three-element B containing the required exterior labels. For y,z in E, every pair in xyz is free of negatives, so impose the stronger \(T_{xyz}\le\min(a_{xy},a_{xz},a_{yz})\) in the same existential test. For y∈E the activity with x is compulsory whenever xy has a known positive or some \(w_{ix}(y)\ne0\).

## Opposite star and mixed-face checks

Enumerate the internal states of R by the same three-link method with magnitude n. Try all assignments of B to the opposite ordered labels up to the stabilizer of that internal state's z and r. This quotient is independent of the initial permutations of A: the stabilizer acts on the **names of the opposite marked vertices**. Its whole ordinary-link catalog is retained.

All three columns for i∈A viewed from R are known. Their a values with B come by transpose, with x from the first z. Their w and s values come from the original columns, t, e, b. Require that they are listed and that the three true activity bits with x lie in their allowed masks. The activity bits inside R must be permitted, known positive incidence of an internal pair must be at most \(4a+1+n\), and each triple's positive extension capacity \(2r_i-(n\bmod2)\) must be sufficient. Internal p values must be in I.

For the six remaining labels y∈E enumerate each possible opposite merged column. Require compatibility of its pair activity with the first star, and of its \(a_x(y)\) mask with the allowed mask from the first star. A pair by with b∈B is negative-free: any known positive requires activity, and known positive incidence is at most \(4a_{by}+1\). A triple containing y and two marked vertices of R likewise has known positive incidence at most twice its w bit. The w on xby forces activity of xy. All values on \(S+y\), \(S\subseteq R\), obtained by the column formula must be in I for a common possible value of \(a_x(y)\).

For each opposite ordinary vertex j∈B the link's exterior positions are A followed by E, in their indicated orders. The tests are:
1. The three marked columns A must fit a histogram whose face list on those three positions reproduces all known edges between them, all faces of two such positions with a distinguished vertex, and the face on all three. For equal codes use the first available sorted slots: canonH already includes all their permutations.
2. After removing those three codes, require a matching of the six allowed column-code sets to the six remaining histogram positions.
3. Enumerate the assignments of these remaining codes and restore every face-list variant. Require every edge on two exterior positions involving at least one label of A, and every face on at least two exterior positions and involving A, to agree with the values from the first star. These are the known mixed values \(T_{jyz}, q_{jkyz}, q_{jyzw}\), where k is a further marked vertex of R. The test mixedExpected reads them directly from the first columns, t, e and b according to how many labels are in A.
4. Select one compatible variant per vertex of B. Require agreement on every quartic involving two B vertices and two exterior positions. At each y∈E the three row codes together must give a single available merged column (they determine its a entries on B, all w entries and all s entries).

These tests only use necessary conditions. No assumption is made that an arbitrary matching can be extended to a Boolean function.

## Seven-label residual problem

The two lifted stars determine the signed q on all quartics touching \(A\cup B\), including both negatives. Every quartic not touching that union is contained in \(W=\{x\}\cup E\) and has q equal to zero or one. In unionTracker take the set union, so a positive touching both sides is not counted twice. In a true function every common coefficient agrees.

Reject if the known positive count already exceeds \(38+m+n\). Through every pair or triple touching A or B the signed incidences are complete. The former must be 0,1,4,5 (with activity 1 precisely for 4 or 5), the latter even. Inside W every pair lies in no negative, so its final incidence is 0,4,5 and every triple has incidence 0 or 2; the known parts cannot exceed these maxima.

There are fifteen quartics entirely inside E. Enumerate their 15-bit choices grouped by weight. Each of the twenty triples T in E now has a determined incidence except for the one quartic \(x+T\), so integrality forces
\[
 q_{x+T}\equiv\sum_{D\supset T,\ x\notin D}q_D\pmod2.
\]
Since \(x+T\) has a binary coefficient this fixes it, not just a parity class. The implementation uses a precomputed 20-bit parity vector for each 15-bit choice. Require the correct total number of positives and the exact triple and pair incidences on W. Require \(49+k_o\) active pairs with the **same** \(k_o\) selected by the positive count. The code would finally check p on all 8,192 subsets from the reconstructed coefficients. No true derivative is lost by these tests.

## Ledger

The standalone run visits 98 root records, one per (m,n,index); there are 8, 27, 12 canonical internal states at m=1,2,3 respectively after the ordinary-link trim. The reference JSON is compact; compare **parsed arrays**, not whitespace. No record in that reference uses a range slice. Its full first-star count is first[3] before any lifting, so that all indices in [0,first[3]) are checked.

|m,n|roots|multisets|canonical|lifts|first stars|opposite|marked|hist|joint|
|---|---|---|---|---|---|---|---|---|---|
|1,1|8|222085|107007|1429424|18264|68056|35574|779|92|
|2,1|27|12258|6208|99073|715|8897|3477|143|2|
|2,2|27|12258|6208|99073|715|13366|1098|22|1|
|3,1|12|868|486|36975|105|1956|509|6|0|
|3,2|12|868|486|36975|105|2959|964|53|3|
|3,3|12|868|486|36975|105|1755|320|33|19|
|all|98|249205|120881|1738495|20009|96989|41942|1036|117|

Here “multisets” counts multiset/histogram choices, “canonical” after the stabilizer test, “lifts” joined first-star face lists, “first stars” after all pair, tie and translated-interval tests. “Opposite” counts placements with a particular admissible oriented opposite internal state, “marked” after the three marked-position tests, “hist” after the six-column matching tests, “joint” after existence of compatible opposite links. One joint record can contribute many joint face-list choices in the next table.

|m,n|face-list choices|budget|internal|W bounds|parity|triples|pairs|bounded p|
|---|---|---|---|---|---|---|---|---|
|1,1|3697|637|637|81|28|28|1|0|
|2,1|3|1|1|0|0|0|0|0|
|2,2|1|1|1|0|0|0|0|0|
|3,1|0|0|0|0|0|0|0|0|
|3,2|6|6|6|0|0|0|0|0|
|3,3|355|355|355|223|92|92|0|0|
|all|4062|1000|1000|304|120|120|1|0|

In the second table “budget” is the upper bound on known positives, “internal” the full pair and triple checks touching A or B, “W bounds” the upper bounds on W, “parity” the existence of a W extension with the correct parity on E triples and the correct positive budget, and “triples” its existence with all W triple totals 0 or 2. The last two columns count individual W extensions (not merely the existence of an extension) meeting the pair/total check and the final boundedness check.

The counts directly correspond to these fields of each JSON record: first[0:2] identifies z and the string r, first[2:7] gives multiset count, canonical count, canonical choices admitting a lift, number of lifts, and maximum lifts per canonical choice. In first[7], entries 0 through 4 count disjoint first failure reasons in pairTest, then entries 5, 7, 6 count passed pairs, passed tie order, and passed all translated intervals respectively. opt[0:4] counts B choices, B orders with some matching transposed columns, individual opposite states, then those passing the internal checks. mark and hist are as above. lift[1:4] counts first failures on the three opposite vertices, lift[4] inability to join and lift[5] success. known is a histogram of the number of positive quartics already determined at each face-list choice. final[0:8] gives the second table. Subscripts [a:b] are half-open.

All arithmetic is integer. In particular the bit strings representing 36 exterior pairs use powers of two and ordinary exact integers, unpacked by division rather than by 32-bit bitwise shifts. The catalog guard throws on exhaustion rather than treating an interrupted search as an exclusion.

### Last candidate: direct bound failure

This last test matters. The one completion counted in “pairs” is in (1,1), root index 5 (z=12,r=1111). Its W-only positive set is empty. With bits numbered 0 through 12 in the order A,B,x,E in unionTracker, the negative quartic masks are 71 and 120 (both −1); the 39 positive masks are
\[
45,195,197,210,263,293,326,356,553,771,801,1106,1112,\quad
1128,1346,1376,1554,1560,1576,1794,1824,2092,2104,2148,2160,2244,\quad
2256,4109,4227,4229,4242,4611,4617,4626,4632,6156,6168,6276,6288
\]
and all other masks have coefficient zero. In particular no nonzero quartic contains a pair from \(\{3,7,8\}\) (mask 392; pair masks 136,264,384). Thus all three activities and the triple coefficient there vanish and \(p(392)=1-3=-2\), impossible. This additional diagnostic is obtained by recording the set Q and W-only list in closure just before the 8,192-input evaluation. The decisive independent check only needs these three pair totals, not the entire evaluation.
