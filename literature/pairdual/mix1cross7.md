# Actual overlap two: one cubic exception crossing the private sides

Fix the 13-label local derivative at o. Use the equations
\[
p(S)=1-|S|+\sum_{e\subseteq S} a_e-\sum_{t\subseteq S}T_t+\sum_{H\subseteq S}q_H,\quad |p(S)|\le1,
\quad 16p(S)=c-\sum_e b_e\chi_e(S)+\sum_H q_H\chi_H(S)
\]
where \(\chi_E(S)=(-1)^{|E\cap S|}\), \(c=k_o=1,2\), a is binary, T integral, and e,t,H have sizes 2,3,4 respectively. The identities are
\[
2T_t=\sum_{H\supset t}q_H,\quad d_e=\sum_{H\supset e}q_H=4a_e+b_e=\sum_{t\supset e}T_t,\quad
\sum_{H\ni i}q_H=2L_i-4,\quad \sum_{e\ni i}b_e=2L_i-12,
\quad L_i=\sum_{e\ni i}a_e,
\quad \sum_e a_e=49+c,\quad\sum_H q_H=36+c.
\]
Take A={3,4}, B={5,6}, center C={0,1,2}. Exactly two q are negative, both −1 on \(Q=A\cup\{0,1\}\), \(R=B\cup\{0,2\}\). All other q are bits. Exactly one pair e={1,2} has \(b_e=-1\) or 2, and all other b are bits. Thus the original negative quintics through o intersect in two coordinates, and e uses a private label from each. This rules out this placement only.

A pair in neither negative has a simple even graph of positive completions by triple parity. Unless exceptional, its size 0,1,4,5 forces empty, a 4-cycle or a 5-cycle. At e neither −1 nor 2 is possible, so \(a_e=1\) and the size is 3 or 6. Such a graph has maximum degree four (degree at least six in a simple even graph needs at least nine edges), hence \(T_{012}\in\{0,1,2\}\). No assumption of connectedness is used. Other triples with some ordinary clean pair have T binary. All \(L_i\ge6\) since the even b sum is at least −1.

## Four pure wings and seven marked labels

Call the four labels \(I=A\cup B\) the pure wings and mark \(M=C\cup I\); six other labels are exterior. Every pure wing i belongs to one negative, never to the exceptional pair. Its unsigned triangle link uses positive quartets through i plus a fictitious face on the other three negative labels, subtracting two copies of that face to restore signs. Each edge has even unsigned incidence; the three true marks have degree \(4a+b+2=3,6,7\) (two impossible by simple evenness), and other used vertices have degree 4 or 5 and a single cycle as link. Thus the face count is \(2L_i-2\).

Use the pair1 enumeration proved in spectral/overlap3deriv13.md and spectral/overlap4deriv.md. In brief, it tries every sorted marked degree triple and number of used vertices up to 12. Fill an open edge with any eligible old or next unused label, first closing exterior cycles, then marked odd edges. A used exterior label with all incidences even already has its full cycle. If no edge is open and a mark has a deficit, the next face there can use one other mark and a new vertex, or two new vertices. The unique all-marked face is already included. With marks done a new component starts on three fresh labels. The quotas and odd-edge deficits are necessary. Finally require the signed \(\Delta_i p\) bounded by two on all used subsets.

Use **all six** orders of the three marks and **all \(9\cdot8\cdot7\)** ordered placements of the opposite side's private triple in the remaining nine slots including unused isolates. Local order is common label 0, own exceptional endpoint, own wing mate, opposite exceptional endpoint, opposite pure wings in order. A profile records a,T,q involving i on M, and every attainable histogram of six local exterior codes. Each code has 22 bits:
\[
 a_{iv},\quad(T_{ijv})_{j\in M\setminus i},\quad(q_{ijkv})_{\{j,k\}\subset M\setminus i}.
\]
The six bits and fifteen bits follow that local order and increasing local pair mask, respectively. They are binary since iv is clean ordinary. Identical marked records can be combined by retaining the union of their histogram sets.

Within one side require the two profiles to agree on entries containing the mate. At least one histogram from each must match on the multiset of the shared bit and five shared extension bits. The crossing key on sets meeting both A and B comprises exactly 45 bits: 4 activities, 16 triples and 25 quartets. Each is binary by ordinary clean crossing pairs. Integer sums with powers \(2^j\), \(j<45\), are exact. Joint records must have identical keys. Sort the A pair by profile index and take the smaller representation also allowing an exchange of its **opposite** wing order. This is legitimate by independent swaps within A and B. Under exchanging the two whole sides, including labels 1 and 2, the local roles are the same. Select A as the side with smaller minimized pair index, retaining ties and imposing no sorting on the actual B pair. These reductions retain at least one representative.

