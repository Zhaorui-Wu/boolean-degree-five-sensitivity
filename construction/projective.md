# Excluding the disconnected uncharged pair (two six-point projective planes)

Assume f is normalized, selfdual, all pairs true, real degree ≤5, with the notation of Basics.md. We use its coefficient identities and cost budget, the true-triple continuation and h≤6 results in h6.md, and R=C_s′+C_t+C_pos≤5. No assumption of zero residual or a particular negative inventory is used. The result here is that an uncharged pair P={a,b} **cannot** have the disconnected link of triang.md.

## Setup

Suppose the twelve exterior labels split into two sectors of size six as in that link. Call a set pure if it lies within one sector. Let e_p=1 for a pure exterior pair p, zero otherwise. For a triple T let r_T=1 when T is a link face. These are twenty pure triples; each pure pair lies in two, every pure quartet contains two, and every pure five-set contains five. The quartet fact follows since omitting two labels from the sector removes 5+5−2=8 of its ten faces.

Write G(Y)=f(P+Y), H the false triples, h_p the number of H triples through any pair, h_C the number inside a quartet C. Here h_P=0, all G(i)=1, all t_{P+i}=−1, q[P+p]=2e_p, q_{P+T}=r_T. On exterior Y,
  d(Y)=f(a+Y)+f(b+Y)−f(Y)−G(Y)=1−|Y|+Σ_{p⊂Y}e_p−Σ_{T⊂Y}r_T.
Let s=s_a+s_b. Put b₀=max(0,2−s,2(s−4)); then C_s′≥b₀ by summing (s_i−1)(s_i−2)/2 ≥ 1−s_i on a,b, or ≥s_i−2 there and ≥1−s_i elsewhere. Since C_s′≤5 each s_i is between −1 and 4, and two entries −1 are impossible. Hence −1≤s≤6.

For each exterior pair p put A_p=1_H(a+p), B_p=1_H(b+p), g_p=A_p+B_p. Then G(p)=2−e_p−g_p. The six possible colors, in checker order, are
  (e,A,B)=100,110,101,010,001,011.
Ignoring A/B orientation these have classes c=0,1,1,2,2,3. Classes 1,2 have one marked endpoint (a if A_p=1, else b). At exterior vertex i write a_i=Σ_{p∋i}A_p=h_{ai}, b_i=Σ_{p∋i}B_p=h_{bi}, D_i=a_i+b_i. The checker enumerates all six-count stars with five pure and six crossing incidences, a_i,b_i≤6 and Σ_{p∋i}G(p)≥3 by the true triple P+i. At a pair p it tries all  g_p≤h_p≤6  and t^a_p=t_{a+p}, t^b_p=t_{b+p} in [−3,2] with combined half-cost C(p)=Σ_{z=a,b}t^z_p(t^z_p+1)/2≤5−b₀. These ranges cover every integer of allowed cost.

At a triple T set H_T=1_H(T), G_T=G(T), x_T=f(a+T), y_T=f(b+T), E_T=Σ_{p⊂T}e_p. Then
  x_T+y_T=1−H_T+G_T−2+E_T−r_T.
The checker tries each three-color multiset (E_T=1 or 3) and each compatible choice of the five indicators H_T,G_T,x_T,y_T,r_T, with r only possible for E=3. Write
  u_T=q[a+T]/2=2−H_T−Σ_{p⊂T}A_p−x_T,
  v_T=q[b+T]/2=2−H_T−Σ_{p⊂T}B_p−y_T.
The enumeration is a relaxation: every actual vertex, pair or triple gives one of the columns enumerated, with no demand that all listed profiles be realizable.

## Equalities on columns

The following specify the named rows of projective.js. Every item with subscript c is summed separately over pairs of that class, and every such equation has right side zero after moving terms to the left. Sums over p⊂T in triple columns realize the same incidences as sums over T⊃p in pair equations.

* Vds: Σ_i D_i=2(58−s), as the false triple degree at z is 29−s_z. Thus h: Σ_{p exterior}h_p=390−2(58−s)=274+2s. Also ta: Σ_p(t^a_p+t^b_p)=−16−2s since t[z]=−20−2s_z and t[P]=−12. These vertex identities follow from the lower coefficient identities: q[z]=36+s_z, t[z]=16−s_z−q[z] and 4q[z]=Σ_{i≠z}q[zi].
* Rows v,p,t count 12 vertices, 66 pairs and 220 triples. For each c, tp counts ten exterior triples through a pair, th sums Σ_{T⊃p}H_T=h_p−g_p. For a pure pair, ef counts two face completions and et counts four pure triple completions.
* The wedge rows w count unordered pairs of exterior pairs sharing one label. Count at stars positively and at triples negatively. They are classified by the unordered pair of classes, refined when both have g=1 by whether their marked endpoints agree (+) or differ (−).
* tc: Σ_{T⊃p}(u_T+v_T)=8−4g_p−t^a_p−t^b_p−2e_p. When g_p=1, ta with class suffix counts only the marked endpoint, e.g. Σ u_T=−t^a_p−e_p if a is marked. Indeed the quartet sums over a+p count each quintic through a+p twice, except q[P+p]=2e_p which must be subtracted before division by two.
* hc (g_p=1): for p=ij marked a, Σ_{T⊃p} x_T=14−h_p−a_i−a_j+t^a_p−G(p), and similarly at b. These are the true-quartet counts through a false triple, omitting its extension to P+p.
* sc: for p=ij, Σ_{T⊃p} G_T=24+g_p+4G(p)−h_p−D_i−D_j+t^a_p+t^b_p. This holds whether G(p) is true or false. For a general quartet C the count of true quintets above it is
  26+h_C+4f(C)−Σ_{p⊂C}h_p+Σ_{X⊂C, |X|=3}t_X.
