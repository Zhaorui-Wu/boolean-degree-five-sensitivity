# Adjacent uncharged m10 pairs: inactive common root also impossible

Use ten4.md and ten5.md for active common roots. Here ab, ac are again uncharged with m=n=10, and c is inactive in ab, equivalently b is inactive in ac (f(abc)=0). This last case is also impossible. Consequently **the uncharged m10 pairs form a matching** in the normalized selfdual all-pair-one model. No conclusion about other adjacent sizes follows here.

The two inactive labels of each m10 link can be exchanged. After rooting at the first one, each copy uses coordinates 0,…,9 for the active labels and 10 for the remaining inactive label. The exterior common three-local channel D is zero: there is no nonzero slot containing abc. The known odd channel of either rooted shape has values B(y)=8 d(y), independent of bit 10; d is the usual Euler residual of the m10 link. For a placement p taking first-side labels to second-side labels the known channels are B(y), C(y)=B(p y), D=0.

If p fixed label 10, setting y to that unit would give B=C=8. The derivative Δ_a f there, as a function of the local bits b,c, has the form (X+χ_b B+χ_c C)/16. At b=c=0 it is zero since the exterior unit and its pair with a are true. At b=c=1 it would then be −2, impossible. Thus p(10), p^{-1}(10) must both be active.

The checker expands sixteen permutations preserving B, and verifies B-invariance literally for all 2048 inputs. The orbits of active vertices 0,1 cover all ten vertices. Using independent automorphisms on both links we may therefore normalize p(10)=i and p^{-1}(10)=j with i,j∈{0,1}; exchanging b,c gives i≤j. The remaining nine labels can be matched in any of 9! ways. For each mapping, since Δ_a f takes values in [−1,1], its four local choices require |B(y)|+|C(y)|≤16 for every y. At any mask q on the ten active labels with B(q)=−16 the other channel must be zero both there and after flipping inactive bit 10. Check this necessary condition on each side: the second images differ by bit i under p, or by bit j under p^{-1}. The stabilizers of i,j act on the left and right, and inversion is allowed if i=j. Deduplicating by these actual relabelings gives counts

    (i,j)  stabilizer sizes   raw       passing    orbits
    (0,0)      8,8            362880    512        7
    (0,1)      8,2            362880    960       60
    (1,1)      2,2            362880   1568      224.

For each of the resulting 291 placements, apply the exact all-channel Parseval bound of ten5. Here q₀=36−16−16=4 and t₀=−20+8+8=−4, so c₀ is 8 instead of 14. The full verifier otherwise uses the same denominator and independent minima as ten5, with the known channels B,C,0. None of the floating-point iterations are relied upon for correctness; they propose integer certificate arrays, which must pass the exact inequality on the unaltered lists.

Run ten0.js as verifyTenInactive() once or in batches verifyTenInactive(i,50), i=0,50,100,150,200,250. The six batches took 227 s in V8 and yielded 291 strictly positive integer margins, minimum 832424 and sum 9279692896. The largest suggestion step count was 65. Any different numerical suggestion must independently pass the exact test.
