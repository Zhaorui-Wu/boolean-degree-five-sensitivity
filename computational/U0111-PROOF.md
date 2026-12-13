# Local all-unit Venn type 0111

Scope and normalization are exactly those of the twoU proof, with the shape replaced by

    Q={x,y,d,e},   G={x,z,a,b},   H={y,z,c,f}.

All nine displayed labels are distinct. The last two labels of each quartet are its private pair. Thus the marked derivative has three unit negatives, no common label, exactly one label in each pairwise intersection. This is 0111, not any of the prior seven types. The remaining four of the thirteen coordinates are ordinary. U0111-v2.js is a standalone verifier. Its coverage follows the private-pair, residual-state, ordinary-peeling, and hard-slice arguments in the twoU proof with the precise changes below.

## Choosing a root and orientation

Each private label v is in exactly one negative and therefore has the same signed one-wing catalog as d in the twoU proof. Its distinguished triple has two center labels (e.g. x,y) and its unique private teammate w (e.g. e). With w in the third distinguished slot, put the two center labels in either order. For each order, orient reassigns exterior slot labels by the same group-and-lex rule as orientedCatalog to find its catalog index 0,…,198. This index depends on the marked link, not the original exterior slot names: grouping uses invariant degree/adjacency flags, and every tie permutation is tried. Every orientation is represented by the catalog generation. Give v the score

    min(two oriented indices) + 256·1[Q_vw≠1].

The swap table checks that exchanging the center labels twice is the identity and preserves Q_vw. This score is invariant under all relabelings preserving the distinguished roles up to center interchange. Select a private vertex of greatest score among the six, use its negative as Q, and let R be the larger of the scores of d,e; every remaining private score is ≤R. No tie-breaking assumption on the other blocks is needed. Within Q one may swap d,e to sort the two oriented indices and may interchange x,y (interchanging G,H at the same time) to choose the smaller sorted pair of indices. Thus keep is a safe extra orientation filter on the raw paired records. We permit all ties.

A private pair vw belongs to just one negative. The unsigned graph adding a fictitious negative edge to its positive-completion graph is simple and even, of size Q_vw+2. Hence Q_vw∈{1,4,5}, as size 2 would be impossible. Call a root low if Q_de=1. The 256 offset then implies that the other two private pairs also have signed count 1. For any such pair B from a quartet whose other labels are C, the unsigned graph is exactly a triangle. One edge is the fake C; the two positive edges join the endpoints of C to one further vertex t. Consequently p(B)=−1. Each private endpoint and each member of C form an active pair: in that private one-wing link at most one of the three distinguished pair counts can be 1. Indeed if a private v had inactive partners w and i inside its quartet {v,w,i,j}, the unsigned graphs of vw and vi would both be triangles. The former consists of the fictitious edge ij and positives it,jt for some t outside the quartet. The latter has fictitious edge wj and must contain the known positive wt, hence also jt. The clean pair vt then has a triangle on w,i,j, impossible in a C4 or C5.

The partial contact c[B] is either 0 if t is residual, or 2 if t was removed. In the latter case c[B∪{j}]=1 for each j∈C. These are the tests in match. They are used only when the selected root is low.

## Enlarged residual universe

In pairSearch and makePack there may now be five forced exterior slots among the nine, since G∪H has exactly seven members including x,y. The packing still uses nine flag bits; no position is lost. The search peels down to seven slots rather than six. Wherever the earlier coverage used the bound six on forced labels use seven, and the ordinary-count lower bound in maxL changes from |m|−6 to |m|−7. The residual signed/unsigned count formulas and two remaining negatives are unchanged.

In this geometry the pair xy is in neither future negative; no other pair is in both. Thus query allows only n=0 at xy, n=0,1 at other pairs, still forcing n=0 outside a fully forced union. The residual negative incidence at x and y is exactly one, so its upper bound is also one. In the terminal, a chosen pivot leaves six other labels. The 15 nonpivot quartets give 2^15 trial masks. Any signs must have x in G but not H and y in H but not G, with G∪H all seven slots, so these two quartets automatically intersect in exactly one exterior label z. The parity reconstruction, vertex/pair totals and p interval checks are otherwise unchanged.

## Projected single-link geometry check

geoTest is a necessary existence test. At the initial residual set, before a free (untouched) pivot, on low fully forced unions, and before the seven-slot terminal, try every union U of seven residual labels containing need. Within U try every z∈U minus x,y and every two-element B⊆U minus x,y,z; let C be the two remaining slots. Then G=x+z+B and H=y+z+C. For each pair of labels exactly one of n=0,1 is prescribed. tally checks that all six pairs of each future negative allow n=1, and that the sum of numbers of its pairs forced to n=1 by query accounts for all such forced pairs. These twelve pairs are disjoint as pair sets because G,H share only z. Apply match if low.

