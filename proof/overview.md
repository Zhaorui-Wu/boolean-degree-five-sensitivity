# Why fourteen sensitive directions are impossible at degree five

[Home](../README.md) · [Detailed dependency map](global-proof-final-root.md) · [Verification](../VERIFY.md)

The upper bound is a computer-assisted argument. This overview explains how the pieces fit together; the linked notes supply the hypotheses and finite case analyses. The lower bound uses the [existing 13-variable witness](../CREDITS.md).

## 1. Reduce to a self-dual function

Suppose a Boolean function of real degree at most five has at least fourteen sensitive directions at one input. Fix the other coordinates. Flip individual input bits to move the input to the origin and, if necessary, complement the output. These operations do not increase degree. It suffices to rule out

$$
f:\{0,1\}^{14}\to\{0,1\},\qquad f(0)=0,\qquad f(e_i)=1\quad\text{for all }i.
$$

The mean of $f$ on the layer of Hamming weight $j$ is a polynomial in $j$ of degree at most five. An integer linear combination of seven layer means bounds the mean at weight 13 by $676/1050$. Thus $f(\mathbf 1-e_i)=0$ for some $i$.

Keep the face $x_i=0$ and define the other face by complement duality. The resulting function is

$$
f(x)+x_i\bigl(1-f(x)-f(\mathbf 1-x)\bigr).
$$

The bracket has only even Walsh levels, so its degree is at most four. The new function is self-dual, still has degree at most five, and retains all fourteen sensitive directions at zero. **This constructs a representative; it does not assume that all solutions are self-dual.**

Let $z$ count the weight-two inputs on which this representative is zero. The integer budget below is $14-6z$ before specializing, so $z$ is 0, 1 or 2. The [upstream argument](../structural/upstream.md) excludes 1 and 2 separately. There is also a [short check for two false pairs](../structural/z2-direct.js).

## 2. Put a price on exceptional coefficients

Expand $F=16(1-2f)$ in Walsh characters. Self-duality leaves only levels 1, 3 and 5, with integer coefficients $s_i,t_T,q_Q$, respectively. Once $z=0$, the level sums are $16,-104,104$ and Parseval gives total squared norm 256. Combining these identities yields

$$
\sum_i \frac{(s_i-1)(s_i-2)}{2}
+\sum_T \frac{t_T(t_T+1)}{2}
+\sum_Q \frac{q_Q(q_Q-1)}{2}=14.
$$

Each summand is a nonnegative integer. A quintic coefficient of $-1$ costs one unit, while $-2$ costs three. This is the first constraint on the negative supports.

The second comes from the 130 weight-three zeros, viewed as edges of a 3-uniform hypergraph. At least nine edges must be removed to leave at most two edges on each four-set. If nine suffice, every optimal 121-edge subgraph has minimum vertex degree at least 24. The placement of negative supports is therefore constrained by both the repair cost and the degrees. The near-extremal count uses the unrestricted classification in [Markström–Talbot, Figure 1](../CREDITS.md), not Figure 2.

## 3. Exclude local configurations at two kinds of center

A first coordinate difference takes values in $\{-1,0,1\}$. The argument selects either an [ordinary center](ordinary-universal-atlas-root.md) or a [center incident to just one exceptional +2 quintic](P-atcenter-universal-atlas-root.md). The latter test is not valid at a center carrying several exceptions.

Join two nonexceptional partners when the triple they form with the center is a true input. On three partners, zero and two edges are impossible. The one-edge and three-edge shapes are then eliminated using necessary incidence and overlap conditions on the negative supports.

For each type of center the three-edge analysis treats 30 link-size patterns and 52,751 raw local placements. Numerical search suggests multipliers. The checks convert them to integers and evaluate the inequalities again, allowing the most favorable contribution from every unfixed outer coefficient under the full budget. A strictly positive lower bound even after this relaxation excludes the candidate. Failure to find a multiplier does not.

## 4. The last eleven negative units

After the other cases have been excluded, eleven quintics have coefficient $-1$ and none has coefficient $-2$. This leaves three units to spend. Two arguments handle this regime. They share upstream lemmas but organize the final enumeration differently.

* **By components.** Join negative five-sets that intersect in four coordinates. The [component argument](../literature/unit11/elevenunits.md) treats the connected case and 46 disconnected combinations of component sizes and repair costs. In 43 of those combinations the largest component has at most eight rows. The [short table](../literature/unit11/U11-short.md) identifies the checks and the remaining hand arguments.
* **By signed counts.** The 34 cases split into 20 with a singleton exception, four with three cubic exceptions, four with a single cost-three exception, three with two cubic exceptions and one +2, two with one cubic exception and two +2s, and one with three +2s. The first 33 use the appropriate center choices or direct contradictions. For the [last case (PPP v2)](../construction/U11PPP.md), there are 43 intersection patterns for the positive supports. In the critical $e=9$ subcase, 137 profiles give 696 component fits and 457 effective assemblies. Of these, 449 require a forbidden full-cycle role and eight violate the private-point overlap condition.

### A short illustration: the connected case

Take a spanning tree of the connected graph on the eleven negative supports. For each coordinate $x$, let $\delta_x$ be its incidence count and $t_x$ the number of components induced by its incident rows in the original graph. Define

$$
M=\sum_x(\delta_x-t_x)=40+g.
$$

Each of the ten tree edges shares four coordinates. Restricting the tree to each coordinate's rows therefore introduces a total of $g$ extra components relative to the original graph.

Call an ordinary coordinate with $(\delta_x,t_x)=(6,1)$ concentrated, and let $b$ be their number. At most $g$ of them become disconnected in the tree. Each of the others occupies a subtree of six out of eleven vertices. Any two intersect, so the Helly property for subtrees gives a common row. A row has only five coordinates. Hence $b\le5+g$.

The [residual budget argument](../literature/unit11/helly.md) gives $M+2\le36+b$, whence $42+g\le41+g$, a contradiction. This illustration depends on the local exclusions; it is not a stand-alone proof of the theorem.

## Reading the counts

The 826, 751 and 710 profiles reported in different notes refer to different stages of filtering. They are not counts of truth tables or percentages of the search space. The exact checks include the 73 hardest ordinary-center patterns and five difficult +2 layout trees. See the [dependency map](global-proof-final-root.md) for the corrected P666 bounds, and the [replay status](../REPLAY-STATUS.md) for the scope of the quick suite.
