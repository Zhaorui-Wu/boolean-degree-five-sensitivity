# Two light pairs and one additional whole-core negative: necessary shapes

Let the true triple \(T_0=obc\), the petals P and the eight positions O outside \(T_0+P\) be as in the [light-pair lemma](../computational/one211-triangle-light.md). Assume all pairs true and the local identities there, with binary cubic bits and binary nonnegative quintics through either marked pair. Suppose:

* All nine triples \(e+i\), \(e\subset T_0\) a pair and \(i\in P\), are false.
* The only negative quintics containing **either ob or oc** are the three units \(T_0+ij,\ ij\subset P\), and **one** further \(T_0+uv,\ u,v\in O\) of magnitude \(m=1\) or 2.

There is no restriction here on negatives missing o, or on negatives through o avoiding both b and c. We derive necessary single-link shapes only. For the unit case with exactly five incident negatives and an ordinary center see the [corrected joint proof](pure14-triangle-anyunit.md).

The local version only needs \(a_{bc}=1,a_{bi}=a_{ci}=0,T_{bci}=-1\) on P, plus ternarity of the ordinary derivative at o and the corresponding signed margins. The false triples in the ambient version imply the guard by the quartet identity. Below abbreviate \(q_{o+D}\) to q at D.

## Restricting the colors

Apply computational/one211-triangle-light.md at both ob and oc. In the signed graph \(G_{ij}=q_{bcij}\), the negative triangle on P is isolated. On O the signed degree \(g_u\) is two at seven ordinary positions, and zero at a single z; the weight is seven. The active neighbors of b are c and all O, similarly at c; \(L_b=L_c=9,\ \beta_{bc}=0\).

At b let W be the positive triangles in the b-link away from c. There are exactly ten: \(2L_b-4=14\), less four through c. Each petal pair \(ij\) has one color in O, giving a triangle in W; at i with two incident colors different there is also a switch triangle on i and its two colors. These are the only W triangles meeting P, as proved in the cited note by parity. The W-degree of each \(u\in O\) is \(4-g_u+\beta_{bu}\). The boundary of W, i.e. its pairs with odd incidence, is exactly the set of odd-weight edges of G by triple parity.

One color or the color used only once in a two-color assignment must be z: its W-link contains a triangle; at an ordinary color that would exhaust the budget of at most three edges, giving zero boundary despite positive neighbors in G. Two colors are impossible, since the repeated color would be ordinary but needs four W-triangles (two colored edges and two switches).

Suppose there are three different colors X. Each ordinary color x uses its full three W-triangles, forming a path with endpoints the other two colors. Hence its odd-weight neighbors in G are just those two. Such x cannot see the extra negative: if it did, a unit would require three positive incident edges plus the odd negative, and a double four positive edges. Thus it has just the two positive edges to the other colors. At least two colors are ordinary. If the third is z then z has at least two positive neighbors, requiring the extra negative to be a double there. Hence z's odd neighbors in G are also exactly the other two colors. Its W-link, after removing the three-edge path, would have one or two further edges with empty boundary, impossible in a simple graph.

So all three colors are ordinary. Each uses one \(\beta\) bit and each petal uses one. This exhausts the six bits at b. On the remaining five labels we need four W-triangles, all through z (degree four), and every other remaining vertex has degree two. Thus W there is z plus a 4-cycle. By parity the odd G edges there are exactly that 4-cycle. But no further G-edges can involve X or P; G on the last five labels has weight four with one negative of magnitude m. It would have six odd edges for either magnitude, impossible.

The argument applies independently at c. Both links therefore use just z as a color. Each has three prescribed W-triangles \(z+ij,\ ij\subset P\), and a family of seven triangles on O of degrees one or two at z and two or three elsewhere. The extra negative must meet z: otherwise z has no G-edge and its remaining one or two link edges cannot have empty boundary.

## Scope of the joint check

The previous version claimed an unrestricted contradiction from a separate enumeration. Its last displayed mixed difference was missing the term \(+[z\in A]\), since \(T_{bcz}=0\). In particular the unit case has four pairs passing the corrected shift test, not zero. The historical one-extra checker and ledger are not included or used here. The [unit-link census](pure14-triangle-anyunit.md) uses a separate enumeration and settles the stated five-negative application by testing the remaining quartet.

For \(m=2\) the structural argument above still applies: the extra edge contributes \(-2\) to signed weight but **zero** to parity. The unit enumerator identifies support with odd boundary and must not be applied to this double. No joint exclusion for \(m=2\) is asserted here, and the twelve-unit selector contains no negative double.
