# Two negatives at actual intersection three: one exceptional cubic weight

Use the local derivative equations in mix1cross7.md, now allowing \(c=k_o\in\{0,1,2,3\}\), with the local support geometry specified here. Mark six labels \(M=S\cup X\cup Y\), where \(S=\{0,1\}, X=\{2,3\}, Y=\{4,5\}\). The 13-label derivative has exactly two negative quartics \(S\cup X,S\cup Y\) of magnitudes \(m,n\in\{1,2\}\), respectively. Every other quartic has coefficient 0 or 1. All activity variables are bits and all pair weights b are binary except exactly one \(b_e\in\{-1,2\}\). Thus the original quintics including o intersect in **three** actual coordinates. The exceptional cubic has support \(o+e\). No additional signed pair, positive quartic or negative departure is permitted at o.

## Cases with no change at the four wing labels

mix2base.js covers precisely two types e:

* mode 0: e a pair of the seven exterior labels (neither endpoint in M);
* mode 3: e the pair S of shared labels.

Use the independent six-label projection proof of spectral/overlap3deriv13.md, spectral/overlap3derivRest.md and spectral/overlap3derivUnitsWide.md, with the following modifications. In either mode, all pairs joining a marked label to an exterior label are ordinary and in neither negative. These completion graphs are empty or one 4/5-cycle. In fact **every** triple meeting the exterior contains an ordinary clean pair, including any triple containing e in mode 0. Hence all corresponding T are bits. The wing links and restored placements are unchanged: include the fictitious face only for magnitude 1 and restore signs by subtracting two copies for either magnitude. Every local \(L_i\) is at least six because \(2L_i-12\) is an even b sum at least −1. The totals \(49+c\) active pairs and \(36+c\) signed quartics still follow directly from the same equations; no step in that summation needs b binary. The code uses c only through the candidate total counts in levels. The ordinary independent swaps within S, X and Y preserve both types. Exchanging X and Y covers the transposed magnitude case without assuming a symmetry of any candidate function.

For a marked triple t let \(C_t=2T_t-\sum_{D\supset t,D\subseteq M}q_D\) be the count of exterior extensions. For a marked pair p let \(K_p=4a_p-\sum_{t\supset p,t\subset M}T_t\). Its sum of exterior T bits must belong to the following finite domain:
\[
 {\cal W}_p=\{K_p+b:b\in \mathcal B_p\}\cap\{0,\dots,7\},
 \quad \mathcal B_p=\begin{cases}\{-1,2\},&p=e,\\ \{0,1\},&p\ne e.\end{cases}
\]
Delete any total smaller than \(\max_{t\supset p} C_t\) or \(\tfrac12\sum_{t\supset p}C_t\), as each marked extension needs its exterior T bit and each such bit supplies two incidences. A set is represented by its eight-bit mask. In mode 3 this permits \(K_e=-2\) or 8 when consistent, as well as intermediate values. No clean-pair activity constraint is imposed on e in S. In particular \(a_e\) is tried both ways.

The exterior-column tests use forbidden w values only for domain {0}; require the possibility of a nonzero column bit if the domain disallows zero, and a zero if the domain disallows seven. In the multiset procedure mult keep a used count for every marked neighbor. A partial row retains the possibility of at least one allowed total between the used count and that count plus remaining slots (no further increment if no suffix entry has that bit). A leaf must realize an exact member at every position. The sum of incident exterior b bits at a shared label i is \(2L_i-12+\sum_{p\ni i,\ p\subset M}K_p-\sum_{p\ni i,\ p\subset M}W_p\) using the realized totals. It is between zero and the number of active exterior neighbors. All other histogram and local graph checks are unchanged because those cross pairs are ordinary. All seven-column multisets are exhausted. Graph completions undergo the ordinary arc test and complete shared-graph equality.

## Exterior-pair screen and parity

In mode 0 an exceptional exterior pair has simple even completion graph of size \(4a_e+b_e\). Negative size and size two are impossible, so e must be active, size 3 or 6. No single-cycle assumption is made there. Permit six known positive completions instead of five at each exterior pair during quickrest; positive incidence still forces activity. For each exterior pair test the translated p range for every marked subset, retaining both possible activity bits if applicable. In mode 3 all exterior pairs are ordinary.

For each surviving placement, finish7 selects any subset of the 15 quartets on six fixed exterior labels. Parity on each of their 20 triples then uniquely determines whether the quartet extending that triple by the seventh exterior label occurs, using the known marked counts. Thus at most 32,768 trials cover all completions. Filter by the total positive count \(36+c+m+n\). In mode 0 require exactly one exterior pair of size three or six and all other exterior pairs of sizes 0,4,5. In mode 3 require all sizes 0,4,5. Use activity iff size at least three, test the count and translated domains, require triple counts 0 or 2, and evaluate p everywhere if reached. Recording existence of a bounded survivor throws. Guard failures also throw, never count as exclusions.

## Ledger and reproduction

Run e.g.
~~~sh
node -e "console.log(JSON.stringify(require('./mix2base.js')(1,2,3)))"
~~~
Compare with mix2base-123.json; replace the three arguments by m,n,mode below. The six receipts are also supplied in order in mix2base.json. They do not rely on each other. For a single invocation with shared catalogs:
~~~sh
node -e "const f=require('./mix2base.js'); console.log(JSON.stringify([[1,1],[1,2],[2,2]].flatMap(([m,n])=>[0,3].map(e=>f(m,n,e)))))"
~~~
The mode-independent catalog cache is keyed on magnitude. Local pure-exterior lifts are keyed on the entire ordered code list and triple budget. Neither mode alters those catalogs. No chart/aligned-wing code is used.

The five columns combined under 'lifts' count simultaneous graph systems, those with allowable exterior triple counts, sufficient exterior parity capacity, valid one-bit translated exterior pair bounds, and viable total activity. ‘Parity’ counts cardinality-compatible words at finish7.

|m,n|mode|margins|wing trim|first|second|multisets|counts|arcs|lifts stages|parity|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|---:|
|1,1|0|1084|399|81|55|29987|2535|1937|4878 / 3800 / 1824 / 2 / 2|8980|
|1,1|3|1646|631|69|30|689|104|69|122 / 118 / 101 / 0 / 0|0|
|1,2|0|2993|407|22|7|7|7|7|10 / 10 / 10 / 0 / 0|0|
|1,2|3|3847|539|19|5|4|4|4|4 / 4 / 4 / 0 / 0|0|
|2,2|0|6347|316|17|0|0|0|0|0 / 0 / 0 / 0 / 0|0|
|2,2|3|7242|385|23|5|56|4|2|8 / 8 / 8 / 2 / 0|0|

Only mode 0 at (1,1) enters finish7. Its two systems together have 840, 1,470, 2,590 and 4,080 parity-derived words at singleton values 0,1,2,3 respectively. **None** passes the pair counts with exactly one exceptional exterior pair. All six cases are excluded; no other positions of e are asserted here.