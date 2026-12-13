# Two clean core pairs force three further units at their common label

At a full C3 suppose ob,oc are clean, in exactly the sense of cleanCube.md. Let r be the sum of magnitudes of the negative quintics at o other than the three cycle negatives. Let B be the sum of costs of exceptional cubics at o. Then
\[
 r+B\ge3.
\]
In particular positive quintic departures and nonordinary singleton values cannot replace these costs. In using this at zero or positive residual, the normalized all-pair-one identities and clean pair catalog are premises. No bound on r or on individual incident q is imposed by this proof.

The base is the clean-pair template in cleanCube.md. Write p for the derivative at o in fullpp.md notation. Its domain is ternary. The P-edge colorings of the two links on the common exterior triangle X differ everywhere. Indeed if a P-edge ij has the same color x in both, put \(A=ij\cup(X-x)\). In the b-link exactly two labels of A are active, its T-values on pairs sum to three (one on the X pair, two incident colors), and no b-link face lies entirely in A. Hence \(\Delta_b p(A)=-1+2-3=-2\), likewise for c. The two P and two X contributions and the opposite G edge signs cancel at bc, giving \(\Delta_{bc}p(A)=1\). This gives \(p(A+b+c)-p(A)=-3\), impossible. This argument from spectral/pure14-triangle-seven.md uses no premise about the other coefficients.

We use the six-label reduction of spectral/pure14-triangle-eight.md with a different objective and **without** the cap on quartic coefficients. Number \(P=012,X=345,U=P\cup X\). There is just one ordered pair of colorings up to renaming since they differ by a three-cycle. The two lists of triangles away from bc on U are
\[
 L=(013,124,025,035,134,245),\qquad R=(015,123,024,045,135,234).
\]
The signed graph G through bc is negative on P, positive on X and zero on their cross pairs. On every \(A\subset U\), compute
\[
 F_b(A)=-1+|A\cap X|-\sum_{e\subset A}(G_e+L[e])/2+\#\{t\in L:t\subseteq A\},
 \quad D(A)=1+|A\cap P|-|A\cap X|+\sum_{e\subset A}G_e .
\]
Here e denotes a pair and L[e] counts L triples through e. These are the first and mixed differences of p. Require \(p(A), p(A)+F_b(A), p(A)+F_c(A), p(A)+F_b(A)+F_c(A)+D(A)\) ternary. The code verifies the resulting domains: 1 at empty, 0 on points, 0 on pairs except −1 also allowed within X, binary on triples, 1 on four-sets except 1234,0135,0245 where 0 is also allowed, 1 on five-sets, 0 or 1 on U.

Let d count pairs of value −1, z four-sets of value zero, and m triples of value zero, using subscripts for restriction. Vanishing degree five on each five-set I gives \(m_I=5+d_I+z_I\). Hence \(3m=30+4d+2z\); vanishing degree six gives \(p(U)=(z-d)/3\). Try every pair/four-set choice satisfying this last restriction, every 20-bit triple mask of the computed cardinality, and require each label to lie in \(m-5-d_I-z_I\) marked triples where I omits it. A subset difference transform recovers coefficients on pairs, triples and four-sets \(a_e,-T_t,q_D\) and verifies higher terms vanish.

Let Z consist of derivative quartets avoiding b and c. For intersections with U of sizes 4 and 3 the total signed weights of Z quartets with exactly that intersection are
\[
 N_4(D)=q_D,\qquad N_3(t)=2T_t-[t\in L]-[t\in R]-\sum_{D\supset t}q_D .
\]
For an exact pair intersection e the analogous signed sum is
\[
 N_2(e)+(\beta_e-1),\qquad
 N_2(e)=4a_e+1-G_e-L[e]-R[e]-\sum_{D\supset e}q_D-\sum_{t\supset e}N_3(t),
\]
where \(\beta_e=-t_{o+e}\). Thus each negative part of an N requires at least that much negative magnitude at its own intersection, except that for N2 we can credit \(\max(0,\beta_e-1)\) at that pair, at most the exceptional cubic cost. Different intersections are disjoint. This proves
\[
 r+B\ge\sum_{j=2}^4\sum_{|S|=j}\max(0,-N_j(S)).
\]
Run eval(source)() or require('./center.js')(), comparing center.json. The 1,798,141 triple choices meeting the cardinality condition give 6,219 linear solutions, **all** retained. The histogram of this unweighted sum for 0..9 is \(0,0,0,103,238,1350,2574,1487,405,62\), proving the claim.
