# Single negative unit and one exceptional signed pair

The stated local derivative is impossible.

Work only with a thirteen-label derivative p satisfying
\[
 p(S)=1-|S|+\sum_{e\subseteq S}a_e-\sum_{t\subseteq S}T_t+\sum_{D\subseteq S}q_D,\quad |p|\le1,
\]
where a is binary, T integral, q binary except for a specified quartic \(q_Q=-1\). All b are binary except one pair e with \(b_e=-1\) or 2. Assume the local equations
\[
 \sum_{D\supset t}q_D=2T_t,\quad
 \sum_{D\supset g}q_D=4a_g+b_g,\quad
 \sum_{D\ni i}q_D=2L_i-4,\quad L_i=\sum_{g\ni i}a_g,\quad
 \sum_g a_g=49+c,\quad c=1,2.
\]
These are the only premises; in particular a transfer from a different ambient normalization must verify them, not import an all-pair-one conclusion uncritically. For the self-dual all-pair-one normalization, \(c=k_o\), \(a_g=f(o+g)\), \(b_g=-k_{o+g}\), \(q_D=k_{o+D}\) in the notation of dual0.md, so the exception is \(k_{o+e}=1\) or −2. No other incident departures are allowed. Nothing is assumed about nonincident coefficients.

The scripts are independent finite checks:

~~~sh
node specialunit0.js > specialunit0.json
node specialunit12.js > specialunit12.json
~~~

The second accepts an optional argument 1 or 2 to run only that case of \(l=|e\cap Q|\). The ordinary four-link proof of dual0.md and exterior tests of single.md are used with the following changes.

## Preliminaries

As before \(\sum_{g\ni i}b_g=2L_i-12\) is even and at least −1, so \(L_i\ge6\). At an ordinary pair not in Q, the simple even completion graph is empty, a 4-cycle or a 5-cycle. Every triple t not contained in Q has at least two pairs not in Q, at least one of them ordinary. Thus \(T_t\) is binary. If e is not contained in Q, it must be active: otherwise its completion graph has −1 or 2 positive edges, impossible for a simple even graph. Its size is then \(h=3\) or 6 and each nonisolated vertex has degree two by the T bound. Disconnected possibilities are allowed.

In all three cases a nonzero \(T_{ijy}\) with \(i,j\in Q,\ y\notin Q\) implies activity of iy and jy, since either both pairs are ordinary or the exceptional pair is already forced active. Thus the one-exterior column formula and the usual implication from a positive extension to the three corresponding w bits are unchanged.

## l=0

The exceptional pair is wholly exterior and all four Q links are unchanged. The old broad pTest remains a relaxation: an exterior pair with more than five known positives must be the one exceptional pair; no exterior pair can be inactive with known positives. In particular at most two labels need be flagged, and a cap of four flagged labels is safe. The old preplacement active-pair cap 8 is harmless since the true total through the exception is at most six. In test, require at most six known positives per pair and at most two per triple, and use the same 36-pair enumeration and exterior-triple intervals as in single.md. Every exterior T is binary and any inactive pair forces it to vanish, so these interval tests remain valid even for triples containing e.

The final range for the signed sum \(\sum_{t\supset g}T_t\) on an active exterior pair g must intersect [3,6], and it may miss [4,5] for at most one such pair. This safely permits either exceptional sign without presuming in advance which exterior pair is exceptional. In particular this last relaxation does not require the exceptional value to be attainable if every sum interval also meets [4,5].

## l=2

Label Q locally by 0,1,2,3 with \(e=\{0,1\}\). Only permutations preserving that pair are used in the internal-state and column-multiset quotients. The links at vertices 2 and 3 are ordinary. At 0 and 1 the other endpoint of e is the first marked vertex in increasing local order. The marked face count there, in the link with the fictitious triangle adjoined, is \(4a_e+b_e+2\). Degree one is impossible since a nonempty simple even graph cannot have one edge. The alternatives are:
* \(b_e=-1\): degree 5, active;
* \(b_e=2\): degree 4, inactive, or degree 8, active.

