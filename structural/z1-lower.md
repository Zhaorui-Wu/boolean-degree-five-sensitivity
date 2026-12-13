# A lower bound F≥1 and the low-incidence budget

Here and in z1-d6.md use the z1-two.md derivative normalization at a low v: p=Δ_v f is ternary, complement-even, ordinary constant 1, ordinary linear coefficients −1, and its ordinary quadratic a_e=f(v+e)+1−f(e) is binary, including a_ab=1 because v is low. Let δ_v count DISTINCT negative quintic supports through v (not their magnitudes). Let r₁(v), r₃(v), r₅(v) denote incident half-defect costs due to exceptional singleton, cubic and nonnegative quintic coefficients respectively. Then

    δ_v + (3/2)r₁(v) + 2r₃(v) + (3/2)r₅(v) ≥ 3.                    (L)

Indeed if all incident residual costs vanish then δ_v≥3. The free and single cases and intersection-four unit case were described in z1-two.md. The full set of independent two-negative derivative exclusions for all magnitudes 1,2,3 is given by dual0, dual1, overlap3derivUnits, overlap4deriv (and its higher-magnitude continuation), treating respectively original intersections of sizes 1,2,3,4. The exact notes are literature/disjoint/dual0.md, literature/overlap1/dual1.md, [the independent six-core argument](../spectral/overlap3derivUnits.md) with spectral/overlap3deriv13.md and spectral/overlap3derivRest.md, and spectral/overlap4deriv.md with its scripts overlap4deriv, overlap4deriv3, fourier147. The corresponding residual quartics in p intersect in 0,1,2,3 labels. These are strictly local exclusions at c=s_v∈{1,2}, b_e=−t_{v+e} binary, all q through v baseline except the two negatives. All derivative identities, including the use of ordinary a_e rather than f(v+e), are as in z1-two.md. Magnitudes ≥4 cost ≥10 and cannot occur.

For incident residual cost one, z1-two.md supplies δ_v≥1 with a cubic departure. For δ_v≥2 with a sole singleton departure use [the singleton extension](../literature/singleton/singleton.md), which excludes both zero and one incident negative on the local derivative hypotheses. In the remaining case of a doubled positive quintic D through v, every pair vx with x another point of D must meet some further exceptional cubic or quintic by the private-tip argument of that note. There is no such residual here, so all four pairs must be in negatives. A single distinct negative would have to be D itself, impossible. Hence δ_v≥2. With incident residual cost at least two, (L) is automatic. This uses no old global residual guard.

Now F=0 implies s_a+s_b≥6, since the number of true ab-quartets is s_a+s_b+6F−6. This requires at least two half-units at endpoint singletons: at cost zero both values are 1 or 2, at total cost one their sum is at most five. Write c for the negative cost. By z1-three.md and z1-four.md we have c≥d≥4. Each unit of negative cost contributes at most five to the sum of (L) over the twelve low vertices. A unit of other cost contributes at most 15/2 (a singleton contributes ≤3/2, a cubic ≤6, a nonnegative quintic ≤15/2), and endpoint singleton costs contribute zero. Therefore

    36 ≤ 5c + (15/2)(6−c) ≤ 35,

a contradiction. This proves F≥1. The implication d≥4 uses the earlier stated external Markström–Talbot graph count premises.

The same argument if F=1 and d≥5 shows that endpoint singleton departures consume at most one unit: two leave only (5·5)+(15/2) < 33 for eleven low points. In particular not both endpoints have s=0 or below.
