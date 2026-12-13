# One negative and two exceptional b, at least one wholly exterior

## Scope

Under the hypotheses of highBB.md (m=1,2, ordinary singleton, exactly two exceptional b∈{−1,2}, no other q or b exceptions besides the one negative Q), it is impossible that **at least one exceptional b edge is disjoint from Q**. Both signs at both edges and every overlap compatible with that condition are included. Denote by mode the size of the other edge's intersection with Q, namely 0, 1 or 2. A mode-1 cross edge may share an exterior endpoint with the wholly exterior edge, and two mode-0 edges may meet or be disjoint.

Run `node bool145-alternative-BB0.js` for mode 0 and `node bool145-alternative-BB12.js` for modes 1,2. The latter accepts an optional single mode or mode and magnitude, for example `node bool145-alternative-BB12.js 1 2`. Receipts list mode, then magnitude in increasing order within each script.

## Why the checks apply

Use the four-star histogram and exact label restoration of literature/disjoint/dual0.md, literature/pair/specialunit.md and literature/pair/specialtwo.md. Concretely BB0 is based on specialtwo0.js and BB12 on specialtwo12.js, which both have the conditional fictitious-face initialization for m=1 and no fictitious face for m=2, with signed correction −2 in both cases. Here every non-Q triple still has binary T **without invoking highBB's finite calculation**: a triple off Q has at least two pairs outside Q. If there are only two such pairs, the triple contains two Q labels, so the wholly exterior exceptional pair cannot be among them. If there are three, at least one of them still has ordinary b. The completion graph at that ordinary pair is empty or a 4/5-cycle; its vertex incidences are exactly twice T. A pair outside Q with exceptional b must be active, as an inactive pair would require −1 or 2 edges in an even simple graph. An active exceptional pair there has 3 or 6 positive completions.

Each of the four Q anchors sees only the other (possibly touching) exception, because the wholly exterior one misses it. Thus the original catalog hypotheses remain true at the anchors. In particular Σ_j b_ij=2L_i−12 is even and at least −1 for an anchor, hence L_i≥6. An exterior label can have degree five if it sees two negative exceptional b; no minimum of six is imposed there. The internal-state normalizations, projected 9-column multiset matches and exact restoration of all tied permutations are unchanged. Sign choices on the exceptional pair touching Q are represented by the original special valences, 3 or 6 if the partner is exterior, and 4,5 or 8 after the correction if the partner is in Q. The wholly exterior pair has no fixed labeled placement: it is accounted for as a budget below, permitting either sign and any overlap. Quotients by core and exterior permutations thus remain valid. In particular in mode 1 it is not necessary to identify which exterior label is also an exceptional endpoint before applying these permutations.

## Exterior changes

Once full stars are identified, consider an exterior pair e={y,z} of the nine remaining labels. If d and w are the masks of T_{i+e} on anchors i and q_{ij+e} on anchor pairs ij, then v=2|d|−|w| counts known positive incidences through e by inclusion-exclusion. The simultaneous p bounds on the sixteen translations by subsets of Q give the permissible activity of e; if v>0, that activity is forced. Since two (mode 0) or one (other modes) of the wholly exterior pairs may be exceptional, v may be as high as six but no larger. Mode 0 retains the original weaker early test that the union of pairs needing exceptional treatment has at most four endpoints; it enforces v≤6 in the final `test`. Modes 1,2 enforce v≤6 in pTest rather than the old v≤5 and still require activity when v>0. The preliminary pair cache permits up to eight if active and is only a relaxation.

For every exterior triple t, T_t is binary. If any anchor quartet extending t is positive, T_t=1. If any of its pairs is inactive, T_t=0. The activity enumeration tries both permitted values at each of the 36 exterior pairs, with total 50 or 51 including the other known pairs. For a triple whose pairs have total activity s, intersect the permitted T interval with [s−2−high(t),s−2−low(t)] by p(t)=s−2−T_t. Here [low,high] is obtained from all sixteen translations. At a completed assignment sum these lower and upper bounds plus the known T_{i+e} at an active exterior e. This sum interval must contain the actual Σ_{t⊃e}T_t=4a_e+b_e (each quartet contributes twice before the division by two). Therefore it must intersect [3,6] and may miss [4,5] for at most two active exterior pairs in mode 0 and at most one in modes 1,2. These are only necessary conditions, so no sign choices or endpoint constraints have been tacitly enforced. The final allowed misses are implemented by the thresholds ++required>2 and ++required>1.

The receipts give the following counts (mode, magnitude, cases entering the exterior assignment search, complete activity assignments, surviving ranges):
```
0 1  338     36      0
0 2   46 354598      0
1 1   35      1      0
1 2   24      2      0
2 1    6  25769      0
2 2    7      3      0
```
No claim is made here about two edges both touching Q.
