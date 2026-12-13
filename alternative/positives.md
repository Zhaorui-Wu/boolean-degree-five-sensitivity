# Local zero-negative guards with doubled or tripled positives

Assume the homogeneous pair-one normalized hypotheses of the incidence note, or just the local derivative conditions stated below. Let v be the fixed vertex. In its derivative write a_i,j=f(v+i+j), b_i,j=−k_{v+i+j}, q_D=k_{v+D} for 4-sets D among the other 13 labels. Assume q≥0 (that is, δ_v=0). The a are binary, b binary except as stated. Use the local identities

    Σ_{D⊃ij}q_D=4a_ij+b_ij,   Σ_{D∋i}q_D=2L_i−4,   L_i=Σ_{j≠i}a_ij,
    Σ_{D⊃t}q_D is even for triples t.

These follow as in the other local derivative proofs. We use the private-tip lemma of the structural z1-two note: if a doubled quartet D is the only nonordinary cubic/quintic contribution through an individual derivative label x (i.e. through the original pair vx), this is impossible. Singletons are irrelevant. Here a local cubic departure is an exceptional b, whose support on the derivative labels is a pair.

**Result.** Each of the following incident patterns is impossible with δ_v=0, independently of the singleton coefficient:

1. One to four distinct positive doubled quartets; otherwise all q and b ordinary.
2. Two positive doubled quartets plus a single exceptional b∈{−1,2}; otherwise ordinary.
3. One positive tripled quartet and at most one additional incident residual half-unit (a doubled quartet, exceptional b or singleton); otherwise ordinary.

## Basic cycle-link observation

First take only doubled positives. For a derivative label x consider the ordinary triangle system L(x) from q=1 quartets through x, with x deleted (discard the doubled quartets). For any y, if s_xy is the number of doubles containing x,y, the link at y has 4a_xy+b_xy−2s_xy edges. It is even and simple. Here s_xy≤2. When s_xy=0 the link is empty or a 4/5-cycle, when s_xy=1 it must be a 3-cycle, and when s_xy=2 it is empty. Thus **no unit quartet contains any pair occurring in two doubles**.

Discard vertices with empty link. Every remaining edge is in two triangles and every link a cycle. Adjacent degree-three vertices force an isolated tetrahedron boundary: their two common neighbors are the other vertices of that tetrahedron, all its faces are forced by the two link triangles, and the links of the two neighbors cannot extend the resulting cycles. Therefore after removing all such components the degree-three vertices form an independent set. Each other vertex can have at most two degree-three neighbors, the independence bound on a 4/5-cycle.

For later use a connected component with V vertices, E edges, F triangles has χ=V−F/2≤2. Indeed over the field with two elements the triangle boundaries span dimension F−1, since the only nonempty collection with zero boundary is the entire component. This follows by propagating across edges; connectivity of the edge-adjacency graph of triangles follows from connected vertex links. These boundaries belong to the cycle space of dimension E−V+1, proving the bound. Also 6χ=Σ(6−degree), so with maximum degree five each component has χ=1 or 2, and a χ=1 component has at least six vertices by E=3(V−1)≤V(V−1)/2.

Suppose x occurs in s doubled quartets, and t other labels y have s_xy=2. Then n₃=3s−2t labels have s_xy=1 and thus degree three. Let m be the number of other active labels of degree four or five in L(x). One has L_x=n₃+t+m, V=n₃+m, F=2L_x−4−2s and

    n₅=3s+2m−12,       χ=2+s−t.

Indeed the first identity follows by summing the triangle valences. Three useful consequences:

* s=3 is impossible. Here 2≤m≤3 and n₃ is odd. After removing isolated tetrahedra a positive odd number k of degree-three vertices remains. If k≥3 then 3k≤2m is impossible; if k=1 the remaining complex has at most four vertices, impossible with vertices of degree at least four.
* s=2,t=0 forces a tetrahedron among the six degree-three vertices, since m≤6 and without one 18≤2m.
* s=2,t=1 forces a tetrahedron on the four degree-three vertices. Here V=4+m≤10 and χ=3. Three sphere-type components would need at least twelve vertices. Thus one χ=2 component and one χ=1 are necessary, using at least four and six vertices, respectively. Equality forces a tetrahedron and the other component all degree five.

## Two, three or four doubled quartets only

