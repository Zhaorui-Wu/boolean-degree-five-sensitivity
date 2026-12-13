# One magnitude-two negative quartic and one exceptional signed pair

Use the local hypotheses and notation of specialunit.md, changing only \(q_Q\) from −1 to −2. Assume \(c=1,2\), exactly one \(b_e\in\{-1,2\}\), and no other incident departures. Such a bounded derivative is impossible. Run

~~~sh
node specialtwo0.js > specialtwo0.json
node specialtwo12.js > specialtwo12.json
~~~

All non-Q triples, meaning triples not contained in Q, still have binary T: each has at least two pairs not contained in Q, at least one of them ordinary. The proofs of the marked pair and exterior filters in specialunit.md are unchanged.

The four links through labels in Q are now the **actual positive faces only**. In every such link the triangle on the three other labels of Q is absent, not adjoined as a fictitious face. It is forbidden in the enumeration. Its signed coefficient is −2, so every earlier subtraction of two copies of the marked triangle from the unsigned face set is retained. Consequently:

* Each marked vertex has unsigned degree \(4a+b+2\), hence ordinary alternatives 3, 6, 7 and exceptional alternatives 4, 5, 8, as before. A degree of one or two is impossible in a simple even graph. The number of faces is \(2L-4+2=2L-2\). If the exceptional partner is exterior its degree is still 3 or 6, with all disconnected possibilities included.
* At each edge of the true marked triangle, write r for half the unsigned incidence. The signed parameter is \(T=r-1\). In particular **r=0 and T=−1 are allowed**, unlike a link with a fictitious marked triangle. The range \(0\le r\le4\) is safe by the degree bounds. An individual positive extending such an internal triple requires \(2r>0\), now with no fictitious face consuming an incidence.
* The search starts with the marked vertices but no faces. At each all-even step where a marked vertex remains unfinished, choose the first such vertex and try all potential further faces on it with other old marked labels or newly introduced labels, except the forbidden core face. Ordinary completed cycles cannot be extended. With four marked vertices (mode 1), faces within the marked labels other than the core triangle are allowed even after all labels have been introduced. With just three marked vertices (mode 0), a further face must use a new label. Thus every possible extension is included up to relabeling. If no marked vertices are unfinished the usual ordinary component restart applies.
* In the internal p computation the coefficient of Q is −2. All activity counts, mixed-column implications, exterior bounds, exact tie restoration and one-exception charging are those of specialunit.md.

The first script is the same executable as specialunit0.js with the existing general link routine called at magnitude two. The second makes the same change to specialunit12.js and suppresses the fictitious face in initialization.

|l|bounded link leaves|histogram classes|labeled variants|first stars|complete exterior choices|after pair ranges|
|---:|---:|---:|---:|---:|---:|---:|
|0|1606|378|1911|46|354598|0|
|1|14221|2827|21956|18|1|0|
|2|5932|905|6308|7|3|0|

Mode 1 includes the 1606 ordinary links and 970, 11645 links of exterior marked degree 3, 6 respectively. Mode 2 includes the same ordinary links and 1400, 91, 2835 links of marked partner degree 4, 5, 8 respectively. Thus all three overlaps \(l=|e\cap Q|\) and both exceptional signs are covered.
