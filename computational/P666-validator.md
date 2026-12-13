# Universal positive-center 666: fixed integer certificate

This is an optimizer-free verification of the four dual witnesses suggested by spectral/P666.js. It uses neither that generator nor its pricing routines. Different off-center coefficient distributions need not be replayed separately.

## Claim and geometry

Assume the normalized self-dual Boolean problem on fourteen coordinates, all singles and pairs true, f(∅)=0, real degree ≤5, and integer coefficients in 16(1−2f)=Σ k_M χ_M on odd Walsh levels 1,3,5. At the selected center a, let k_a=s∈{1,2}, cubics through a be 0 or −1, and quintics through a have n=3 or 4 values −1, one value +2, otherwise 0 or 1. Three uncharged, mutually active leaves have size-six links. No other geometry of these n negatives and no off-center sign bounds are required.

The only geometric input is the ordinary uncharged size-six octahedron lemma. Denote the three leaves by C. In each of the three octahedra the other two marks are vertices. They are opposite in all three links, or adjacent in all three, according as the number of positive cofaces of a+C is zero or two. In the linked case the two completing labels are a common opposite pair X. For any mark j its opposite e_j in the two other links is identical: their shared four-cycle has vertices X,j,e_j. The three e_j are distinct. This gives fourteen known +1 quartets after deleting a: take a transversal of the four opposite pairs which meets C. In the opposite case the shared four-cycles have the same four vertices and opposite matching, giving twelve +1 quartets: choose two of C and take a transversal of the two pairs on those four vertices. These are the only nonzero marked coefficients meeting both a and C; the octahedra have all vertex degrees four, with no nonzero cubic there.

The thirteen coordinates other than a are powers of two up to 4096. C=(1024,2048,4096). In the linked case the corresponding e_j are (16,8,2) and X=(1,4). In the opposite case the two pairs are (1,4),(2,8). These identifications are just relabelings.

## Identities and prices

Write S,T,Q for the global signed sums on each level. The low truth values give S+T+Q=16, S+3T+5Q=224 and 3T+10Q=728, by summing the respective one- and two-label incidences 16 and 8. Hence (S,T,Q)=(16,−104,104). At a the three sums are s,−20−2s,36+s. The squared norm of all coefficients is 256, so the sum of x(x−1)/2 over all masks, using x=k−1 on singletons, x=−k on cubics, x=k on quintics, is exactly 14. The center spends n+1 and leaves 13−n.

Put g=16(1−2f), p(y)=(g(y)−g(y+a))/2=16(f(y+a)−f(y)), u(y)=(g(y)+g(y+a))/2. Walsh supports of p are the even masks obtained by deleting a; those of u are odd masks avoiding a. Let Z(y) denote the sum of the h=14 or 12 specified quartet characters through C. Then r=p−Z uses only the ten labels outside C and has only even Walsh masks. Drop bit 512 to fold complementary words. We now use 512 values r_i (i=0…511) and 4096 values u_j. The latter are indexed by thirteen-bit words y with bit 512 absent, in increasing order. For each i, the eight choices of C correspond to j=i+512k, k=0…7. Restriction to one representative per complementary pair preserves the Walsh norm and gives each remaining coefficient exactly once: the missing bit of its support is uniquely determined by its parity.

On the residual center have signed coefficients s, exactly 20+2s negative unit pairs, 34+s+n−h positive unit quartets, one double and n negative unit quartets. Thus
    Σ_i r_i² = 512 E,     E = 56+6s+2n−h.
For the exterior u, after the above shifts the three layer sums are 3−s,84−2s,68−s.

Fix the integer C₀=19661 and a supplied integer vector (A,B) of lengths (512,4096). Let L_p(m)=8Σ_i A_iχ_m(i) on the center masks and L_u(m)=Σ_j B_jχ_m(y_j) on the exterior masks. The following expression is identically zero:
    Σ_i 8(C₀r_i²−A_i r_i) − Σ_j B_j u_j
      + Σ_m L_p(m) k_{a+m} + Σ_m L_u(m) k_m − 4096 C₀ E.
The first spectral sum uses only the center residual masks, not the known part Z. The second uses the exterior odd masks. The script independently minimizes truth and spectral terms as relaxations.

* For each i try all three differences at y_i, giving r_i=−16,0,16 minus Z(y_i). For every j above i, try the four possibilities for (f(y_j),f(y_j+a)), applying the low and high fixed values (cardinalities 0,1,2,12,13,14), and require 16 times their difference to equal r_i+Z(y_j). Minimize −B_j u_j among the compatible choices. Incompatibility costs infinity.
* Compute every Walsh multiplier by direct character dot products. The center slot DP scans each allowed position once, trying value zero or each of 1,−1,2 up to its prescribed multiplicity for this layer. The outer DP scans each position, allowing every integer x with charge ≤10 (precisely −4 through 5); it records the minimum for each exact partial sum and charge. For target d, partial sums may be limited to [−10,d+10] since the total magnitude of all negative entries cannot exceed the charge. Add back the baseline unit singleton price and use negated multipliers at cubic slots. Minimize over all allocations of exactly 13−n cost to the three layers. No ranking heuristic or mask-class symmetry is used.

Each supplied multiplier has magnitude ≤60,000,000. Dot products are bounded by 4096 times this. Even the crude sum over 1600 outer slots of five times this bound and 256 center slots of twice this bound is <2.1·10^15. Truth terms have |r|≤30 and |u|≤16, costing <2·10^13 in total. The check uses exact integers below 2^53, with infinity only for unreachable states.

## Portable reproduction

Using standard JavaScript let V be the concatenation of the two arrays parsed from P666-linked.json and P666-opposite.json, in that order. Each contributes two rows for s=1,2, with 4608 integers per row. Evaluate `eval(source)(V)` on P666-validator.js (or `require("./P666-validator.js")(V)`) and compare P666-validator.json. The vectors are fixed data, not regenerated by floating-point search. Each row's minimum is also that in spectral/P666.json.

    case       s      gap n=3       gap n=4       minimum
    linked     1     1543260022    1440242214    1440242214
    linked     2     1849190192    1711601378    1711601378
    opposite   1      591115136     504147332     504147332
    opposite   2      381408380     286844890     286844890

Every gap is a positive lower bound on zero, impossible. The separate P666-transfer route uses different truth weights and an off-center distance restriction of two; it is not a premise here.