# Forced center carrying adjacent negative supports

This strengthens pure14-triple.md, with its definitions and proof conventions. Additional inputs are d≥9 from near26.md (both loss arms) and the nine-row repair-cost exclusion in literature/unit10/d9pieces.md + literature/unit11/nineSmall.md. The latter excludes a single unit component of nine rows with its own repair cost ≥9; it uses h(A)≤7 for each unit, the pair cap six, and the quartet μ bound. All hold componentwise because no quartet covered by one component is covered by a different one. This is a computer-assisted argument under those named inputs.

## The theorem

In the fourteen-unit case there exists a label a with δ_a≤5, at least three uncharged neighbors, **and two negative five-sets through a intersecting in four labels**. The identical conclusion holds for thirteen negative units with one exceptional singleton and no other departure, with a further required to be different from that singleton label.

## Proof in the fourteen-unit case

Suppose there is no such label. At δ=4 any incident adjacent rows force at least three uncharged neighbors by four143, so t=4. At δ=5 and t≤2 some pair of incident rows is adjacent, hence the earlier eleven-neighbor lower bound applies. But t=1 cannot reach eleven neighbors; t=2 must attain equality in the local component bound, excluded by five43 or fiveiso7. Thus the same estimate t≥8−δ holds outside the exceptional δ=6,t=1 points of pure14-triple.md. The incidence estimates there give e≤8 and if e=8 at least five exceptional points (4e+j≤28+b and K≥9). At least one such point has all its six incident rows in a single component U, say of size M≥6. All exceptional points must be in this same component since two such would consume e≥10.

In any size at most eight the component repair cost is at most its size, and equality requires a full cycle. Size nine cannot attain nine by the new input, and contributes eight or less. Hence d≤e+c, where c counts full cycles, and every full cycle uses at least two nonanchor rows. For e=8 there must be a full component. M=9 is impossible by that same bound. M=8 is impossible: not a full cycle since an exceptional point of local degree six could occur internally only two or eight times, and the remaining one nonanchor cannot make a full cycle. M=6,7 are impossible by the unchanged incidence argument in pure14-triple.md (five points each present six times). For e=7, we need at least two full cycles. Their extra merger contributions force b≥2, so again M≥6. Necessarily M=6 with a full six-cycle plus a full three-cycle. This would allow six optimal hits through one core point, contradicting minimum degree ≥23 for d=9 (G121low, since the initial degree is at most 28).

Thus e≤6. As d≥9, e=6 with three full C3 components and five isolated rows. The same proof that t≥3 applies: at t≤2 and δ≤5 an adjacency must exist, since δ≥4, so the eleven-neighbor test still applies. Two overlapping core roles would give six possible optimal deletions, impossible. Apply the three modes in pure14-triple.md. In mode 2 the degree-ten test needs no neighbor condition. In mode 0 every point is on a C3 block and therefore has two adjacent incident rows. In mode 1 the only new exemption from eleven neighbors is the point 13 lying in four isolated rows; the original computation already exempted the δ=6 point 2. Re-run with this extra exemption via pure14-shared.js. The resulting counts are still respectively 30 and 80, both zero after the disjoint-pair test (pure14-shared.json). This proves the strengthened statement.

## Proof in the singleton-residual thirteen-unit case

For the singleton-only label \(z\) with \(s_z=0\) or 3, the [singleton lemma](../literature/singleton/singleton.md) excludes zero and one negative. At two unit negatives the ambient intersections 1, 2, 3, 4 use, respectively, [dual0c](../literature/pairdual/dual0c.md), [dual1c](../literature/pairdual/dual1c.md), [the enlarged intersection-three check](../spectral/overlap3derivUnitsWide.md) and [dual3c](../literature/pairdual/dual3c.md). These are local at z: incident cubic bits and all remaining incident quartics are binary. They also apply at an S-only label in [pure12-S](pure12-S.md).

At all but the exceptional singleton label z the local derivative has ordinary singleton, cubic and positive quintic coefficients. In particular δ≥4 at these ordinary labels. Under the contrary hypothesis the preceding argument gives m_v≤2δ_v−8+b_v there, where b_v is 1 only for δ_v=6,t_v=1 and b is its sum. At z, δ_z≥3 by the local δ≤2 exclusions for a sole exceptional singleton, so m_z≤δ_z−1. Summing over all points using ∑δ_v=65 gives

    4e ≤ ∑m_v ≤ 25−δ_z+b ≤ 22+b,
    5b ≤ ∑_{v≠z}m_v ≤ 26−2δ_z+b ≤ 20+b.

Thus b≤5 and e≤6. The d≥9 component bound requires e=6 with three full C3 cycles, so b=0: no point can have six incident rows connected within any such component or any of the four other singleton components. But the three full components require ∑m_v≥4e+3=27>22. Contradiction. This part uses neither the nine-row input nor either finite mode test.
