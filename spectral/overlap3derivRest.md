# Six-label derivative check for actual overlap three: (2,2), (2,3), (3,3)

Under the same normalized coefficient assumptions as overlap3deriv13.md and overlap4deriv.md, no coordinate of degree exactly two in the negative quintic supports can have its two incident negatives intersecting in three original labels, with respective magnitudes (2,2), (2,3), or (3,3). These supports intersect in **two** labels after differentiation.

Use overlap3derivRest.js and its receipt overlap3derivRest.json. The six-label core construction, histogram matching, common-bit support deletion and shared-link reconstruction are exactly those of overlap3deriv13.md. The following changes and final checks apply.

* For magnitude 2 use the single-negative links **without** a fictitious face. The signed system is the positive link minus two copies of the distinguished triangle. The marked degree choices 3,6,7 are the same as for magnitude 1; the same incidence formulas hold by pair1. There are 1,606 generated representatives, 693,792 marked placements, 2,429 marked profiles, and 13,875 profile/histogram records. Magnitude 3 uses the same conventions as in overlap3deriv13.md.
* As before we use just the eight swaps within A, X, Y. We do **not** quotient by interchanging X,Y even if the magnitudes agree. Discarding less symmetry merely repeats equivalent searches.

## Ledger to the two shared links

    m n   joint      canonical    bounded    margins   wing trim   first   second
    2 2   1011536       133235       7616       6347         316      17       0
    2 3    616771        81421       3159       2733         113       4       2
    3 3    470168        61681       1336       1148          29       0       0

Only (2,3) needs further work. Its two remaining cores have 14 exterior column types in total. The rest of this note explains exactly how they are tested. The method is the same as the histogram-to-graph reconstruction in overlap4deriv.md, now with six marked and seven exterior labels.

## Completing the mixed supports

Try a multiset of seven exterior columns in nondecreasing index order. For each of the six marked vertices retain precisely the histogram records capable of supplying each tuple multiplicity used so far. Once the last eligible column carrying a given tuple is skipped, a record requiring another copy cannot survive. Equality of counts at all projected positions is then automatic at depth seven. Sorting heuristics affect only ordering. BigInt masks index records without a 32-bit width restriction.

For the positive quartic counts \(N_j\) with j marked labels, \(N_4\) and \(N_3\) are fixed by the core and the s bits respectively. For each marked i compute
\[
 L_i=\sum_{j\in B\setminus i}a_{ij}+\sum_{v\in E}a_{iv},\qquad
 n_i=2L_i-4-\sum_{D\subset B,\ |D|=4,\ i\in D}q_D
          -\sum_{v\in E,\ j\in B\setminus i}T_{ijv}.
\]
Thus \(N_1=\sum_i n_i\). Also
\[
 N_2=\sum_{v\in E,\ ij\subset B}T_{ijv}-\tfrac32 N_3 .
\]
Indeed a positive quartet with exactly two marked labels contributes two incidences to the sum of \(2T\), and a positive with three marked labels contributes three. Let \(A_M\) be the activity count on all pairs meeting B. Require that \(k_o=1\) or 2 permit both
\[
 A_E=49+k_o-A_M\in[0,21],\qquad
 N_0=36+k_o+m+n-\sum_{j=1}^4N_j\in[0,35].
\]

Reconstruct all graph systems at each marked vertex i using the local procedure in overlap3deriv13.md, with exactly \(n_i\) exterior triples. This reconstruction can ignore further restrictions of the original wing model, since it is only a necessary test. A sorted code list gives a convenient order for the labels: applying the inverse order to all graph edges and triples covers the actual labels even at ties, since every labeled completion of the sorted list was enumerated. Discard any system lacking a counterpart at some other marked j with identical \(G_{ij}\). Try every simultaneous choice of systems with equality of each shared graph. Each such choice fixes all signed quartics meeting the six-label core.

For exterior triples t, their known positive count cannot exceed two, and at most \(4N_0\) can have odd known count. For an exterior pair uv let \(W=\{i:T_{iuv}=1\}\) and \(G=\{ij:q_{ijuv}=1\}\), with i,j marked. Its already known positive count is \(2|W|-|G|\); require at most five and force activity when this is positive. For every U⊆B test
\[
 p(U+u+v)=p(U)+\delta_u(U)+\delta_v(U)+a_{uv}
           -|W\cap U|+\#\{ij\in G:ij\subseteq U\},
\quad \delta_w(U)=p(U+w)-p(U).
\]
A single bit \(a_{uv}\) must keep all 64 values in [−1,1]. Finally one could test the total exterior activity range, but no placement survives to it.

The two (2,3) roots give three multisets, all count- and individually graph-compatible, and four simultaneous graph placements. All four pass the exterior triple tests and fail on an exterior pair. In two placements the expression before adding its bit takes both −2 and +1; in the other two it takes −3. No tail completion can repair these one-bit contradictions.

The peak single-star visits are 47,856 and 17,253 for magnitudes 2 and 3 respectively, below the guard of 200,000,000. The shared multiset procedure mult takes at most 8,795, 6,623 and 540 visits for the respective magnitude pairs, below 10,000,000. The final multiset procedure covers visits 23 nodes over both (2,3) roots, with a maximum 15 below 2,000,000. All guards throw on truncation; none triggered.
