# Local derivative with two negative supports and one doubled positive: five geometries with multiplicities

In the normalized self-dual pair-one regime, fix v with singleton k_v∈{1,2}, all incident cubics ordinary (k∈{−1,0}), and incident quintics ordinary (k∈{0,1}) apart from exactly three exceptional supports: U,V negative and D positive doubled, writing all three as quartets after deleting v. Assume D⊆K=U∪V (automatic by the private-tip lemma of structural/z1-two.md). Then the following cases are impossible:

* |K|=5 (actual negative intersection four, including v) with negative magnitudes (1,1) or (2,1) in either order;
* |K|=6 (actual negative intersection three) with negative magnitudes (1,1).

No other K, multiplicities, or exceptions are claimed. No assumptions on exceptions away from v. Run the standalone checker `node bool145-alternative-pos56.js` and compare with adjacent JSON. This proof extends fivepos.md; the first row overlaps that independent, lower-pruning run. All five cases end with zero survivors before the last boundedness test.

## Equations

As in literature/disjoint/dual0.md, fix v and put p(S)=f(v+S)−f(S) on the other 13 labels. All uses of f are Boolean values on the indicated sets. In the convention 16(1−2f)=Σ k_I χ_I let s=k_v, q_B=k_{B+v} on quartets, b_e=−k_{e+v}, a_e=f(e+v) on pairs. Then |p|≤1 and
```
p(S)=1−|S|+ Σ_{e⊆S}a_e − Σ_{t⊆S} T_t + Σ_{B⊆S} q_B,
T_t=½ Σ_{B⊃t} q_B is integral on triples.
Σ_{B⊃e} q_B = 4a_e+b_e,
Σ_{B∋i} q_B = 2L_i−4 = 8+Σ_{e∋i} b_e,    L_i=Σ_{e∋i} a_e ≥ 6.
Σ q_B = 36+s,   Σ a_e = 49+s.
```
Indeed 16p=s−Σ b_e χ_e + Σ q_B χ_B. Compare coefficients with the ordinary polynomial (low coefficients fixed by values on sizes 0,1,2), then sum over i and use p(∅)=1. Every pair in no exceptional support lies under an even simple graph of quartet completions with 0,1,4 or 5 edges. It must be empty or a 4/5-cycle since a simple even graph decomposes into cycles. In particular, all T on triples containing such a pair are bits.


Normalize D=15 with labels 0 through 3; these four are called anchors. The other core labels are 4 or 4,5. The 13−|K| labels outside the core are exterior; the nine labels other than the anchors (including the remaining core label or labels) are called remaining. Integer masks denote sets, label i having bit value 2^i.

* For |K|=5 the omitted labels of the three distinct 4-subsets U,V,D in K must be distinct. Use U=29, V=30 in both magnitude cases.
* For |K|=6 there are two labels each of types U only, V only and both. The two labels of K omitted by D cannot both be from one exclusive type, since then D equals a negative. Thus D contains zero, one or two common labels, and the possibilities up to relabeling and interchanging U,V are exactly (U,V)=(51,60),(57,46),(29,46). All three are tested.

In every case the exceptions contain at least two anchors. Thus no remaining triple lies in an exceptional quartet, and every remaining triple contains at least one exterior label.
 
## Exhaustive star catalogs

For each anchor i, delete it from quartets through i. Turn every negative odd triangle into a fictitious +1 triangle and omit the positive double (and omit a negative double when present). Thus a marked triangle t of weight q has signed correction 2 floor(q/2) from the resulting simple triangle system. Every edge then has even incidence. At a special label j among the other core labels the degree is 4a_ij+b_ij minus the signed corrections through j. The program `markedCases` tries these four choices for each j, omitting positive degrees below 3 (simple even vertex-link graph), and zero degrees at a required fictitious face. Exterior labels are unused or have degree 4 or 5. Let n count those used, and H mark special labels with a=1. Thus L_i=n+|H|. The total number F of simple faces is 2L_i−4 minus the sum of signed corrections. Counting the three incidences per face determines n₅, n₄ among exterior labels. All feasible n and valences are tried.

