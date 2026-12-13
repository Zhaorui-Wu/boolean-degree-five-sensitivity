# An exclusion for unit negative leaves

## Statement and scope

Let f be Boolean on 14 bits, of real multilinear degree at most five, with f(0)=0 and value 1 on all singletons and pairs. Assume self-duality f(1−x)=1−f(x). In the expansion
16(1−2f)=Σ k_S χ_S with χ_S(x)=∏_{i∈S}(1−2x_i), suppose:

* all cubic numerators k_T are 0 or −1;
* all positive quintic numerators are +1.

These hypotheses hold, in particular, if the negative quintic magnitudes m exhaust the defect, Σ m(m+1)=28. Indeed Möbius inversion and substitution x_i=(1−χ_i)/2 give integral k_S. Only odd levels occur. Evaluation at zero and summation over inputs of weights one and two give the system with rows (1,1,1), (12,8,4), (65,25,1) and right sides 16, −224, −1456 for the three level sums. Thus the sums are 16, −104, 104. Using Σ k_S²=256 yields
Σ_i (k_i−1)(k_i−2) + Σ_{|T|=3} k_T(k_T+1) + Σ_{|B|=5} k_B(k_B−1) = 28.
Every summand is nonnegative, proving the implication.

For a negative quintic Q, call a pair P⊂Q dirty if another negative quintic contains P; all other pairs in Q are ordinary. A unit Q has k_Q=−1. We prove:

1. A unit Q cannot have zero dirty pairs.
2. If a unit Q has exactly one **distinct** dirty pair P, put A=Q∖P. Then among triples inside Q exactly A and the three P+t for t∈A take value zero. Their cubic numerators are −1. There are distinct exterior points x,y∉Q, where for i∈A the unique exterior positive extension of Q−i is x, and for i∈P that of Q−i is y. Some other negative quintic contains P+x.
3. For such a leaf at most one v∉Q can satisfy f(P+v)=0. In particular no two unit leaves can share their dirty pair.

The other negatives can have any magnitudes and may include several distinct negatives containing P. No minimum coordinate-incidence assumption is needed. These are conditional geometric exclusions, not a proof of the unrestricted existence problem. The finite calculation is implemented in unit.js; unit.json gives its exact output. It adapts the companion single-pair link enumerator and column-multiset search. No priority or formal verification claim is made.

## Signed link and common-point rule

Identify inputs with sets; + means disjoint union. Write g_T=−k_T, z_T=1−f(T) on triples. For quartets B put D_B=½Σ_{|S|=5,S⊃B} k_S. Expanding the characters or using Möbius inversion gives the ordinary x-monomial coefficients at levels 1 to 5 respectively as 1, −1, f(T), −D_B, k_S. Consequently:
* D_B = 2−Σ_{T⊂B,|T|=3} z_T−f(B) is integral;
* Σ_{S⊃T, |S|=5} k_S = 4f(T)+g_T;
* Σ_{S⊃P, |S|=5} k_S−Σ_{T⊃P, |T|=3} g_T = 8.

Writing L_P=Σ_{v∉P} f(P+v), summing the triple identity at P and eliminating the cubic sum yields Σ_{S⊃P, |S|=5} k_S=2L_P−4 and Σ_{T⊃P, |T|=3} g_T=2L_P−12, in particular L_P≥6.

The signed graph on the complement of T with edge ij weighted k_{T+i+j} has even weighted degrees 2D_{T+i}. If there is no negative through T then the graph is simple and Eulerian with 0,1,4 or 5 edges. A nonempty such graph is a 4- or 5-cycle, by decomposition into cycles of length ≥3. Thus f(T)=0 forces emptiness, and all degrees are 0 or 2.

For now assume Q is a unit meeting every other negative in at most two points. On Q define the graph E with edge ij iff z_{Q−i−j}=1. Set B_i=Q−i, d_i=deg_E(i), u_i=f(B_i) and r_i=D_{B_i}+1=3−d_i−u_i. The number of positive exterior extensions of B_i is 2r_i−1, since Q is the sole negative extension. In particular r_i≥1. Substitution gives f(Q)=9−|E|−Σ_i r_i.