Every used derivative label must belong to at least two doubled quartets by the private-tip lemma. One or two distinct doubled quartets cannot meet this condition. With three doubles, s=3 has been excluded, so every used label belongs to exactly two. Each of the three pairs of supports shares two labels by the row sums four. At any such label x we have s=2,t=1, forcing a tetrahedron on its four degree-three neighbors. These four labels consist of the two other shared pairs, and the resulting unit quartets contain a pair occurring in two doubles, impossible.

For four doubles, number the doubled supports 1,…,4. Every used label occurs twice or four times and there is at most one central label occurring four times, since no pair lies in three doubles. Let p_ij be the count of labels occurring exactly in doubled supports i and j. The row sums are all four without a center, three with one. Subtracting row sums proves that opposite p values agree; write p,q,r for the three values. Each p_ij plus the center indicator is ≤3 by distinctness.

Without a center the possibilities up to order are (3,1,0),(2,2,0),(2,1,1).

* In (3,1,0) a label x in a multiplicity-one pair has s=2,t=0. The six degree-three neighbors are two groups of three, each group sharing the same two doubled supports. Every choice of four contains two from the same group, forbidden in the forced tetrahedron.
* In (2,2,0) any used label has s=2,t=1. Again the four vertices of the forced tetrahedron include a pair occurring in two doubles.
* In (2,1,1) assume p_12=p_34=2. At either of the two labels occurring in supports 1,2 we have s=2,t=1. Each forces a tetrahedron on the same four singleton groups 13,14,23,24. The pair consisting of the 13 and 14 labels has four distinct unit quartets, two from each tetrahedron, as well as doubled support 1. Their sum exceeds 5.

With a center the possibilities are (2,1,0) and (1,1,1). In (2,1,0), a label in a multiplicity-one group has s=2,t=1 and the four tetrahedron vertices include a forbidden multiplicity-two group. In (1,1,1) label noncentral vertices by their support pairs ij. Each of them has s=2,t=1, forcing a tetrahedron on the four labels sharing exactly one of its two indices. At 12 this forces the unit quartet {12,13,14,24}. At 13 the tetrahedron is on {12,14,23,34}; the displayed unit would attach an outside vertex 24 to that isolated component. This is impossible.

## Two doubles and one exceptional b

The labels in the symmetric difference of the two doubled supports must all belong to the exceptional pair by the private-tip lemma. Thus the supports have three common labels C and two respective exclusive labels a,b, with ab the exceptional pair.

At any common x the ordinary triangle system above still has only ordinary b entries. The vertices a,b are its only degree-three vertices, so they cannot be adjacent in that system. Hence **no unit quartet contains a,b and a common x**.

Now look at L(a). The three common labels are degree-three vertices. They are independent, because every pair among them is already covered twice, and none is adjacent to b by the preceding paragraph. The b-link is even simple, of size 3 or 6 (the alternatives −1 and 2 are impossible). Its nonisolated vertices have degree two there since every other nonempty vertex link in L(a) is a cycle. Thus it is one 3-cycle, one 6-cycle or two disjoint triangles. There are m≤8 other active vertices of degree 4/5. Here L_a=4+m, V=4+m, F=2m+2, χ=3.

If b has degree three, there are four independent vertices of degree three. Now n₅=2m−6, so V≤10, and the χ=3 argument above forces a tetrahedron, impossible. If b has a single 6-cycle link, χ=3 forces a second component. The b-component needs at least six ordinary neighbors, and any other component needs at least three ordinary vertices since the common vertices are independent. This contradicts m≤8.

If the link splits into two triangles, split b into two degree-three vertices, assigning the separate stars to them. All other links remain cycles, χ increases to four, and there are five independent degree-three vertices. In each component we have 3n₃≤2(n₄+n₅) by link independence and 3n₃+2n₄+n₅=6χ. Hence 9n₃≤12χ, and integrality for χ=1 or 2 implies n₃≤χ. Summing contradicts the five degree-three vertices.

## A tripled positive and at most one more incident half-unit

Choose an x of the tripled support not involved in the other exceptional b or doubled support (a distinct quartet cannot cover it). Remove x; the resulting triangle system has the tripled face abc. At each of a,b,c, the ordinary part of its link has one or two edges. Its odd-degree vertices are precisely the other two members of abc, so a single edge would be the tripled edge repeated and is impossible. Two edges must form a path between those vertices through an exterior label. For each pair among a,b,c there is exactly one unit triangle containing the pair, so the three paths use the same exterior label. Its link contains the triangle on a,b,c, impossible in an ordinary empty or 4/5-cycle link. This proves the last assertion.