The other two marked vertices have the usual degrees 3,6,7. The catalog assigns the exceptional partner to abstract position 2 and restores exactly the permutations carrying it to the first marked slot. The other two degrees may be sorted before restoration. The inactivity test for the three true marked vertices is degree at most four. Internal r still ranges through 0 to 4 by the degree-eight bound. The signed correction remains minus two copies of the fictitious face.

## l=1

Label Q so that 0 is the internal endpoint, and use only permutations fixing it in the internal-state and column-multiset quotients. The other three links are ordinary. In the link at 0 give the exterior partner of e the distinguished abstract position 3, in addition to the three true marked vertices in positions 0,1,2. Use h=3 or 6 for its face degree. The following distinctions are essential.

1. The exceptional exterior vertex is always active and does not enter the count z of inactive true marked vertices. If V labels are used in the link, its face count including the fictitious face is \(F=2(V-z)-2\). The number of degree-five vertices among the \(V-4\) ordinary unmarked labels is \(3F-h-\sum_{j=0}^2\deg(j)-4(V-4)\). The remaining ones have degree four.
2. Every edge of the positive-plus-fictitious triangle set has even incidence: its incidence in the signed link is \(2T\), and adding two copies of the core face changes it by zero or two. Edges with any exterior endpoint, including position 3, are used zero or twice, since the corresponding T is binary. The code enforces this by capping incidences on all edge masks greater than seven. Only the true three-vertex core receives the signed correction in the boundedness check. Thus the special vertex has an exact degree h, not a shifted degree.
3. The link graph at position 3 need not be a single 4- or 5-cycle. The check for the four marked vertices uses only exact target degree, remaining-face capacity and the incident odd-edge bound. In particular a 3-cycle, a 6-cycle and two disjoint 3-cycles are allowed by the degree/parity rules at this position. The ordinary cycle-closure check applies only to labels from position 4 onward. A special vertex with all current edges even can still acquire further faces if its degree is below h.
4. When an odd edge needs completion the algorithm may use any available old vertex or the next new one. If there is no odd edge but some marked vertex is unfinished, try every next face at an unfinished marked vertex formed with two further old marked vertices, a further marked vertex and one new label, or two new labels. The first case is retained **even when all V labels have been used**. If all marked vertices are complete and more faces are needed, an additional component starts with three unused labels. These exhaust every target by the same relabeling argument as for ordinary links.
5. In the marked graph signatures, position 3 behaves as an unmarked path vertex: its degree within any such graph is zero or two by the exterior-edge bound, irrespective of h. All raw representatives are retained under each projected key. When lifting from sorted column codes, all equal-code permutations are restored, including the actual placement of the exterior partner. No physical label of the nine exterior positions is predetermined.

## Common checks in l=1,2

In both cases all pairs entirely outside Q are ordinary. The pTest screen immediately forces activity on any such pair with known positives and rejects more than five known positives per pair or two per triple. The tie-order test within identical primary columns is the same exterior relabeling invariant as in tri111.md. All translated intervals and the exterior assignment checks of single.md apply unchanged: each exterior pair is ordinary, so a complete assignment must meet every required [4,5] range for its active pairs.

## Counts

The mode 1 catalog has 104 ordinary bounded leaves, plus 236 at \(h=3\) and 593 at \(h=6\). The mode 2 catalog has 104 ordinary leaves plus 15, 30 and 87 at the shifted partner degrees 4,5,8 respectively. In the following table first stars have passed all translated p-intervals. The exterior count is the number of completed pair-activity choices after the triple interval tests and exact activity total, before the final active-pair range test.

|l|bounded link leaves|histogram classes|labeled variants|first stars|complete exterior choices|after pair ranges|
|---:|---:|---:|---:|---:|---:|---:|
|0|104|184|889|338|36|0|
|1|933|1008|12990|33|1|0|
|2|236|314|1778|6|25769|0|

Thus all three possible values of \(l=|e\cap Q|\) are exhausted, including both signs of the exception. This does not cover a unit together with two incident b departures, an exceptional c, a second negative, or a nonbinary nonnegative q.
