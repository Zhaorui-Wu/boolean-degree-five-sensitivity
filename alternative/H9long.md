# One double and nine units: 6+2+1 and 5+2+2

Use H9mark.md and H9strict.md. In 6+2+1 and 5+2+2 respectively the sum e must be exactly seven, and the large component a full cycle of length six or five, since a pair contributes at most one. Its petal quartets are bad even after an internal repair, hence external, originally having just the three mandatory H faces with core T true.

In 6+2+1 each core pair lies in at least six H faces. Thus D_T≥18 and the true-triple interpolation lower bound t_T≥D_T−15 of structural/z0-122.md gives t_T≥3, impossible already because the two residual half-units allow at most +1.

In 5+2+2 the cycle has exactly five repeated quartets of unit multiplicity two, with one further repeated quartet from each pair (multiplicity two). Since at most four internal quartets contribute to K, we have K≤11. Therefore d≠8 by structural/g97-proof.md. The internal repair costs at most two and the components seven, so d=9. Thus every separate choice of optimal component repairs combined with the fixed internal repair is optimal, without overlaps.

Since d=9 in this normalized branch, every maximum free subgraph of H (121 triples) has minimum degree at least 24 by G121low.md and structural/g121-k23.md, under their stated enumeration inputs. For each core label v individually, take all five petal deletions through v. Hence
\[
 24\le d_H(v)-5=24-s_v.
\]
All three core singletons must be ≤0, needing at least three half-units, impossible. This last argument also excludes any full C5 when the component cost sum is seven and K≤13, in particular 5+3+1 with that cycle full and actual three-row cost two.