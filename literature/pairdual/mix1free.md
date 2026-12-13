# Two negative quartics sharing x, one signed pair outside their private labels

Use the local derivative hypotheses in overlap1/dual1.md, changing exactly one \(b_e\) to −1 or 2. Write \(Q=A+x,\ R=B+x\), with private triples A,B and the other six labels E. Here e is any pair inside \(E\cup\{x\}\). The negative magnitudes m,n are arbitrary in \(\{1,2,3\}\); c is 1 or 2. No further incident departures are allowed. This local derivative is impossible. Run

~~~sh
node mix1free.js > mix1free.json
~~~

The search and proof of dual1.md apply with these adjustments:

1. As \(\sum_{g\ni i}b_g=2L_i-12\) is even and at least −1, still \(L_i\ge6\). Every triple not contained in Q or R has an ordinary pair not in either negative. Indeed, a triple containing an A label and a label outside Q has such a pair using these two labels, and similarly for B. In the remaining seven labels there is no negative pair and only one b exception. So every such T is binary. The exceptional pair is in no negative and is necessarily active, as −1 or 2 is impossible in a simple even graph. Its completion graph has three or six edges. Thus an inactive pair in no negative still has no positive completion.
2. The six private links remain ordinary. The preliminary upper bound on known positive incidence at a nonnegative exterior pair is raised from five to six, both for pairs containing x and those avoiding it. The existing broad upper bounds eight for active, four for inactive before placing the negatives are safe as e is outside both blocks. After placing B all tests concerning pairs touching B are unchanged. No special graph restriction beyond signed incidence and the binary T bound is applied to e; disconnected completions are permitted.
3. In the final seven labels the partial positive incidence cap on pairs is six. After solving the same parity and degree equations, exactly one pair must have count three or six, and the rest must have counts zero, four or five. Reconstruct each activity by testing whether the signed count is at least **three**. This works on the six private labels too, since their ordinary signed alternatives are zero, one, four, five. Check total activity with the same c as the positive budget. Reconstruct p exactly and require its bound on all subsets.

The original ordering of m,n by size is valid since the marked pair touches neither private triple. The final per-root arrays are summed below. As with dual1.md these are search counts, not distinct functions.

|m,n|roots|union trials|within budget|private tests|seven-label preliminary|some parity size|some parity with triple degrees|pair/activity trials|bounded|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|1,1|8|3925|637|637|268|28|28|6|0|
|2,1|27|7|5|5|5|0|0|0|0|
|2,2|27|1|1|1|0|0|0|0|0|
|3,1|12|0|0|0|0|0|0|0|0|
|3,2|12|6|6|6|0|0|0|0|0|
|3,3|12|357|357|357|273|92|92|0|0|

This result alone does not cover an exceptional pair incident to a private vertex.
