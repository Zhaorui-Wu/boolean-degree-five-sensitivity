# No two incident uncharged pairs when one is icosahedral

Work in the normalized self-dual all-pairs-one model. This result uses the uncharged pair classification (triang.md), with its disconnected option removed by projective.md. It does not eliminate a lone isolated icosahedral pair.

## Setting

Write F=16(1−2f). Its odd Walsh coefficients k of degrees 1,3,5, denoted s,t,q respectively, are integers. Their costs φ(k)=(k−o)(k−o−1)/2, with o=1,−1,0 respectively, sum to 14. These are nonnegative, so each k lies in [o−4,o+5]. Use standard identities t[a]=−20−2s_a, q[a]=36+s_a, where brackets mean supersets. For an uncharged pair with m active labels the coefficients through that pair have zero cost and are completely determined: +1 for the 2m−4 triangle supports, −1 for the 2m−12 degree-five vertices, zero otherwise.

Suppose ab,ac uncharged with shape sizes m,12. Choose a,b,c to be local bits 1,2,4 in that order, and Y the remaining 11 bits. Through abc the second shape gives t_abc=−1 and q[abc] supported on a five-cycle, hence the first shape has to have c active of degree five with exactly this same five-cycle as link.

Write U_Z(y)=2^−3 Σ_v F(v,y) χ_Z(v) where v is a local three-bit vector. Three functions B=U_3, C=U_5, D=U_7 are fixed by the shapes (all k containing ab or ac). For example B has t_{ab+i} on singleton i∈Y and q_{ab+T} on triples T⊂Y. The other five functions (X,Y₁,Y₂,G,A)=(U_1,U_2,U_4,U_6,U_0), in this order, have all the unknown Walsh slots, disjointly. For each folded exterior point j=0..1023, interpreted as the 11-bit vector whose high bit is zero, enumerate all 256 possible local Boolean cubes, retaining only B,C,D matches and the protected values f=0,1,1,0,0,1 at total weights 0,1,2,12,13,14 respectively. The verifier does this by the literal 8-point transform of 2(1−2f). Each feasible five-tuple is thus an integer vector. Encode the B,C,D lookup using base 9 on multiples of four in [−16,16]; the expression in the verifier is four times the base-9 index.

Folding is exact: because total degree is odd for every supported character, each of the five channels has exterior parity fixed in advance. Thus every low 10-bit frequency j has a unique exterior high bit giving the required parity. Keeping it only when total degree ≤5 gives all permitted slots, and restricting the 11-bit exterior cube to high bit zero preserves every coefficient without collisions. The degree used in the verifier is low weight plus that high bit plus the size of local mask.

## The nine integer dual bounds

Let T,Q denote sums of the cubic and quintic slots of X; write s=s_a. Inclusion-exclusion gives T=t₀−2s and Q=q₀+s, with t₀=−44+2(m+12)−1 and q₀=44−2(m+12)+5, by subtracting both uncharged rows at a and adding back their common slots through abc. In particular c₀=q₀−t₀=88−4(m+12)+6. The subtotal of costs in X is exactly

    C_X = (1/2048) Σ_y X(y)² −3s +1−c₀/2,

by Parseval on the folded cube. Keep 3/10 of these costs in their original form and use this expression for the other 7/10. Keep all other channel costs unchanged.

The nine data arrays L give arbitrary integer multipliers, in channel-major order 5×1024; let Z be their unnormalized 1024-point Walsh transforms channel by channel. Multiply the whole cost by S=5242880=10·32·16384. Add zero as −10 Σ_{r,y} L_{r,y} U_r(y)+10 Σ_{r,j} Z_{r,j} k_{r,j}, with r in the five-channel order. Now taking independent minima over all allowed cubes at each y and independent integer slots in [o−4,o+5] gives a lower bound on S times total cost:

* constant: (7S/20)(2−c₀);
* pointwise minimum of 1792 X(y)²−10 Σ_r L_{r,y} U_r(y);
* slot minimum of S·w_r φ(k)+10 Z_{r,j} k−(21S/10)·k·1[r=X,j=0], where w_X=3/10, w_r=1 otherwise.

In every case this exceeds 14S, contradiction. The independent minimizations need not be attained simultaneously. All verifier arithmetic is integral and exact in JavaScript: |L|<2,000,000 checked; |Z|≤2,048,000,000; |k|≤6; even 5120 times the worst summand plus all pointwise terms is below 2^53. The weights were discovered by a floating-point convex splitting algorithm, whose correctness is not needed for verification.

## Atlas completeness

The shapes are the canonical representatives from triang.js; arrays T are triangle masks, s in the shape objects denotes the pair-row's cubic sign at each active vertex. Link cycles are walked from an arbitrary initial edge; the remaining labels are placed in numeric order, active ones first. The verifier first confirms by explicit permutations that each of the 12 possible rooted icosahedra can be identified with root 0 in each of the 10 dihedral identifications of the five-cycle (120 checks). The residual permutations used for those 10 at root 0 are actual automorphisms after this rooting. A signature consists of all nonzero masks of its B or C channel: mask weight gives sign; D is determined by the common normalized cycle. The cycle always occupies exterior positions 0..4. Thus all rooted shapes with degree-five root on the first side may be tested with the cycle fixed pointwise to the rooted icosahedron, all injections of the other m−6 active vertices into the six residual positions, and arbitrary placement of the unused vertices. The permutation p maps from first-side coordinates to canonical icosahedral coordinates. Each injection is matched by signed shape signatures under one of the ten actual rooted icosahedral automorphisms to one of the nine certified placements; if unmatched the verifier must find an empty local cube list to discard it. No quotient relies on conjectured group orders.

## Replay

Base name icoadj. Load the verifier from suffix .js and the nine plain integer JSON arrays from suffixes 0.json through 8.json. Call verifyIcoAdj(arrays) in plain JavaScript (or evaluate the file as a parenthesized function expression). No solver or external library is needed. Expected result:

    count 120
    raw [m,normalized injections,matched]
      [6,0,0] [7,12,12] [8,120,32] [9,720,24] [10,2880,0] [12,8640,0]
    coverage [10,2,4,8,8,8,4,12,12]
    gaps above 14S [2749812,6393584,24858046,12214626,6251024,13866172,11830682,53834496,57684192].

This is a conditional exclusion of all incident icosahedral uncharged-pair configurations in the stated model, not an exclusion of every candidate.
