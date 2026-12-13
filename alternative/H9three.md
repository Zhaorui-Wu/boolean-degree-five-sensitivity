# One double, nine units: 5+3+1 and 4+4+1

Assume H9mark.md and H9strict.md and the pretests in H9high.md. Here we use also the minimum degree 24 for every maximum free subgraph of H when d=9 (G121low.md, structural/g121-k23.md, with the same 13-vertex enumeration premise).

## Independent repairs force singleton costs

Write Y for a component of unit rows, e_Y for its individual repair cost measured after a fixed minimum internal repair of A, E_Y for its separate maximum over the projection relaxation exact(...,true) of H9mid.md. The sum e of the e_Y is at least seven. Write E for the sum of E_Y. The support classes considered have E≥7.

When E=7, e_Y=E_Y holds for every component for **every** choice of minimum internal repair. At a given component retain the following from all maximum-cost projections:

1. B, the intersection of the sets of required bad quartets. Any such quartet is external to A, since all internal quartets are already repaired. In the original H it has at least three H faces. If it lies in only two units, it has no positive quintic coface; these quartets are called Z in profile.
2. H₀, the intersection of the sets of present faces in selected bad quartets. These are in the original H as well.
3. For each point v, the minimum across these projections of the maximum number of hits there in a minimum component repair, denoted M_Y(v). Even a projection giving the minimum separately at v thus allows a repair hitting v at least that many times.

For a length-j full cycle the only possible bad quartets are the j petal quartets and the required faces exclude the core; its point maxima are j at each core point, one at each petal, zero elsewhere. An adjacent pair at cost one has its common quartet in B and Z, no fixed present face, and point maxima one on that quartet.

Now assume also that the sum of the raw component capacities is at most nine. This is the nine flag in the program. Then K≤4+9<14 by H9strict.md, so d≠8 by structural/g97-proof.md. Since d≤2+e=9 we have d=9, the internal cost is two, and after **any** optimal internal repair all individual optimal choices can be made independently without overlap.

For each v∈A some optimal internal repair hits v. To prove this, complement the triples inside A to edges on its five labels. The graph has maximum degree three; a minimum repair needs two edges to cover all degree-three vertices. Take one such cover. If neither erased triple hits v, the two edges have form va,vb. All degree-three vertices are therefore among v,a,b. Keep va; as cost one is impossible, b has degree three. Choose its other covering edge not incident to v.

Consequently M(v)=∑_Y M_Y(v) satisfies
\[
 M(v)+[v\in A]\le5-s_v
\]
by the minimum-degree bound 24 and d_H(v)=29−s_v. The sum uses independent maxima after choosing the appropriate internal repair for v. Thus M>5 is impossible. A point at M=5 cannot lie in A, and every point at M=5 or at M=4 inside A must have singleton departure S (indeed s=0). At most two such points are available. If nine fails, none of these point-maximum tests are used. If E>7, all three projection-intersection tests are omitted.

## Placing components

Run node bool145-alternative-H9three.js and compare H9three.json, or call verify9three(3) for 5+3+1, verify9three(5) for 4+4+1. The optional second and third arguments give a half-open subrange of prefix indices. The default Node invocation reports those two indices only. Different partitions are not claimed to close on this script.

The projected-support enumeration and assembly by place are as in H9mid.md. The routine left assembles the first two components and folds by equal canonical sorted incidence keys before placing the last singleton. Use the general excess bound nine of H9high.md. With a remaining isolated singleton, the union before that singleton must have size at least ten, and at size ten the degree excess must be at most five: this is the H9strict.md exterior-label observation using only the presence of an isolated ninth unit, not connectivity among the first eight. Any retained configuration allows the order of identical components used by the code. Coarse bounds on future cost and union growth are unchanged from H9mid.md. Place the last component by the same rule, requiring final unit union size at least thirteen.

## Additional filters in shape9

Continue with early, subset and the point symbols Z,L,H,M,Q from H9high.md (here Z as a point set is distinct from the quartet list above). Apply the projection constraints just proved: no required true core can be a forced H face; each unit contains at most seven H₀ faces; B cannot occur inside A. The singleton necessity at maxima five and four is applied before and after the heavy placement as appropriate.

The mustC points require a nonsingleton residual when not in A. This step is used only at E=7. For a full C3 these are core points with no extra unit, or with one extra unit meeting the core only in that point (structural/z1-petal3.md). For longer full cycles include both endpoints of every core pair p for which there is no noncycle unit meeting the core exactly in p and containing an exterior label. Indeed if t_T is exceptional its own support is already a nonsingleton hit; otherwise the H9mark.md exterior witness bound requires at least one witness, and its positive-departure or pair-witness alternatives force both endpoints to have such a hit, except possibly those in A. No exceptional weight sign is inferred.

For a chosen A put
\[
 D_2=(M\cup H)\setminus A,\qquad
 D_1=(L\cup(H\cap A)\cup (Q\setminus A)\cup(\mathrm{mustC}\setminus A))\setminus D_2.
\]
Every D₂ point needs both residual letters and every D₁ point at least one. Compare inc=2|D₂|+|D₁| to available volume, at most ten minus four times the forced number of singletons.

Define J as the intersection, over u∈D₂, of the unions of units containing u; take all labels when D₂ is empty. Every D₂ point is outside A. At v outside J some u∈D₂ shares no negative with v. By the private-tip pair guard, v cannot be in just one doubled positive with no other common nonsingleton departure: therefore in type BP, a hit at v requires the cubic, and in type PP, a hit requires both positives. Thus |D₂|+|D₁ outside J| must not exceed three for BP or five for PP, and in PP the incidence need increases by |D₁ outside J|. If PP fails and inc exceeds eight no type can work; if PP and BP fail, inc cannot exceed six.

The rest of the enumeration is unchanged from H9high.md and H9mid.md: apply domain, ten-set cancellation (excluding blocked complements), then assign with the additional point restrictions enforced in each local domain. Point symmetries remain valid because **all** maximum-cost projections enter the intersections and pointwise minima, so every test is invariant under swapping equal negative columns. The row tie rule applies between equal-kind letters, which these domains do not distinguish. The combined lexicographic justification is in H8332.md.

Final codes 10,11 use mixed of H9mid.md. Codes 2–9 use screen of that note, including all skip sets when E>7. Codes 12–13 forbid residual positives through blocked cofaces and rerun knownValid using all H₀ and blocked quartets, with the same signed bounds. Codes 14,15 use literature/pairdual/mix2base.md: one point on A and a single unit at actual intersection three with only one incident residual cubic, its other two labels either both shared (14) or both outside both negatives (15).

## Ledger

    part    prefix placements  canonical    joins     early  projections   A trials    leaves
    5+3+1         22,746          2,540    579,829   102,984    60,983     3,371,309     6,367
    4+4+1         30,151          1,373    276,459    67,962    50,128     3,706,059    36,935

Terminal code counts, in script order of tests (a zero-success counter is omitted by the JS object):

    part       10     11     2     3      4    5     9    13   14   15   remain
    5+3+1     892   4455   157     6     12    0   813    20    6    6        0
    4+4+1       5  21583     0     0  15326   21     0     0    0    0        0

The twelve 5+3+1 boards reaching 14 or 15 all have residual BB; the C3 core has just one exceptional cubic through a core pair outside the cycle and no other nonsingleton exception through any core pair. This descriptive observation is not used for rejection.