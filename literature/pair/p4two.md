# Three exceptional pairs with singleton 2

Use literature/unit9/p4path.md and the same derivative identities, with \(s_v=2\), hence total pair activity 51, and all other hypotheses unchanged. The three distinct exceptional signed b pairs are −1 or 2, each label meeting at most two. The derivative quartics are binary and T is binary; the latter follows automatically unless the b pairs are a triangle. The covered shapes include a matching, a two-edge path plus a disjoint edge, a three-edge path, and a triangle conditional on binary T. No other departure incident to v is allowed.

The same minimum-degree proof uses \(\sum L_i=102<8\cdot13\), so the minimum is still six or seven; \(L_i\ge6\) by the same pair bound. The only computational change to p4path.js is testing the activity total 51, not 50. No step of the script uses a path marking beyond the per-vertex maximum of two, three total exception charges, and binary T. Run eval(source)() or require('./p4two.js')(), compare p4two.json.

|d|marked degrees|tuples|pass activity|pass interior|columns|bounded|multisets|
|---|---|---:|---:|---:|---:|---:|---:|
|6|none|509332|4135|4099|27926|15510|0|
|7|none|694247|2045|2010|10600|4620|0|
|7|3|45495|253|217|1324|556|0|
|6|3,3|1192|68|68|414|260|0|