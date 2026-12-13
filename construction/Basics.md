# Local Walsh identities and uncharged pairs

This chapter assumes the normalized self-dual all-pairs-true model throughout: a Boolean function f on 14 labels, f(∅)=0, f({i})=f({i,j})=1 on singletons and distinct pairs, f(Xᶜ)=1−f(X), and real multilinear degree ≤5. Sets index both inputs (the positions with value one) and characters. A plus sign between disjoint sets in a subscript or argument denotes union.

## Identities


Write F=16(1−2f)=Σ k_S χ_S with χ_S(x)=(−1)^|S∩x|. Its k are integers, by integer ordinary coefficients and degree ≤5; only odd levels 1,3,5 occur, denoted s,t,q. Brackets mean sums over supersets within a designated level, e.g. q[P]. At 0, one- and two-bit finite differences give Σk=16, Σ_{S∋i}k_S=16, Σ_{S⊇P}k_S=8 for every pair P. Consequently level sums are 16,−104,104. For any triple X let H consist of those with f(X)=0, write h_X^*=1_H(X), h_P=#H containing pair P, and h_C (resp. h_Q) for #H in quartet C (resp. quintet Q). From ordinary Möbius inversion at orders 3,4,5:
- t_X+q[X]=4 f(X),
- q[C]=2(2−h_C−f(C)),
- f(Q)=−5+h_Q+Σ_{C⊂Q} f(C)+q_Q, here and below C ranges over quartets.
These follow from f=1/2−F/32: ordinary coefficients at orders 3,4,5 equal (t_X+q[X])/4, −q[C]/2, q_Q, while the first two orders are 1,−1. Summing the triple identity gives |H|=130, and summing it over triples through P gives q[P]=20−2h_P and t[P]=2h_P−12. Summing q[C] over C⊃X and using Σ h_C=8 h_X^*+Σ_{P⊂X}h_P gives, for X∈H,
ℓ_X := Σ_{C⊃X} f(C) = 14−Σ_{P⊂X}h_P+t_X.

Let C_s=Σ s(s−1)/2, C_t=Σ t(t+1)/2, C_q=Σ q(q−1)/2 and C_s′=C_s−2≥0 (Σs=16 on 14 labels). Parseval gives Σ k²=256, so C_s′+C_t+C_q=14. Each cost summand is a nonnegative integer.

Write C_pos and C_neg for the contributions to C_q from positive and negative coefficients respectively. Then R=C_s′+C_t+C_pos=14−C_neg. For the pair bound in h6.md and the disconnected-link exclusion in projective.md we use the independent input C_neg≥9, not the conclusion of either of those results. This is the only place those two lemmas use an external quantitative bound.

For clarity, sum t[P]+q[P]=8 over pairs P containing i, obtaining 2t[i]+4q[i]=104. Also s_i+t[i]+q[i]=16, so t[i]=−20−2s_i and q[i]=36+s_i. Let h_i be the number of false triples through i. The sum of q[P]=20−2h_P over the same pairs yields 4q[i]=260−4h_i, hence h_i=29−s_i. The formula for quartets through a triple X including the true case is
  u_X=Σ_{C⊃X} f(C) = 14+4 f(X)−Σ_{P⊂X}h_P+t_X.
Indeed the left side in Σ_{C⊃X}q[C]=2q[X] counts each quintic twice. Also Σ_C f(C)=312 by summing q[C] over all C, since Σ_C h_C=11·130.

## Uncharged pairs and their induced complexes

Call P={a,b} uncharged if t_{P+i}∈{−1,0} and q_{P+T}∈{0,1} for all exterior i and exterior triples T. There is no restriction on either singleton coefficient in this definition. For exterior Y, put
  d_P(Y)=f(a+Y)+f(b+Y)−f(Y)−f(P+Y)=−Δ_aΔ_b f(Y).
The character expansion gives 8 d_P(Y)=Σ_i t_{P+i}χ_i(Y)+Σ_T q_{P+T}χ_T(Y). In particular d_P is an odd function under complementing the twelve exterior labels, is integer-valued between −2 and 2, and is 1 at the origin. The statement below is conditional on an uncharged pair and does not presuppose a separate existence or counting theorem.


Fix any uncharged pair P. Each exterior variable i appears in either four or five positive q_{P+T} triples if P+i is true, and in none if P+i is false. Indeed their number is 4f(P+i)−t_{P+i}, with t_{P+i} in {−1,0}, and a single triangle incidence is impossible because q[P+i+j] is even for all j. The link at every active vertex is a simple even graph with four or five edges and therefore a cycle of that length. Thus we have a triangulated closed surface (possibly disconnected) with m=12−h_P vertices, 2m−4 triangular faces and 3m−6 edges. Each component has at least six vertices by the degree and triangle-count constraints, so m≤12 allows two components only when m=12. If Y is a subset of the active labels, then
  d_P(Y)=1−|Y|+e(Y)−f₂(Y)=1−χ(Y)
where e and f₂ count induced edges and triangles. This follows by expanding χ_T=∏_{i∈T}(1−2x_i) in 8d_P: each vertex has signed incidence four, every edge lies in two triangles. Unused labels can be added freely. In particular an independent triple gives d_P=−2 and forces f(Y)=f(P+Y)=1, f(a+Y)=f(b+Y)=0 over every unused-label completion. The geometric statement by itself does not show nonextendibility.

Indeed, the constant term is d_P(∅)=1, each active vertex has linear coefficient −2·4/8=−1, each edge has quadratic coefficient 4·2/8=1, and each face has cubic coefficient −8/8=−1. Each edge is shared by exactly two triangles because the link of either of its endpoints is a cycle. A component has at least five vertices by minimum degree four, and five is impossible because all degrees would have to be four and 5·4 is not divisible by three.
