# Two light pairs: the unit-link census and the degree-five continuation

Use the [guarded light-pair lemma](../computational/one211-triangle-light.md) at both \(ob\) and \(oc\), with \(r>0\) additional negatives through the whole core \(obc\), all units. First we enumerate the possible links on these two sides without limiting any other negatives avoiding both sides. The joint shift screen **does not exclude all these pairs**. We prove the following narrower conclusion needed in [the twelve-unit selector](pure12-common.md):

* At an ordinary center \(o\) with exactly five negative quartets, \(r=1\) is impossible. Here exactly one remaining unit negative avoids both \(b,c\).
* At the same incidence, \(r=2\) already gives selector O: the union of the five negative quartets contains at most \(2+3+4=9\) labels, so at least four partners are uncharged, and the three petal rows supply three adjacent pairs. No exclusion by a two-link shift test is needed.

## Single links

By the light-pair lemma \(L_b=L_c=9,\ \beta_{bc}=0\); seven O-labels have signed G-degree two and one z has degree zero. The link through either marked pair, say ob, comprises the prescribed G through c and ten positive triangles W on \(P+O\), with the proved coloring and switch rule. Every ordinary label has W-degree two or three; z has degree four or five. The boundary of W on O equals precisely the nonzero edges of G on O, since all these signs are units.

As in the one-extra proof, a monochromatic link uses z, and two colors are impossible. In the three-color case each ordinary color uses three incident triangles, a path in its link with endpoints the other two colors. Hence it has exactly those two neighbors in G; they both have positive sign since its signed degree is two. If all three colors were ordinary, then the remaining W-triangles would be z plus a square as in the one-extra proof. The G restriction outside the three colors would have four edges and weight four, excluding any additional negatives. Thus for \(r>0\) the colors include z.

Consequently there are just two types to test. In both cases fix bit 0 for z among the eight low bits representing O.

* One color: add the three prescribed triangles on z and a pair of petals. The remaining family consists of seven triangles on O. Its degree at z is one or two and at the seven other positions two or three. Summing degrees gives the two possible sorted degree sequences (with z first) used in the code.
* Three colors: fix bits 1 and 2 for the other two colors. The three colored petal pairs and three switches already exhaust the two ordinary colors' degrees, so the four remaining triangles use just z and the five noncolors. The degrees here are one or two at z, two or three elsewhere. Their boundary on these six labels, together with the triangle on the three colors, gives exactly the nonzero edges of G in O.

## Coverage of the enumeration

Run node pure14-triangle-anyunit.js and compare pure14-triangle-anyunit.json. In triFamilies enumerate all triangle sets for each prescribed degree list: take triples in increasing lexicographic order, completing one least vertex i before advancing to the next. When i is finished, the largest unmet demand cannot exceed one third of the remaining degree sum. The four fixed degree lists have 43,425, 75,185, 36 and 75 labeled families. We may assume these orders of the equal and unequal degrees among freely permutable labels, since in each case z and the two other colors if present are distinguished. In orbit, skip only families already seen by a permutation fixing z and preserving these remaining-family degrees. In the three-color case the other two colors have remaining degree zero and may be swapped. The 118,721 families give 506 orbits.

For each family let B be its required nonzero G-edge set on O. Use only \(|B|>7\), corresponding to \(r>0\). The negative edges must form a subset of B of degree \(\deg_B(i)/2-[i\ne z]\) at label i. Enumerate all such assignments by taking the remaining demand at i among its higher-index neighbors with positive demand. The degree equality is asserted when complete. This gives 6,508 choices of family and sign assignment.

In graph, fix z and order the remaining labels by negative degree, trying every bijection to the sorted order. Keep the minimum signed G key, **and all bijections attaining it**. Labels in a tie are not arbitrarily frozen: perms(order,tags,...) maps the old label k to a new label j precisely when the sorted degree at j equals its old degree at k. For each such bijection store the relabeled W including all its petal triangles. The petal labels are bits 8,9,10; use all six assignments of distinct colors to the three petal pairs when required. It follows that two genuine links on a common G, which may initially have been labeled differently in their single-link searches, are retained simultaneously: a single common permutation putting their G into the minimal form composes with each single-link relabeling to give one of its retained maps. Deduplicate identical W's.

## Final test

For \(A\subseteq P+O\), write \(G[A]\) for the signed sum on A (including the negative triangle on P), and \(W_2[A]\) for the number of W triangles meeting A in at least two labels. Then
\[
 F_b(A)=-1+|A\cap O|-\tfrac12(G[A]+W_{b,2}[A]),\qquad
 D(A)=1+|A\cap P|-|A\cap (O\setminus\{z\})|+G[A].
\]
These are \(\Delta_b p(A)\) and \(\Delta_{bc}p(A)\). A W-triangle on exactly two labels of A contributes \(-1/2\), and one wholly inside contributes \(-3/2+1=-1/2\). For \(D\) the linear coefficient is \(-T_{bci}\), which vanishes at z. The previous screen subtracted one at z as well, so its zero-survivor report was invalid. The corrected checker adds back bit 0 on masks containing z; it still counts z in \(F_b,F_c\) because both pairs with z are active.

Require \(|F_b|,|F_b+D|\le2\) and similarly at c. For each unordered pair of links, including equality, require also \(|F_b-F_c|,|F_b+F_c+D|\le2\) on every subset. This tests all six pairwise gaps between the shifts \(0,F_b,F_c,F_b+F_c+D\).

The counts ledger gives, by r, numbers of signed graph keys, links, maximum links for one key, and unordered pairs before the individual range test. The result ledger gives numbers of links, individually bounded links, pairs tested, pairs passing. No higher r occurs.

    r    keys   links  bounded  pairs tested  pass
    1       1       4      4           10       4
    2      19      76     76          420     206
    3      94     320    307         1092     534
    4     341    1230   1151         4180    2258
    5     491    1942   1651         5215    2642
    6     394    1370   1036         2552     813
    7     148     324    175          257       0

## The four remaining pairs for r = 1 and negative incidence five

For **each** passing pair at \(r=1\), the checker calls the twoLight entry of [pure14-c3one5.js](pure14-c3one5.js) under the additional five-negative assumption. Use the [interval and ordinary-link removal proof](pure14-c3one5.md) from its definition of \(F_b,F_c,D\) onward. The input here is two light links, so neither has a negative triangle away from the other. Both activity masks on O are full. The setup routine constructs the two shifts from the listed triangles and \(G\); it uses the same zero coefficient at z. The unplaced quartet \(R\) can be anywhere on the eleven other labels. With singleton \(\kappa=1,2\) the remaining active pairs total \(49+\kappa-(9+9-1)=32+\kappa\); the number of remaining positives is \(36+\kappa-(14+14-4)+1=13+\kappa\), since \(R\) contributes \(-1\).

The only change to the removal step is which vertices are protected. Exclude the petals and the two endpoints of the extra negative G-edge from ordinary removal. Every other vertex outside \(R\) meets only binary quartets, exactly the hypothesis of the ordinary-link recursion. At each choice either reserve the vertex for \(R\) or try all ordinary completions. No restriction is placed on whether \(R\) contains a protected vertex. The four pairs take respectively 2, 24, 24, 2 calls, totaling 808 candidate completions and 36 successful interval updates, with **zero** tail calls. The delta5 ledger records all four inputs and counts. No conclusion for unrestricted additional negatives is drawn from this continuation.
