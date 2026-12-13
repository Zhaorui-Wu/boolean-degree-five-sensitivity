# P-center 777/27: no two disjoint active triples, by parity alone

This is a short replacement for **all five** Pfirm trees, including the long 99 and 102 branches. It is also independent of the double-anchor Walsh price test. It uses the same second-triple observation, followed only by mod-2 and mod-4 arithmetic. Use it *after* all other positive-center cases have been excluded; the following order does not invoke Pfirm at any step.

## From the primary residue to a second triple

Use the normalized self-dual all-pairs-true setting and a center a. Assume its singleton is 1, cubics ordinary, marked quintics otherwise binary except one +2 and four distinct −1. Denote the four negative derivative quartets' union by N, and the doubled derivative quartet by D. Assume |N|≤7 and D⊆N; the latter follows by the private-tip lemma, structural/z1-two.md. In the selector application the four negatives have connected three-overlap graph.

First apply the positive-center all-active proofs except Pfirm, in particular the three primary placements checks of structural/AP.md in primary mode, the independent 666 check P666-validator.md, and the other applicable signatures. The remaining condition is: **every mutually active triple of uncharged neighbors of a**, if any, is the 777 atlas shape 27 of structural/AP.md. This conclusion must hold for arbitrary choice of triple, not just the initial representatives. Those proofs use only the center geometry and the same four negatives, whose overlap condition is unaffected by changing the triple.

Assume one such triple C exists. A 777/27 triple has five active rim points forming a cycle E, and five inactive exterior points W. In the centered spectrum, after deleting a, terms touching C are precisely the three negative pairs of C and the fifteen unit quartets formed by any of those pairs and one edge of E. Each rim point v lies in N. Otherwise av is uncharged, and for a rim neighbor w the av triangles wij for the three pairs ij of C give a triangle in the w-link, impossible since an active vertex in the ordinary uncharged surface has link a four- or five-cycle.

At most two points of W can then be in N. All W-pairs are active: if X is such a pair and i∈C, the known coefficients give Δ_a f(X)−Δ_a f(X+i)=1 (the marked Walsh shift changes from 12 to −4 in units of 1/16). The ternary lower bound at X+i implies Δ_a f(X)≥0, and f(X)=1 forces equality. Thus choose any three points of W outside N to get a second mutually active uncharged triple C′. By the preceding order of exclusion this too has shape 777/27. Its rim cannot use C because each cross-pair is inactive. So its cycle F and E both lie in the seven labels outside C∪C′. We impose no restriction on the intersection of the two rims.

## The parity test

For a pair e of these seven labels write b_e=−k_{a+e}∈{0,1}. The signed quintic sum through a is 37, and the negative cubic count through a is 22, by the centered incidence identities. Removing the disjoint marked lists from C and C′ leaves precisely sixteen b bits equal to 1, and on quartets of the seven labels one +2, four −1 and nine +1. Denote the thirteen odd quartets by A and the four negatives among them by R. D is outside A.

For each exterior triple t, an even number of A contains t. Indeed the quintic incidence on a+t is even by the fourth difference of 16(1−2f); no removed quartet has three exterior labels. Therefore choose the odd quartets on the first six exterior labels arbitrarily (fifteen bits). Each triple of these six determines whether its extension by the seventh belongs to A, enforcing evenness there; these tests alone suffice for enumeration. Keep only |A|=13.

For any exterior pair e put
    z_e = #{Q∈A:e⊆Q} + 3[e∈E] + 3[e∈F].
The third difference of 16(1−2f) gives
    z_e + 2[e⊆D] − 2#{Q∈R:e⊆Q} = 4 f(a+e) + b_e.
In particular the sum of the low bits of all z_e must be sixteen. The parity of #{Q∈R:e⊆Q} is then the second bit of z_e XOR [e⊆D]. This determines a necessary 21-bit vector. Enumerate the vectors from **every** four-subset of A by XOR of their pair masks; try every D outside A. No assumption on adjacency or orbit representatives of R,D remains in this test.

Run eval(source)() on twin777.js, compare twin777.json. The first cycle is fixed by relabeling to the five pair masks 3,5,10,20,24. For the second take all 21 five-subsets and all cyclic orders starting at the lowest label, first neighbor smaller than last (12 per subset). The 32768 odd-support seeds produce 1295 sets of weight thirteen. The 326340 ordered tests of such a set with a second cycle leave 4180 low-bit sums of sixteen, giving 91960 choices of D. **None** matches the required pair-parity vector. The computation uses only exact small integers, no search heuristic, price function or omitted interval. This contradicts the existence of C.