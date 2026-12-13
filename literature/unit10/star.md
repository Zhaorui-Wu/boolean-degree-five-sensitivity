# No negative quintic and three ordinary-cost cubic departures

At a label o suppose \(s_o=1\) or 2, all incident quintic coefficients are binary and precisely three distinct incident cubic coefficients are exceptional, each −2 or 1. Assume the all-pair-one identities and pair bound six, applying in particular at residual four. This is impossible, with no restriction on departures not incident to o.

Work on 13 labels in the derivative notation of pair/twopair.md or unit10/fullpp.md. The exceptional b pairs are −1 or 2, the rest binary. Every pair has a simple even completion graph, with edge count \(4a_e+b_e\). An ordinary graph is empty or C4/C5. An exceptional pair is active with three or six edges. The minimum active degree is at least six by the pair bound. A triple containing an ordinary pair has binary T.

If the graph of the three exceptional pairs has maximum degree ≤2 and T is binary, use literature/unit9/p4path.md and literature/pair/p4two.md for the two singleton values; their checkers require only the maximum degree, total count and binary T, not a particular shape. This leaves a triangle with a nonbinary T, or a three-edge star.

## A triangle with nonbinary T

Let the three exceptional pairs form a triangle on I={i,j,k}. Then T_I=2 by the signed quartet bound and nonnegative incidence. Put W equal to the four exterior labels w with \(q_{I+w}=1\). Each exceptional pair graph, say ij, contains the four edges from k to W. It has room for just two more, necessarily a perfect matching on W by parity. Two of the three matchings cannot agree: if ij and ik share an edge xy inside W, the graph of ix contains the triangle on j,k,y, impossible for an ordinary graph. Thus the three matchings cover every pair of W exactly once.

In particular I∪W is an active clique. For x,y paired by the ij matching, all triples through a pair of I and one of x,y have T=1, as do ixy and jxy; the three nonzero quartic terms on I+x+y are I+x, I+y and ijxy. Hence
\[
 p(I+x+y)=1-5+10-(2+6+2+T_{kxy})+3=-1-T_{kxy},
\]
forcing \(T_{kxy}=0\). For each i in I, the W pairs with \(T_{ixy}=1\) form a four-cycle, so \(q_{i+J}=0\) for each three-set J inside W. Set \(D=\sum_{J\subset W,\ |J|=3}T_J\). It follows that
\[
 p(i+W)=1-5+10-4-D+q_W=2-D+q_W,
\]
\[
 p(I+W)=1-7+21-(2+12+12)-D+4+6+q_W=-1-D+q_W .
\]
The difference three contradicts the derivative bound. This triangle argument uses no singleton total.

## A three-edge star

T is binary. Apply star.js by eval(source)() or require('./star.js')(), comparing star.json. Let x be the center. The link classification, coding and projections are as in pair/twopair.md and unit9/p4path.md, with the following changes.

1. The minimum active degree d is 6 or 7 since the sum is 100 or 102. A vertex with a link on V active neighbors has \(2V-4\) positive faces, with each used edge in two. Its marked neighbor degrees are 3 or 6, ordinary ones 4 or 5; cycles of a degree-six link may be disconnected. normal is used with zero or one mark at every V=6..12, and three marks just for V=6,7. At a parity restart through the first unfinished mark, allow any two eligible old or successively introduced new vertices (all three marks can be old). Other choices and shapeKey are exactly as for twopair. There is **no** center link of degree six, by the three-marked catalog, so \(L_x\ge7\).
2. At a minimum root i, write N for its d active neighbors and U for its other \(12-d\) labels. If three marks occur the center x=i (X=I in code). For one mark x is the first neighbor (X=1). For no mark choose x as each possible neighbor, or as an anonymous exterior label X=C+1. Here C is the mask of N+i. Generate the complete starred rows at each neighbor y **except x**, retaining only those for which every marked partner is x (or anonymous exterior in the last case). Each such row uses zero or one mark. The twopair projections include the full data inside C through y, plus a histogram for an exterior label z: \(a_{yz}\), all \(T_{yvz}\), all \(q_{yvv'z}\) with v,v′ in N. Test pair signatures to stability, then enumerate all compatible row tuples using the indexed intersection of p4path. Count marked pairs at their noncenter endpoint, allowing at most three visible (including the root when it is a leaf). If x is exterior, multiple anonymous exterior appearances need not be identified, a relaxation.
3. All data on C are known without x's own row: every pair, triple or quartet not supplied by the root involves at least one other neighbor. The activity count starts with d and the clique on U. For each used row y count its active neighbors in N of smaller index, **or x** if x belongs to N, then its active neighbors in U. Exactly when x belongs to N, try all possible extra active x-to-U counts b to reach 50 or 51, requiring \(L_x\ge7\) and at least as many such edges as the number of exceptional pairs still missing. Check p on C.
4. For one exterior label z require the projected row codes to agree individually. If x belongs to N, the only missing datum on C+z is \(a_{xz}\), since any triple or quartet containing i and z has coefficient zero. Try both bits, requiring one whenever \(T_{xyz}=1\) is known (an inactive pair would have no incident positive). Check p on C+z and try all multisets of such columns consuming the exact histograms of the chosen rows, tying the extra activity to an admissible b. All bit packing uses d≤7 and at most 21 pair flags, as in p4path.

The 17 root-and-center choices have altogether 157899 compatible row tuples, 8315 passing activity, 6626 passing p on C, 41092 raw column trials and 20419 passing column variants. No simultaneous multiset survives. This proves the remaining case.