If ij∈E, the signed graph for T=Q−i−j has only one negative edge ij of weight −1; its count of positive edges is 1+g_T≤2. These positive edges have odd degrees at i,j and even degrees elsewhere and cannot contain ij. Necessarily g_T=1, and they form the path i−x−j through a point x∉Q. This gives r_i=r_j=1 and **the unique exterior extension for both quartets is x**. Hence every connected component of E containing an edge has one common point x. If three labels i,j,k belong to that component, put P=Q−i−j−k. The three positive extensions yield a triangle on i,j,k in the link of P+x. Therefore some negative contains P+x, since a negative-free graph cannot contain a triangle. This is a general neighbor rule, not restricted to leaves.

With at most one dirty pair, any other negative meets Q in ≤2. In the eventual leaf shape E=K₂(P)∪K₃(A) the two components cannot have the same point, since then the same triangle argument would force all ten pairs dirty. The three points of A force a negative through P+x as claimed.

## Pair enumeration

For any ordinary pair J in Q, put the three points of Q∖J first and call them the core. Take a triangle for each positive quintic through J (drop J), and add the core triangle once. This simple triangle system X represents the signed link as X−2·core. Every edge is in an even number of triangles. A core vertex t is in 4f(J+t)+g_{J+t}+2 triangles, so has degree 3 if inactive (the preceding parity argument) and 6 or 7 otherwise. An exterior vertex v∉Q has no negative through J+v. It has degree 0 or 4 or 5, with a single cycle as its link when active. Dropping degree-zero exterior vertices gives V=L_J+number of inactive core vertices, F=2L_J−2 triangles. In particular 6≤V≤12. The incidence of each core edge opposite t equals 2r_t.

The function pair1 tries all nondecreasing core degree triples in {3,6,7}, each possible V, and therefore the unique required counts of exterior degrees 4,5 obtained from the sum 3F. It starts with the core face. While an edge has odd incidence, pick such an edge; it needs another face. Try each introduced eligible third vertex, or the first new exterior point by relabeling. If no edge is odd, every introduced exterior point is saturated: its partial link has even degrees ≤2, so is a union of cycles, and it must eventually be a single cycle. Thus an unfinished core vertex needs a face involving a new vertex (the all-core triangle is already present). Try a second core vertex and one new vertex, or two new vertices. If all core degrees are complete, a remaining face can only use three new vertices.

Pruning uses targets for individual degrees, at most two incidences on an edge touching an exterior point, and no repeated face. Once an exterior link closes a cycle, all of its involved edges have saturated local degree, so the cycle must already be the whole link and have length 4 or 5. Otherwise half the number of odd incident edges is a lower bound on the additional faces required at a vertex. Summing vertex deficits gives at most three times the remaining face count. Completed exterior degrees cannot exceed their prescribed counts. The final checks require every vertex introduced, all edges even and all degrees allowed. These necessary tests cover every actual system up to relabeling. All six permutations of the core are reinstated in catalogue.

For each core ordering, record the inactive-core bit mask and r values. For each of the nine exterior points (including omitted ones) record the bit tuple:
1. f(J+v);
2. three indicators of adjacency to the core vertices t in X, equivalently D_{J+t+v};
3. three indicators for faces v plus the core edge opposite t, equivalently k_{Q−t+v}.

Store just the unordered multiset of nine tuples. The 104 generated systems before permuting core labels give the following numbers of distinct multisets:
* inactive mask 0, r=111: 64;
* mask 0, r=112,121,211: 20 each;
* mask 1,2,4, r=111: 19 each.

No other key is possible. This projection is a necessary test only.

## Roots and exterior columns

Label Q by bits 0,…,4. Pairs are ordered by masks (3,5,6,9,10,12,17,18,20,24); index triples by their complementary pair. Function core5 tries all 1024 graphs E and 32 choices of (u_i), applying r_i≥1, Boolean f(Q), and r_i=r_j=1 on E-edges. It keeps the smallest graph mask under all 120 permutations and then the smallest u-mask under its stabilizer. A pair J failing the projected catalogue key must be dirty. The eight root representatives have (graph mask, r values, mask of pairs necessarily dirty) as follows:

    1   11222   1023
    3   11122    951
   12   11113     63
   12   11112     12
   13   11112    812
   76   11111      4
   86   11111    592
  116   11111     64

