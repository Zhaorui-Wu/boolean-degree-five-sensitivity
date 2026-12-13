# A low-incidence capacity bound, independent of degree-five center tests

## Conclusions

Use the all-pair-one normalization with \(d\ge9\), where d is the minimum number of false triples that must be deleted to leave at most two on every quartet. Use the ambient quartet, quintet and ordinary local incidence identities of ../structural/z0-shadow.md, and the repair results of ../structural/z0-repair.md and ../structural/z1-four.md. Let \(\delta_i\) count **distinct** negative quintets at i. In the following two cases an ordinary point of incidence **four** lies on an overlap of two negative supports in four labels:

1. Thirteen unit negatives, one exceptional singleton z, no other departures. Assume the prior bounds \(\delta_z\ge3\) and \(\delta_i\ge4\) elsewhere. The selected point is not z.
2. Eleven unit negatives and one negative double D, no other departures. Assume \(\delta_i\ge4\) everywhere, including the five labels of D (ordinary and mixed degree-three exclusion ledgers). The selected point is outside D.

The conclusions are conditional on those named inputs, not on any degree-five local search. In either case ../structural/four-unit.md and four143.md give at least three uncharged neighbors at this point, since both incident supports are units and there is a local Johnson adjacency. Thus a local exclusion for ordinary \(\delta=4\) with an overlap and at least three uncharged neighbors suffices for these inventories. This note is **not itself** that local exclusion.

## A weighted form of the matching bound

Suppose for contradiction that every ordinary point of incidence four belongs to no four-label overlap. Write L for these low points (excluding z in case 1 and all of D in case 2), and \(\ell=|L|\). A negative row is its five-element support. Let \(n_j\) count unit rows using exactly j low points and \(m=\sum_{j\ge2} n_j\).

A row with a low point i can meet another row in four labels only on its unique four-face omitting i. A row with two or more low points is isolated. In particular no two rows can share a four-subset of lows. All low points occur in four unit rows, so \(\sum_j j n_j=4\ell\).

First repair the double if present, at cost at most three. Let \(d_*\) be the further minimum repair. The matching proof of ../structural/z0-repair.md gives the sharpening
\[
 d_* \le n_0+\tfrac12 n_1. \tag{1}
\]
Here and below a bound by a half-integer is rounded down if needed. For precision, use the graph on repair tasks defined there, assigning two incident units to each task without reusing a unit at the same quartet. A remaining bad quartet must have at least two different unit supports, since the double has been repaired. A row with exactly one low can be assigned at most one task: it has at most one four-face shared with any other row. A row with more lows cannot be assigned at all.

For any subset of tasks Y, replace the capacity four on an ordinary row by capacity two on a one-low row and zero on an isolated multi-low row. Put \(B=4n_0+2n_1\). At a zero-low row with k chosen incidences the original proof distributes its unused capacity to the components of the graph on Y so that each component with i such incidences receives at least \(\min(i,4-i)\). Indeed its incidences are together for \(k\ge3\), and a possible split at two is \(1+1\). For one-low rows the only positive case is \(k=1\), where the remaining capacity \(2-1=1\) is still sufficient. Hence each odd component still costs at least two unused capacity, by the distance of its total incidence count from the multiples of four. Thus \(2\,\mathrm{odd}(Y)\le B-2|Y|\). With b total tasks, the Tutte–Berge unmatched count is at most \(B/2-b\). Using the same common-triple request argument including repeated requests in count-four quartets, at most \(B/4\) repairs suffice. This proves (1).

For case 1, \(d_*\ge9\) and there are thirteen unit rows, giving \(n_1+2m\le8\). For case 2, \(d_*\ge6\) and eleven unit rows again give an upper bound ten on \(n_1+2m\).

## A small packing calculation

If \(n_1+2m\le10\), then \(4\ell\le n_1+5m\le10+3m\le25\), so \(\ell\le6\). At six the only possibility is five multi-low rows, four of them using five lows, impossible because two five-subsets of six intersect in four. At five, if a row uses five lows all other rows use at most three (intersecting the five-set in four is forbidden). Then \(4\ell\le n_1+3m+2\le17\), impossible. Otherwise \(4\ell\le n_1+4m\le10+2m\) forces \(m=5,\ n_1=0\), with all five using four lows. At four lows, at most one row uses four lows, so \(4\ell\le n_1+3m+1\le11+m\) forces five rows with profile 43333.

