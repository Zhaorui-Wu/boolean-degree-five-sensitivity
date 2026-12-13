# Two clean core pairs at a full C3: compatibility of three second differences

Take a full actual C3 as in fullpp.md, in the normalized all-pair-one setting with pair bound six. Use T={i,j,k}, petals P and the eight remaining exterior labels. Suppose ij and ik are **clean**, meaning all t through each pair are ordinary and all q through it are binary apart from the three unit cycle negatives. This result puts no condition on coefficients containing fewer than two labels of T.

1. The third pair jk cannot have exactly one additional negative unit and otherwise ordinary t and q.
2. If the only additional departures at jk are at most four cost-one cubics, then the following two possibilities alone survive the necessary tests below. Here the labels listed are the third labels of the cubics containing jk.
   * Two exterior labels, both t=−2.
   * All three petals with one t=−2 and two t=1, plus one exterior t=−2.

These are not asserted feasible. No assumption regarding other nonordinary coefficients away from core pairs is needed.

## Pair catalogs

Use the pair-link census in pairCore.md. Generate the jk link with k's counterpart (the missing member i of the core) first, then three petals, then exterior labels. The additional negative must avoid i by cleanness and can have zero or one petal by actual components. For the cubic-only case the extra cubics avoid i and are specified by the counts on petals and exterior labels and their two sign counts. All permutations within each group are equivalent before fixing the other two links, so use initial segments. Every marked exterior is active: with no incident negative its graph is simple even, forbidding a negative or a two-edge count. The pairAux routine differs from pairCore.js only by enforcing multiple specified degree shifts in bb. As in that proof it generates all admissible links, possibly with repetitions.

For each clean pair the same enumeration at key 3 0 of pairCore.js has **one** link (with all exterior labels active). For clarity the following is the complete template, also directly read from its unique triangle list. The shared exterior graph of positive q through T is a triangle on B, a four-cycle on W, and one isolated point o. Besides the three negative triangles, the clean link contains:
* its third core label together with any of the seven edges of this graph;
* o with any edge of the four-cycle;
* for a bijection \(b:P\to B\), the triangles \((P-x)+b(x)\) and \(x+(B-b(x))\) for each \(x\in P\).

For instance, with third core label 0, petals 1,2,3 and triangle 4,5,6, the last six are 124,135,145,236,246,356 (here b maps 1,2,3 to 6,5,4). The four-cycle has edges 78,79,8:10,9:10 and o=11. Thus after fixing the jk link the other two clean links can be filled by independently trying the six bijections. cleanTemplates checks existence of the required shared exterior graph; it also requires \(f(jko)=0\), since \(q[T+o]=0\), T is true and both clean pairs are active at o, so the quartet must have at least one H-triple.

## The cube check

For each subset S of the eleven noncore labels, define
\[
 A_{ij}(S)=f(S+ij)-f(S+i)-f(S+j)+f(S),\qquad C(S)=\Delta_i\Delta_j\Delta_k f(S).
\]
All-pair-one Möbius coefficients give
\[
 A_{ij}(S)=-1+\sum_{x\in S}f(ijx)-\tfrac12\sum_{xy\subset S}q[ijxy]+\sum_{xyz\subset S}q_{ijxyz},
 \qquad C(S)=1-\tfrac12\sum_{x\in S}q[T+x]+\sum_{xy\subset S}q_{T+xy}.
\]
The pair and triple sums are over subsets of the indicated sizes, not ordered tuples. cubePair builds these arrays from each signed triangle list by the subset transform. Compare the three expressions for C. For adjacent second differences A and B, the four values of the first difference at their common label have offsets \(0,A,B,A+B+C\). Thus \(|A|,|B|,|A-B|,|A+B+C|\le2\), tested selectively as an early filter.

The three second differences and one third difference must occur on the **same Boolean three-cube** at every S. cubeAllow loops through all 256 binary lists and computes their ordinary difference arrays; the index is the three second differences shifted by two in radix eight, then the third difference shifted by four at multiplier 512. The 4608 entries accommodate all third differences −4 through 4. A candidate must hit this table on every subset S. No further consistency across S is demanded.

Run eval(source)() or require('./cleanCube.js')(), comparing cleanCube.json. The keys −1:0:h use h petals in the extra negative. In a cubic key bbABCD, A,B are the numbers of petal and exterior marks, C,D the respective numbers with t=−2. Counters are jk links, links with the required common graph and isolated label, first clean choices passing the early test against jk, second choices passing it against the first, and simultaneous cubes. The nonempty final keys and the two one-negative keys are:

|key|jk|graph|one|two|cube|
|---|---:|---:|---:|---:|---:|
|−1:0:0|4487|83|462|924|0|
|−1:0:1|184|4|24|48|0|
|bb0202|158|8|48|96|96|
|bb3111|24|6|36|72|72|

## Additional simple doubled-positive rule

For use in overlays independently of the cube test, suppose the extra departures through a core pair of a full C3 consist solely of doubled positives (any number). The number of incidences of these doubles with the three petals must be **zero or three**. Each double can hit at most one petal since meeting a negative in four labels is forbidden. For a fixed petal x the completion graph at the pair plus x has two negative edges from the third core point to the two other petals, with total positive weight two or three. If a double occurs, an ordinary edge between the other two petals must close parity. This ordinary positive on the pair plus all petals likewise closes parity at both other petals. The remaining weight at each petal is one or two and must be even in graph degree everywhere, hence consists of one double. This establishes the rule without requiring any other pair to be clean.