To see this, sum f(Q)=−5+h_Q+Σ_{D⊂Q}f(D)+q_Q over ten Q⊃C. The h_Q sum is 7h_C+Σ h_p; the quartet sum is 6f(C)+Σ_{X⊂C}u_X, where here u_X denotes true extensions to quartets and equals 14+4f(X)−Σ_{p⊂X}h_p+t_X. Substitute q[C]=2(2−h_C−f(C)). Apply at C=P+p, with both t_{P+i} and t_{P+j} equal to −1.

## Sector identities and the five inequalities

Let H₃ be the number of pure H triples, F_j and G_j the sums of f and G on pure j-sets, and τ=Σ_{p pure}g_p. In particular F₃=40−H₃. The sector equalities are
  pF: H₃+F₄−F₅+F₆=22,
  pG: −τ−G₃+G₄−G₅+G₆=−20,
  pR: 3τ+2(H₃+G₃)+F₄−G₄−F₆+G₆=90,
  P6: F₆+G₆=2.
The first two sum the zero sixth Möbius coefficient on the two sectors. The last is selfduality. For pR use R(Y)=Δ_a f(Y)+Δ_b f(Y)=d(Y)+G(Y)−f(Y), degree ≤4. Its pure layer counts are 4 (origin counted twice), 0, −τ, H₃+G₃−20, 30+G₄−F₄, R₅, G₆−F₆. Adding its zero sixth coefficient to the sum of its zero fifth coefficients gives R₆−R₄+2R₃−3R₂+4R₁−5R₀=0, as asserted.

The only inequalities with nonnegative multipliers are these:

1. C6: the number of a_i,b_i equal to six is ≤2Σ_p((t^a_p)_++(t^b_p)_+). For a_i=6, t[ai]=0 but t_{P+i}=−1, so at least one positive cubic on the other extensions is needed. A cubic here counts at most twice.
2. K0: let K be the sum over the thirty pure quartets C of (h_C+f(C)−2)_+. Thus 0≤K≤90 and 3H₃+F₄−K≤60.
3. SJ: write J(z)=z(z−1)/2. The global identity
  Σ_p(6−h_p)² + 2Σ_C J(2−h_C−f(C)) = 364+2Σ_{X∈H}t_X
follows by expansion using Σh_C=1430, Σf(C)=312, Σh_C²=1040+Σh_p², Σ h_C f(C)=1820−Σh_p²+Σ_{X∈H}t_X. Its right side is ≤374−2b₀. Retain all pair terms except 36 from P, retain 2Σ_T(J(u_T)+J(v_T)) and bound the pure quartet contribution below by 2K, dropping the rest. These retained terms are ≤338−2b₀.
4. N12: put n_{a,T}=(r_T−2u_T)_+, n_{b,T}=(r_T−2v_T)_+, n_T=n_{a,T}+n_{b,T}. Any such need is bounded by the negative quintic magnitude in that quartet row excluding the known contribution q_{P+T}=r_T. Thus Σ_T n_T is at most four times the negative mass through exactly one endpoint. On pure exterior quintets the sum of q_Q is 60+F₅−3H₃−2F₄=38−2H₃−F₄+F₆ by pF. Their negative magnitude is at least the negation of this sum. Charging both disjoint families against the half-cost budget yields
  5Σ_T n_T +20(2H₃+F₄−F₆)+20Σ_p C(p) ≤20(52−b₀).
5. UF: count n_T on face triples, plus **two** for each mixed H triple whose pure pair has raw color 0 and whose crossing pairs have colors 5 and one of 3,4. Such a mixed T has d=−1, G_T=1, x_T=y_T=0. The endpoint marked by its singly colored crossing pair has two marked pairs in T, hence needs two negative units.
  
  A negative support a+C (or b+C with roles reversed) can pay face needs for at most two triples if C is pure. For C split 3+1 it can pay at most one pure face and two selected mixed needs: among three spokes at most two unordered pairs have one double and one singly colored spoke. For C split 2+2, if it can pay needs at all four mixed triples, every crossing edge must be marked a, every triple in C is in H, and h_{a+C}=8. The identity q_{a+C}=5+f(a+C)−h_{a+C}−Σ f(quartet) then forces magnitude at least two. Thus a unit negative can contribute to at most three counted rows. For any magnitude d≥2 the trivial 4d contributions cost at most 3d(d+1)/2. Consequently the selected needs plus 3Σ_p C(p) are ≤3(14−b₀).

## Replay

Run verifyProjectivePair() from projective.js. Each of its two fixed integer multipliers weights the rows above. Inequality multipliers are nonnegative. The weighted sum is at most the weighted right side and at least twelve times the least vertex column plus 66 times the least pair column plus 220 times the least triple column, plus the lower bound from independent 0…90, 0…30, 0…12, 0…2 ranges on K,F₄/G₄,F₅/G₅,F₆/G₆. This comparison uses only small integers, not a linear-programming solver. The gaps in order s=−1,…,6 are 213177957,164842966,116507975,68172984,35302150,2431316,488796,845434, all positive contradictions. In particular **all uncharged pairs have connected links**, leaving at most six shapes.