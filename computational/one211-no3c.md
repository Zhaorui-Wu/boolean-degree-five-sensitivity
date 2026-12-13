# Eleven units plus a double: compulsory overlap-rich pure low center with three uncharged leaves (incidence-only proof)

This proof replaces one211-no3.md and strengthens one211-no3b.md. It is independent of the petal computations and all four-star support-attachment results.

Let D and eleven unit rows be distinct five-subsets of a fourteen-set. Write δ_x for the number of these twelve containing x. Assume δ_x≥4 for every x. For each quartet Q let μ_Q count **unit** rows containing Q and suppose

    ∑_Q min(2,⌊μ_Q/2⌋) ≥ 7.

Let e_x be the number of unordered pairs of unit rows both containing x and intersecting in four labels. In particular repeated use of the same quartet counts every qualifying pair. Then some x∉D has at least three other labels y with no row containing both x and y, **and** satisfies one of the following:

* δ_x=4 and e_x≥1;
* δ_x=5 and e_x≥3.

Call a label meeting x∉D and one of these two overlap/incidence conditions eligible.

### Why the hypotheses hold

In the ordinary zero-residual self-dual all-pair-one inventory with exactly one negative double D and eleven unit negatives, apply the δ=0..3 lemmas (including ordinary-delta3-unit-index.md and ordinary-delta3-double-index.md). The missing pairs in the conclusion are exactly uncharged pairs, because there are no other exceptional local coefficients. For raw capacity use ../structural/z0-shadow.md and g97-proof.md: the false-triple system H has repair cost d≥8, and d=8 implies K=∑(h_Q−2)₊≥14, where h_Q counts H-triples in Q. Outside D, (h_Q−2)₊≤min(2,⌊μ_Q/2⌋) by q[Q]=2(2−h_Q−f(Q)). Repairing each bad quartet there separately costs at most this sum.

Inside D the false triples are complementary to at most eight edges on its five labels, by the quintic identity. Degrees in that graph are the internal h_Q. The internal repair lowers maximum degree to two by deleting edges. It costs ≤2 without a degree four and ≤3 with one, and internal K is at most four or six respectively. Equivalently verify by the finite loop

    for each of the 1024 subsets E of the ten pairs with |E|≤8:
        j = 1 if max degree in E is 4, else 0
        assert sum(max(0, degree(v)-2) for v in D) ≤ 4+2*j
        assert some F⊆E with |F|≤2+j has max degree in E minus F ≤ 2

Each degree four forces an internal Q with h_Q=4 and μ_Q≥2 in addition to D. Thus d≥9 requires total raw capacity ≥7, whether by seven outside or six outside and at least one inside. If d=8 then even the outside capacity is ≥14−6=8. No other functional facts are used.

### Analytic part

Place a Johnson edge between each two units sharing four labels. In each component take a spanning tree. Let k be the number of components and r_x the number of chosen tree edges with both rows containing x. Thus Σ r_x=4(11−k). For x∉D the number of labels co-occurring with x is at most 4δ_x−3r_x: root each tree of the forest induced by the unit rows through x, each root using four other labels and every child at most one new label.

Suppose the conclusion fails. A label x∉D with δ_x=4 must have r_x≤1, since r_x≥2 implies e_x≥2 and at most ten co-occurrences, giving eligibility and three missing neighbors at once. Likewise a label x∉D with δ_x=5 must have r_x≤3 since r_x≥4 implies e_x≥4 and at most eight co-occurrences. With r_x≤δ_x−1 for δ_x≥6 this gives r_x≤1+2(δ_x−4) on all nine labels outside D. On the five inside D the forest gives r_x≤δ_x−2. Since Σ(δ_x−4)=4, we obtain Σr_x≤9+10+8=27. Therefore k≥5 and each component has size at most seven.

### Component enumeration