Insert the fictitious triangles, then recursively extend an edge of odd incidence by every existing third vertex or one new exterior vertex, in order of first appearance. If no odd edge exists and some special label is deficient, try every new face there with zero, one or two new exterior vertices; when two are new their order is irrelevant. Otherwise the used exterior labels with all edges even are complete: a nonempty even subgraph of their target single cycle is the whole cycle. A further component must begin with three fresh vertices. These steps cover a relabeling of every target completion, since any chosen open edge or deficient vertex must be in some further target face. No marked triangle can be added again.

The pruning checks follow from face and label quotas, even incidence, and these observations:
* A vertex with h odd incident edges needs at least h/2 more faces there. Every new face can settle at most three odd edges and supplies three vertex incidences. At an edge with an endpoint of max degree at most five, the edge incidence is at most two (simple even link of size at most five is empty or a single cycle). Other edges are capped by the largest even number within both endpoint valences.
* At a vertex where all incident edges are even and some faces are present, any further faces there would form another nonempty even simple graph, needing at least three more faces. Thus an exact special valence short by one or two is impossible. For exterior labels the only nonempty even degree below four is three, leaving room for at most two; otherwise a finished 4/5-cycle cannot grow.
* Final counts, degrees and parity are checked, as is |Δ_i p|≤2 by subset summation of coefficients −1, a, −T, q. Unused exterior vertices have vanishing coefficients in this difference. A node limit throws, never certifies a truncated case.

## Joining the four stars

`projection` stores A on the twelve labels apart from i: on singletons j it stores 2a_ij+b_ij, on pairs jk it stores T_ijk and on triples jkl it stores q_ijkl. These are recovered by the face sums above. It keeps the complete star even when several give the same projected summary (the `bag`), so compression does not identify untested completions. A summary records all core data and the multiset of one-exterior columns, each giving all coefficients from that star with exactly that exterior label and otherwise core labels. Exterior column digits fit base four (T and q are bits there); all integer encodings are exact. `pairsJoin` requires that two stars agree on their common core coefficients and common column multisets: common column digits here are only bits. For |K|=5 only, `coreVals` checks |p|≤1 on all core subsets, fully determined since every core pair meets an anchor.

`exactFour` restores every combination of full stars in those bags. The exterior ordering of the first star may be fixed. Try all permutations in each other star, constructing a row of four labels at a time. Check all common one-exterior coefficients and q_ijxy for every earlier exterior y and each pair of anchors i,j; these exhaust the coefficients in two stars. If a transposition of two exterior labels fixes a complete Δ_i p function on all subsets, the labels can be taken in increasing order at that star, as this also fixes every coefficient.

For every remaining subset S with labels assigned so far, compute v(B)=p(S+B)−p(S) for all anchor subsets B, taking the least i in B and adding Δ_i p(S+(B−i)) to v(B−i). This gives the interval [−1−min v,1−max v] for p(S); discard empty intervals. Also impose p(∅)=1, p(singleton)=0, p(pair)≤0. All twelve-label function tables use the natural order after deleting the corresponding anchor: other anchor labels come first, then the remaining core label(s), then exterior labels.


## Additional exact filters during gluing

Let h=38−q₀, where q₀ is the signed sum of quartets meeting an anchor, counted at their least anchor. It bounds the number of remaining quartets with coefficient 1; h<0 is impossible. In addition to the tests above:

