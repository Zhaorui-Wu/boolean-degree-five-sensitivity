# Two negatives on four-fold intersecting quintics, exceptional cubic pair outside the union

Use spectral/overlap4deriv.md throughout except for one exceptional \(b_e\in\{-1,2\}\), where e lies entirely outside the union of the two negative quartets in the 13-label derivative. Magnitudes \(m,n\in\{1,2\}\); \(c=k_o\) is 1 or 2. No other incident departures. No such bounded derivative exists.

Run `node mix3free.js > mix3free.json`. Both negative quintics share the derivative coordinate and the three common labels in the derivative, so this is original intersection four. Swapping the two wings covers transposes. All vertices of the five-label core still have ordinary incident pairs outside the negatives. Every triple meeting the exterior has at least one ordinary clean pair, since only one exterior pair is exceptional. Hence its T is still binary. Nothing changes in the core projections, activity totals, graph reconstruction or multiset gluing. The exception lies in no negative. Its undirected simple graph of positive completions has even degrees, ruling out signed count −1 or 2 and requiring active count 3 or 6. No connectedness is assumed.

In quickrest and finish permit six known positive faces per exterior pair. At a complete assignment require each exterior count to be zero, three, four, five or six with exactly one three or six, and the same ordinary activity totals as before. Direct signed evaluation derives every d from the quartic support, sets \(a=[d\ge3]\), \(b=d-4a\), and checks exactly one exceptional b with no core label. The terminal pass is never reached with the required exterior degrees.

|m,n|initial|trim|joined|row sets|counts|arc|complete|last mixed|terminal tests|parity|pairs|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|1,1|97|93|45|38978|10059|2499|13236|157|5695|147|0|
|1,2|418|330|33|614|121|20|23|0|0|0|0|
|2,2|948|537|25|1571|1421|670|2074|0|0|0|0|

The (1,1) case also occurs independently as mode 0 in the unit-only all-positions checker. Count it only once.
