# Local ledger: two negative units and a sole cost-one exceptional cubic

Use the pair-one self-dual ordinary derivative identities at one coordinate o, spelled out in mix1cross7.md. Assume its singleton coefficient c is 1 or 2. In this derivative q is binary except for **two** quartics Q,R of coefficient −1, and b is binary except for **one** pair e of value −1 or 2. Equivalently the original quintics at o have two negative units and no positive departure, and the signed cubic at \(o+e\) has coefficient +1 or −2. There is no such bounded derivative. This is local: it does not constrain the coefficients outside o.

Use the following independent cases. Each case has a companion receipt and proof with the same stem, except the combined mix2unit packet.

* **Actual intersection 1**, Q and R disjoint: mix0.md, mix0.js, mix0.json. Retain the 11 cases by magnitude. The two endpoints of e are exterior/exterior, private/exterior, private same side, or private opposite sides, up to exchanging Q,R.
* **Actual intersection 2**, Q=x+A and R=x+B: if e avoids both A,B use mix1free; if it meets just one of them, use mix1singlefast (exchange the sides to have e meet B); if it meets both use mix1cross7. The latter two are unit-only. The first accommodates either two exterior labels or x plus one exterior label.
* **Actual intersection 3**, Q=S+X,R=S+Y with two labels in each part: mix2unit.md and mix2unit.json give the complete ledger. Use mix2base.js for both endpoints exterior or both in S (0,3); mix2inner.js for S-X or both X (5,12); mix2outer.js for S-exterior or X-exterior (1,4); mix2across.js for X-Y (20,21). Both across modes are needed: T may be two at one shared label. Use weights 1,1 and the indicated mode. The domain of this subcase also includes c=0,3, not claimed for all other actual intersections here.
* **Actual intersection 4**, three shared labels and one wing on each side: mix3full.md, mix3-lemma.md, mix3full.js, mix3full.json. The six endpoint locations split into seven modes, including the two opposite-wing modes.

No chart-based wing-alignment code from the obsolete overlap3 endpoint experiment is used in these cases. The ledger aggregates separate exact local checks; it does not purport to report an independent second replay of each component.
