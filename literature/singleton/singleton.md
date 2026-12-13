# Exceptional singleton c=0 or 3, otherwise ordinary at one coordinate

This is a local extension of free.md and single.md. The marked coordinate o may have \(k_o=c\in\{0,3\}\), departure cost two in \((k_o-1)(k_o-2)\). Assume \(k_{o+e}\in\{-1,0\}\) at all incident triples and \(k_{o+D}\in\{0,1\}\) at all incident quintics except for at most one negative of magnitude 1, 2, or 3. Keep the self-dual all-pair-one degree-five assumptions, or just the local derivative conditions below. These hypotheses are impossible. There is no assertion where a second incident coefficient also departs from its prescribed range, or where two or more negative quintics contain o.

In local terms, \(p=\Delta_o f\) on thirteen labels satisfies \(|p|\le1\) and
\[
 p(S)=1-|S|+\sum_{e\subseteq S}a_e-\sum_{t\subseteq S}T_t+\sum_{D\subseteq S}q_D.
\]
Here \(a_e,b_e\in\{0,1\}\); q is binary with at most the one negative specified above. The local equations are
\[
 2T_t=\sum_{D\supset t}q_D,\quad T_t\in\mathbb Z,\qquad
 \sum_{D\supset e}q_D=4a_e+b_e,\quad
 \sum_{D\ni i}q_D=2L_i-4,\quad L_i=\sum_{e\ni i}a_e\ge6,\quad
 \sum_e a_e=49+c.
\]
All follow exactly as in dual0.md without using any restrictions on nonincident coefficients. In particular the \(49+c\) activity total is the **only** changed input. It equals 49 or 52. No positive-quartic budget is needed in the tests below.

Reproduce the two self-contained scripts using

~~~sh
node freec.js > freec.json
node singlec.js > singlec.json
~~~

## No negative

Apply free.md with the following changes. For 49 active pairs the minimum degree d is 6 or 7; for 52 it may also be 8, in which case every degree is 8 because \(13\cdot8=2\cdot52\). At d=8 run all nine raw minimum-link leaves and restrict the neighboring catalogs to V=8 by this equality. The exterior row code now needs at most \(1+8+\binom82=37\) bits. Its high 28 bits are extracted by exact integer division, not a 32-bit right shift. The mask of pairs itself has only 28 bits. The activity test now accepts total 49 or 52 and records the following counts separately by c after this test and the internal p bound. As in free.md the rows for d=7,8 give counts **per** minimum-link leaf.

|c|d|leaf count|retained tuples|columns|bounded columns|full multisets|
|---:|---:|---:|---:|---:|---:|---:|
|0|6|1|9|45|36|0|
|0|7|3|10|50|30|0|
|3|6|1|48|384|240|0|
|3|7|3|65|395|250|0|
|3|8|9|4|22|0|0|

## One negative

Use precisely the four-link and exterior-pair checks of single.md. In pTest and the partial exterior activity search use the envelope \([49,52]\) instead of \([50,51]\); at a complete assignment require **exactly** 49 or 52. The envelope is only a relaxation, and the first-star enumeration is rerun, not copied from the zero-residual ledger. The two complete columns count all 36-pair assignments that reach the final pair-range test.

|negative magnitude|first stars|potential|complete c=0|complete c=3|after final pair ranges|
|---:|---:|---:|---:|---:|---:|
|1|338|60|6|15|0|
|2|58|42|284222|65544|0|
|3|160|4|0|0|0|

The tests use no earlier no-free or one-negative exclusion and no global residual bound.
