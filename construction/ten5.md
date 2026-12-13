# Adjacent uncharged m10 pairs: impossible with common degree-five link

Assume the same normalization and notation as icoadj.md and ten4.md. Suppose ab and ac are both uncharged with m=n=10 and c in the first link (equivalently b in the second) active of degree five. This case is impossible. Together with ten4.md this means two incident m10 uncharged pairs force abc to be a clean false triple: it must be inactive, hence t_abc and every quintic through it vanish. The present calculation does not exclude that inactive case.

In the same 3-local, 11-exterior decomposition, the a-only channel X now has T=−5−2s_a and Q=9+s_a by inclusion-exclusion since the common row has t_abc=−1 and five positive quintic slots. Thus c₀=14 in icoadj. Use its same five-channel order and the 7/10 split of X's cost. In addition add the exact Parseval zeros

    Σ_k ρ_k/200 · [(1/1024) Σ_y U_k(y)² − Σ_j h_{k,j}²],

where the five ρ values are 18,18,18,50,−2, and h are the normalized folded coefficients. Multiply the result by S=26214400. Finally, as in icoadj, add the zero

    −100 Σ_{k,y} L_{k,y} U_k(y) + 100 Σ_{k,j} Z_{k,j} h_{k,j},

where L are integers and Z their channelwise unnormalized Walsh transforms. Taking independent minima again gives a lower bound on 14S. Concretely:

* constant (7S/20)(2−14);
* time: minimize Σ_k [128 γ_k U_k²−100 L_k U_k] over all admissible local cubes, where γ=ρ+(70,0,0,0,0);
* frequency: minimize S w_k φ(h)+100 Z h−(S/200)ρ_k h²−(21S/10)h·1[k=X,j=0], with w_X=3/10, other w=1 and full integer ranges [o−4,o+5].

The same masking logic checks every protected value, including at the folded high-weight end. The coefficients L are checked as integers with magnitude less than 2 million. Thus |Z|≤2048000000; every spectral product is below 1.24·10^12, with fewer than 2400 total slots, so even the sum of absolute bounds plus time terms is within 2^53. The exact verifier uses no nonintegral arithmetic.

There are eight eligible degree-five vertices in the m10 shape. The verifier identifies all rootings with the fixed one by explicit permutations. The common cycle has ten possible dihedral identifications, and the other six positions are arbitrary, giving 7200 placements. Using four actual rooted automorphisms on each side and interchanging the sides gives 301 orbits; 121 have all local cube lists nonempty. See ten4 for the equivalence argument. Each of these 121 admits the strict dual bound above. The deterministic suggest routine searches numerically for the integers L; all acceptance is by verify on the full untouched integer lists. No property of the floating search, even convergence or its projection logic, is needed for validity.

Replay ten5.js by calling verifyTenFive() with no arguments (about 160 seconds in V8); alternatively run verifyTenFive(i,12) for i=0,12,…,120 and concatenate the arrays. On the first full run the 121 exact integer margins summed to 2527774568, minimum 121688, largest suggestion step count 350. Different numerical platforms may produce different successful dual margins; every case must pass its exact test.
