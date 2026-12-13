# Eleven negative units: a nine-row actual component

Continue from conn11.md; every label lies in a negative and \(d\ge9\). By nineSmall.md the nine-row actual component C has \(d_C\le8\). The only possible remaining component is a pair of negatives sharing four labels: two isolated supports cost zero. A pair component costs at most one. Thus \(d=d_*=9,\ d_C=8\); the pair component costs one.

Write \(t=|\bigcup C|\). The pair component has six labels, so \(t\ge8\). Equality would make its labels disjoint from C. In that case all six require departures: its two private tips have δ=1 and its four common labels have δ=2 at original intersection four. Any sole cost-three departure touches at most five labels. For cost-one departures only, each of the six needs at least two incidences and a tip of ordinary singleton requires three by conn11.md. An exceptional singleton leaves capacity at most \(1+2\cdot5=11\), insufficient. With no exceptional singleton we need \(2\cdot3+4\cdot2=14\), forcing three doubled positives, all through both tips. But the tips share no negative or exceptional cubic, so this odd number is impossible by literature/unit9/c333.md. Hence \(t\ge9\). Also \(t\le13\) by growing C from its first support.

## Local board census

Run eval(source)() on large9.js or require('./large9.js')(); compare large9.json. For selected parts only pass a shard key or array of keys, e.g. eval(source)(["9at0","10at0","11at0","12at0"]); this regenerates the full catalog, returning just the requested shards and their price summary. To repeat only the terminal cost cut use eval(source).price(ledger.shards).

Matching within C applies as in nineSmall.md: an H-triple through three count-four quartets would force all nine negatives of C through it and give \(d_C\le5\). Use the same selected-piece method as large10.md, with total deficit at most one, all degrees through four (sum bound \(e\le2k\)), and the local union floor k on a k-support selected piece, since \(t\ge9\). Its maximum merging slack \(k+4-|\bigcup|\) is four. There is no singleton projection or initial degree filter beyond the preceding union bound. The split-run cap of five from conn11.md also applies. Assemble all pieces in a connected order, largest first, by the stated transposition-class overlay and support-only quick key, then apply the complete-mask canon merging of nineSmall.md. No residual masks or marked assignments are used for the quotient.

The 90,925 pre-canon joined keys give 56,223 families, with 31,709 / 20,745 / 3,675 / 94 on 9 / 10 / 11 / 12 labels respectively and none on 13. Group in that order of size and use consecutive shards starting at 0,3500,7000,… inside each group. Apply the same local board verifier as large10.md with both cost and task threshold eight. For each family record visits v, repair checks s, positive families R and total number of positive board hits tot. This is an upper census: it may retain local patterns that cannot extend to H. Across all shards the counts are 56,541,603 visits, 51,445,142 checks, 63 retained families and 66 positive board hits. All positive families are in the four starting shards (one for each size).

## Price cut

Recompute the retained local boards and enumerate all repairs of cost eight. In every one of the 66 boards, writing \(W_v\) for the maximum number of deletions at v in any such repair, the ledger records
\[
 \sum_{v\in\bigcup C}\max(0,W_v-4)\ge2.
\]
H keys are union size : cost : task count : maximum W : this sum. The maximum enumeration uses hit in all mode (the single-quartet speed-up is disabled) and has no extra exclusions. The price verifier flags any larger local cost.

Indeed a repair attaining the maximum for any one v can be combined with any optimum of the pair component: an intersection of deletions would lower the total below nine. The resulting 121-edge optimal free graph has minimum degree at least 24 by the structural 121-edge theorem (combined degree 20–22 exclusion and g121-k23). As \(d_H(v)=29-s_v\), we have \(W_v\le5-s_v\). Therefore the singleton costs required inside C are at least this displayed sum since \(s_v\le0\) costs at least \(1-s_v\). These costs are simultaneous even though the maxima need not be attained in the same repair.

But \(t\le13\), so some label of the pair component lies outside C. It is δ=1 or δ=2 at original intersection four, requiring at least two units of incident residual cost, disjoint from the required singleton costs at labels of C. This exceeds the total budget three. This final step uses only the original-intersection-four local guard, not a sole-cubic exclusion at lower intersection.
