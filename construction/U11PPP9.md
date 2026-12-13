# PPP supplement: excluding a nine-row component without the nine-row theorem

This replaces **only** the appeal to the upper bound for a nine-row component in `construction/U11PPP.md`. Use the same preliminary assumptions except for that bound. In particular use the incidence accounting, the weighted bound D/2, private-tip and the local lower bounds there. We do not need an optimal-hit bound or any large component census here.

If some J-component U has nine rows in the e=8 branch, the other two rows A,B are isolated. The three positive doubles P₁,P₂,P₃ are called P's, as in the main proof. Since A,B cannot share any four-face, they contribute nothing to D. Now 9≤d≤D/2≤9, so **every U-row shares at least two different four-faces**. Split each label in U into effective copies as in the main proof. Each such copy occurs in at least two rows, since at least one of two shared faces contains that position. The total number of effective copies is 45−M=13−g where g=M−32≥0. We need at least seven different labels for nine distinct five-sets, so g≤6.

## A cycle

Join U-rows to their repeated four-faces in an incidence graph. Both sides have minimum degree at least two, so there is a simple cycle. Grow the component in cycle order first, then continue in any connected order. The last cycle row encounters two distinct faces already seen and introduces no new effective label. Starting with five and adding at most one per other step gives at most twelve effective labels. Hence g≥1.

If g=1, the cycle must use the whole component, else the last added row after the cycle must add a label and give a forbidden effective singleton. Read all nine rows in cycle order. Consecutive rows, including the last and first, change by one swap. Each effective label not present throughout uses at least one of the nine entries in these swaps. Thus at least three of the twelve effective labels occur on every row. Four universal labels would give only one repeated face per row. With three universal, the other nine occur 45−27=18 times in total and each occurs at least twice. All effective labels therefore have degree 2 or 9. But M=33 forces a concentrated point by M≤32+b. Its unique effective copy in U has degree six: it has no occurrences in A,B since all six occurrences are connected. This is impossible.

## Occupancy on the two isolated rows

For g=2,…,6 run the standalone `construction/U11PPP9.js`. From the proof-pack root:

```sh
node -e 'const c=require("./construction/U11PPP9.js"),r=require("./construction/U11PPP9.json"); require("node:assert/strict").deepEqual(c(),r); console.log("PPP9 OK")'
```

For each label choose d₀=0,…,9 occurrences in U, k connected copies there, and h=0,1,2 occurrences on A and B. Thus 2k≤d₀, and k=0 iff d₀=0. Total incidence and local component count are δ=d₀+h and t=k+h. The earlier low cases (4,4) ordinary and (3,3) single-P cannot occur since t=δ would give d₀=0, leaving δ≤2. The rules of the main proof therefore give the following relaxed minima. For ordinary labels we additionally enforce t≥3 if δ=5.

| P membership | minimum δ | minimum δ+t |
|:--|--:|--:|
| ordinary | 5 | 7 |
| single-P | 4 | 6 |
| weak PP | 2 | 4 |
| strong PP | 2 | 3 |
| triple-P | 1 | 2 |

Use the same 43 P diagrams as in the main proof. With o ordinary and z strong PP labels, the total loss above these minima for δ+t is o+z−4−g. This follows by adding the bounds and using Σδ=55, Σt=23−g. Only nonnegative losses within this limit are generated. Assign local choices in sorted order within each P-membership atom. Require Σh=10, at most three labels with h=2 by isolation, Σd₀=45, Σk=13−g. The code uses the remaining versions of these counts, notably the necessary condition 2Σk≤Σd₀ on labels still to assign.

Enumerate both possible rows for each h=1 point (break the initial A,B symmetry), enforcing sizes five, no collision with a positive double, and intersection at most three. A point outside U must share a row with every label with which it shares exactly one P. Also, for each triple T in all three P's, q[T]=4f_T−t_T≤5 while the three doubles contribute six. Thus T needs a negative row through it. If any T-label is outside U, that row must be A or B.

| g | role profiles | placements passing these tests |
|--:|--:|--:|
| 2 | 454 | 1 |
| 3 | 24 | 0 |
| 4,5,6 | 0 | 0 |

In the sole remaining placement (decimal masks P=31,47,55, A=12295, B=15872), the triple T common to all P's lies entirely outside U and each of its labels lies on just one isolated row. The checker explicitly verifies that property for every retained placement. Exactly one negative contains T. Consequently q[T]=5 and there are no further positive coefficients through T. Pick x in that negative row outside T. Then q[T+x] is odd, being a sum of doubled positives and exactly one −1. This contradicts q[Q]=2(2−h_Q−f_Q) for every quartet. Thus the nine-row branch required by PPP is excluded independently.
