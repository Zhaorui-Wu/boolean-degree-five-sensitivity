# Local all-active 666 at a doubled-positive center: direct two-unit off-center transfer

This is an alternate check for the restricted off-center budgets below. It is not the unrestricted outer-price proof. Assume the normalized self-dual all-pairs-true Fourier notation. At center a all singleton/cubic coefficients are ordinary (1 or 2 and 0 or −1), and among its quintics there is exactly one +2 and all others lie in [−1,1]. Take three mutually active uncharged marks C, each of link size six. No bound on the number of incident −1 entries is used.

For masks not containing a assume total distance of the coefficients from the boxes [1,2] at singletons, [−1,0] at triples and [−1,1] at quintics is ≤2. In particular this applies to every all-unit inventory with at least eleven negative supports and one positive double at the chosen center: each unit negative lies inside its box. The total departure budget 14 pays at least eleven units for these negatives and one for the chosen positive double. Remaining cost dominates distance outside the boxes by the triangular charges. This includes arbitrary signs and intersections of any two off-center cost-one departures.

## Geometry and fixed values

Each uncharged six-vertex link is the octahedron: on its three opposite pairs the eight triangles are the transversals. Through a and one marked vertex all cubics vanish; the only nonzero quintics are +1 at these triangles. In a given link the two other marks are active vertices. They are opposite iff no triangle contains them both, otherwise they are adjacent and two triangles contain both. The common coefficient supports at a together with all three marks determine the same choice in each link.

* In the adjacent (linked) case the two completing labels X form an opposite pair in each link. Each mark j has a common opposite e_j in the two links containing it as a vertex: compare the four-cycle of their common triangles restricted to the other mark. Its vertices are X, j, e_j. The three e_j are distinct since two of them occur together in the third link. Thus precisely fourteen nonzero quintics meeting a and C are a plus a transversal of the pairs (j,e_j) for j in C and the pair X, meeting C. Five labels W remain.
* In the opposite case each common four-cycle fixes the same four unmarked vertices U with the same opposite matching. Precisely twelve such quintics are a plus two marks plus a transversal of the two pairs on U. There are six leftover labels W.

For p=Δ_a f, any mark i and any Z⊆W of size one or two, p(Z)−p(i+Z)=1. Indeed this difference is one eighth the sum of the eight triangle characters, all equal to one. Since p(Z)≤0 by low normalization and p(i+Z)≥−1, this gives p(Z)=0 and p(i+Z)=−1. The same difference with one further mark already present is zero, because the opposite pair of that mark is hit once, giving cancellation. This applies also with two further marks present in the linked case. Thus f(a+Z)=1, f(S+Z)=1 for nonempty S⊆C of size ≤2, and also for S=C in the linked case. The opposite bound uses only |S|+|Z|=3 of these extra values.

## Direct integer check

P666-transfer.js (UTF-16 FNV-1a 89adf281), eval(source)() or require('./P666-transfer.js')(), expected P666-transfer.json. It embeds the two weight dictionaries of the linked666 and opposite666 proofs and computes all character coefficients directly on the full 16384 masks, not assuming f invariant. The bit for a is 1 and C uses 2,4,8. In the linked labeling, their respective opposites use 16,32,64, X uses 128,256. The weight keys count a,C,E,W,X and complete mark–opposite pairs. In the opposite labeling U uses pairs (16,32),(64,128); keys count a,C,U,W. Linked keys are weights per mask. Opposite keys are weights of orbit averages, so multiply by 90 divided by the actual key multiplicity, an integer for every listed key.

Let μ be the resulting integer weight vector and L its unnormalized Walsh transform. Bound 32Σ μ f from above using only the fixed values just proved, low normalization and 0≤f≤1. From below use
    32Σ μ f = 16Σ μ − Σ_M L_M k_M.
Freeze all slots meeting both a and C as above. For each other slot choose the unfavorable endpoint of the box. The center's one doubled positive costs at most the maximum positive L on eligible a-quintics. The outside distance costs at most twice the maximum absolute off-center L. The code bounds Σ|μ|·10000 below 2^53, more than enough for all partial sums (under 2400 masks of degrees 1,3,5) and also checks exact integers.

    case       upper       box lower      +2 loss     max exterior |L| by size          final gap
    linked     77830528    79266510          24       394858,76290,23264              646242
    opposite   −2738880    −2358720           0        95040,95040,21120              190080

The latter gap is 66 after dividing by 32·90. Both gaps are strictly positive. No dual optimizer, local mask search, or off-center distribution beyond the stated boxes and distance is needed.