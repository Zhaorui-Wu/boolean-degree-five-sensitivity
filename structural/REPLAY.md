# Structural part: dependency order, fixtures, and replay

All paths here are relative to the public proof root. Work in structural/ for the JavaScript runs. Each companion note explains the relaxation, completeness, symmetry and acceptance tests; this is an ordering guide, not a replacement for those proofs. Proofs refer to companion sections by their filenames (some extensionless). Source prefixes bool145-alternative- and bool145-construction-20261212- denote the alternative/ and construction/ trees respectively; literature/, computational/ and spectral/ keep their names. A historical path prefix ending in bool145/ simply means the proof root. These are mathematical proof files, not network inputs. The only published finite census used in this chapter is Markström–Talbot, unrestricted Figure 1, DOI 10.1002/jcd.20223, as detailed in upstream.md. The 75 masks credited to Towell in z1-near.md are embedded in z1-near.js; no download is needed. All 13-point base data for the structural tests are embedded in z1-d5.js (and, for the two-pair step, z2-direct.js). No independent regeneration of the published *counts* is asserted.

## Definitions and conventions

* f(X) denotes f on the indicator of X. Work initially only with f(∅)=0, f({i})=1, Boolean and real degree ≤5 on 14 coordinates. The normalization of z2.md §1 preserves **existence**. In 16(1−2f), the odd Walsh levels have signed integer coefficients s_i, t_T, q_A for |T|=3, |A|=5; square brackets on a coefficient array mean the sum over supersets. A false pair is a two-set on which f vanishes.
* H is the 3-graph of false triples; h_Q counts its triples in a quartet Q and h_P is also used for the codegree of a pair P (the subscript size distinguishes them). A free 3-graph has at most two edges in every quartet. In the one-pair chapter H′ deletes all triples on the sole false pair before measuring repair; in the all-pair-true chapter use H itself. The deletion distance d is the **minimum** number of edge deletions to become free, not the number of bad quartets. A maximum free subgraph G here means maximum among subsets of that H or H′.
* Half-costs are (s−1)(s−2)/2, t(t+1)/2, q(q−1)/2. Negative quintics q=−m contribute m(m+1)/2 to c. Other contributions total R=R₁+R₃+R₅. At v, δ_v counts distinct incident negative supports, not their total magnitude; r_j(v) counts incident residual half-cost at level j. A clean or ordinary point in an incidence selector may still see negative units; check the local definition. A pair is uncharged when no exceptional cubic or quintic contains it. Uncharged pairs need not have uncharged endpoints.
* A negative row is its five-element support. Johnson adjacency means overlap in four labels. In proofs using bad adjacency, also require at least three false triples on the overlap. A full cycle C_j has a fixed core triple and its remaining pairs form a simple cycle of length j. In the center selectors, δ,t,m usually mean row degree, number of connected components among the incident rows, and δ−t; this t is not an individual Walsh coefficient. A sole additional cost-one S,B,P denotes respectively s=0/3, t=+1/−2 or q=+2.
* All local derivative proofs use p=Δ_v f on 13 labels with the sign and coefficient convention of upstream.md §B. An actual overlap j of quintics becomes overlap j−1 of the corresponding local quartics. After normalization use a=binary ordinary pair activity, b=−t, integral half-sums T and signed quartics q. The two-variable distinction between active and uncharged is important.

## 1. Normalization

Read upstream.md §§A–C, z2.md §1, z1-near.md, z1-four.md, z1-three.md, z1-high.md, z1-petal3.md, z1-two.md, z1-d6.md, z1-lower.md and z1-d5.md. z1-repair.md gives the underlying component algorithm; the script z1-components.js strengthens its threshold through cost eight. Use the shorter *direct 38-class* z=2 verification of upstream.md §C here, not a 33-class extrapolation. For z=1 the longer, initially certified route is:

~~~
node z2-direct.js
node z1-near.js
node z1-repair.js
node z1-components.js
cat z1-near.js z1-cost.js | node
cat z1-near.js z1-joint.js | node
cat z1-near.js z1-catalog123.js z1-joint123.js | node
node link-test.js
node z1-d7-all.js
node z1-d6.js
node z1-d5.js
~~~

