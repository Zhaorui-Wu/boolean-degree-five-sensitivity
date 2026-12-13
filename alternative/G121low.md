# d=9 and a maximum free graph of minimum degree 20,21 or 22

Work under structural/z0-122.md in the normalized pair-one branch, with H having 130 triples. Retain the same convex bounds (B), which use only the full H identities and not its repair distance. Let G⊂H be maximum free of size **121**. This check excludes minimum degrees 20,21,22. It does not cover 23 or higher. Lower values would leave over 101 triples on 13 labels, exceeding the Markström–Talbot extremum cited for structural/z1-d5.md.

## Reproduction

Take structural/z1-d5.js without the final coextend print, append bool145-alternative-G121low.js and call kSmall(20), kSmall(21), kSmall(22), or kSmall(k,begin,end) on half-open intervals of the 1,3,34 respective catalogue indices of that size. For example, from the directory with the two files:

    sed '/^console.log(JSON.stringify(coextend/d' z1-d5.js | cat - bool145-alternative-G121low.js > combined.js
    echo 'console.log(JSON.stringify(kSmall(21)));' >> combined.js
    node combined.js

The separate catalog print can be kept or discarded. Sum numerical fields over a partition of a size; absent fields mean zero. This use of the existing 13-vertex catalogue retains the external graph-count premise of structural/z1-d5.md. No 98-edge classes are used in this range.

## Calculation

As in structural/z0-122.md, delete a minimum vertex of G and take a representative base R on 13 labels with 121−k triples. Extend by all k-pair links Y preserving freeness (extend12 at n=13) and check minimum degree. Before the degree check, use the following symmetry. For any two vertices a>b of R such that swapping them is an automorphism (checked on every triple through a but not b and with equality of the degrees of a,b, so the two one-sided sets have equal size), write J_i for the neighbor mask of vertex i in Y. Retain J_a without b ≥ J_b without a. Indeed among link images pick one maximizing the bit vector of included pairs read as a binary integer with pair positions in increasing order of pair masks. The swap changes only ax and bx with x outside those two vertices. The largest changed pair is a and the largest x whose membership differs, hence this comparison. This does not assume that every remaining link is an orbit representative.

Use the original evalG and search for H of target size 130. Every missing triple selected for H must have at least one witness quartet with two G faces by maximality, and the monotone marginal arguments of structural/z0-122.md apply without change. For minimum 21 and 22 an extra performance prefilter fastBound evaluates the same S+3K lower bound as evalG, before adding singleton charges. Let p_{ij}=d_R(ij), L_{ij} the mask of labels z with ijz∈R. In G the old pair degrees are p_{ij}+1[ij∈Y], the new pair degrees are |J_i|; reject any degree over six and sum (6−degree)² for S.

* For a missing old triple ijk its G witness count is the size of the union of pairwise intersections of L_{ij},L_{ik},L_{jk}, plus one if Y induces exactly two edges on ijk. Its pair degree sum D is the old sum plus the number of induced Y edges.
* For a missing new triple consisting of the new vertex and ij, the corresponding witness mask is (J_i∩J_j)∪((J_i∪J_j)∩L_{ij}), and D=p_{ij}+|J_i|+|J_j|.

For each missing triple with witness count c>0, the increment lower bound for S+3K is 2D−33+3c, since increasing a pair degree by one increases its squared deviation by 2d−11. Bin the nonnegative shifted values 2D+3c, at most 69 after the pair cap. Reject if fewer than nine candidates, or S plus the nine cheapest increments would exceed 392. No fastBound acceptance is itself a surviving solution.

## Receipt and audit trail

    k    roots   link calls     links   canon    min   fastBound   evalG   nodes
    20       1      8376408   1153246   33681   33681       off       5       5
    21       3      8725246    723812   65971   65959        36       0       0
    22      34     17721708    678251  209302  205380       272     183  147262

There are no completed extensions. To reproduce use the final source directly. In the exploratory initial runs, twin transpositions were tested by one-sided inclusion only. Exhaustively checking the ordered pairs a>b in every root of sizes 99–101 identifies exactly one case where that test alone was insufficient: size 99 catalogue index 2 (zero-based among roots of size 99), labels a=4096,b=2048 as bit masks. The final source always requires equal degrees. I separately ran the formerly omitted k=22 slice by restricting the corrected search to that root and the links satisfying (J[4096]&~2048)<(J[2048]&~4096). It contributes 1952,1870,10 to canon,min,fastBound and zero evalG passes. The table includes this correction, leaving the earlier counters of link generation unchanged. Neither the proof nor the final checker uses the one-sided shortcut.
