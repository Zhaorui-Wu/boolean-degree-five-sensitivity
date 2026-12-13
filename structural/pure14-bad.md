# A forced low center on an actual bad quartet

Apply pure14-shared.md in either of its inventories: fourteen unit negatives, or thirteen unit negatives and one exceptional singleton. The conclusion can be sharpened:

* there is an ordinary center a (not the exceptional singleton if there is one) with δ_a≤5 and at least three uncharged neighbors;
* some quartet Q=a+T with a∈Q has h_Q≥3, hence q[Q]=2(2−h_Q−f(Q))≤−2.

Here h_Q counts false triples of f inside Q, and q[Q] is the sum of the signed quintic coefficients through it. In particular the derivative p=Δ_a f has at least two negative quartics sharing T. If exactly two of them contain T, there is no positive quartic there. None of the three labels in T can be an uncharged neighbor of a. Among the three pair activities a_{xy}=f(axy), xy⊂T, at most one is 1.

## Modification of the proof

Repeat the proof of pure14-shared.md redefining adjacency of rows to mean that they have a **bad** common four-face, i.e. their common quartet Q has h_Q≥3. Keep this definition for local as well as global components.

Any such component remains connected by four-label intersections, so the local neighbor bound δ+3t holds. Every bad quartet must be covered at least twice by negative supports, and all negative supports through it now belong to the same component. For a nonbad quartet, h≤2 already satisfies any component's μ bound, even if negative supports in other components meet at that face. Thus the component repair-cost and equality lemmas in the preceding proof apply with exactly the same caps and support connectivity. Summing independent component repairs still gives a valid upper bound. In growth, count only previously seen **bad** four-faces; every connected addition encounters at least one, every step with at least two still has all five points in earlier rows connected to it on those faces, and all charges to K are on the counted faces. Likewise the spanning-forest merger count is unchanged.

At δ=4, even one bad overlap gives the ordinary overlap required by four143. At δ=5,t=2 the equality case of the eleven-neighbor test forces the two component neighborhoods to be disjoint outside the center. In particular no extra ordinary Johnson edge can join those neighborhoods, and five43 or fiveiso7 applies as before. At δ≤5 and t≤2, δ≥4 still forces at least one bad adjacency.

Full cycles still have every petal face bad: these are the only repeated four-faces internal to a cycle, each of multiplicity two and cost at most one, so attaining the full cost requires them all. There is no outside negative coface through such a quartet. Thus the extra merger for each full cycle, concentrated-hit argument, and no-positive-complement assertion in mode 2 are unchanged. In the final modes 0 and 1, singleton rows outside the full C3s may now have ordinary four-label overlaps with other rows. Use pure14-bad.js instead of pure14-shared.js, retaining only the requirement that the rows are distinct (beside the original incidence, neighbor and degree-ten tests). The counts are again 30 and 80, both zero after the degree-ten test; receipt pure14-bad.json. The thirteen-unit singleton proof did not use these mode tests.

The only use of the external small-component inventory inputs is as specified by pure14-shared.md and pure14-triple.md. This strengthening adds no spectral or solver hypothesis. It does not assert that every low center or every adjacent row pair has a bad overlap.
