# True-core degree bounds

In the pure fourteen-unit problem assume normalized self-duality, all pairs true, fourteen negative unit quintics, binary remaining quintics and cubic coefficients \(t\in\{-1,0\}\). The [ordinary local exclusions](center-routing.md) give at least four incident negatives at each label. Write \(H\) for the false triples, \(d_e\) for their count on pair \(e\), \(b_T=-t_T\) and
\[
 v_Q=\tfrac12\sum_{S\supset Q}q_S=2-h_Q-f(Q)
\]
on quartets, where \(h_Q\) counts the H-triples in \(Q\). See [the ambient identities](../structural/z0-shadow.md). In particular \(v_Q\) is integral and at most two.

## A degree-four vertex forces an extra negative

Let \(T\) be a true triple, \(x\notin T\), and \(v_{T+x}=2\). For **each** pair \(e\subset T\) some negative quintic contains \(e+x\) and avoids \(r=T\setminus e\) (the remaining core label).

Indeed, look at the signed completion graph of \(e+x\): the edge \(ij\) has weight \(q_{e+x+i+j}\). All signed degrees are even, the signed degree at \(r\) is four, and the total signed weight is \(4f(e+x)+b_{e+x}\le5\). If all edges away from \(r\) were nonnegative, they could supply at most one unit. But at least four distinct neighbors receive a positive unit from \(r\); each needs an odd further degree. At least two further units are needed, a contradiction. This argument requires only the indicated cubic bound and binary nonnegative quintics, not the global negative count or any singleton restriction.

For a full cycle on \(j\) petals with core \(T\), each core-plus-petal quartet has \(v=-1\). Over the other \(11-j\) labels the \(v\)-sum is \(4+b_T+j\), since each quintic through \(T\) contributes twice before division by two. For \(j\ge4\) this exceeds \(11-j\), so at least one \(x\) has \(v_{T+x}=2\). The preceding paragraph forces at least three distinct further negatives, one meeting the core in each pair.

## No full six-cycle

Each pair \(e\subset T\) lies in at least six H-triples from the six petals. The [true-triple bound](../structural/z0-122.md) gives \(t_T\ge\sum_{e\subset T}d_e-15\ge3\), contradicting the cubic bound. This last deduction uses neither the incidence-four guard nor any claim about a five-cycle.