For a same-side pair x,y the profiles determine all shifts of p when adjoining either or both to any subset S of its five other marked labels: \(0,\Delta_xp(S),\Delta_yp(S),\Delta_xp(S+y)+\Delta_yp(S)\). Intersect the resulting bounds on p(S) with the known values on empty and singleton sets, on pairs (−1 or 0, and zero on e), and [−1,1] otherwise. In the joint step compute an interval for p(S) for each subset S of C by requiring all four B shifts to be in the corresponding A interval (exchange the two private endpoints in the B ordering). The only missing coefficients are \(a_{01},a_{02},T_{012}\). Try the two unknown pair values by these intervals and recover \(T_{012}=a_{01}+a_{02}-1-p(C)\) from each admitted p(C). Test the range 0..2. This covers the bounded marked assignments.

## Necessary margins and union budget

For each marked triple t set \(C_t=2T_t-\sum_{H\subseteq M:H\supset t}q_H\), the number of its exterior positive extensions. Require \(0\le C_t\le6\). For each marked pair p write \(K_p=4a_p-\sum_{t\subset M:t\supset p}T_t\). The total exterior T count \(W_p=K_p+b_p\) is in 0..6 and is retained as a **set** over both possible b values (−1,2 at e; 0,1 otherwise). A positive extension at t containing p requires its T bit on p, so \(W_p\ge\max_{t\supset p}C_t\). Furthermore
\[
 \#\{uv\text{ exterior}:q_{puv}=1\}= W_p-\tfrac12\sum_{t\supset p} C_t\ge0.
\]
Indeed each such quartet contributes two to the sum of \(2T_{pv}\) over exterior v; the marked triple extensions contribute one.

For each pure wing i define
\[
 \ell_i=4L_i-8-\sum_{j\in I\setminus i}d_{ij}.
\]
Each histogram determines this exactly using \(d_{ij}=\sum_{t\supset ij}T_t\) and its exterior T bits. Inclusion-exclusion gives
\[
 \sum_{H:H\cap I\ne\varnothing}q_H
 =\tfrac12\sum_{i\in I}\ell_i+2\sum_{t\subset I}T_t-q_I .
\]
All negative quartets meet I. Others not meeting I are nonnegative, including at least
\[
 D=C_{012}+\sum_{p\subset C}\left(\min W_p-\tfrac12\sum_{t\supset p}C_t\right)
\]
by counting three and two central labels respectively. Thus \(\sum_i\ell_i\le 2(38-D+q_I-2\sum_{t\subset I}T_t)\). Reject rows only when their own value plus the independent minima at the other three wings exceed this bound. The total 38 is \(36+\max c\).

## Columns and shared-center links

At any two marks require a common projected histogram: their shared T bit plus the five q bits with each remaining mark, reindexed globally, must occur as the same six-element multiset. Delete unsupported records to stability. The integer encoding of this multiset uses only 36 bits. To generate a single possible exterior column, choose a local code from the supported domain at each of the four pure wings and require agreement on shared bits. This determines every bit except the three activities through C, three T bits through pairs of C, and the q bit through C. Try all 128 values for these, requiring incidence margins (in particular forced zeros and ones at totals zero and six).

For each marked i, either iv is inactive with all its code bits zero, or it extends to a 4/5-cycle. The code records the marked labels of this cycle by its T bits, and its induced edges by q bits. The function codeSet lists every possibility by putting distinct marked labels or anonymous blanks at the cycle positions. It retains 455 local codes including the inactive one. Mark-specific projections determine all central code bits except slots 0,1,2,7 in their common increasing-neighbor order. Require each of their completed codes to occur in codeSet. All columns must keep
\[
 p(U+v)=p(U)-1+\sum_{i\in U}a_{iv}-\sum_{ij\subset U}T_{ijv}+\sum_{ijk\subset U}q_{ijkv}
\]
in [−1,1] for every \(U\subseteq M\). profile assigns terms involving a wing to their least wing; finish bounds the remaining central contribution in each of the eight central subsets using every wing subset. The initial interval [−2,2] already follows by taking U in C only. Delete unsupported histograms and columns, repeating shared-bit consistency.

Now add links at 0,1,2 in that order. Function mult tries six-code multisets in nondecreasing index order from the currently possible columns. The s (q-bit) counts must equal the corresponding \(C_t\), and each w (T-bit) count must belong to its retained \(W_p\) set. Remaining multiplicity, suffix availability, and maximum remaining s count per slot give necessary bounds. The activity count fixes \(L_i\); the incident exterior b sum is \(2L_i-12+\sum_{p\ni i}K_p-\sum_{p\ni i}W_p\) over marked pairs p, from zero to the exterior active count. Let
\[
 n_i=2L_i-4-\sum_{H\subseteq M:i\in H}q_H-\sum_{v,\ j\in M\setminus i} T_{ijv}.
\]
This is the number of positive quartets through i having all three other labels exterior: each quartet with two or three marked labels containing i contributes two to the doubled T sum. For an active exterior v the current known incidence through iv is twice its w count minus its s count. The remaining degree intervals to reach 4 or 5 must admit total \(3n_i\) and enough distinct triples.