The first line checks z2-direct.json. Where a result is a printed table rather than a separate file, the expected numbers are given in the note. The d6 ledger is a JSON array of output rows. The d7-all pass includes all F=0..3; d7 alone covers only F=3. No large-petal hand proof assumes a manifold classification. In particular distinguish the point proof z1-high from the separate C3 argument z1-petal3. The z1-d5 coextension must delete the lesser-degree endpoint *in the repaired graph*.

The local derivative prerequisites at low points of z=1 are those in upstream.md §B. In increasing actual negative overlap use literature/disjoint/dual0, literature/overlap1/dual1, spectral/overlap3derivUnits plus overlap3deriv13 and overlap3derivRest, then spectral/overlap4deriv, overlap4deriv3 and fourier147. This explicitly avoids the superseded chart implementation in computational/overlap3. The δ=0,1 guards use literature/free/free, literature/single/single, literature/singleton/singleton and literature/pair/specialpair, under their stated local premises. The sole positive private-tip proof is reproduced in z1-two.md. No inherited large certification suite from an outside archive is necessary.

## 2. Global all-pair-true bounds

Once z=0 set v_Q=q[Q]/2=2−h_Q−f(Q), J=∑v_Q(v_Q−1)/2, K=∑max(0,h_Q−2), S=∑_P(6−h_P)². Read z0-shadow.md, z0-122.md, g97-proof.md, near26.md and g121-k23.md in this order. z0-shadow gives d≥8 and c≥9 from S+3K≤392, positive conflict prices, the component upper bound at c≤7 and the window lemma at c=8. Only the low-point guards on **units** are needed in that boundary case.

~~~
cat z1-near.js z1-catalog123.js z0-shadow.js | node
sed '/^console.log(JSON.stringify(coextend/d' z1-d5.js | cat - z0-window.js | node
sed '/^console.log(JSON.stringify(coextend/d' z1-d5.js | cat - z0-122.js | node
~~~

The sed command removes only the unrelated final z1 coextension print. The zero-codegree pricing and 476-root tests use the data verified in §1. The pair cap h_P≤6 and true-triple radial lower bound enter z0-122 via construction/h6.md. Importantly c≥9 is already available and no sharpened h=6 prism test is needed. Use z0-122 to exclude d=8 when the minimum degree of the optimum 122-edge graph is at most 24. The next tests address minimum 25 and ≥26.

The following three independent passes run, in order, g97.js, lowloss.js and near26.js. Each accepts a named callback rather than executing its expensive enumeration by default. Put this code before the respective file (e.g. via concatenation), replacing CALLBACK with shardOutput, lowOutput, nearOutput respectively:

~~~
function CALLBACK(shard,run) {
  const roots=run(10,x=>console.log(JSON.stringify(x)));
  for(let k=0;k<40;k++) console.log(JSON.stringify(shard(roots,k,40)));
}
~~~

Each k can be run separately. Check every k in 0..39; the input indices k mod 40 on the 42,677 layer-ten roots are disjoint and exhaustive. Each pass generates its own inputs from the single triple on three vertices. The three -parts.ndjson and -aggregate.json pairs give exact integer ledgers. The auxiliary lowloss-rescue36.ndjson and lowloss-compare.json document one checkpointed run. They are not necessary to generate the graphs. Do not conclude d≥9 from g97 alone: it shows minimum degree ≥26 for d=8. The degree sum then leaves only one degree-28 vertex or two degree-27 vertices above 26; the last two scripts cover respectively some pair loss ≤47 versus all pair losses ≥48. Together they exclude d=8. This does not depend on prior removal of negative magnitude three or four.

For d=9, use alternative/G121low for minima 20–22 (deleting a vertex leaves at most 101 edges) and g121-k23 for minimum 23. Prepend a declaration such as const lo=0,hi=438; to g121-k23.js and run the combination. For the 18 receipt rows instead use consecutive endpoints 0,25,...,425,438. This proves minimum ≥24 for **every** optimum repaired G121. The argument is not a claim about arbitrary free graphs.

