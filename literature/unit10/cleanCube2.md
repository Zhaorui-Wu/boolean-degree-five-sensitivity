# Full C3 with sole −2 through its one dirty core pair

Assume the same clean-pair and full C3 hypotheses as cleanCube.md, except that the only auxiliary through the remaining pair jk is now a quintic of coefficient −2, with support jk∪X. Here X is disjoint from the core, by cleanness, and can meet at most one petal by separation of actual components. No assumptions apply to departures involving fewer than two core labels. In the exterior graph through the core forced by a clean pair, write W for the four-cycle.

* If X misses all petals, then X consists of three vertices of W.
* If X meets one petal, its remaining two vertices form an edge of W.

Use cleanCube2.js, eval(source)() or require('./cleanCube2.js')(), comparing cleanCube2.json. The procedure is cleanCube.md with these changes. The −2 support is omitted from the simple even triangle family and forbidden as an ordinary face. The excess of size over signed sum is two, with the same two-unit excess at each vertex of X. Thus the target size and degrees are unchanged from a sole −1, except that the auxiliary triangle is not seeded. Again the mark cannot touch the third core label so no cap correction is needed at core edges. Every active/inactive split on marked exterior labels is included, using the initial segment as inactive by symmetry; unmarked exteriors are treated as usual. The cube check restores −2 as the coefficient of X. A clean graph is required to have seven exterior edges with seven degree-two vertices and a triangle, hence is a triangle and a square plus the isolated o. For every simultaneous cube candidate the checker considers Y, the edges of this graph incident to X. In the no-petal case exactly two edges lie in X and their incidence graph including all edges of Y uses exactly one point outside X. Therefore X is three vertices of the square (two edges on three vertices must be a path here, as a triangle would have three edges). In the one-petal case three edges are in Y, using exactly two vertices outside X, which says the marked exterior pair is adjacent in the square, not in the triangle.

Counters as in cleanCube.md; repeated completions are counted with multiplicity:

|petals|jk|graph|one|two|cube|
|---:|---:|---:|---:|---:|---:|
|0|56,918|1,234|6,996|13,992|1,920|
|1|2,080|128|732|1,464|48|

The tests assert the displayed incidence conditions directly and throw on a violation. No sufficiency claim is made.
