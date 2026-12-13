# Connected three-private coordinate stars, with unit and double weights

## Conditional statement and scope

Use the polynomial and identities of private3.md, including \(|p|\le1\), integer T, binary \(a_e,b_e\), \(k\in\{1,2\}\), and q positive only at value 1. Assume there are exactly three negative quartets \(Q,G,H\), with respective coefficients \(-m,-g,-h\) where \(m,g,h\in\{1,2\}\). No conditions on negative quintics not containing the derivative coordinate are needed. This proof covers the connected Venn signatures

\[
  0011,\ 0012,\ 0013,\ 1000,\ 1001,\ 1002
\]

with **every** choice of those three weights. As before these are precisely the connected cases in which a quartet Q has three labels \(A\) not in either of the others; write \(Q=A+x\). Then x belongs to \(G\cup H\) and G,H meet. Thus after A is removed there are ten labels W including x, at least three outside \(G\cup H\). All other Venn types are outside this statement.

Run node privateMix.js with no arguments, or separately with arguments 1 and 2 for m, to reproduce privateMix.json. The optional following index and half-open range after that index select a root and a partial interval. Only all roots with their full intervals are a certificate.

The checker is standalone, with its own generation and no external catalogs. The search order, local reconstruction and all necessary-condition justifications are in private3.md; this supplement specifies all mathematical changes. It is crucial not to treat a negative double as a unit with a changed sign.

## The first star

For \(m=1\) use the first star of private3.md. For \(m=2\), at each private label \(i\in A\), the represented triangles are **the positives only**. No fictitious face is included. The all-distinguished face is forbidden because its actual coefficient is −2. For either m recover the signed link from the represented one by subtracting two copies of that face. Thus the parity constraints, distinguished-degree options 3,6,7 and T corrections are identical. The ordinary link graph condition and DFS coverage are unchanged. When choosing a face after all edges are even, the all-distinguished face cannot be used in either convention: already selected if \(m=1\), prohibited if \(m=2\). With \(L_i\) active neighbors the number of represented faces in either case is \(2L_i-2\). The distinguished graph paths/cycles and histogram projections always compare two links of the **same** Q and convention.

For \(Q_i=Q-i\), \(r_i=T_{Q_i}+1\), the number of actual positive extensions is \(2r_i-2+m\). The internal polynomial uses \(-m\) on Q. This is the genuine even-weight branch of pair1, roots and cols4. The signed known count \(c_x\) includes \(-m\) once, not minus one. The first-star exterior positive-count bounds for \(e\subset W\) are now \(c_e\le4a_e+5\), so inactive allows five, active nine. This accounts for two further negatives of weight at most two. Tests supposing a pair is clean remain unchanged. At most six labels other than x can be required in \(G\cup H\).

## Odd support, not full support

After the first star and throughout ordinary peeling, retain the c counts and P as in private3.md. P counts only **known positives**, and \(c_v,c_e,c_t\) are signed known counts. Only x can have a known negative contribution. Inside W define
\[
 S=\{D\subset W:q_D=1\text{ or }q_D=-1\}.
\]
This is the support of the **odd** coefficients. A negative double is *absent* from S. Nevertheless
\[
 q_D=1_{\{D\in S\}}-2\,1_{\{D=G\text{ or }D=H\}}
 \quad (D\subset W).
\]
No placement of g,h need be assumed before the terminal recovery. In particular the labels required in \(G\cup H\) are labels of the two true negative blocks, whether or not those blocks occur in S.

The total q is \(36+k\), of which \(P-m\) is known. Therefore
\[
 w=|S|=40+k+m-P,\qquad K=42+m-P
\]
is the exact size and its upper bound. Reject \(K<0\), **not** \(K<2\); size zero or one is allowed. The positive budget used in peeling is \(P\le42+m\), as residual positives are in S. The equations for pairs and vertices in W are
\[
 \begin{aligned}
 u_e&=c_e+\#\{D\in S:e\subset D\}=4a_e+b_e+2n_e,\\
 u_v&=\#\{D\in S:v\in D\}=2L_v-4-c_v+2n_v,
 \end{aligned}
\]
where n counts membership in G,H, **not** the sum of their magnitudes and not the number in S. The unknown signed triple sum is congruent modulo two to the S incidence. Hence for any pair e the simple graph comprising known positives and S extensions is even: there is no known negative through e. All the parity/odd endpoint tests of edgeBound and bounds apply to this graph. In particular sizes 1 and 2 are impossible. With d as in private3.md, the residual S count r at e need only satisfy \(d\le r\le K\) in place of \(r\ge\max(d,n_e)\). There is no minimum contribution from omitted doubles. The even closed-subgraph test for \(n_e=0\) remains valid because then the graph is clean. All aggregated minima, maxima and parity bounds use \(|S|\) for the capacity and 12,8 respectively for the sums of true negative pair and vertex incidences. They never charge an omitted support to S.

