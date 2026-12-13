# U11. Eleven negative unit quintics

**Claim.** In the normalized self-dual, all-pairs-true problem there is no solution with exactly eleven negative quintic coefficients, all −1. This removes the 34 signed count profiles of that type. The proof below is a map of the finite reduction, not a standalone proof of the upstream theorems. Paths are relative to the proof package. Unqualified filenames are in `literature/unit11/`.

## 1. Inputs and reduction

Write H for the zero triples, s for the singleton coefficients, and q for the signed quintics. We use the established facts
\[
 |H|=130,\quad d_H(i)=29-s_i,\quad
 h(Q)\le2+\lfloor\mu_Q/2\rfloor,
\]
where h(Q) counts H-triples in a quartet and μ counts negative supersets. At most six H-triples contain any fixed pair, and at most seven lie in a negative row. At least nine triple deletions are needed to make H free (every quartet contains at most two triples). If nine suffice, every resulting maximum free graph on 121 triples has minimum degree at least 24. See `structural/z0-shadow.md`, `structural/near26.md` and the degree-20–23 exclusions for 121 edges.

Eleven negatives spend eleven of fourteen half-defect units. The other three are either one cost-three departure or three cost-one departures. The low letters S, B, P denote, respectively, a singleton (0 or 3), a cubic (+1 or −2), and a doubled positive quintic. Distinct letters of the same type have distinct supports. We do not restrict B to one sign. In particular BPP and PPP are both included.

Every label lies in a negative by `conn11.md`, first section, independently of connectedness. In brief, an unsupported label must incur all three residual units. The local positive guards exclude every case with a positive departure. The remaining possibilities are a single high singleton, a single high cubic, three low cubics, or a low singleton and two low cubics; the high singleton is ruled out by the ordinary-center exclusion below and the total negative degree 55. The other three cases use their local guards. The precise list is in that section.

Join two negative rows when they intersect in four labels. This is the **actual** Johnson graph J; one does not test whether their shared quartet is bad to form an edge. For each label define δ as its negative incidence, t as the number of connected components induced in J by those incident rows. We use these local inputs:

* With no incident departure, δ≥4. Also δ=4 with t≤3, and δ=5 with t≤2, are impossible.
* With only a doubled positive incident besides unit negatives, δ≥3, and (δ,t) cannot be (3,1), (3,2) or (4,1).
* Additional low-degree guards are listed where used in `common.md` and `alternative/U11wide.md`. In particular the complete sole-B two-unit guard is indexed by `literature/pairdual/sole-b-unit.md`. The two-low-cubic guard at δ=1 uses `alternative/BBexterior.md` and `alternative/BBboth.md` (the latter also documents BBsplit).

The first two inputs require both the local selector implications and the final exclusions of mutually active centers. See `computational/ordinary-delta3-unit-index.md`, `structural/sole-universal.md`, the sole-P reduction and the corresponding active-center certificates. These implications apply at the indicated center, not at a label with extra departures.

Every bad quartet h(Q)>2 lies in one component C of J. Let d_C be the minimum deletion count for its bad quartets, and d_* the sum of component costs. Then d_*≥9: taking a union of local repairs works globally, even when components share labels. At d_*=9, **any** local optimum repairs combine without duplicate deletions, else eight would suffice. The maximum local deletion counts W_i(C) through one fixed label can then be added, yielding
\[
 W_i=\sum_C W_i(C)\le5-s_i .
\]
No claim that maxima for different labels are attained by the same repair is needed.

## 2. Large components

The proofs use the same finite reduction: assign h(Q)−2 tasks at each bad quartet to disjoint pairs of negative supersets. A matching of tasks that can share a deletion lowers the repair cost. The deficiency estimate from `literature/unit10/d9conn.md` restricts the connected pieces of the selected assignment graph. Rejoin those pieces to form the actual components, and enumerate compatible bad quartets, their present triples and minimum repairs. This distinction between selected pieces and J is essential.

