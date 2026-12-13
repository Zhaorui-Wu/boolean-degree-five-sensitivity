# Selectors for twelve negative units, including at least one singleton departure

## Statement

Normalize with all pairs true. Suppose q has exactly twelve negative units and the two remaining half-defect units are of types SS, SB or SP, where S is an exceptional singleton 0 or 3, B a cubic +1 or −2, P a positive quintic +2. No further departures. The two exceptions may overlap whenever their sizes differ.

There is at least one of:
1. A center a avoiding both exceptions with δ=4 or 5, at least three uncharged neighbors and, respectively, at least one or at least three unordered pairs of local negative rows sharing a bad quartet.
2. In SP only, a center a on P but not S, with (δ,t)=(3,1),(3,2) or (4,1) in the bad-adjacency notation of pure13-P.md.

Thus SS and SB force the ordinary selected center. SP permits the second branch. In both branches the statements about mutually active triples also require the corresponding sole-active and two-active lemmas with these inventories, not just this proof.

## Proof

Use pure13-P.md and pure13-B.md notation and preliminary facts, but now 12 rows. A vertex incident to no departure apart from negatives has δ≥4 by the ordinary three-unit ledger. A point on just one of S,B,P has δ≥3: the respective sole-exception δ≤2 results referenced in pure14-shared.md, pure13-B.md and pure13-P.md are local, and so unaffected by the second exception not through this point. No lower bound beyond δ≥0 is used for a point shared by two exceptional supports.

Assume neither alternative occurs. At ordinary points v the same local argument as pure14-core.md gives δ+t≥8, except for b concentrated points of δ=6,t=1. At a point on S or B alone, δ+t≥4. At a point on P alone (only SP here), δ+t≥6 by failure of alternative 2. Let X be the union of the two exceptional supports; write Λ=∑_{v∈X}(8−δ_v−t_v), L=∑_{v∈X}(8−2δ_v). The conservative bounds are

| type | relation | Λ≤ | L≤ |
| --- | --- | --- | --- |
| SS | distinct | 8 | 4 |
| SB | disjoint | 16 | 8 |
| SB | intersecting | 16 | 12 |
| SP | disjoint | 14 | 12 |
| SP | intersecting | 16 | 16 |

For instance a shared vertex contributes at most 8 to each sum, and in intersecting SP four P-only points contribute at most 2 each. These bounds include every orientation of the exceptional values (the impossible 3+3 cannot contribute a new orientation).

With m_v=δ_v−t_v, M=∑m_v, e=12 minus the number of bad-adjacency components,
    5b ≤ ∑_{v∉X}m_v ≤ 2·60−8·14+L+b = 8+L+b,    b≤6,
    4e ≤ M ≤ 8+Λ+b ≤30.
Thus e≤7; in SS and SB specifically, e≤7, M≤29. All component sizes are at most eight, so the earlier bounds give d≤e+c for c full cycles and M≥4e+c; also c≤floor(e/2). This uses the same componentwise caps as in pure14-bad.md. In particular d≥9 implies e≥6.

If e=7 we require c≥2 and M≥30, forcing b>0. Every concentrated point uses six rows in one component of size ≥6, which leaves at most two nonanchors elsewhere. Thus there must be a full C6 and a full C3, with d=9. In particular a core point of the C6 can receive all six prescribed deletions under optimal choice. Every H-degree is at most 29 even for an exceptional singleton s=0. The free graph after repair would have a vertex of degree ≤23, impossible by the d=9 minimum-degree 24 bound (G121low + g121-k23).

If e=6, c=3 requires exactly three full C3 components and three singleton rows. In particular b=0 as each component has fewer than six rows. Now M≥27 but M≤8+Λ≤24, impossible. This proves the alternative.