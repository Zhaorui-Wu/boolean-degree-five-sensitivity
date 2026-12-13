# One light pair of a guarded negative triangle

Use the [local derivative notation](../spectral/center-routing.md). On the thirteen labels other than \(o\), let \(p=\Delta_o f\), with quadratic bits \(a\), cubic coefficients \(-T\) and quartic coefficients \(q\). Write \(\beta_{ij}=-t_{oij}\) for the incident Walsh cubic bits. We use ternarity, \(2T_{ijk}=\sum_{D\supset ijk}q_D\), \(\sum_{D\supset ij}q_D=4a_{ij}+\beta_{ij}\), and
\[
 L_b=\sum_{i\ne b}a_{bi},\qquad
 \sum_{i\ne b}\beta_{bi}=2L_b-12,\qquad
 \sum_{D\ni b}q_D=2L_b-4.
\]

Fix the core \(obc\), three petals \(P\) and the remaining eight labels \(O\). Assume \(a_{bc}=1\) and \(a_{bi}=a_{ci}=0,\ T_{bci}=-1\) for \(i\in P\). The three \(bcij\) for petal pairs have coefficient \(-1\). The **light** condition at \(ob\) is that the only other departures from binary quartics through \(b\) are negative \(bcxy\) with \(x,y\in O\). In particular no positive double occurs there. The negatives on \(O\) may have magnitude one or two. No lightness at \(oc\) is assumed.

**Claim.** \(L_b=9,\ \beta_{bc}=0\), and \(a_{bx}=1\) for every \(x\in O\). Exactly one \(z\in O\) has \(T_{bcz}=0\); the other seven have \(T_{bcx}=1\). If both pairs are light the two sides have the same \(z\).

## Degrees and parity

Write \(G_{ij}=q_{bcij}\) on \(P\cup O\), with signed degree \(g_i=2T_{bci}\). Each petal already has its required degree \(-2\) from the negative triangle, so there are no other edges at petals. The signed weight on \(O\) is \(7+\beta_{bc}\). Write \(W\) for the simple family of triangles \(ijk\) with \(q_{bijk}=1\) away from \(c\), and write \(w_i\) for its vertex degrees. Then
\[
 w_i+g_i=4a_{bi}+\beta_{bi},\qquad
 W[ij]+G_{ij}=2T_{bij},
\]
where \(W[ij]\) counts triangles containing the pair. In particular the graph formed by deleting \(i\) from all its \(W\)-triangles has odd-degree vertices precisely at the odd-weight neighbors of \(i\) in \(G\).

At \(x\in O\) the number of odd-weight neighbors is at least the number of positive neighbors, itself at least \(g_x\): all positives are units, and negative doubles count neither as positives nor as odd neighbors. Thus \(2w_x\ge g_x\), so \(3g_x\le 2(w_x+g_x)\le10\). Evenness gives \(g_x\le2\). The eight degrees sum to \(14+2\beta_{bc}\), so all are two apart from one zero if \(\beta_{bc}=0\). At vertices with \(g_x=2\), activity is forced and \(w_x=2+\beta_{bx}\le3\); their \(W\)-link has nonempty odd boundary.

## Petal colors

For a petal pair \(ij\), \(p(bij)=-2+a_{ij}-T_{bij}\ge-1\) gives \(2T_{bij}\le0\). Thus \(W[ij]=1\) by parity and \(G_{ij}=-1\). The triangle \(P\) cannot be in \(W\): it would leave one or two edges on \(O\) at each petal (since \(w_i=2+\beta_{bi}\)), with all degrees even, impossible. Color each petal pair by its unique third vertex in \(O\). At a petal, equal incident colors leave no further triangle; distinct colors force exactly the triangle joining that petal to the two colors. This follows by parity at the exterior vertices in its link and the one remaining slot at most.

If all edges have the same color, the link there contains a triangle. With two colors the link at the color used once also contains a triangle, from the colored edge and the two forced triangles. Neither can happen at \(g_x=2\): the triangle would exhaust the three available edges with empty odd boundary. In the two-color case the repeated color needs four triangles, so both colors would need degree zero in \(G\), impossible. With three different colors each occurs in at least three triangles (one colored edge and two forced triangles).

If any color has \(g_x=0\), its three or more triangles force \(a_{bx}=1\), and all other exterior labels are already active. Otherwise all three colors are distinct with \(g_x=2\). Each uses its \(\beta_{bx}\) bit, and each petal uses its \(\beta_{bi}\) bit. These six bits saturate \(2L_b-12\le6\) since all petals are inactive. In both cases \(L_b=9\) and \(\beta_{bc}=0\), proving the claim. The ten triangles in \(W\) have total count \(2L_b-4-(4+\beta_{bc})=10\).

This is a one-link lemma, not a two-link exclusion. For two light links with unit negatives see the [corrected joint check](../spectral/pure14-triangle-anyunit.md); an even negative edge must not be inserted into the odd boundary in that check.