* **11 connected:** `conn11` reduces the assemblies to 34 distinct boards. Of 57,108 repair checks none gives the required cost.
* **10+1:** the isolated row costs zero. `large10` covers cost 9 or 10 on the other side. The two terminal rows are PPP. In each, the two-double link through {0,12} forces the ordinary positive {0,7,8,9,12}. The triple {7,8,12} has no negative and already lies in two doubles; its signed total is at most five. A lone ordinary edge cannot have even vertex degrees. This last contradiction is a hand step, not an empty script result.
* **9+2:** `nineSmall` gives d_C≤8 for a nine-component. Only a pair of cost one can complete the total. For all 66 retained boards, `large9` gives ∑(W_i(C)−4)₊≥2, requiring at least two singleton units inside C. A fresh pair label exists and separately needs at least two units, exceeding three.

## 3. The 43 smaller splits

For sizes 1–8 the maximum costs are bounded by 0,1,3,4,5,5,6,7. Equality with component size requires a full cycle of length 3,4 or 5: three core labels T and petals forming a cycle, the rows being T plus consecutive petal pairs. This is the small-component theorem of `structural/z1-four.md` with the length cutoff of `literature/unit10/pairCore.md`. A *near* component has cost one below its size. The complete literal table is in `elevenunits.md`; `outer.js` matches the table to all partitions of eleven and admissible cost tuples with sum at least nine, sorting costs only within equal sizes. There are 17 partitions and 43 tuples. These are exhausted by the following **disjoint accounting**:

|Tuples|Case keys from the table|Proof used here|
|---:|---|---|
|8|Price|At d_*=9, full C5 forces W≥5 at all three cores. This spends every unit on these singletons; all other labels must have δ≥4, giving at least 56 negative incidences instead of 55.|
|14|Thin except index 4; Loose 7 and 8|`alternative/U11thinPrice`, rows 0–3 and 5–12. Its other rows are not counted.|
|3|8+3 at costs 7+2; 7+4 and 6+5 both near|`near83`; `pair7465` with `nearClean.md`.|
|3|wi71, wi61, wi62|`wi6` with `common.md`.|
|5|Thin 4; wi43, wi44, wi52, wi53|`budget`.|
|10|wi11, wi21, wi31, wi22, wi41, wi32; lo2–5|`alternative/U11wide`.|

In particular the 8+3 costs 7+3 and 6+3 both use price row 12, not the near83 join. The ThinPrice bound charges 15,5,3 per incident half-unit on singletons, cubics and positives respectively. The total is 45. Local guards give a lower cost per label; the finite integer multipliers prove a total strictly above 45 using connected-component incidence bounds. No floating-point optimization is trusted.

The remaining joins use marked local component data or transpose the rows into fourteen columns of component memberships. In the latter method a column takes at most one local role from each component; all multiplicities must be exhausted. For the Budget cases the charge 2(δ+t−8)+8S+8B+5P is nonnegative pointwise with letters denoting local incidence counts. The only completed count vectors are 198 PPP in Thin 4: 54 introduce an unwanted cross-edge, and the remaining 144 fail doubled-support placement. In the direct joins an upper bound on an ordinary cubic is never imposed at a B position. Reading the corresponding proof notes is necessary to check the quotient symmetries and the hand deductions.

## 4. Replay and provenance

From the package root, with Node.js and no additional packages:

```sh
node literature/unit11/replay-U11.cjs quick
node literature/unit11/replay-U11.cjs all
node literature/unit11/replay-U11.cjs nearClean
```

The compact runner needs `outer.js` and the .js/.json pairs for conn11, large10, nineSmall, large9, near83, nearClean, pair7465, wi6, budget; also the pairs `literature/unit10/d9pieces`, `alternative/U11thinPrice` and `alternative/U11wide`. The quick run checks the partition table, the independently reconstructed [one-defect link search](nearClean.md), the integer separators and both column proofs. The full run also checks the complete d9pieces receipt, including the tight nine-row case on at least nine labels used by nineSmall; generating only the near components does not check that case. Pass individual names instead of `all` to replay selected entries. The proof notes, upstream graph and local lemmas, and manual terminal arguments are **not** proved by a matching JSON receipt. A copy of this map or of the runner alone is not a complete certificate.

The original compact route's finite case enumerations and separators were run by their authors and independently replayed within the project. The distributed nearClean search is a later independent reconstruction, with its own traversal counts. This is computational verification in JavaScript, not formal proof verification or external peer review. The longer original Thin/Loose direct enumerations are author-complete but were not all independently replayed; this route does not rely on them.
