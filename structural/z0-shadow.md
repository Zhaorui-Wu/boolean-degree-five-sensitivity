# All-pair-one: a universal shadow inequality and the first repair exclusions

Throughout this note the normalized representative is self-dual, all pairs true, and f is Boolean of degree at most five. **No zero-residual hypothesis** is made. Use z2.md integer Fourier notation, with z=0. Write H for the 130 zero triples, and d for its minimum number of triple deletions needed to leave a free graph (at most two triples per quartet). Set d_i=d_H(i), d_p=d_H(p) for pairs p, h_Q=h_H(Q). Then

    d_i=29−s_i,     d_p=6+t[p]/2,     t_T+q[T]=4f(T),
    v_Q=q[Q]/2=2−h_Q−f(Q).

The pair formula follows by summing the triple formula through p and using t[p]+q[p]=8. Total half-defect is 14. Write c for the contribution to this half-defect by negative quintics, each of magnitude m costing m(m+1)/2. Other costs are called residual.

## 1. Universal inequality

Define

    S=∑_p(6−d_p)²,     K=∑_Q max(0,h_Q−2),
    J=∑_Q v_Q(v_Q−1)/2,     τ=∑_{T∈H}t_T.

Then J≥K pointwise: v_Q is integral and if h_Q≥3, v_Q≤2−h_Q≤−1. The exact identity

    S+2J=364+2τ

has a direct short proof. All unindexed quartet sums in the next paragraph are over the 1001 quartets. We have ∑h=1430 and ∑v=5q/2=260, whence ∑f(Q)=312. Since ∑_p d_p=390 and ∑_p d_p²=1404+S, counting pairs of triples in quartets gives ∑h²=∑h+∑_p d_p(d_p−1)=2444+S. Also ∑hv=∑_{T∈H}q[T]=−τ: each quintic through T contributes twice to the incident quartet sum before division by two. Therefore ∑h f(Q)=2∑h−∑h²−∑hv=416−S+τ. Finally v²=2v−hv−f(Q)(1−h) gives ∑v²=624−S+2τ, as claimed.

Each positive cubic t_T costs at least t_T, so τ≤14−c. Moreover K≤2c as in z1-four.md: put μ_Q equal to the total negative magnitude through Q; each bad quartet contributes at most μ_Q/2 to K. Each unit negative S₅ has at most seven H-triples by q_{S₅}=5+f(S₅)−h(S₅)−∑_{Q⊂S₅}f(Q). Thus at most four of its quartets can be bad, since five would require at least 15 incidences while 2h(S₅)≤14. It is charged at most two. A magnitude m≥2 is charged at most 5m/2≤m(m+1). It follows that

    S+3K ≤ S+2J+2c ≤392.                                 (1)

## 2. Every repair needs at least eight deletions

For a free graph G write S(G)=∑_p(6−d_G(p))². Suppose G is a largest free subgraph of H. If d≤7 then |G|=130−d is one of 126,125,124,123 using the external ex=126. For an absent triple t let c_G(t) count the quartets through it spanning two edges of G. Every addition t in H minus G has positive price c_G(t) by maximality. Also ∑_{t∈H minus G} c_G(t)≤K by counting the contributions from each quartet as in z1-four.md.

Each addition t increments the degree of each of its three pairs once, hence it increases S by at least 2∑_{p⊂t}d_G(p)−33. Subsequent additions on the same pair have larger increments and cause no issue. Thus S+3K is bounded below by S(G) plus the sum of the d smallest

    2∑_{p⊂t} d_G(p) − 33 + 3 c_G(t)

over absent triples with strictly positive price. Across all free graphs of each of the four sizes the resulting minima are

    |G|      classes       minimum
     126         1           462
     125         5           449
     124        75           412
     123      1062           396

Each contradicts (1). Run cat z1-near.js z1-catalog123.js z0-shadow.js | node; z0-shadow.json is the output as an array of JSON rows. External class-count premises and the graph sources are as in z1-near.md, z1-three.md. The min-price proof does not use any claimed catalog below size 123. We have proved d≥8.

## 3. Fundamental cost boundary

If c≤8 the fully checked component bounds in z1-four.md apply: d is at most the sum of the component repairs, and each such repair is at most its negative half-cost. The component arguments depend only on h_Q≤2+floor(μ_Q/2), and hold for H directly without deleting any zero-pair triples. Thus c≥8. In case c=8 equality holds componentwise and globally. The equality classification gives either a single eight-cycle, a five- and a three-cycle, or two four-cycles. All negatives are unit. In each cycle of length j there is a true core triple T, with j distinct petals x in P. The negative supports T+xy are indexed by adjacent pairs of a simple cycle on P. The j quartets T+x are all bad, have v=−1, and contain precisely the three H-triples other than T. There are **no further bad quartets**: they require two distinct negatives meeting in four points, possible only at one of the listed petals of a component. The mandatory H-triples of distinct cycles are disjoint. If two cycles shared one, deleting that one and then repairing each remaining bad quartet separately would save at least one deletion, contradicting d=8.