Under the stronger bound \(n_1+2m\le8\) these equality cases are impossible, so \(\ell\le3\). At three lows, \(4\ell\le n_1+3m\le8+m\) forces four rows with profile 3333 and no one-low row.

## Case 1

The incidence sum is 65, and
\[
 65\ge3+4\ell+5(13-\ell)=68-\ell .
\]
Thus \(\ell=3\), \(\delta_z=3\), every other non-low has incidence five, and exactly four unit rows meet L. These each have all three lows and a pair of non-lows. The four pairs are disjoint: repetition of a label would give a forbidden four-point overlap containing the three lows.

The remaining nine units must spend their entire repair budget, hence every Johnson component is tight. A connected nine-row component is impossible by ../literature/unit11/nineSmall.md plus ../literature/unit10/d9pieces.md. Each smaller tight component consists of negatives \(T+xy\) for xy running along a cycle of at least three petals about a true core T, by ../structural/z1-four.md. Indeed full cost requires every petal quartet bad, and the shared core must be true since otherwise deleting it once would repair all these quartets. Every such quartet has exactly two supporting negatives, hence h=3 and \(v=-1\).

There is a short way to exclude every cycle of length at least five here. All nine repairs are necessary, so $d=9$. For any core label one can delete a distinct incident triple in each petal quartet: the missing triple is the core itself. Complete the other cycles with any optimal repairs. Overlap would give fewer than nine deletions, and otherwise this gives an optimal 121-edge repair. Choose a core label other than the exceptional singleton. Its degree in H is at most 28, so five incident deletions would leave degree at most 23, contradicting the [minimum-degree bound](../structural/upstream.md) of 24. The only partition of nine into parts of size three or four is 3+3+3.

Their cores must be disjoint, since a repeated label would need degree at least six. These nine core labels each receive three occurrences as a core label and an even number of further occurrences as petals. The eleven non-lows have **odd** degrees (five, or three at z). Each receives at most one of the isolated-row occurrences. Hence none of the nine core labels can be in an isolated row. Only two non-lows are left for the eight distinct slots, a contradiction.

## Case 2

Here the five D-labels have degree at least four, and the nine other labels are ordinary, so
\[
 60\ge5\cdot4+4\ell+5(9-\ell)=65-\ell .
\]
Thus \(\ell=5\) and the packing calculation forces five isolated unit rows using four lows each. Each includes one further label. These five labels are distinct since any two four-subsets of five lows intersect in at least three. Equality in the incidence inequality forces every D-label to have degree four, every other non-low degree five.

After repairing D, the six remaining nonisolated-eligible unit rows must cover six further repairs. Apply the tight unit component theorem to these rows and the repaired false-triple family: every quartet covered by D is now free, all others still obey the unit cover inequality, and the cap of seven per negative row can only decrease. Thus every component is a cycle. A six-cycle is impossible by the degree bounds, so there are two three-cycles, with disjoint cores as before. Each of their six core labels occurs three times as a core and an even number of times as a petal. If on D it already has its four required incidences including D. Off D its degree is five, so at most one isolated-row occurrence and the parity force zero isolated occurrences. Thus the five distinct slots must all lie in the three non-low noncore labels, again a contradiction.

## Scope of the pure fourteen-unit case

The main argument uses [the direct selector](../structural/pure14-core.md), not a general two-light exclusion for arbitrary numbers of extra whole-core rows. Here is a restricted alternative. Assume ordinary incidence at least four, no overlap at an incidence-four point, and incidence at least six at every full C3 core point. The last hypothesis is additional; it does not follow from the packing calculation alone.

If there are four or five incidence-four points, the packing argument gives five isolated rows meeting them. No other row can meet any of those five in four labels: each has at least three low labels. Thus nine rows have to attain the full cost nine. As in case 1, only three full C3s are possible. Their cores are disjoint: a shared core label could be hit six times in an optimal repair, contradicting the same minimum-degree bound. Hence at least nine distinct labels have incidence at least six. But the total incidence is 70, so the sum of excesses over five equals the number of incidence-four labels, at most five. This is impossible. No unrestricted two-light lemma is used.
