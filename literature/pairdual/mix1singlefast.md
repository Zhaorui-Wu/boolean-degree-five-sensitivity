# Two negative units sharing x, exceptional pair meeting exactly one private triple

The setting is the 13-label derivative of overlap1/dual1.md with \(Q=A+x,\ R=B+x\), two negative units on those quartets, \(c=k_o\) either 1 or 2, and exactly one exceptional \(b_e\in\{-1,2\}\). All other b and q are binary. Here e meets B and misses A, after exchanging the two negative units if necessary. This is actual intersection two of the two negative quintics. No such bounded derivative exists. The crossing pair from A to B is **not** covered in this packet.

Run `node mix1singlefast.js > mix1singlefast.json`. This is the three-row gluing proof in dual1.md with the following precise changes.

## Three types of opposite link

Write E for the six remaining labels. There are just three cases:
1. \(e=B_0v,\ v\in E\).
2. \(e=B_0B_1\).
3. \(e=B_0x\).

The three A rows are ordinary. Every triple outside Q and R contains a pair both ordinary and in no negative. For a triple meeting A, take a pair from A to a label outside Q. For a triple missing A with an E label, take one of the two pairs through that label not equal to e. The remaining triples are in R. Hence these exterior T are binary. A pair in no negative has positive completion count zero or 4/5 if ordinary, 3/6 if exceptional; in the latter case activity is forced since a simple even graph cannot have −1 or 2 edges. The degree bound \(L_i\ge6\) is unchanged by a single exceptional b.

Only the opposite private rows touching e use special links. With the fictitious core triangle added, an ordinary true marked partner has degree 3/6/7 and an exceptional true partner has degree 4/5/8. Indeed the latter degree is \(4a+b+2\), and degree one is impossible. Thus true marked inactivity is degree at most four. When the exceptional partner is in E, it is placed in abstract slot 3 of the B0 link at degree 3 or 6, active. It is not counted among the inactive true marks. Treat it as additionally marked during the degree and completion DFS; never apply the 4/5-cycle closure test to it. In particular a face entirely on the four distinguished vertices can still be added when all labels have been introduced and no edge is odd. Include both single and disconnected cycles at the exceptional vertex. All edge incidences outside the true marked triangle are at most two by the binary T fact. The correction in the signed link remains minus two copies of the fictitious triangle. Details of this enumeration are identical to pair/specialunit.md. The distinguished exterior partner is not prescribed a physical position among the nine opposite columns. All equal-code permutations are restored in canonH. The projection may leave its position unspecified; this can only relax compatibility, and every globally consistent link still has its actual embedding among the variants.

In case 2 both B0 and B1 rows have the exceptional partner first among their three neighbors in increasing order. In case 3 only the B0 row is special, and the exceptional partner is last. The exceptional true partner uses abstract position 2 in both instances, and the two other degrees can be sorted before restoring orientations. Degree eight requires core half-counts up to four, included in the core search. Core permutations on the first star are the full permutation group of A; in the opposite star fix B0 in cases 1 and 3 and B2 in case 2, always fixing x. The opposite stabilizer used for ordering its three chosen labels obeys the same restrictions. After local trimming the primary star has eight roots and the three opposite cases have 20,15,15 respectively. The opposite roots are processed in two batches of at most 30 to keep the bit masks exact.

## Compatibility and terminal solve

Before placing B, the relaxed bounds of four and eight for an inactive and active pair remain safe, since at most one further negative and a possible b of two can touch such a pair. An exterior pair in no negative may now have up to six positives, also when one endpoint is x. These caps are used when deciding whether a label or pair is forced into B. Once B is placed, use the upper bound \(1+4a+2\) on positives known at pairs inside R and \(4a+2\) at pairs from B to E; the inactive clean case must still have zero. All exterior binary T tests remain valid.

The opposite star uses the same three marked columns, six remaining columns and mixed face matches as in dual1.md. Function dualMix joins the three lifted row lists in increasing list-size order. It indexes the second by the graph it must share with the first, and the third by its graphs shared with both earlier rows. For each of six exterior columns, the row-code pair of the first two (packed in radix 256) indexes a table from the last row code to the projected column. These three codes determine the entire reduced column: they give all three private activity bits, all six w bits, and all four s bits. The unrecorded activity against x is already merged as a domain by reduce3. Thus indexing is precisely the unordered full three-way join, with no choices of the last column lost. All graph masks use exact integer values under \(2^{36}\).

After combining the stars, all quartets meeting A or B are known. Every pair touching a private vertex must have signed sum in \(\{0,1,4,5\}\) except exactly one with signed sum in \(\{-1,2,3,6\}\); use activity one precisely for sums at least three. The seven remaining labels have only ordinary pairs and no negative, and the binary parity solve, exact activity and positive-count coupling and full evaluation of p are as in dual1.md.

The eight root records sum to the following search counts:

|union|budget|private|preliminary|parity size|triple degrees|pair and activity|bounded|
|---:|---:|---:|---:|---:|---:|---:|---:|
|44299|6456|6456|219|77|77|1|0|

The sole test surviving pair and activity totals occurs at primary root 5. No branch is accepted by timeout. The initial receipt on roots 0–6 used the equivalent nested-loop version of dualMix; root 7 used the indexed version that is supplied for full replay.
