# Two exceptional cubic pairs and a nonordinary singleton

This is the extension of twopair.md to \(s_o=0\) or 3, with the same hypotheses on the rest of the derivative at o. In particular all incident quintics are binary, exactly two incident cubics have coefficients in \(\{-2,1\}\), the other incident cubics are ordinary (−1 or zero), and no hypothesis concerns off-o departures. The conclusion is again impossibility.

Use twopair.md in its entirety with the following changes in twopairc.js. The target activity is \(49+s_o=49\) or 52. The lower bound five on the minimum degree does not use the singleton. A 13-vertex graph with ≤52 edges has minimum degree at most eight, and at equality eight is regular, i.e. all degrees exactly eight. In this last case choose a root not incident to either exceptional pair (at most four endpoints); it is still a minimum-degree vertex. Keep only neighbors of degree eight in this case. All smaller root degrees retain the unrestricted neighbor range from twopair.js.

For d=8 there are now 28 pair bits. Encode each exterior column by activity plus twice the 8-bit triple mask plus \(2^9\) times the 28-bit quartet mask. This fits the exact Number range, but not a 32-bit shift, so extract the quartet mask with arithmetic floor division. Individual masks are within the 32-bit bitwise range. No other changes to the catalog or tests are needed.

Run eval(source)() or require('./twopairc.js')(), comparing twopairc.json. In the same columns as twopair.md the results are:

|d|root h|compatible|activity|core|raw cols|bounded cols|multisets|
|---:|---|---:|---:|---:|---:|---:|---:|
|6|ordinary|79052|1881|1869|13113|7884|0|
|7|ordinary|106332|1811|1771|11100|3640|0|
|8|ordinary|4|4|4|22|0|0|
|7|3|5520|159|156|978|396|0|
|5|3,3|18|6|6|39|27|0|
|6|3,3|45|6|6|36|26|0|