* For each pair i,j of anchors, color each exterior label x by the one-exterior coefficients common to those anchors (T_ijx and q_ijxz for other core labels z). Any matching must preserve that color and the multiset of colors of its neighbors in the graph q_ijxy=1 over exterior y. This is checked by `grp`. The code first builds all possible columns with one exterior label from each of the four stars; it later imposes bijections and actual agreement of all q_ijxy, using fewer-options-first ordering on labels in the first star.
* For any remaining pair e, the signed sum of already determined quartets above e is
  C_e=2Σ_i T_{i+e}−Σ_{i<j} q_{ij+e}, with i,j running through anchors. This is inclusion-exclusion, since at most two anchors occur in a quartet above e. Its final sum is in [C_e,C_e+h]. The possible p(e) are −1 (a=0, sum 0 or 1; only 0 if an exterior label occurs) and 0 (a=1, sum 4 or 5). Intersect with the interval from `spread`. For each remaining triple t count w_t=Σ_i q_{i+t}; this must be 0,1 or 2. The number that are 1 may never exceed 4h. These filters apply to every subset with the required labels available, including the initial core and pretest on a single column. They do not require any currently unmatched exterior labels to have been fixed.
* For an exterior label x, put r=Σ_i a_ix, b=Σ_i b_ix over the four anchors, and count its signed incidence from known quartets by inclusion-exclusion
  q=Σ_i (4a_ix+b_ix)−2Σ_{i<j}T_ijx+Σ_{i<j<k}q_ijkx.
  If t∈[0,h] further quartets contain x, g=q+t is even between 8 and 20. Of the eight remaining partners, ℓ=2+g/2−r have a=1, and g−8−b have b=1, so 0≤g−8−b≤ℓ≤8 (an exterior pair with a=0 has b=0 by the ordinary pair graph). `collar` finds the least such t; the total lower bound over all exterior rows may not exceed 4h. For unassigned rows it uses the minimum over all possible columns of that row, ignoring possible conflicts. Each row lower bound is at most 12: q≥0, 8+b≤12, 2r−4≤4, and the other displayed inequalities only impose upper bounds on g (rounding the lower bound up to even still leaves it at most 12); if q is already large the first allowed parity is reached after at most one increment. Thus all these partial totals fit signed bytes.

The integer representation is exact: one-column colors have at most 16 base-four digits even in the six-label core, masks fit 13 bits, and the function tables fit their signed integer arrays. For example, in one star the signed face mass in absolute value is at most 2·12−4+2·3=26; total absolute T mass there is at most 3·26/2, hence its absolute polynomial coefficient sum is below 128. On the remaining labels there are at most 84 triple terms and at most 41 quartets of weight 1, with the negative and positive sums separately within byte range.

## Remaining nine-label completion

All unknown quartics lie on the remaining nine labels, and are ordinary. Every triple there has an exterior label and hence an ordinary pair, so the full signed quartet incidence above each such triple must be 0 or 2. `residual9` records already determined quartet counts w at each remaining triple and signed sums on remaining pairs; the latter may not exceed five and may not exceed one if the interval forces a=0. The total remaining quartet count is 37 or 38 minus the already counted signed sum.

Recursively choose a remaining triple with w=1. Add any unused remaining quartet covering it, never exceeding two at a triple or five at a pair. Each new quartet can cover at most four odd triples. Whenever all triples are even, test the solution if the count is admissible. Any additional nonempty simple quartet system with even triple-incidences has at least five quartets: each of four triples of one quartet needs a different mate. To resume, choose the least further quartet, excluding smaller ones only from later additions. Hence every target set is reachable. Recover each remaining pair's a,b from its signed sum; test the remaining interval constraints at pairs, the global totals and all remaining L_i row identities. No candidate survives. A final recheck of p on all remaining subsets is included.


The audit record's star entries are projected-class count, degree branches, recursion calls, parity-valid and signed-bounded stars. The `join` vector counts compatible projected tuples by depth. `spread` counts core-valid tuples (core test at this stage only for |K|=5), full-star tuples meeting the total q bound, individual row attempts, consistent assignments through all exterior rows, assignments admitting completions, initial-core passes, nonempty-row-list passes and partial matching calls. `completion` counts entries, initial bounds passes, recursion calls, even terminal counts tested, row-valid and final survivors.