## 3. Signed inventory

The exact numerical multiplicity census is upstream-counts.md with node upstream-counts.js and upstream-counts.json. It is independent of the chronological column ordering in z0-inventory.js/.json. The early 1,782 is a deliberately weaker initial enumeration, not the historical filtered starting count. Use upstream.md §D first: a hypothetical −4 is avoided by nine exterior derivative coordinates and only their local bounds are invoked. Their required weight 27 exceeds the 24 available. Now all magnitudes are ≤3. For the strengthened guard in upstream.md §F use literature/pair/specialunit, specialtwo, specialpairc, twopair and computational/cubic3-PROOF at their respective indicated magnitudes. The z0-inventory.md cost-guard-2 ledger and the new list after dropping −3 agree.

A short option for −3 is upstream.md §E, first version, using the proved d≥9. Its exterior δ=3 exclusion uses computational/ordinary-delta3-unit-index, the one-residual proofs just cited, alternative/pos56, literature/positive/pos78 and twoD, and the private-tip proof. It does not need δ=3 guards for mixed negative weights. The original independent marked-support route is z0-repair.md, including the separate zero-residual dependencies named in its final section. Its initial matching proof is useful in either order. These are **alternative** derivations, not mutually assumed premises.

After −3 the exact negative-type totals are 287 pure, 280 with one negative double, and 136 with two. The remaining row counts by unit multiplicity are explicitly given in upstream-counts.md. Enumeration of counts does not dispense with the unrestricted support/placement arguments.

## 4. Two negative doubles

Use z0-double-small.md, z0-double4.md, z0-double5.md and z0-double6.md in order. The no. of unit negatives u is 3,4,5,6 respectively. Run the following scripts separately, using their same-stem receipts or the tables in the papers:

~~~
node z0-double-small.js
node z0-double4.js
node z0-double5.js
node z0-double5-csp.js
node z0-double6-relaxed.cjs
~~~

The two 5-set boards have ≤8 H-triples by quintic inversion. The internal optimum repair cost is not assumed additive; the shared count-four case needs the explicit touch argument. The connected/isolated patterns and three terminal searches for u=6 are all required by this route. Use z0-double6-relaxed.cjs for all three searches and the updated counts at the start of z0-double6.md. The original JSON files preserve a stronger historical filter and are not comparison targets for the relaxed run. The guards, with their exact roles, are recorded at their use sites in z0-double6.md. They include alternative/{pos56,pos5dub,pos6mix,twoD2,twoD3,posDB}, literature/positive/{pos78,twoD}, literature/pairdual/mix3free, literature/tri/{tri111,tri1mixed,tri211}, spectral/{private3,privateMix,connected2111,U2011guard}. Do not extend an overlap-four lemma to other intersections.

