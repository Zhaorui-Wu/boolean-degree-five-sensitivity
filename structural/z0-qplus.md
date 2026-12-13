# Optional Q+ filter and upper true-incidence charge

Use z0-shadow.md notation (all pairs true). Write J₊ for the number of quartets Q with v_Q=2, and J₋ for the sum of v_Q(v_Q−1)/2 over v_Q<0; J=J₊+J₋ because v_Q≤2 is integral. Every Q counted by J₊ is empty of H triples and has f(Q)=0.

For a true triple T (f(T)=1), its signed graph on the other eleven labels has edge weight q_{T∪{u,w}}, total weight 4−t_T and signed degree at u equal to 2v_{T∪{u}}. Set
* p_T=number of its vertices of signed degree 4;
* N_T=sum of magnitudes of its negative edges;
* D_T=sum of (q−1)₊ on its positive edges;
* C_T=(−1−t_T)₊.

Then p_T≤N_T+D_T+C_T. Indeed the total positive weight is at most 5+N_T+C_T. It is at least 2p_T by degrees, and at least 4p_T−binom(p_T,2)−D_T because edges internal to the p_T points are counted twice. For p=2,3,4,5 the latter bound gives N+D+C≥2,4,5,5; for p≥6 the former gives ≥2p−5≥p. For p=1 and N+D+C=0 the signed graph is simple nonnegative with every degree even and at most five edges. A degree-four point would require four distinct neighbors of positive even degree, already requiring at least six edges. The assertion follows.

Thus, setting h(S)=number of H triples in quintet S,

    4J₊ ≤ ∑_{q_S<0} (−q_S)(10−h(S))
           + ∑_{q_S≥2} (q_S−1)(10−h(S))
           + ∑_{f(T)=1} C_T.

A useful support-only refinement is this. For each Q with v_Q=2, either a positive departure q_S≥2 contains Q, or **each** of the four triples T⊂Q satisfies one of:
(1) t_T≤−2;
(2) there exists S with q_S<0 or q_S≥2 and S∩Q=T.
Indeed if not, all incident negatives at T go through w=Q∖T, the positive edges are simple at T, and C_T=0. At w there must be 4+N_T positive neighbors; the total positive weight ≤5+N_T leaves at most one positive edge elsewhere. None of the positive neighbors can have another incident negative (all negatives go to w), so all 4+N_T neighbors require parity correction by this one edge, impossible. Distinct triples of Q in option (2) require distinct supports. This argument does not assume zero residual.

Consequently one may upper-bound J₊ by the number of tetrads passing this support-only test before selecting H. Additional necessary conditions are all four triples true, f(Q)=0 and q[Q]=4; these were not used beyond the degree and weight premises above.

## False triple complement and support-adjusted prices

For each T∈H let Dᵀ=∑_{p⊂T}d_H(p), uᵀ=∑_{Q⊃T}f(Q). As in z0-122.md,

    t_T = Dᵀ−14+uᵀ,      q[T]=−t_T.

The graph at T has signed degrees 2v and hence even. Call T singly negative of type 1 if it has exactly one negative edge of magnitude one, and type 2 if its sole negative edge has magnitude two and there is no positive weight larger than one.

For type 1, the negative edge leaves two odd endpoints. There must be at least two positive units of weight in the graph: one positive unit would have to coincide with the negative edge. Thus t_T≤−1, Dᵀ≤13 and t_T(t_T−1)/2≥1. In particular any type-1 T with Dᵀ>13 must be true, i.e. not a member of H. For type 2 the positive part is simple even, hence either empty or at least three edges. This yields either t_T=2 (cost three in the original cubic half-defect) or t_T≤−1, still t_T(t_T−1)/2≥1. In the exceptional t_T=2 case Dᵀ≤16.

Let b count all false triples of these two types, and b' count all of them except the type-2 instances with Dᵀ=16. Write M=∑_T φ(Dᵀ−15) over all triples as in z0-122.md, with φ(a)=max(0,a)(max(0,a)+1)/2. Since R₃−τ sums t_T(t_T−1)/2 on false triples, and the nonnegative t_T(t_T+1)/2 on true ones, and these respective terms each dominate the M-summand (true case by the uᵀ≥3 lemma), we obtain

    τ ≤ R₃−max(b, M+b').

This includes all residual placements. With J=J₊+J₋ as above and L=∑_Q max(0,−v_Q), put Z=max(b,M+b'). Then

    S+2J+2Z ≤ 364+2R₃,
    S+3L+2Z ≤ 392−n₂−2R₁−2R₅

in the established range of negative magnitudes ≤2. For the second inequality, L≤J and L≤2n₁+5n₂=2c−n₂. Indeed every quartet contributes to L at most half its negative mass. In a negative unit quintet the sum of h_Q+f(Q) over its five quartets is at most 14 by the quintic identity, so at most four of those quartets can have negative v. A double charges at most five. Finally c=14−R₁−R₃−R₅. One can weaken L to K or J to L as needed.