This proves (1). The only one-pair candidates are graph 76, a three-vertex path plus its complementary edge P, and graph 116, a triangle plus its complementary edge P. P is the single forced dirty pair, respectively vertex masks 6 or 17. No assumption is made that only one other block contains P.

For each exterior v individually enumerate all columns (a,w,s) with bits a_J=f(J+v) for pairs J, w_T=D_{T+v} for triples T, s_i=k_{Q−i+v}. Every triple T in Q contains an ordinary pair J; hence w_T is 0 or 1 by the clean link of J+v, and w_T=1 requires a_J=1 for **every ordinary** J⊂T. The s_i are bits since no negative other than Q contains Q−i. In cols and reduce keep only columns for which the following expressions are Boolean:
* f(T+v)=2−z_T−3+Σ_{J⊂T}a_J−w_T;
* f(B_i+v)=Σ_{J⊂B_i}a_J−Σ_{T⊂B_i}w_T−d_i−r_i+s_i;
* f(Q+v)=f(Q)−4+Σ_J a_J−Σ_T w_T+Σ_i s_i.

These follow by adding the terms containing v in the monomial expansion or directly from D. If s_i=1 then w_T=1 for every T⊂B_i by the positive extension and absence of a negative through T+v. On every E-edge ij one needs s_i=s_j. These conditions refer only to clean pairs or to triples and quartets meeting Q in ≥3, so they are valid regardless of the number of other negatives through P.

For every ordinary J require that the nine projected columns equal one of its multiset records. Iteratively delete a record missing a possible column for some tuple, and a column whose tuple belongs to no current record. This leaves 24 columns for graph 76, and 51 for graph 116. In feas enumerate multisets of nine columns by nondecreasing index after sorting. Count each tuple used at each ordinary pair, intersecting its surviving record mask with those that still supply the count requested. Once the final column index carrying a tuple has been skipped for future positions, only records requiring no further copy can survive. Also keep the target Σ_v s_i=2r_i−1 within the remaining slots. Thus this is an exhaustive necessary-condition search; the sort score affects only ordering, no real-valued feasibility tests. Safety limits throw rather than returning a false exclusion.

For graph 76 the search visits (1,8,29,19,9,0,0,0,0,0) nodes by depth, total 66, none reaching depth nine. For graph 116 it stops at a feasible projected multiset, **not** a Boolean witness. Graph 116 implies the asserted triple pattern by complementing the edges of E. The three g_{P+t}=1, t∈A, force 2L_P−12≥3 and hence L_P≥8. Three of the twelve possible third points already give zero, leaving at most one exterior zero. A second unit leaf sharing P would give three more exterior zeros. This completes the proof of (2) and (3).

## Explicit geometry applications

These examples are orbit families cut out by the lemma, not full inventory closures. Neither coordinate minimum incidence ≥2 nor the negative-debt test from the degree-ten convolution rules them out by itself. The latter test only seeks credit for disjoint negative pairs; these examples are intersecting.

On labels 0,…,13 take Q={0,1,2,3,4} and R={0,1,5,6,7}, both units. For i=0,…,5 add
B_i={2+floor(i/2), 5+floor(((i+1) mod 6)/2)} ∪ {8+((i+t) mod 6): t∈{0,1,3}}.
All eight supports pairwise intersect, 0,1 occur twice, and each other label occurs three times. Assign magnitude 2 to any three of the B_i and magnitude 1 to all remaining supports. This lies in (2,2,2,1,1,1,1,1). The sole dirty pair at both Q and R is P={0,1}, so it is impossible.

Alternatively add also {0,1,8,10,12} and {0,1,9,11,13}. Assign magnitude 2 to any two of the eight supports other than Q and R and 1 elsewhere, giving (2,2,1,1,1,1,1,1,1,1). Again all supports intersect and all degrees are ≥2, now with four blocks sharing P. Q and R remain leaves and again this is impossible. The geometry routine verifies the intersections and degrees; the conclusion applies also to any relabeling.