For u=7 and u=8 use the direct incidence proof in [upstream-counts.md](upstream-counts.md#optional-direct-short-proof-for-two-negative-doubles-with-u78), with both ordinary degree-three indices and the specified mixed positive guards. This avoids any premise about an isolated double when two doubles meet only at the chosen label. The opening of [z0-double7.md](z0-double7.md) also gives a direct six-core replay of the exceptional singleton guard at weights 22.

**Historical diagnostics only.** Run node z0-double7A.js, node z0-double7B.js and node z0-double7C.js. B and C use the literal primary generators u7T421.js, u7T331.js, u7T322.js, u7T3211.js, their corresponding -parts.ndjson inputs and u7parity.js, kept in the same directory. Compare z0-double7A.json, z0-double7B.json, z0-double7C322.json, z0-double7C3211.json. A tail-only invocation is not exhaustive. The additional local certificate names and cases are in that proof, including literature/positive/{p110130-core,pd8a}, literature/pairdual/mix0, alternative/{P7end,P7revfull,P7mix22}, spectral/{connected2111mix,U2011,Dfull,Dnull}, computational/{twoU-PROOF,D3000-PROOF}. The G97 alternative on the last 38 is a consequence of the preceding graph tests. For u=8 the original direct certificate is the colored pilot in computational/.

**Compact late replacement:** the last section of upstream-counts.md excludes u=7,8 by counting from the complete ordinary local 111 and 211 indices in computational/, the local two-negative guards and the specific positive-double cases in alternative/H8332. This does not assume an ordinary 221 lemma. It is separate from the earlier full placement checks; retain the u=6 route above.

## 5. Low centers and charged stars

These are invoked by the later case ledgers, not needed to prove d≥9. For the geometric forcing of at least three uncharged partners use four-unit.md, four143.md, five43.md, fiveiso7.md. Their reference scripts are fouriso.js, four43.js, four143.js, five43.js, fiveiso7.js with companion JSON ledgers. The four143-r0…r7 half-open logs, fouriso-v2.ndjson and fiveiso7.ndjson are aggregated as specified there. The claims at δ=5 distinguish the actual two-component neighborhood equality from an arbitrary derivative. The active edge/triangle catalogs used here are the literature and spectral local proofs cited in these notes.

Selectors proceed pure14-triple.md → pure14-shared.md → pure14-bad.md → pure14-core.md (14 units or 13+S); pure13-B.md and pure13-P.md (13+B or P); pure12-S.md and pure11-S.md for multiple cost-one exceptions including S; H10-select.md for the one-double, ten-unit cases. Run the respective pure14-triple.js, pure14-shared.js, pure14-bad.js, pure14-core.js. For pure13-Pfast.js append a call to petalP(). The δ=3 local premisses and the nine-row component cap are externally indexed inside this package by computational/ordinary-delta3-unit-index and literature/unit10/d9pieces with literature/unit11/nineSmall. For sole B at δ=2 with units the full local index is literature/pairdual/sole-b-unit. A single cost-three exception in U11 is a different inventory, not an S-containing selector case.

Read sole.md then **sole-universal.md**. Concatenate sole.js, sole-universal.js, sole-tree-core.js, sole-universal-check.js in that order, then invoke verifySole(i,j) for each 6≤i≤j≤10. Consult sole-final.json for primary summaries and sole-universal-summary.json, sole-universal-keys.json, sole-universal-vec.json, sole-universal-last.json for the universal completion. The alternative five-inventory vector table alone is not the universal result. The archived summary, keys and scripts suffice to reproduce every primary and every tree; the large intermediate partial logs are not input fixtures. The 803 tails split into 787 primary support-tree completions, 15 unbranched coupled proofs and one split proof. Unsuccessful proposal iterations never constitute a certificate.

For an exceptional positive through the center read soleP.md through its **last** section. Concatenate soleP.js, soleP-universal.js, soleP-tree.js, soleP-check.js then invoke verifySoleP(i,j) for 6≤i≤j≤9. Compare the primary counts in soleP-final.json, the six trees in soleP-tree.json and the thirteen exact coupled prices in soleP-universal.json. The ordinary and positive cases both invoke the two-active-exclusion and triangulation inputs named there, including construction/triang, projective, and the corresponding adjacent-pair packets.

For the positive center with all three mutual roots active and signatures 777,876,877 read AP.md, concatenate AP.js, Pfirm.js, AP-check.js and call verifyAP("777"), verifyAP("876"), verifyAP("877"). Compare AP-777.json, AP-876.json, AP-877.json, AP-ledger.json. The five rooted trees in Pfirm-sample.json are part of the full replay, not an optional waiver of the hardest orbit. This step uses the positive-center two-active result and construction/active3 embedding proof. The remaining signatures and ordinary all-active tests are in the other proof chapters. No generic exception at the center is admitted by the ordinary bound; the positive-center result explicitly needs the n=3 or n=4 geometry of AP.md.

## Other alternatives

upstream-link.md contains a hand proof of the small-order link test and an alternate z=2 route. z1-short.md gives a shorter ending if one transfers the ordinary 111 derivative ledger directly to the one-pair low coordinates. Neither is a premise of the longer verified normalization above. The older z1-guards.md is a source comparison, not an independent local certificate for use here. Superseded chart-alignment code and incomplete trial runs are not proof dependencies.