As in spectral/overlap3deriv13.md, local enumerates one graph of exterior edges uv per other marked j, representing \(q_{ijuv}\), with degrees \(2T_{ijv}-\sum_{k\in M\setminus\{i,j\}}q_{ijkv}\). Try all subsets of later vertices supplying the first unfinished vertex. No exterior edge may be used more than twice. Fill in the \(n_i\) exterior triples through i by closing any singly covered edge, trying all third vertices. With no open edge a nonempty closed part at iv would already be the entire 4/5-cycle; any new triple then uses only untouched active labels. Require all edge incidences 0 or 2 and all active degrees 4/5. Retain a histogram only if it has such a local completion. Reapply the column and common-bit support tests after each new central link.

## Lifting and exact parity

Use histogram-index BigInt masks to enumerate six-column multisets in nondecreasing row order. Function covers retains at each mark exactly those histograms supporting the current chosen multiplicities. If the last row carrying a particular code is skipped, a histogram demanding a further copy is then discarded. At six columns all supported counts are exact. The 455 admissible code values are reindexed densely without collisions.

For a selected multiset z let \(N_j\) count positive quartets with j marked labels. \(N_4\) is the number of positive marked quartets, \(N_3\) the total s count over marked codes divided by three, and
\[
 N_2=\tfrac12\sum_{v,i}\#w(i,v)-\tfrac32N_3,\qquad N_1=\sum_{i\in M}n_i .
\]
This follows by summing the exterior-pair graph identity above. With \(A_M\) active pairs touching M, the candidate c must give
\(N_0=38+c-N_4-N_3-N_2-N_1\) and \(49+c-A_M\) both in 0..15. Reconstruct all local completions at each of the seven marks from their ordered codes; sorting to call local and undoing the coordinate permutation loses no assignments even at ties, since every labeled graph is tried. Require agreement of the shared graph for every pair of marks, discard unsupported records to stability, then try every simultaneous assignment.

Only the 15 quartets on six exterior variables are now unknown. Enumerate all \(2^{15}\) choices in advance, grouping by cardinality and a 20-bit mask of their odd-incidence exterior triples. A completion must have size \(N_0\) and parity mask exactly that of the known exterior triples in the seven local links, since total signed triple incidences are even. Test every resulting full support: ordinary pair incidence in 0,1,4,5; special pair incidence 3 or 6; exactly \(49+c\) active pairs. This recovers a and b uniquely, including the exceptional sign. Finally evaluate the signed Walsh expression for \(16p\), stopping on its first value outside \(\{0,16,-16\}\). A bounded leaf throws rather than being silently omitted.

## Replay and ledger

Run **node -e "console.log(JSON.stringify(require('./mix1cross7.js')()))"** and compare with mix1cross7.json. This standalone checker uses no input or solver. It is independent of all discarded wing4 and old chart-alignment pilots. The only finite search guard is pair1 at 200,000,000 iterations per call (throws on overflow; observed maximum 2,634). All arithmetic values in count, key and code calculations are exact integers; bitwise operations on numerical masks involve at most 22 bits. In particular the 45-bit cross key and 36-bit multiset indices use ordinary integer multiplication and addition, not shifts on the packed full value.

* 104 wing representatives → 314,496 placements → 11,821 marked profiles with 60,613 histogram records.
* 207,702 retained left pairs (72,897 keys), 231,596 right pairs with matching keys. 2,074,470 joint tuples → 1,039,711 surviving side canonicalization → 75,626 after interval tests → 181,183 completed marked assignments.
* 17,262 margin passes; 16,842 pass the union budget; 15,533 pass the initial four-wing histogram trim. Of these 15,478 admit a column and 572 pass joint column support, with 13,949 column types total.
* The three center-link passes leave 58, 17 and 10 cores. The 647 multiset calls use 37,836 visits total (peak 1,154), testing 1,639 graph completions at histogram level. The last 10 cores have 87 column types total, peak 14.
* 205 cover visits → 26 multisets, all 26 count-compatible, 22 arc-compatible → 33 simultaneous graph assignments → 12 parity choices → 5 passing signed pair/activity checks. First violating values of \(16p\): +32 once, −32 four times. No survivor.

These are search records, not counts of isomorphism orbits.
