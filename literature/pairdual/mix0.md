# Two disjoint negative quartics and one exceptional signed pair

In the local derivative setting of disjoint/dual0.md, let the two negatives be disjoint quartics Q and R with magnitudes \(m,n\in\{1,2\}\). Change exactly one \(b_e\) from binary to either −1 or 2. As before \(c=1,2\) and all remaining nonnegative quartics are binary. Then no bounded derivative exists. This is actual intersection one in the original quintics. Run

~~~sh
node mix0.js > mix0.json
~~~

## Why the projections are valid

Both equations for total activity and positive budget remain unchanged. The vertex equation \(\sum_{g\ni i}b_g=2L_i-12\) gives \(L_i\ge6\) since the sum is even and at least −1. Every triple not contained in Q or R has at least two pairs outside both negatives, at least one ordinary. Consequently the corresponding T is binary. If e is outside both negatives, it is active (a simple even completion graph cannot have −1 or two edges), and an inactive pair outside both negatives has no incident T or positive.

Use the core and mixed-link argument of dual0.md, with the following cases for a core Q. The mode is \(i=|e\cap Q|\).

* Mode 0 uses ordinary Q links; e lies outside Q.
* Mode 1 uses the special exterior partner link at the first Q label and ordinary links elsewhere. The exceptional vertex has degree three or six, and its completion graph can be disconnected.
* Mode 2 uses special internal partner links at the first two Q labels. Their shifted partner degrees are 4, 5, 8 with inactive alternative 4.

The catalogs, internal permutations, restoration of all equal labels and column tests are those proved in pair/specialunit.md and pair/specialtwo.md. Indeed a label in Q is not in the other negative R; all triples involving such a label and an exterior label have binary T as just proved. In particular, if m is two the link starts with no faces, excludes the core triangle and subtracts two copies from the signed coefficient. If m is one it starts with the fictitious triangle and also subtracts two copies.

The first-star pair test uses upper incidence caps **four when inactive and eight when active** before locating R. Even if e is inside R, positive incidence at g is \(4a_g+b_g+n[g\subseteq R]\), bounded by these numbers. If known positives exceed six, or if inactivity is forced despite known positives, g must lie in R; hence the union of all such endpoints has at most four labels. Exterior tie sorting uses the relabeling invariant of tri/tri111.md within each group of identical projected columns. In mode 1 the exceptional exterior position is not chosen in advance; equal row-code permutations were restored, so a true solution admits this sorting as well.

## Comparing the two stars

Write \(j=|e\cap R|\). The orientations tested are \((i,j)=(0,0),(1,0),(2,0),(1,1)\), exchanging Q and R when needed. If \(i=j\) only \(m\ge n\) is needed by naming the larger magnitude first. If \(i\ne j\) the script tests both orders of unequal magnitudes. In particular the *second* core R never contains both endpoints. Therefore, on placing R in the first star the ordinary cap \(n+4a+1\) applies inside R. Outside R any pair with known positives is active; at most one such pair may have more than five known positives, and none may have more than six.

Both starred roots are now keyed by z **and the full r vector**, since z alone can be ambiguous. The opposite four labels are tested under all 24 permutations, even though the internal catalog quotients only by permutations respecting its own role labels. The algorithm need not enforce the exact same exceptional location in both projections: this relaxes the matching, while any true solution would give compatible projections. The marked-root test, five remaining one-label fits, simultaneous matching, five-label parity calculation and exact positive budget are otherwise those of dual0.md.

## Receipt

|m|mode|bounded leaves|histogram classes|labeled variants|first stars|
|---:|---:|---:|---:|---:|---:|
|1|0|104|184|889|168|
|1|1|933|1008|12990|549|
|1|2|236|314|1778|174|
|2|0|1606|378|1911|43|
|2|1|14221|2827|21956|30|
|2|2|5932|905|6308|11|

The fourteen ordered cases in the ledger exhaust both magnitudes and all four location types as above. Thirteen have no simultaneous five-label match. For \(m=n=1,\ i=j=0\), 128 candidate bijections give 32 parity-consistent assignments of classes. In all 32 the parity solutions need zero or five further quartics while 38 positives are already counted. The total positive budget is \(36+c+1+1\), i.e. 39 or 40, excluding both choices. This result is local; no other residual coefficient through the derivative label is admitted.
