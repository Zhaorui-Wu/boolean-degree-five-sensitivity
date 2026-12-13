# One zero pair: near-extremal repair obstruction

Use notation and proved identities of z2.md. Assume the normalized self-dual representative has exactly one zero pair ab. This is a conditional reduction, not an exclusion of that whole case.

Put X=[14] minus {a,b}, W={k in X: f(abk)=1}, F=|W|, and s*=s_a+s_b. On X let R consist of the zero triples, and A and B the pair links of a and b in the zero-triple hypergraph H restricted to X. The identities give

    |H|=138, d_H(a)=36-s_a, d_H(b)=36-s_b;
    |A|=24-s_a+F, |B|=24-s_b+F, |R|=78+s*-F;
    t[ab]=-2F, q[ab]=16+2F, ∑_{ij in X} f(abij)=s*+6F-6.

For example 4(F+12)=t[ab]+3q[ab] and t[ab]+q[ab]=16. Summing q[Q]/2 over all 66 quartets containing ab gives (3/2)q[ab]=9F+(42+s_a)+(42+s_b)-132+66-∑f(abij). The Parseval defect is D=16; in particular ∑_{q_S<0}|q_S|≤8, since (-m)(-m-1)≥2m and equality requires m=1.

Delete all H-triples through ab to obtain H' with 126+F edges. Call a 3-graph free if every four-set spans at most two edges. Suppose a deletion repair leaves at least 124 edges of a free subgraph. Delete further edges to obtain a free G with exactly 124. The pair ab has codegree zero in G. Let L be the intersection of the links of a and b in G. This graph on X is triangle-free: a triangle in a single link would put three triples on one quartet. For every ij in L not meeting W, all four triples inside Q=abij are in H; hence q[Q]=2(2-4-f(Q)+1)≤-2.

Let N_ab be the sum of magnitudes of the negative quintic coefficients through ab. Summing the last inequality over these edges gives

    2 |L[X minus W]| ≤ 2 N_ab.

In fact a quintic abijk covers only those edges of L spanned by its three outside points, at most two by triangle-freeness. For an arbitrary matching of size r in (A intersection B) avoiding W there is the separate bound 2r≤N_ab, since a quintic cannot cover two disjoint edges. Neither bound reverses direction.

The companion independent standard JavaScript checker z1-near.js gives, over all free 124-edge graphs, all zero-codegree pairs, and all choices of W of size F:

    F                     0   1   2   3   4   5   6
    minimum surviving    23  18  13   8   3   1   0

Consequently F≤2 is incompatible with such a repair. For F=3 equality N_ab=8 forces all negatives to be units through ab, exhausting D. Then H' is itself free. Quartets containing ab lost both ab-triples, and every other quartet is in at most one negative quintic so cannot have q[Q]≤-2; since z(Q)=0 this rules out three H'-triples there. This contradicts |H'|=129>126. Thus for 0≤F≤3 every repair of H' requires **at least F+3 triple deletions**. This is only a lower bound; one must not assume a repair of this size or smaller exists.

## Certificate and inputs

The external premise is the unrestricted Markström–Talbot Figure 1 cited in z2.md: ex(14,K4^-)=126, exactly 75 isomorphism classes at 124. Its original enumeration was not rerun here. The literal 75 graph representatives in the companion checker are converted to 14-bit masks from Alexander Richard Towell's 2026 supplement, data/catalog.json.gz at https://github.com/queelius/boolean-degree-sensitivity/tree/main/supplements/g124-positive-locality , credited under the repository's CC BY 4.0 terms. Git blob 30b16ddf04b0abafa76a5eb6d5314e0d4c1d8efd, 1704 compressed bytes; the repository's data/manifest.json lists SHA-256 4e791d62cdc6075a94f3f413437d87e02bcf34fb24fb636fe6027cf034c454cd. These are credited source identifiers, not a claim of independent cryptographic verification. No reliance on the archive's own positive-locality conclusions is necessary.

Run node z1-near.js. The checker verifies each graph independently for valid distinct triples, 124 edges, all quartet bounds, and pairwise distinct full isomorphism-invariant tuples as in z2.js. Thus the 75 representatives exhaust the external count. It then enumerates all 325 zero-codegree pairs, checks triangle-freeness of the common links, and minimizes the number of edges surviving each possible deletion of up to six vertices. A separate recursion on matching one endpoint or dropping it computes minimum matching number 5 before such deletions. V8 replay: checked=75, zeroPairs=325, minMatching=5, minEdges=[23,18,13,8,3,1,0].

No claim of priority. Towell's v1.5 report treats the existence-preserving zero-pair elimination as inherited. I have not found an auditable proof of the one-pair step in the public documents reviewed; this does not imply no such proof exists.