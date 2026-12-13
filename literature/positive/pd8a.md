# Doubled positive meeting one and three private labels of disjoint negatives, one-label side of magnitude two

The hypotheses are those of p110130-core.md on the 13-label derivative at o (c=1 or 2, all a,b binary, the stated local equations). The only nonbinary quartics are
\[
 q_Q=-2,\quad q_R=-n,\quad q_D=2,\quad Q\cap R=\varnothing,\quad |D\cap Q|=1,\quad |D\cap R|=3,
 \qquad n=1\ \text{or}\ 2 .
\]
Thus original negative intersection is one, and the single D label belongs to the **heavier** side if the magnitudes differ. Neither case permits a solution.

The standalone verifier is pd8a.js. Separately run
~~~sh
node -e "console.log(JSON.stringify(require('./pd8a.js')(1,3,2,1)))"
node -e "console.log(JSON.stringify(require('./pd8a.js')(1,3,2,2)))"
~~~
Compare to pd8a-21.json and pd8a-22.json respectively. Each process starts with an empty catalog cache.

Use p110130-core.md through the signed union and projected columns. In the first marked link m=2,r=0, and on each of the three others m=n,r=2. For m=2 omit the fictitious triangle; for m=1 include it. In either case the effective correction is minus two copies on the negative triangle and plus two on the doubled triangle. Thus \(2L_i-4\) unsigned faces, marked degrees and even-edge rules are unchanged. A mark in their intersection can have degree zero for m=2 but not m=1; the enumeration includes zero when allowed. Signed triple T values in any anchor record are in −1..3, and projected q values in −2..1; the shifted base-eight encoding remains injective. Reject a projected tuple immediately when its signed sum on quartics meeting D exceeds 38. Every admissible column excludes common negative membership because Q,R are disjoint.

For the full lift, use pos78.md from “Restore positive quartics” through the end of “Signed interval and integer checks”. The four private anchors are precisely D; all negative quartics already meet the anchors and their positions are fixed by the membership bits. In variants exclude the marked negative triangle from the ordinary faces regardless of its magnitude; material restores the actual signed weights −2,−n,+2. The remaining nine labels contain only binary unknown quartics. All interval formulas involve signed known sums, so do not require unit negatives. In particular a wholly exterior triple inside a heavy negative can have T=−1: the lower bound is \(\lceil D_t/2\rceil\) using the **signed** known count, without clamping to zero. Triples with a clean pair still have 0 or 1, and all other triples have upper bound 2 from \(p(t)\ge-1\).

|n|projected counts|core tuples|bounded on D|matched column multisets after sum bound|full lifts|pair-count passes|all exterior slices|integer survivors|
|---|---|---:|---:|---:|---:|---:|---:|---:|
|1|187,15,15,15|9723|9723|0|0|0|0|0|
|2|187,100,100,100|201868|191428|483|2220|63|9|0|

The m=2,r=0 catalog has 4,557 unsigned leaves, 4,221 bounded; m=1,r=2 has 11, m=2,r=2 has 373, both unchanged by the final bound. All nine final cases contradict an integer interval row; guard failures or a surviving fixed point throw. Together with p110130-core.md and the unit 1,3 case of pos78.md, this covers the 1,3 placement in either orientation for magnitudes in 1,2, not the remaining 2,2 placement.