The single eight-cycle is impossible: ∑_{Q⊃T} v_Q=q[T]=4−t_T, with eight terms −1 and at most three terms ≤2. Hence t_T≥6, beyond the defect budget.

We need one finite graph fact for the remaining possibilities. In a free 13-graph R of size ≥98, fix a pair e and a point k outside it, with e+k absent. Count points x outside e+k for which e+x is absent and among all quartets (e+x)+y the **sole** one containing two R-triples has y=k. For fixed e,k this count is at most two, and at most one if |R|≥99. The verification z0-window.js uses the checked classes in z1-d5.js. Run cat z1-d5.js z0-window.js | node, or for speed omit the last console.log line invoking coextend from z1-d5.js. For each absent triple compute its list of witnesses; if the list is exactly [k], credit each of the triple's three pairs e for which e+k is absent. The histograms of the maximum count over e,k, by number of classes, are

    |R|     max 0   max 1   max 2
     98      344      83      11
     99       32       2       0
    100        3       0       0
    101        1       0       0

As before, these use the published unrestricted Markström–Talbot counts, not an assumed blowup form.

## 4. Two cycles, all incidence patterns allowed

Consider a vertex v in a length-j core T. Write T′,P′ for the other core and petal set, of length j′=8−j. If v is in T′ also, every bad quartet contains v; H−v is free of size 101+s_v, hence s_v≤0.

Otherwise put h=1[v∈P′]. Fix any pair e of T′ and let k be the third point of T′. Repair each of the j+h bad quartets through v by deleting one of its H-triples containing v (at least two choices). Repair each remaining quartet T′+x, x∈P′ minus {v}, by deleting e+x. All these deletions are distinct: inside one cycle a common triple of two such quartets could only be its absent core, and across cycles the mandatory H-triples are disjoint. The result G is free, since all and only bad quartets have been addressed and deletions cannot create more. In R=G−v on thirteen vertices the only deleted triples of H−v are precisely those j′−h triples e+x. Consequently

    |R|=101+s_v−(j′−h)=93+s_v+j+h.

Each absent e+x has the witness k because the other two H-triples of T′+x remain in R: every other deletion in H−v uses a different petal. Any other witness y would give a bad quartet in H−v, but all such quartets are the displayed T′+x and a quartet of this family containing e+x is uniquely T′+x. Also e+k=T′ is absent. The preceding finite fact therefore applies with the **same** e,k for all restorations. If h=0, j′≥3 forces |R|≤97. If h=1, j′−1≥2 forces |R|≤98. Both yield s_v≤4−j for a nonshared core vertex.

For the possibilities below we also use s_v≤0 on a nonshared vertex of a four-cycle, and s_v≤−1 on a nonshared vertex of a five-cycle. No such nonpositivity was deduced for a nonshared vertex of the three-cycle.

* If the cores share at least two points, let p be a shared pair. The mandatory triples p+x from each cycle are distinct, so d_H(p)≥8 and t[p]≥4. This costs at least four residual units in cubics. In the 4+4 case every vertex of a four-cycle core has s≤0, consuming at least three singleton units. Likewise in the 5+3 case every five-cycle core vertex has s≤0. The total exceeds the available six.

* With a five- and a three-cycle sharing at most one core point, the five-cycle core has two or more nonshared points at s≤−1, each costing at least three. The remaining core point costs at least one. Again impossible.

* For two four-cycles sharing at most one core point, the core union has at least five and at most six points, each with singleton cost at least one. At least eight noncore points therefore require at least 24 units on summing (L) from z1-lower.md over them. Inequality (L) is local and now holds at **every** vertex: all ambient pairs are true, ordinary a_e=f(v+e) is binary. Here its zero-residual two-negative case only needs unit magnitudes. Each negative contains at most two noncore points, so the eight negatives supply at most sixteen incidences. At most one remaining residual half-unit supplies at most 15/2 further units, giving less than 24.

This excludes c=8. Thus for **every** normalized self-dual all-pair-one solution

    d≥8,     c≥9,     residual half-defect ≤5.

No assumption of a clean singleton, cubic or nonnegative quintic spectrum is made. The conclusion does not exclude c≥9.