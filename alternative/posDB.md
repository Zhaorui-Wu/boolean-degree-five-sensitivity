# One negative, one doubled positive and one exceptional pair in a derivative

## Statement

Use the 13-label local identities of twoD3.md:
```
p(S)=1−|S|+Σ_{e⊆S}a_e−Σ_{t⊆S}T_t+Σ_{B⊆S}q_B,      |p|≤1,
2T_t=Σ_{B⊃t}q_B even,       Σ_{B⊃e}q_B=4a_e+b_e,
Σ_{B∋i}q_B=2L_i−4,         L_i=Σ_{e∋i}a_e.
```
Here a is binary; b is binary except at one pair H where b is −1 or +2; q is binary except at distinct quartets Q,D where q_Q=−m with m=1 or 2 and q_D=+2. This is impossible independently of the singleton. In the original Fourier convention b=−k_{v+e}, so both cost-one cubic signs are covered.

## Restriction on H

For any x∈D∖Q take the triangle system L(x) of all ordinary positive quartets containing x, with x deleted; omit D. Every edge has even triangle incidence. At a vertex t≠x the degree is
```
d_t=4a_xt+b_xt−2[t∈D].
```
An even simple graph cannot have one or two edges. If b_xt is ordinary, this leaves degree three at t∈D and degree 0,4,5 elsewhere. For every used vertex except possibly the exceptional neighbor y of x the link is a single cycle (three to five edges). In particular every used edge lies in exactly two triangles, as at least one endpoint is not y. This is the setting of the Euler argument in twoD2.md; in particular there are F=2L_x−6 ordinary triangles and χ=r−F/2 on r used vertices. When x∉H, r=L_x, χ=3 and there are three degree-three vertices, precisely the impossible k=1 case of that argument. Thus D∖Q⊆H and |D∩Q| is two or three.

Fix x∈D∖Q and now let y be its other H endpoint. First suppose y∉D. The exceptional degree d_y is 3 when b_xy=−1 and 6 when b_xy=2; either requires a_xy=1. Again r=L_x and χ=3.

* For d_y=3 there are four degree-three vertices. All must belong to a single χ=2 component, since each χ=1 component has six vertices all of degree five. They exhaust its curvature, forcing a tetrahedron on y and D∖{x}. This includes the forbidden triangle D∖{x}.
* For d_y=6 its link is a 6-cycle or two disjoint triangles. Indeed every other link is an individual cycle, so all degrees within the y-link are zero or two. If there is a single 6-cycle, all vertex links remain single cycles and every component has positive χ≤2 as before (only y can have degree six). The y-component uses at least seven vertices. If χ=2 there, the remaining χ=1 component uses six more. If χ=1 there, the six or more neighbors consume at least all six units of curvature. Thus no degree-three vertex is in that component. The other three degree-three vertices must all be in a χ=2 component of size at least six by the k=1 count of twoD2.md. Either way there are more than 12 labels.
* If the y-link is two triangles, split y into two vertices with separate stars. All other links are unchanged up to renaming, and the two copies are nonadjacent. Now χ=4 with five degree-three vertices. Any two adjacent degree-three vertices force a tetrahedron on themselves and their two common neighbors, since all four links are single cycles and the tetrahedron uses full three-cycles in those links. Such a tetrahedron contains at most one copy of y and therefore contains all three labels D∖{x}, forbidden. The degree-three vertices must be independent. In any component with n_i vertices of degree i, each other link (a 4- or 5-cycle) has at most two degree-three neighbors. Thus 3n₃≤2(n₄+n₅), while 3n₃+2n₄+n₅=6χ. Consequently 9n₃≤12χ, so n₃≤χ by integrality and χ=1 or 2. Summing gives at most four degree-three vertices, impossible.

Hence y∈D. Now b_xy=−1 would give d_y=−3 or 1, impossible. Therefore the only remaining case is H⊆D, b_H=+2.

## Exact small cases

The checker is the pos56 / pos6mix canonical-star and gluing search with the changes below. Run `node bool145-alternative-posDB.js`; compare adjacent JSON.

Use labels from zero, D=15 and H=3. If |D∩Q|=2 then H=D∖Q so Q=60; if |D∩Q|=3 then H contains its unique label outside Q and one common label, so Q=30. These choices cover all placements by relabeling. Both m=1,2 are tested. In the reused parameter format U=Q, V=0, n=0 (the latter two are unused), with only the marked quartets U and D. D itself is the four anchors.

At anchors 0 and 1 the other endpoint of H has local index zero after deleting the anchor. There the signed sum 4a+b is taken from {2,6} instead of {0,1,4,5} in the degree enumeration. The test x≥4 still recovers a. After adding the incident signed faces, the projection stores 2a+b at ordinary pairs as before, and 2a at H (subtract the fixed b=2). Since H is an internal anchor pair, parity and difference formulas and compatibility tests are unchanged: all comparisons involving H know the fixed b, and taking the integer quotient by two recovers a. No exterior label or remaining pair is subject to the b exception. The discarded b=−1 case is not used by the catalog. Thus all b in this stage are nonnegative and 2L_i−12=Σ_j b_ij≥0. The same lower bound L_i≥6 applies.

As in twoD3.md, use Σq≤65 and Σa=Σq+13 obtained by summing the displayed label identity. Every remaining triple contains an exterior label and hence an ordinary pair. Both exceptions have at least two anchors. The exterior pair conditions, signed sum and parity tests are therefore unchanged, as are all integer array bounds.

## Exterior identifications

The only further change from pos6mix is `starOrbits`: it replaces the test for interchangeable single labels by a larger verified symmetry test within each individual star. For stars numbered 1 through 3 (the exterior order of star 0 is fixed as before), enumerate the bijections of exterior labels preserving the one-exterior columns, with all core positions fixed. For each such map check that every simple face involving two or more exterior labels is sent to a present simple face. Since the map is injective and the set finite this preserves that entire face set. No signed correction involves exterior labels. The columns and the fixed core already determine the other faces. Thus each map passing these tests preserves the full signed star including the T half-sums and a bits.

For an exterior-label permutation π passing those tests, `fix` is its fixed-set mask and `less` the set of labels j with π(j)<j. For each subset M of fix, mark the labels of less as skippable after exactly M have been used in this star. In any full identification, a lexicographically least list of the assigned labels under this star's automorphisms is never skipped: an indicated permutation would fix the entire earlier prefix and strictly lower the next entry. The order of rows is fixed before choosing the identification. This argument applies independently in each target star, since applying a star automorphism does not change any coefficients, columns, matching tests or interval constraints. The earlier `twin` table may still be computed but is not needed for skipping.

In the four cases (Q,m)=(30,1),(30,2),(60,1),(60,2), the compatible projected tuple counts are 85, 1,378, 5 and 4,739. Only the last reaches the full residual check. No case has a valid completion. This is strictly the stated local pattern; it does not restrict further exceptional b or q coefficients.
