# A full three-cycle needs more than one residual hit at an otherwise isolated core label

Work throughout in the normalized all-pair-one setting. Use the full three-petal hypothesis of structural/z1-petal3.md: T={i,j,k} is a true triple, P has three petals disjoint from T, all three quintics T plus a petal pair have coefficient −1, and the quartets T+x (\(x\in P\)) are bad with the three H-triples other than T. Suppose i is in **no further negative support**. Then
\[
 r_3(i)+r_5(i)\ge 2,
\]
where the residuals are half-costs of exceptional cubics and positive quintics. The singleton at i is not restricted. Nonincident departures are irrelevant.

## One doubled positive

If the only nonsingleton residual through i is a positive double D, the private-tip lemma forces every label of D other than i into one of the negative supports through i. Otherwise the pair formed with i would see D as its only exceptional cubic/quintic. Thus D is inside \(T\cup P\). It cannot contain T because it would coincide with a negative, so it consists of i, one of j,k (say j), and P. A quartet Q made from i,j and two petals has at least two H-triples, so \(q[Q]=2(2-h(Q)-f(Q))\le0\). But Q is in just one negative of weight −1 and the double, so \(q[Q]\ge1\), a contradiction.

## No hit or one exceptional cubic

When both pairs ij and ik are clean in the sense of structural/z1-petal3.md, their forced common octahedral equator gives a contradiction if i has no further exceptional hit, or if its sole extra hit is a cubic missing both j and k: that cubic cannot cover all edges of the equator. The case \(t_T\in\{-2,1\}\) with no other departure is excluded there under “A cubic exception only at the core does not work.”

It remains that the sole cubic is \(t_{ijw}\in\{-2,1\}\), \(w\notin T\), exchanging j,k if needed. The clean pair ik forces the positive graph of q through T to consist of a triangle, a four-cycle and one isolated point o on the eight exterior labels outside \(T\cup P\), with no positive edge meeting a petal.

Consider the signed triangle link of ij. Its negative triangles are k plus the three petal pairs. Its positive triangles containing k are known, seven in number. Let M count the labels u outside \(T\cup P\) with \(f(iju)=1\). An exterior u has no negative in its link. Thus its triangle count is \(4f(iju)-t_{iju}\), the edge count of an even simple graph. For ordinary u this is zero or 4 or 5, and at w it is \(4-t_{ijw}\) (−1 and 2 cannot occur). All seven exterior vertices adjacent to k in the known triangles must therefore be active, and \(M=7\) or 8. The signed triangle count is \(8-t[ij]\), and summing the signed vertex counts gives
\[
 3(8-t[ij])=4(M+1)-t[ij].
\]
Hence the number of positive triangles is \(2M+1\), leaving exactly eight or ten more to choose after the seven at k. At a petal x the number of positive triangles is \(2-t_{ijx}\), since \(f(ijx)=0\) and there are two negatives there.

Every ordinary petal has the positive path described in z1-petal3.md: deleting the two incident negatives gives an odd pair at the other petals and only two or three edges remaining, disallowing any cycle. The path cannot have length one and no triangle can consist of all three petals. Every petal pair has exactly one incident positive triangle, because at least one endpoint is an ordinary petal. A pair using an ordinary exterior label has positive incidence zero or two by the simple-cycle property. Every pair not involving k is of these kinds, or is an ordinary petal and the exceptional exterior w, in which case its incidence is again zero or two by the petal path. These arguments do not impose degree two on the link of a lone exceptional exterior point without considering its partner.

## Exact finite check

Use c3one.js standalone via eval(source)() or
~~~sh
node -e "console.log(JSON.stringify(require('./c3one.js')()))"
~~~
Compare to c3one.json. Labels 0..2 are petals, 3..5 the triangle neighbors of k, 6..9 the four-cycle neighbors, and 10 the isolated exterior o. The mark w has four possible orbits, represented by 0,3,6,10. The code omits k and seeds the degrees of its neighbors. The three petal pairs and seven cycle edges require exactly one new incident face; all other pairs require zero or two. Track vertex degree domains as above and choose exactly eight or ten faces, verifying the tie to M at completion. Pick any presently odd edge and try every possible third vertex subject to upper bounds and simplicity. If no odd edge remains, allow every further legal face; disconnected restarts are included. Each additional face supplies three degrees and can close at most three odd edges, justifying the pruning. The ledger fields are visits, terminal candidates passing parity and interval tests, candidates meeting exact degree domains and M, and restarts.

The **controls** array is enough. Its first row is an ordinary clean calibration with six completions. The remaining eight rows test all exceptional placements **without** any equator-overlap cut, with no successful degree assignment:
 
|w|t|visits|parity/interval|exact|restarts|
|---|---:|---:|---:|---:|---:|
|0|-2|27923|8|0|22|
|0|1|18|0|0|0|
|3|-2|9719|8|0|33|
|3|1|5350|0|0|4|
|6|-2|8781|0|0|22|
|6|1|5584|6|0|8|
|10|-2|4863|0|0|8|
|10|1|7470|0|0|16|

The remaining array is a redundant stricter version, forbidding each face o plus an equator edge by the same two-pair triangle obstruction as in structural/z1-petal3.md. Its extra exclusions are not required. In particular the third type of sole residual is impossible, completing the result.
