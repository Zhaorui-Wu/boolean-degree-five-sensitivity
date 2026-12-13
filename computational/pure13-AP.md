# Marked positive double, all-active local tails: 766, 776, 866, 886, 887, 888, 976

This is a *local* p-only certificate, not restricted to any one global inventory. At an all-pair-true normalized center a assume standard ternary derivative p, s=1 or 2, negative cubic-unit / zero only through a; through a exactly n=3 or 4 negative unit quartets and one doubled positive, other q entries 0/1. More precisely by “quartet” here we mean a derivative support: remove a from an ambient quintic. Assume the union N of the negative derivative quartets has size at most 9 if n=3 or 7 if n=4. A sufficient source is a three-overlap of two rows in n=3, or a connected system under three-overlap in n=4. This does **not** require three-overlap to be bad. Assume an all-active triple of uncharged leaves with one of the seven indicated signatures.

This note resolves exactly the primary p-only tails listed below. It relies on the primary placement coverage and pointwise intervals in ../triplestar-threeedge-P-root.js and ../triplestar-P-center-root.md, including the uncharged sphere atlas at3. It relies also on the local private-tip lemma (../structural/z1-two.md) and on the positive-center two-active exclusion among uncharged leaves. All are applied only at a. No off-center singleton, cubic or quintic counts are used.

## Geometry

Write b,c,d for the three uncharged active marks and Y for the remaining ten labels. All nonordinary q positions must be subsets of Y. Write Z for the doubled positive derivative quartet. By private-tip, Z⊆N. For each mark, its active neighbors in Y are exactly the positions lying with it in some known positive role. Let U and I be union and intersection of those three neighbor sets. If y∈U∖I were uncharged, it would be active with one or two of b,c,d, hence have both an active and an inactive mark; since all mark pairs are active, these two together with y give the forbidden two-active triple. Thus U∖I⊆N.

The first pass tries every one of the 210 possible Z. The nine-bit Walsh index of a quartet drops bit 512; the missing bit is restored uniquely by even cardinality. If M=(U∖I)∪Z exceeds the bound on |N|, skip this Z. Otherwise any negative R with |M∪R| above the bound is forbidden. The skip when fewer than n distinct remaining slots exist is exact (the chosen Z is a separate unavailable slot). Immediately after this pass every outstanding branch has n=4.

## Exact Walsh certificate

The first-pass source pure13-AP.js includes the same atom at3, glue and make3 as the other placement atlas and follows ../structural/AP.js; its last routines handle a canonical-grouping pass and reporting. Pair and quartet spectra are folded to 512 coordinates by dropping bit 512 of Y. The known Walsh contributions through the marks comprise t negative unit cubics and h positive unit quartets. The residual truth vector r, after subtracting these, has the 512 pointwise arithmetic progressions [l_i,h_i] of step 16 given by make3.project. The cubic count remaining is B=20+2s−t, the ordinary positive quartet count is W+n with W=34+s−h, and in addition there is Z with coefficient +2. The nonzero spectrum consists of the singleton s in slot 0, those negative cubic-unit entries, the positive ordinary slots, the doubled slot, and n negative unit slots. In particular

    sum r_i² = 512 F,
    F = s²+B+(W+n)+4+n = 56−t−h+6s+2n.

Here s²=3s−2. If more known unit positions are subtracted (second pass below) t,h increase accordingly.

For any integer vector v, with D its unnormalized Walsh transform, and L=65536,

    0 = sum_i (L r_i²−v_i r_i) − 512 L F + sum_j D_j coefficient_j.

Take separate minima. For the truth part use the smaller of the two endpoint values and also the value 0 if h_i−l_i=32, since that full interval is [−16,16]. Indeed an unshifted full interval would allow all three outputs of the ternary p at every mark choice; therefore the known shift is constant across the mark choices, so zero by Walsh mean. In the second pass this fact is also explicitly asserted in code. For the spectral linear expression use s D_0 + 2 D_Z, subtract the B greatest cubic multipliers, add the W+n smallest quartic multipliers outside known negative slots and Z, pay the known negatives and subtract the requisite number of greatest remaining eligible multipliers. Separate selections of opposite signs may intersect; that only lowers the bound. A strictly positive resulting integer contradicts existence. The numerical iteration in starTree.run only proposes vectors v: it is never itself the proof. Every v_i is rounded and checked of magnitude ≤10⁹, hence Walsh entries have magnitude ≤512·10⁹. The number of spectral terms is under 100, truth magnitudes under 128, sums safely exact below 2^53. Finite precision need not reproduce the iterations to make an accepted integer proof sound. Inputs with a nonpositive certificate are not accepted and require another complete partition.

