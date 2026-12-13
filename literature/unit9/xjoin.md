# Nine unit negatives, residual five: no connected four-overlap family

Assumptions, notation, matching proof and incidence test (1) are **exactly** those in xconn.md. Let J be the graph on the nine negative supports with an edge whenever two supports intersect in four labels. We prove J cannot be connected. The connected-X possibility has already been excluded by xconn.md. Here X, the graph of assigned tasks selected by the Tutte argument, is disconnected.

## Why the partitions suffice

Every edge of X is an edge of J. Each X component contributes k supports and \(v=(e+o)/2\) by (2) of xconn.md, with v=k or k−1. A single unused support is a size-one component with v=0. The sums of k,v are nine and at least eight, respectively. The connected-piece catalogs from xconn, restricted to \(k\le8\), have no tight entries for k=1,2 (a pair contributes at most one task). Therefore there are at most three components. The two-digit code kv denotes one component; all admissible sums, up to component order, occur in the table below. A component geometry suffices: the rest of the proof uses only the unordered nine support sets and deliberately forgets the task choices and edge constraints.

If J is connected then contracting the X components gives a connected graph. Starting from the first, largest component in each row, we may therefore add components in an order such that each new one has a four-overlap with some previously added support. With three components try both possible orders of the last two when their codes differ. When they agree, the loop already takes all ordered pairs from that same catalog. An arbitrary unused singleton has mask 31 before embedding.

## Overlays

At a step let A be the current unordered family and B the next component. Embed the labels of B injectively into the same fourteen labels as A; they may be used or unused by A. Each family defines exchangeability classes of labels by whether their transposition maps the family to itself. Equality or such a transposition defines an equivalence relation: conjugating a transposition by another one proves transitivity. All permutations within a class preserve the family. The procedure blocks computes these classes by comparison with a class representative, including the entire unused class for A and omitting unused labels of B.

For each class in B choose the number of its labels mapped to every still available part of a class in A, with all counts tried subject to the class size. The lowest unused labels from each target class suffice, since permuting the available part fixes previous images. Assignment inside a source class is immaterial by its full symmetric action. This is the recursion project in overlay. Reject equal supports between A and the image of B. Require a four-overlap with A, impossible if fewer than four image labels already occur in A. Any ordering of the components allowed above thus covers the desired embedding up to relabeling. Prefix deduplication with quick is safe because future conditions depend only on the unordered family. At nine rows apply (1), then quick and canon with the same justification. The final map is shared between rows to avoid retesting a geometry.

## Ledger

The standalone checker xjoin.js uses the same support/component and board routines as xconn.js. Run
~~~sh
node -e "console.log(JSON.stringify(require('./xjoin.js')()))"
~~~
or use eval(source)(). Compare the complete receipt with xjoin.json. Prefix counts are raw accepted two-component overlays before extending by a third; raw counts are final overlays before (1); pre is the count after the first key within a partition, and new counts only canonical geometries not already seen in earlier partitions.

|codes|prefix|raw|pass (1)|pre|new|
|---|---:|---:|---:|---:|---:|
|88+10|0|132|0|0|0|
|77+21|0|204|0|0|0|
|66+32|0|18308|8030|1280|464|
|65+33|0|32939|6844|5607|4949|
|66+33|0|787|156|78|0|
|55+43|0|38129|12195|1726|678|
|54+44|0|30487|6716|2857|1655|
|55+44|0|1913|290|49|0|
|55+33+10|368|18883|3896|1255|0|
|44+44+10|239|11750|2424|585|0|
|44+33+21|101|33649|6281|3831|450|
|33+33+32|182|184409|41847|17188|9736|
|33+33+33|19|5246|597|304|0|

All 17,932 distinct geometries were checked without any requirement that their actual assignment was recoverable, by the same full H board test and minimum degree 25 concentration argument as in xconn.md §4. There were 12,419,015 visits and 12,012,871 partial/final repair checks; 17,889 had no leaf reaching concentration, 41 had one, and two had two. All 45 leaves admitted an eight-deletion repair and exceeded singleton half-cost five. The checker throws on any open board. This excludes connected J with disconnected X, and together with xconn excludes **all connected nine-support families in this inventory**. It makes no assertion for disconnected J.
