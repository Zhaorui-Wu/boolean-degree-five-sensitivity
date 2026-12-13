# A direct one-negative derivative check

## Statement

In the self-dual all-pair-one branch of (14,5), assume zero residual as specified in dual0.md. Explicitly \(f\) is Boolean of real degree at most five on 14 variables, \(f(0)=0\), \(f=1\) on all singletons and pairs, \(f(\bar x)=1-f(x)\). For \(16(1-2f)=\sum k_A\chi_A\), singleton \(k\) lie in \(\{1,2\}\), triple \(k\) in \(\{-1,0\}\), and nonnegative quintic \(k\) in \(\{0,1\}\). Then no coordinate o belongs to exactly one negative quintic of magnitude \(m\in\{1,2,3\}\). There is no restriction on the arrangement of negative quintics not containing o, and no assumption about the negative incidence of other coordinates. This check replaces any appeal to the archived one-negative-exclusion proof for **this residual-zero claim only**. It does not assert novelty of that exclusion or cover positive residual.

Run the self-contained finite enumeration:

~~~sh
node single.js > single.json
~~~

All code from pair1 through enumerate is identical to the corresponding functions in dual0.js. See dual0.md for the full coefficient derivation, link catalog proof, restoration of labelings and ties, and four-link star checks. Here are the details needed to transfer those results and complete the one-negative case.

## Why the first star still covers all candidates

Write \(p=\Delta_o f\) on thirteen labels and let Q be its only negative quartic, with coefficient \(-m\). With
\(a_e=f(o+e)\), \(b_e=-k_{o+e}\), \(q_D=k_{o+D}\) on quartics, \(T_t=\tfrac12\sum_{D\supset t}q_D\) on triples, we have
\[
 p(S)=1-|S|+\sum_{e\subseteq S}a_e-\sum_{t\subseteq S}T_t+\sum_{D\subseteq S}q_D,
 \qquad |p(S)|\le1.
\]
All T are integers, \(\sum_{D\supset e}q_D=4a_e+b_e\), \(\sum a_e=49+k_o\in\{50,51\}\), and \(\sum_{D\ni i}q_D=2L_i-4\) for \(L_i=\sum_{e\ni i}a_e\ge6\). These formulas are independent of the number of negative quartics. A pair e in no negative has a simple even completion graph with \(4a_e+b_e\) edges; it is empty, a 4-cycle or a 5-cycle. In particular each T containing such a pair is a bit and is zero if that pair is inactive.

Each vertex of Q still has precisely one negative in its own link. Its catalog, the internal Q states, exterior columns, histogram matchings, and lifts through the four ordinary links are unchanged. They determine all coefficients of p touching Q. For exterior sets \(Y\subseteq E=Q^c\) of size up to nine, the intersection I(Y) of the sixteen intervals \([-1-\Delta_X(Y),1-\Delta_X(Y)]\), \(X\subseteq Q\), where \(\Delta_X(Y)=p(X\cup Y)-p(Y)\), must contain p(Y); the differences are known. All interval tests of dual0's first star still apply. In pTest the allowance of up to three extra positive incidences from a possible second negative, and the restriction that the forced labels of that second negative must number at most four, are harmless: **no pair in E actually lies in a negative**, so no such extra incidence is needed and no label can be forced. No second-star routine is used.

## Exterior-pair check

Let \(v_e\) be the known number of positive quartics through exterior pair e touching Q. It is
\(2\sum_{i\in Q}T_{i+e}-\sum_{ij\subseteq Q}q_{ij+e}\), since a quartic with two labels in Q was counted twice. Thus \(v_e>0\) forces \(a_e=1\), and \(v_e\le5\). Any exterior triple t already contained in more than two known positives is impossible. The field potential counts first stars that pass these immediate tests including the requirement that a forced activity not conflict with the pair interval.

Assign the 36 exterior activity bits. Each is allowed only if \(p(e)=-1+a_e\in I(e)\) and satisfies the preceding incidence requirement. Require the total number of active pairs on all thirteen labels to be 50 or 51; the code prunes when even the independent minima and maxima of unassigned bits miss that range. The exact total is checked once more at a complete assignment.

As soon as the final pair of a triple t is assigned, write \(s_t=\sum_{e\subset t}a_e\) and \(c_t=1\) if a known positive contains t, 0 otherwise. If \(I(t)=[l_t,h_t]\), then \(p(t)=-2+s_t-T_t\) and every pair of t is in no negative. It follows that
\[
 \max(c_t,s_t-2-h_t)\le T_t\le
 \min({\bf1}_{s_t=3},s_t-2-l_t).
\]
Reject an empty interval. The field complete counts assignments reaching all 36 pairs. Finally, for any active exterior pair e, double-counting incidences gives
\[
 \sum_{t\supset e}T_t=\sum_{D\supset e}q_D=4+b_e\in\{4,5\}.
\]
The terms with third label in Q are known and binary. Add the lower bounds and upper bounds just computed for the remaining terms. If this range misses [4,5] for **any** active pair, reject. No assumption of independent simultaneous attainability is needed.

## Counts

|m|first stars|potential|complete|after final pair ranges|
|---:|---:|---:|---:|---:|
|1|338|60|36|0|
|2|46|42|354598|0|
|3|160|4|0|0|

The terminal column is empty for all three magnitudes. The proof uses no signed assumption on quintics through any other coordinate besides those already stated, and no outside computational certificate.
