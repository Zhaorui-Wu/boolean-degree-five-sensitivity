# Two negative quartics sharing one label, exceptional singleton

Use exactly the local setting and proof of overlap1/dual1.md, but \(c=k_o\) is 0 or 3, and \(m,n\in\{1,2\}\). No other departures are allowed. The checker rules out every such bounded derivative. The actual quintics intersect in two labels.

Run `node dual1c.js > dual1c.json`. All local triangle link and star bounds are unchanged: the incidence identities at vertices, pairs and triples are independent of c. At pairTest the required number of active unknown pairs is provisionally in [49,52] minus the known active count. At closure, given k positives touching at least one of the six private labels, set \(\ell=36+m+n-k\). The exact number v of positive quartets remaining on the seven other labels must be \(\ell\) or \(\ell+3\). Enumerate the same binary parity solutions and test that size, then require total activity \(49+v-\ell\), not merely an interval. Evaluate the resulting p on all 8192 arguments as before.

The upper-triangular exchange of the two negatives is legitimate as there is no exceptional pair or quartet to orient. The full receipt is a flat list of 62 root records. The per-case sums of the eight terminal counters defined in dual1.md are

|m,n|roots|union|budget|private|preliminary|parity size|triple degrees|pair and activity|bounded|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|1,1|8|3697|706|706|81|23|23|7|0|
|2,1|27|3|1|1|0|0|0|0|0|
|2,2|27|1|1|1|0|0|0|0|0|