Each of the four private roles in B,C must admit a projected single-negative link as in the hard-slice proof. The assignment puts its private teammate in the first actual slot to be matched to one of the three abstract distinguished slots. rankSlots computes the corresponding score with the teammate in the designated role; reject if above R. Templates are sorted by minimum score over the three possible teammate slots, which is only a lower bound. At an untouched private role a[v]=0 this entire check may be omitted. Memoization keys distinguish both choices of teammate among the two exterior labels of the distinguished triple: the third slot is always exactly one of x,y. Each check is local; compatibility across the four assignments is not asserted.

Two modes are used:
* Full at an untouched branch: restore T and need first and assign any remaining projected exterior slots in the interchangeable dormant positions. This is exactly the hard-slice projection. At the terminal restore all slots explicitly (the seven-label union is fixed).
* Partial whenever other contacted slots need not be interchangeable: after the distinguished labels try all assignments of the other residual slots with nonzero known signature K, checking the same known rows and differences on every assigned subset. It is permissible to stop once these slots are assigned and leave all remaining zero-signature slots relaxed. If all slots have been assigned, the true permutation must have used all remaining active template positions. In partial mode neither the mark set nor the filters depend on need, so the signatures can be reused on additional forced-label branches of the same unchanged state. They are reset upon peeling.

At least one genuine witness, if one existed, would therefore pass the selected rank/orientation conventions, have one of the enumerated marked roles, retain every actual assignment under the necessary tests, and reach a terminal leaf. All counts concern the derivative, not solutions of the original unrestricted problem.


# U0111 exact replay

The main checker is U0111-v2.js (FNV 7c0dc76e), evaluated as a plain JavaScript script whose final expression yields the API. No external solver is used. Its proof depends on twoU-PROOF.md through the two-private method only, together with the corrected anchor rule and proof in twoU-anchor-verification.md. It does not use the separate six-label overlap3 assign routine. The result concerns a single marked derivative whose three negative quartets have weight −1, common intersection empty and pair-only intersections all singletons. See U0111-PROOF.md for the exact hypotheses.

Let C=eval(source). C.checkSurfaces() must return [1,2,4,2,1,0,2]. For consecutive disjoint catalog index ranges [a,b) below, let {pack,report}=C.makePack(a,b). The larger catalog index still runs up to 198, irrespective of b. Require report.cut=false and pack.length=4n. The hashes supplied by C.fnv on UTF-16 code units are diagnostic, not used for branching.

Columns: a, b, aligned, n after clean-pair filters, n retained after x/y orientation, group pack hash, milliseconds to generate.

    0 10 56700 56629 30173 1fee0b28 47596
    10 25 129073 128963 81771 a03cdac5 81435
    25 60 131913 131742 71026 cd4cc021 88462
    60 120 6467 6330 3632 b02dfbb4 5765
    120 199 3942 3799 2002 6b5b8658 2062

For each group the complete ledger U0111-v2-ledger.json supplies consecutive rows with columns k, next, tried, dropped, nodes, splits, term, empty, elapsed. Evaluate C.solve(pack,k,next) for each row with half-open range [k,next), or simply solve(pack) for each entire group and compare total counts. To reuse the precomputed group pack, concatenate JSON.parse(contents) of U0111-pack-a-j.json in successive j from 0; these are contiguous 44,000-unit pieces of pack, the last truncated at the natural end. The ledger field subs lists their FNV values. A row lies inside a single piece; for direct piece replay subtract 11000j from its k and next. The grouping and slice boundaries are for memory/checkpointing only. Timings are reference milliseconds; equality is required only of exact counters, not time.

The original 48 ranges were individually replayed wherever the dormant count D could be ≥4; U0111-correct-list.json lists all seven such old ranges by a,k,next,D≥4 count,original ms,original nodes (its last boolean is an earlier checkpoint flag only). Two ranges were subdivided into 50-record batches to ensure recovery after runtime resets. U0111-v2-a-k.json is the corresponding replacement aggregate for each affected old range. They cover 4,446 records including all 232 D≥4 records. Replays match the original DFS, histograms, split, empty, and terminal totals exactly. Every other range is identical under the new rule by the D≤3 proof in twoU-anchor-verification.md. The updated ledger contains 69 contiguous ranges over five packs. It does not include any interrupted, capped, exploratory or duplicated execution.

Total: 328,095 aligned, 327,463 packed, 138,859 discarded by orientation, 188,604 searched, 2,911,039 DFS calls, 279,157 split branches, 224,849 empty completions, **zero** states entering the seven-slot terminal after projected geometry. No signs or final derivative assignments survive. Recorded generation 225.32 s and solver 1140.519 s. These are counts of records and visits, not inequivalent Boolean functions.