Use one211-no3c.js (UTF-16 FNV-1a ae211abb), eval(source)() or require('./one211-no3c.js')(). grow/norm use the same generation as one211-h14-two-PROOF.md. Starting at one unit, append a one-label swap of some already placed row. Every connected family has such an order. For a swap it suffices to use representatives of identical current incidence columns; membership in the old row distinguishes the removed and added columns. Omit prefixes exceeding the four-unit total surplus. Normalize rows by recursively ordering the labels by incidence count and splitting ties by occupancy of each ordered row. Every recursion leaf is an actual relabeling and permutation of the given rows. Taking a selected minimum and merging identical words cannot merge inequivalent inputs; opp ignores only higher-index unchosen twins when an explicit transposition preserves the incidence multiplicities. Only a covering list, not perfect isomorph rejection, is needed.

There are 1,1,3,10,52,345,273 words at sizes 1..7. Enumerate all partitions of eleven into ≥5 such parts, ordering equal-sized indices nondecreasingly. A repeated quartet can belong to only one component because all unit rows containing it are mutually adjacent. Thus raw capacity is additive over these words.

### Label profiles and unavoidable disjointness

Within component j group its nonzero columns by (d,n,e): incidence d, number n of distinct other labels co-occurring with this label **within that component** (size of the union of its incident rows minus one), and number e of unordered pairs of its incident rows sharing four labels. These types have separate names in separate components. Add a D-membership token type of multiplicity five. A global column chooses zero or one type from each component, plus zero or one D token. Try all such choices with degree u in [4,8] (upper bound by total surplus). Precisely those columns with no D token and either u=4 and sum e≥1 or u=5 and sum e≥3 are eligible. Indeed all qualifying pairs of unit rows are within components. (The property .e on a local type is its pair count, whereas .e on a global choice is its degree surplus u−4.) Require the sum of the chosen n values ≥11 on eligible columns only: it is an upper bound on the actual number of distinct co-occurrences.

The first recursion cover asks whether the remaining type multiplicities can form exactly the remaining number of global columns using exactly the remaining surplus Σ(u−4). Its key consists of those counts, column count and surplus, encoded as individual small UTF-16 integers. Cover any remaining type of least fixed list length and try **all** admissible columns using that type. This is an exact multiset check in the relaxation and ignores geometric compatibility.

For a global column let w be the set of component indices used, not including D. If two w sets are disjoint and either column is eligible, the labels cannot co-occur. Thus every eligible column can have at most two disjoint columns. go places columns using the same covering order; it requires cover's feasibility at each stage. Count disjoint previous columns by direct comparison and reject the third for any eligible label (threshold h=3; the dummy threshold 15 is never reached). For such a placed column the total t of remaining tokens from components in w bounds the number of future intersecting columns from above. Among n unplaced columns at least n−t must miss it, so the extra prefix test is necessary. Intersections allowed by this relaxation need not be realizable by actual shared rows.

The chosen type order is fixed by original list length, then index. Therefore once a type I has priority it remains the chosen type until exhausted. All remaining columns using it can be placed next in nondecreasing order of column index. The disjointness condition is independent of this order, and all prefix tests are necessary on any ordering of a successful completion. Hence this ordering rule cannot lose a valid solution.

### Outcome

one211-no3c.json has per-partition H entries counting all tuples, raw-capacity passes, calls to cover including lookups, and cases reaching the second level of go. The 1,479 tuples give 300 meeting raw capacity; 2,782,518 calls to cover. Eleven tuples pass the first relaxation. In those eleven, 2,387,808 visits to go complete no column list. No unresolved or skipped interval; full author run 17.657 s. This proves only the incidence claim. In the stated ordinary signed inventory the result invokes exactly the overlap thresholds used in ../structural/sole.md. With the other zero/two-active triple exclusions it forces some three uncharged branches at this center to be mutually active. Excluding the whole inventory still requires the applicable all-active atlas, including any mixed outer-sign scopes.