# Twelve negative units: BB and BP selectors

Use pure12-common.md throughout, including actual Johnson adjacency and all named inputs. Then BB forces O, and BP forces O or P. As in that note, assume neither selector occurs.

## BB

Let ℓ be the number of ordinary low labels, so ℓ≤1 by the weighted matching bound. Baselines for degrees are 4 at these labels, 5 at the other ordinary labels, 3 at each B-only label and 2 at shared labels. The excess over these baselines is
\[
 E=60-[5(8+x)-\ell+3(6-2x)+2x]=2-x+\ell\le3.
\]
Thus b≤3. By (1), M≤35, so e≤8. The common part excludes e=8. For e=6 or 7 we require at least two full components. Every core point of a full cycle costs at least one excess unit by the ordinary full-core bound, the B-only full-core bound, or (for shared points) by the mere size of the cycle. Thus just three distinct labels can serve as cores. If c=9−e, disjointness of full cores already contradicts this. Otherwise e=7,c=3, forcing the same triple for all three cores and degrees at least nine on that triple. This costs more than three excess units. Hence BB forces O.

## BP

Here M≤30−x+b and b≤6, so e≤9. If e=9, M=36 with b=6, contradicting the j=0 case of the common part. The common part excludes e=8.

At e=7 at least two cycles are full. A concentrated point would require a component of size ≥6, leaving at most two nonanchors elsewhere; thus the only possibility would be a full C6 and a full C3, with d=9, impossible by the six hits on a C6 core label. So b=0, and 30≤M≤30−x. This forces x=0, equality everywhere in (1), exactly two full cycles, d=9, and minimum merger sum 4(r−1) on every nonfull component of size r. The cycles are C3s or C4s and have disjoint cores. Every B-only point has δ+t=4, so δ=3 and it cannot be a full core point. Every ordinary point has δ+t=8. If an ordinary point is on a full core, then δ≥6, so t≤2. As δ>4, it must occur in exactly one other component, with its rows connected there; in fact δ=6, t=2. If the core cycle has length j=3 or 4, then at least two rows occur in that other component. A second full cycle could only give two such rows as a petal (cores disjoint), so j=4, and the two full-cycle repairs allow 4+1 hits at this point. A nonfull component allows 6−j−1 hits by the minimum-merger statement of pure12-common.md. Again five hits are possible, a contradiction. No ordinary label can belong to a core. The five P-only labels cannot supply the six required distinct core labels.

Finally e=6 requires three full C3s and three singleton rows, d=9. Hence Σt=3·6+3·5=33, since each label used in a cycle has one connected role in it. Every ordinary label has t≥3: otherwise δ≥6 requires two core roles, forbidden. A B-only point has t≥2 since δ≥3 and an exclusive C3 core is impossible. A P-only point likewise has t≥2 by δ+t≥6. A shared point has t≥1. This yields
\[
 \sum t\ge3(6+x)+2(8-2x)+x=34,
\]
a contradiction.
