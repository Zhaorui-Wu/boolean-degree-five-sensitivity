# No incident negatives or positive departures, one cubic of half-cost three

**Local guard.** At an original label o in the normalized all-pair-one problem, suppose the incident quintics all have coefficients 0,1 and all incident cubic coefficients are 0 or −1 except one, of value +2 or −3. The singleton coefficient at o is arbitrary. This is impossible.

Use the derivative notation and identities of literature/pair/specialpair.md. All quartic coefficients q in this derivative are binary. Let e=ij be the special pair with \(b_e=-2\) or 3. At any pair xy, the positive quartics through it define a simple graph of extensions by two labels. Its degrees are even, \(2T_{xyz}\), and its edge count is \(4a_{xy}+b_{xy}\), with binary a. Ordinary pairs have empty graph, a 4-cycle or a 5-cycle. Every triple contains an ordinary pair, so all T are binary. If \(b_e=-2\), the count would be −2 or 2, impossible. Thus \(b_e=3\) and its graph has size \(h=3\) if \(a_e=0\), or 7 if \(a_e=1\). Every nonisolated vertex has degree two, permitting disjoint cycles.

Look at the triangular faces of positive quartics through i, removing i from each. There are \(F=2L_i-4\) faces, where \(L_i=\sum_{x\ne i}a_{ix}\). Write V for the number of vertices in the faces. They are the ordinary active partners, plus j whether or not j is active. Thus
\[
 1\le V\le12,\qquad F=2V-4-2[\,h=3\,].
\]
The distinguished vertex j has h faces. Every other vertex has four or five. The number of vertices of face degree five, apart from j, is \(n_5=3F-h-4(V-1)\); the rest number \(n_4=V-1-n_5\). Every used edge of the face set has incidence two. Each ordinary vertex has a single 4- or 5-cycle as its link.

The same normal(V,h) enumeration of specialpair.js, with **only the F formula changed**, is sufficient. This is standalone in bigb.js. Use eval(source)() or call require('./bigb.js')(), compare bigb.json. All 24 \((h,V)\) inputs have zero leaves. Nonzero visit counts, listing V in increasing order, are:

* h=3, V=9..12: 15, 25, 28, 31.
* h=7, V=8..12: 113, 412, 761, 1082, 1238.

For precision, start with j present as label 0. Complete an open edge by every old eligible vertex or the next new vertex up to relabeling. Vertex degrees may not exceed 5 at ordinary vertices, h at j. No edge appears more than twice, and no triangle twice. If q open edges touch a vertex, at least q/2 further triangles are needed there; impose also the missing minimum face degrees and the number of already closed vertices of each degree. At an ordinary vertex a closed link cycle of length below four or missing any already incident link edge cannot be part of a solution; a completed ordinary link cannot be enlarged. This single-cycle pruning does not apply at j. With no open edges but j unfinished, the next triangle at j may be taken with two fresh vertices. With j also finished, start a further component on three new vertices. Hence there is no connectivity assumption, in particular allowing the 3+4 split at h=7. Empty inputs with negative \(n_4\) or \(n_5\) are discarded without a visit. This proof uses neither a singleton bound nor an assumption on the other 13 labels' nonincident coefficients.