## The extra uncharged leaf pass

The remaining 97 branches use pure13-AP-y.js. Split exhaustively:

1. No uncharged y belongs to I. Then U⊆N. Extend N to any 7-set M⊇U∪Z in Y. Try every such M, permitting negatives only in it.
2. Some uncharged y belongs to I. Enumerate every possible such y, excluding y∈Z. Here the sphere link of y has m=6..10 active vertices, necessarily including b,c,d. For each of the five uncharged sphere templates in at3().M place the three ordered marks on distinct vertices up to template automorphisms. At each marked vertex the link cycle must equal the one already determined by quartets through y and that mark. A simple cycle alignment is a shift and either direction. All three alignments are tried consistently and injectively, including the prescribed vertices b,c,d themselves; the number of distinct labels in the union of marked vertices and cycle vertices is already determined. Map every still free vertex injectively to any unused label of Y∖y. Output duplicates are suppressed by the sorted triangle set, which determines the whole marked role including β by degrees. This uses no restriction from a tie-break between different choices of an active triple.

In case 2, subtract all newly determined quartet units containing y but no mark, and all newly determined negative cubic units yj, j∈Y∖y (these are exactly the degree-five vertices). If V is their combined truth contribution, the residual intervals become [l_i−V_i,h_i−V_i]. What remains has no coefficient through y and hence is invariant under toggle y. In the compressed index interval representation toggle y means XOR with y if y<512, or XOR with 511 if y=512 by complement-evenness. Intersect these two step-16 progressions coordinatewise; mismatched residues and empty intervals are impossible. The spectral minimization may now even allow some residual positions through y, a relaxation, but forbids negatives through y and still uses the first-pass union mask. The new counts are those in the previous section.

When a test fails at a partial sign assignment, list still eligible negative positions in the fixed numerical order. For each possible first one, require it, forbid all earlier choices, and repeat as needed. A true completion has exactly such a first position whenever any negative remains. At most two such levels are used; the verified failed lists are all empty. Ignoring a branch with no possible y and no possible M is justified by the dichotomy. A reported low of 10^15 for that empty case is only the initialized sentinel, not a claimed integer gap.

## Reproduction and coverage

Standard JavaScript, no nonstandard packages. The script is self-contained. Input list for k is the un field of the primary p-only run, keeping the first (raw atlas ID) of each pair. Copies are in pure13-AP-input-small.json and pure13-AP-input.json (ignore the 666 pilot; see below). The canonical key is the two sorted arrays of the exact physical positive quartet and negative cubic masks under an actual relabeling respecting equal mark sizes. Equality certifies equality after some permutation. Completeness of canonicalization is unnecessary; misses only duplicate work. The representative is the first encountered ID, and every input ID is counted once in the groups. To replay, with F and Y the source strings of pure13-AP.js and pure13-AP-y.js respectively:

    const f=eval(F), residues=[];
    for (const k of ["766","776","866","886","887","888","976"]) {
        const r=f(k,raw[k]);
        // compare r to pure13-AP-<k>.json
        residues.push(...r.R.filter(t=>t.left.length));
    }
    const y=eval(F+"\n"+Y)(residues);
    // compare y to pure13-AP-y.json, every .failed empty

All row IDs are zero-based; s=1,2 and n=3,4 are independently enumerated for the first pass. Primary stats by signature are

    k      raw  reps  (s,n)  skip  positive  left  min positive
    766      2     2      8    30      1626    24   303416
    776      6     5     20   140      4002    58   252688
    866      3     2      8   110      1564     6  1366586
    886     29    12     48  1320      8754     6   124462
    887    122    47    188  2760     36717     3    16434
    888    142    24     96  1416     18744     0      762
    976      2     2      8    60      1620     0   258126
    sum    306    94    376  5836     73027    97

The second pass, keyed by (k,j), has rows [outstanding Z, M cases, active y cases, positive at depth0, depth1, depth2]:

    766   1    24  24 144 168   0  0
    776   1     8   8   0   0 247  8
    776   5    50  80  20 100   0  0
    866   0     6   0   6   6   0  0
    886   1     3   0   0   0   0  0
    886  43     3   0   0   0   0  0
    887 297     3   0   0   0   0  0

Minimum accepted second-pass gap 49950. In particular neither the global pure13+P off-center counts nor any earlier outer-component geometry or ad hoc numerical witness is a dependency. The independent 666 local certificate of the parent, and the 777/876/877 cases of the structural lane, are separate; pure13-AP-666.json is an unused diagnostic with unfinished entries and is not part of this coverage.