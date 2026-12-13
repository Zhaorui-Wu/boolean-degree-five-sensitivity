# D1111: ordinary mixed derivative, three negatives, common label and three pair-only ones

## Hypotheses and reduction

Use the ordinary 13-label derivative identities of U0222-PROOF.md. Here p is the derivative of f at a distinguished label o; the proof only needs ternarity on the cube, k∈{1,2}, binary a,b, integer T, and

    p(X)=1−|X|+Σ_{e⊆X}a_e−Σ_{t⊆X}T_t+Σ_{F⊆X}q_F,
    2T_t=Σ_{F⊇t}q_F,     4a_e+b_e=Σ_{F⊇e}q_F,
    2L_i−4=Σ_{F∋i}q_F,    2L_i−12=Σ_{e∋i}b_e,    L_i=Σ_{e∋i}a_e,
    Σa=49+k,    Σq=36+k.

The sizes of e,t,F are two, three, four. All q_F are zero or one except exactly three negatives. The three four-sets meet in one common label, with exactly one further label in each pair and one private label each. Their magnitudes are 1,1,2. Choose the private vertices u,v of the unit negatives as endpoints. Take the five inner bits of weights 1,2,4,8,16 with 1 common to all, 2 the pair-only position of the two units, 4 and 8 shared with the double respectively, 16 private to the double. Take u=32 and v=64. Thus the three fixed negatives are

    Q=39=7+32,  R=75=11+64,  G=29=31−2.

The other six derivative labels are exterior; their incidences are never assumed zero. No assignment outside the derivative is constrained. The conclusion is that there is no such derivative.

## Exhaustiveness and script adaptation

Use the method and detailed coverage proof of ../spectral/Compact4.md for Compact4plus.js, including the additional cuts, clean-sections.md, the cited endpoint catalog proofs and the parity check there. Its initial hypothesis of four negatives is replaced by the three listed above; the initial geometry argument selecting representatives is replaced by the explicit labeling just given. All subsequent requirements used in that proof depend on the negative supports only as follows:

1. The inner q bits encode the inner negative support(s) directly. Here G=29 is fixed at −2; all four other inner four-sets have arbitrary binary q. The inner permutation group fixes 29 as a set and preserves the two endpoint triples 7,11 in order or exchanges them, also swapping endpoints in the latter case. It has order two. There is exactly one omission class, index 1 (the removed inner label has bit 2); try all 16 assignments to the other inner q, then all inner activities and integral T ranges modulo successive stabilizers. Every normalization is a genuine relabeling. The eight-possible-extension bounds and all primed pair and triple constraints use only that Q,R are the only negative contributions outside the inner set; both have one endpoint, never two.
2. Each endpoint is incident to just its own unit negative. Its catalogs of signed vertex links and two private-endpoint profile lifts are therefore the same m=1 catalogs. With h=2 the right-end relabeling interchanges inner bit indices 2 and 3. Since the interior symmetry has also been restricted to preserve G, the post-join ordering of endpoint IDs and common codes remains valid.
3. All seven-core and six-exterior tests, including spectrum bounds, aggregate linear forms, histogram cuts, multigraph lifts and parity, treat all negative faces on the core as known. In the count of total positives, the mass entering is 1+1+2=4, so there are 40+k. No other changes to the pair and column arguments in Compact4.md occur.

The source is mirrored from ../spectral/T1111.js. Relative to Compact4plus.js, the only new lines in D1111-hist.js are the initial geometry and weights (lines 1–5), the restricted inner group (157), the single omission class and 16 binary choices (161–172), and the driver. The symbol mH=0 is used only in the total-mass addition, not as an additional face or endpoint. The expansion and exterior filters from the four-negative proof use neither a fourth support nor an assumption of four different inner negative labels.

## Complete receipt

D1111-hist.js FNV1a ad2813b0. Run node D1111-hist.js 112 a b for a half-open interval [a,b). In V8 use eval('('+src.split('const c=process.argv')[0]+')')('112').verify(a,b). The API checks nonempty range and no truncated terminal tally. All bounds guards throw rather than report an exclusion.

The 81 intervals [100j,100j+100), 0≤j<81, are stored individually as D1111-<100j>.json. D1111-set0.json,…,D1111-set6.json contain in order ten receipts each starting at 0,1000,…,6000 respectively. D1111-set7.json contains the final eleven starting at 7000. D1111-manifest.json gives the common metadata, sums (maxima for peakRows, mmax, maxValid, postPeak, maxSteps) and all intervals reaching rowSets. The 8,100 inner roots are regenerated deterministically on every slab, not summed: qa=8704, vis=58164, bounded=8725, canon=8100. At each endpoint the three marked positions give 104 link representatives, 44,928 ordered tests, 9,919 histograms and 60,613 endpoint expansions; there are 1,021 profiles, 11,821 histogram entries and 174 common codes. The summed ledger is

    joined 30,285,745; candidate 28,182,924; translated 6,317,426;
    pairOK 2,180,306; ordered 2,050,327; visited 2,023,325;
    enough 1,496,073; available 480,815;
    calls [480815,42977,3811,238,23]; pass [42977,3811,238,23,12];
    31 complete column multisets, 29 count-compatible and 29 arc-compatible;
    34 joint mixed assignments; 34 meet exterior parity budget;
    0 with pair ranges, so 0 terminal survivors.

All 34 joint assignments come from intervals starting at 1100,2300,2600,3000,4900,5000,7400. The deepest single interval is [2300,2400) with 11 matched column sets and 14 joint assignments, all failing pair ranges. No ongoing or omitted interval is interpreted as an exclusion.