At an ordinary peeled vertex every unknown nonzero coefficient is positive; its exact link reconstruction, degree and interval updates therefore agree with private3.md, with the changed positive budget above. In particular no weight is guessed on a future negative when peeling these vertices.

## Terminal recovery and scope by inventory

On the last seven labels enumerate S by the same fifteen free bits and triple parity, now using size w between zero and 35. The 21-bit key \(\lfloor u_e/2\rfloor\bmod2\) still recovers the two distinct quartets G,H uniquely: in their edge XOR the common vertices have positive even degree, exclusive vertices degree three, and outside vertices degree zero; the two exclusive cliques are visible after deleting all others. The code also checks that all 595 keys are distinct.

Only the required mask must be contained in \(G\cup H\); do **not** insist that G,H occur in S. Membership gives weight one; absence gives weight two. Restore pair and triple signed counts by subtracting twice the negative **count**, and quartet coefficients by the displayed indicator identity. Ranges and the final polynomial are then checked as in private3.md.

For the weight multiset 112, the six Venn signatures have respectively 2,3,3,1,2,2 orbits after specifying the position of the double. In 0011 its position is either the center or a leaf; in 0012 and 0013 the two different edge lengths distinguish all three positions. In 1000 all positions are equivalent; in 1001 or 1002 the two sets with additional overlap are equivalent. This gives 13 colored types, with the analogous 13 for 122 by exchanging colors. The two passes cover all of them: choose any private-triple block as Q and its magnitude as m.

For the inventory with two doubles and eight units and minimum incidence at least three, the total support incidence 50 leaves only eight units above \(14\cdot3\), hence at least six degree-three labels. If the double supports intersect in s labels, at least \(6-s\) degree-three labels have type 111 or 112. If type 111 is unavailable, all these must be 112. Moreover the \(4+s\) labels outside the double union then have degree at least four and use at most \(40-2(10-2s)-s=20+3s\) unit incidences. At least \(2s\) of them consequently have degree four. These incidence counts do not force any of the six Venn types by themselves. No whole-inventory claim follows from this packet alone.

## Full ledger

Across the 8 roots for m=1 and 27 for m=2, the complete canonical interval [0,first[3]) was checked in every case. Indices 6 and 20 of m=2 have empty canonical intervals. The table gives first-star multiset choices, canonical choices, those admitting at least one lift, individual lifts and the calls before margins after 0, 1, 2 and 3 ordinary vertices.

|m|choices|canonical|liftable|lifts|0|1|2|3|
|---|---:|---:|---:|---:|---:|---:|---:|---:|
|1|222085|107007|44983|1429424|22820|183583|113114|8390|
|2|12258|6208|2592|99073|1501|18152|64834|15754|

Seven-label tests: passed margins; parity-compatible odd supports of required size; unsigned edge test; matching XOR key; union covering the required labels; signed pair and activity tests; triple integrality; full polynomial intervals.

|m|margin|odd supports|edges|key|union|pairs|triples|bounded|
|---|---:|---:|---:|---:|---:|---:|---:|---:|
|1|694|35046|17655|14|2|0|0|0|
|2|1917|231415|153124|1109|63|0|0|0|

Thus all six connected signatures with all choices of weights in {1,2} are excluded under the stated derivative hypotheses. No candidate passes the signed pair and activity tests. The single-link catalog runs 70 cases per first magnitude, with 104 and 1,606 representatives and peak visits 2,634 and 47,856 respectively against the 200,000,000 guard. The peak local-candidate visits in one first-star call are 137247 and 430519 respectively, below the 100,000,000 guard. Any guard failure throws; none was reached. The compact receipt combines records ordered by first magnitude and then root index. This argument makes no claim outside the stated types.
