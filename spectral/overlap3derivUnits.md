# Six-core proof supplement: actual overlap 3, weights (1,1) and (1,2)

Use the hypotheses of overlap3deriv13.md and overlap4deriv.md. In particular the derivative has ordinary singleton \(k=1\) or 2, binary b, ordinary positive quartets, and exactly two negative quartets with masks 15 and 51 on six marked labels, sharing bits 0 and 1. The weights are (1,1) or (1,2). No symmetry interchanging the two negative quartets is used, even for (1,1).

Run node overlap3derivUnits.js; exact output in overlap3derivUnits.json. Its six-core procedure, histogram comparisons, terminal column lifting and two-column tests are those in overlap3deriv13.md and overlap3derivRest.md. This code uses an independent six-core projection with the single-negative catalog pair1; it never relies on a paired-wing chart or inherited exterior b array.

**Signed conversion.** At a wing vertex i lying in only its own negative let T be the distinguished triangle of its link. For weight one the represented link X consists of the positive triangles plus T; for weight two it consists of the positives only. The signed link in both cases is \(X-2T\). At distinguished vertices the represented degrees are 3, 6 or 7, and the signed pair sums are respectively 1, 4, 5; therefore activity is the test for degree at least six. At an edge of the distinguished triangle the signed T-coefficient is half its represented incidence minus one. Other edges use half their incidence. At the triangle itself the signed quartet value is minus its assigned weight. Both opposite labels are placed in all possible ways, including unused slots.

    weights     joined   canonical    bounded   margins   four-wing   shared 1   shared 2
    1 1         120342      15862       2355      1084      399          81         55
    1 2         323509      42716       4604      2993      407          22          7

For (1,2) all seven column multisets pass the count and individual graph support tests, giving ten simultaneous systems. All ten fail the translated exterior pair test. For (1,1) the 29,987 multisets give 1,765 passing counts and 1,234 retaining individual graph support. The 3,123 simultaneous systems give 2,705 after exterior triple maxima and 1,347 after parity capacity. Exactly two pass the translated pair inequalities and activity totals. Each needs 12 remaining positive quartets if \(k=1\), or 13 if \(k=2\).

**Parity tail.** Label the exterior positions 0 through 6 in column order, and order triples and quartets by increasing mask. Let \(c_t\) be the already fixed positive completions of exterior triple t, and
\[
 h_e=2|\{i\text{ marked}:T_{ie}=1\}|-|\{ij\text{ marked}:q_{ije}=1\}|
\]
the already fixed count of each exterior pair e. Every remaining quartet is a binary choice on these seven labels. Enumerate the bits of the 15 quartets avoiding label 6. For each of the 20 triples avoiding label 6, the bit of its completion with 6 is forced by even triple sums:
\[
 x_{t+6}=(c_t\bmod2)\ \mathrm{XOR}\
    \bigoplus_{D\supset t,\ 6\notin D} x_D.
\]
Function finish7 enumerates all 32,768 free words and restores the twenty determined bits by this identity (XOR recurrence dropping the lowest free bit). No assumptions about the other triple parities are needed for the exclusion.

Exactly 2,030 words in each system have one of the two admissible sizes. **None** has
\[
 h_e+\sum_{D\supset e}x_D\in\{0,4,5\}\qquad\text{for every exterior pair }e.
\]
Every exterior pair is clean and size one is impossible for its simple even completion graph. This excludes the remaining two systems. Later terminal tests in the code are not reached. The first two entries in each finishes row count supports of the right size and those passing these pair sizes.

The largest mult calls take 3,063 and 28,232 visits respectively, against a limit of ten million. Covers maxima are 48,682 and 23 visits against the two-million guard. Catalog and enumeration guards throw on truncation. None triggers.
