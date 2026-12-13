# Adjacent uncharged m10 pairs: impossible with common degree-four link

Assume the normalized selfdual all-pairs-one model. Suppose pairs ab,ac are both uncharged, both links the m=10 triangulation of triang.md, and c in the first (equivalently b in the second) an active vertex of degree 4. This specific case is impossible. Other sizes and inactive or degree-five common roots are not subject to this result.

Use the folded 11-exterior, 3-local Walsh setup, exact local cube lists and five-channel dual from icoadj.md. The three known channels again cost zero. The shared row through abc now has t_abc=0, q[abc]=4. The two shape sizes are m=n=10, so for the a-only channel X,

    T=−20−2s_a−2(12−20)=−4−2s_a,
    Q=36+s_a−2·16+4=8+s_a,
    C_X=(Σ_{folded 1024}X²)/2048−3s_a+1−12/2.

Thus replace c₀ in icoadj by 12. The same weighted dual gives the necessary inequality that the integer minimum sum in verify(L,lists) is at most 14·5242880. The verifier uses all integer slots with individual half-cost ≤14.

Rooting each of the two shape copies at a degree-four vertex fixes a four-cycle and leaves seven other exterior labels, of which five active. The checker first realizes each such rooting as root zero by an actual isomorphism. It enumerates all 8·7!=40320 placements p from first to second side, the eight ways to align cycles and all bijections of the other seven labels. G consists of the 16 actual automorphisms of the rooted signed link found by this check; each preserves the common cycle. Placements related by composing at either end by these automorphisms, or by inversion (swapping b,c), are equivalent. Visiting one representative from each of the 141 resulting orbits is therefore sufficient. In 99 orbits some exterior point has no permitted 3-cube; 42 require the dual certificate.

Run verifyTenFour() from ten4.js. Its suggest routine uses deterministic floating-point iterations only to generate candidate arrays L. They are explicitly rounded to integers, range-checked and independently tested by verify against unmodified exhaustive 3-cube lists and full spectral intervals. No convergence test or floating inequality enters the proof. If a suggestion fails, the checker continues generating weights; nonpositive final margins cause an exception. Even allowing absolute L less than four million, the arithmetic of verify uses only exact safe integers by the bound in icoadj with doubled multiplier size.

One run took about 28 seconds in V8; all 42 margins were positive, minimum 1024374. With the stated traversal, the list was:

    [48654836,8278394,5147014,1024374,10321666,28638216,2913688,17540530,13103674,8390204,15118942,10730644,6187894,4564462,4979620,8453086,8973080,6213968,6277566,4775400,44101628,6745334,16269006,1865856,58547136,22324614,6420340,3766364,8435192,7882448,13211472,3311648,10409948,2146944,9656120,8235038,10240594,27473774,1141190,15430794,7078884,3296840]
