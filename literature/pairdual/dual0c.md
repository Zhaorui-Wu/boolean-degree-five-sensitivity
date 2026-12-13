# Two disjoint negative quartics with an exceptional singleton

Use the local derivative setting and proof of disjoint/dual0.md except \(c=k_o=0\) or 3. The only two negative quartics Q and R are disjoint, with magnitudes m,n in \(\{1,2,3\}\). No other incident departure is allowed. Then no such derivative is bounded. Run

~~~sh
node dual0c.js > dual0c.json
~~~

The earlier proof through the five-label parity solve is unchanged except that activity totals now range from 49 to 52 as an initial relaxation. The exact positive count at the parity test is \(36+c+m+n\), with only c=0 or 3 allowed. The first stars number 338, 58 and 160 at m=1,2,3 respectively.

Only the ordered pair (1,1) reaches any feasible five-label assignment among the nine ordered cases. Its 2048 candidate bijections have 512 parity-consistent lifts, each with one choice meeting the exact positive budget. To test these lifts, retain the chosen map R from the second quartet to its positions outside the first. Try every bijection of the four opposite column positions back to the first quartet. The other five labels already have their bijection from the parity test.

In full0c the function star recovers the positive quartics touching the relevant core. Those with three core labels come from the column s bits, those with two from d.e, and those with one from d.b. Check exact agreement on all positive quartics meeting both cores. For a match, take the union, assign the two negative coefficients, and add the quartics wholly on the remaining five labels according to the chosen parity mask (each bit specifies inclusion of the quartet omitting that label).

There are 64 agreeing lifts. In each one, recompute \(c=\sum q_D-36\), require all pair sums in \(\{0,1,4,5\}\), set the activity to one precisely at 4 or 5, require all triple sums even and check the exact activity total \(49+c\). All 64 pass. Substituting all q, the resulting a and the signed half-sums T into the full p polynomial, a subset-sum transform tests all 8192 values. Every lift violates the bound. The six parityAndBudget fields are candidate bijections, parity-consistent, parity masks with exact budget, quartic-compatible lifts, lifts with exact incidence and activity totals, and bounded lifts.
