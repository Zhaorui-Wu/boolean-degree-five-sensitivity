# Ordinary center with three mutually active uncharged neighbors

**Theorem.** In the normalized, self-dual, all-pairs-true setting, let a be an ordinary label: its Walsh singleton s is 1 or 2, every incident cubic is −1 or 0, and every incident quintic is −1, 0 or 1. Suppose at most five incident quintics are negative. There are no three distinct uncharged partners b,c,d of a for which all three triples abc, abd, acd are true.

This is the ordinary all-active theorem. It uses no overlap hypothesis on the negatives, no lower bound on their number, and no particular inventory away from a. It does not apply to an exceptional label carrying a doubled positive.

## Input from uncharged pairs

Write χ_A(X)=(−1)^|A∩X|, and expand F=16(1−2f) in this character basis. Its integer coefficients s_i,t_T,q_Q at weights 1,3,5 have respective sums 16,−104,104. The total of (s_i−1)(s_i−2)/2, t_T(t_T+1)/2, q_Q(q_Q−1)/2 over their positions is 14. The cubic and quintic sums through a are −20−2s and 36+s. A pair is uncharged when its incident cubics all lie in {−1,0} and quintics in {0,1}.

Use the uncharged-link classification and incident-pair exclusions. For an uncharged pair a,b the active labels x are those with f(abx)=1. The positive q_{abijk} give the faces ijk of a triangulation on these labels. The cubic t_{abx} equals −1 at vertices of degree five and zero elsewhere. At the present star each of the three link sizes is in {6,7,8,9,10}; at most one is 10. Indeed, the disconnected size-twelve case is excluded, and the icosahedral case cannot be adjacent to another uncharged pair. Two incident size-ten links cannot share an active root. These are prior results, not conclusions of the checker here. The five face lists are the masks in at3().M in `OrdinaryStar.js`.

## Placement enumeration

Let C={b,c,d}, and let Y be the other ten labels apart from a. In each of the three links the other two C labels are distinguished active vertices, called ports. For example, the link of port c in the triangulation at ab is the cycle of edges uv for which q_{abcuv}=1. This cycle must equal the link of port b at ac. The same holds for the other two shared cycles. Moreover the two ports are adjacent in any one triangulation iff some coefficient q_{abcdx}=1, the same criterion in all three.

The script enumerates all 30 nonincreasing triples of allowed sizes. In each triangulation, act finds automorphisms by injections checking degrees, adjacencies and faces; the group orders are 48,20,8,12,16. catalog keeps one representative per ordered pair of distinct ports (respectively 2,5,10,8,9). Record both cycles in order, starting at the other port if adjacent.

For each three-way choice, glue.list first checks equal cycle lengths and the common adjacency condition. Place the nonport vertices of the first link on an initial interval of Y. For the second, align its cycle shared with the first by all dihedral maps, respecting the third port if present. For the third align both shared cycles, retaining only agreeing injections. Each embedding is completed on its unused vertices by an injection into Y. Non-introduced labels are equivalent under all previous choices: try the first unused fresh one and every available already introduced one. Complete embeddings are deduplicated only by automorphisms fixing both ports. The comparison key is a base-11 code of the fixed-length placement, minimized over that stabilizer, so equality identifies actual relabelings.

For each placement build distinct Walsh masks through a and meeting C: the list tri is the union of the three positive face lists with the respective partner attached, and two is the union of the partner–degree-five pairs. Denote their cardinalities by q₀ and b₀. Apart from raw groups 666,766,866,988 where all residual placements are checked separately, canon3 may merge residual cases. It does so only upon equality of the two complete sorted mask lists under permutations inside C and inside Y. Its refinements may leave isomorphic duplicates but cannot remove inequivalent data. Raw indices are zero-based within a size triple.

## Folded truth and frequency constraints

On the thirteen labels other than a put p=f(a=1)−f(a=0). Its even expansion is
  16p = s + Σ t_{aij}χ_{ij} + Σ q_{aijkl}χ_{ijkl}.
Write 16p(y,c)=r(y)+Z(y,c), where Z contains exactly the known terms meeting C. To compute Z, set the last Y bit (mask 512) to zero. This loses no constraints, because complementing all thirteen bits preserves p and r. This leaves 512 representatives y and eight c's. Dropping bit 512 in frequency space is injective at fixed parity, because parity restores the bit. In particular the remaining even weight-two masks appear at folded weights one and two; even weight-four masks appear at weights three and four. Let H_m denote the unnormalized character matrix on m points (a power of two).

For each y intersect the eight full ternary bounds −16≤r+Z≤16, with p(∅)=1, p(singleton)=0, p(pair)≤0 and their complementary copies. If the intersection is empty the placement fails. Otherwise retain the lower and upper endpoints l_y,h_y in steps of 16. Any feasible value lies on that grid since every r+Z is a multiple of 16. The mean of Z over c is zero; hence −16≤l_y≤h_y≤16. A three-choice interval has endpoints −16,16, and necessarily Z=0 throughout that fiber.

Write r=H₅₁₂ k, let n∈{0,…,5} count the negative quintics at a, and put
  B=20+2s−b₀,   W=36+s−q₀.
Then k consists of constant s, exactly B negative units on the folded weight-two positions, and W+n positive and n negative units on the folded weight-four positions. Everything else vanishes. In particular
  Σ_y r_y² = 512 E,  E=s²+B+W+2n=54−b₀−q₀+6s+2n.

## Exact prices at the center

For any integer vector D and integer L, the following expression vanishes:
  Σ_y (Lr_y²−D_y r_y) + (H₅₁₂D)·k − 512 L E.
A strictly positive lower bound proves impossibility. For the first sum take the minimum at the allowed discrete values. For the frequency term include the constant, subtract the B largest entries on cubic positions and on quintic positions add the W+n smallest and subtract the n largest. These bounds follow from rearrangement. They remain lower bounds if positive and negative positions are optimized independently.

The initial checker px3 uses L=262144, tries s=1,2 and takes n=5: increasing n cannot increase this bound since the two added order statistics are in the indicated order and L>0. It checks the requisite size conditions. A residual placement not resolved here is tested for each s separately.

The center-only routine starTree uses L=65536. Its binary split fixes a not-yet-decided residual quintic either to −1 or not to −1. If J is the fixed negative list and F the forbidden list, include the exact contribution on J. For every n from |J| through min(5,210−|F|), add the W+n lowest quintic prices outside J, subtract the n−|J| highest outside J∪F, and use that n in E. The other bounds are unchanged. A leaf requires a strictly positive integer bound; both children must pass. The limit of 5,200 nodes is only a run guard. Reaching it returns failure, never exclusion.

## Joint price with the rest of the spectrum

For certain residual representatives instead introduce the odd channel
  u = (F(a=0)+F(a=1))/2 = 16(1−f(a=0)−f(a=1)).
Thus u=0 where r+Z≠0 and u=±16 otherwise. At the latter points u=−16 for Hamming weight ≤2 and +16 for weight ≥11 by normalization and self-duality. Use the same representative with Y-bit 512 zero. The folded odd spectrum w gives u=H₄₀₉₆ w; restoring odd parity gives 13 singleton, 286 cubic and 1,287 quintic positions. For integer multipliers D,G and integer L, use the exact zero
  8[Σ_y (Lr_y²−D_y r_y) + (H₅₁₂D)·k − 512 LE] − G·u + (H₄₀₉₆G)·w.
At fixed r_y each of its eight u options is priced independently, and the entire truth cost minimized over the choices of r_y.

For w no special off-center inventory is assumed. At the three levels transform each coefficient to z=s_i−1, z=−t_T, z=q_Q respectively. The targets for the level sums are 3−s, 84−2s, 68−s; the combined remaining cost is 14−n units of z(z−1)/2. Price z by the singleton entries plus the constant singleton baseline sum, negated cubic entries, and ordinary quintic entries of H₄₀₉₆G. At each level sort those prices in increasing order.

The procedure outerDP enumerates the multiplicities of all departures z=j+1 and z=−j, of cost j(j+1)/2, for j=1,…,4; j≥5 is unaffordable. For fixed departures, assign large positive z first to smallest prices, largest negative magnitudes to largest prices. Fill the remaining signed sum by ones at the next smallest available prices and the other slots by zeros, rejecting impossible counts. Minimize separately per level and exact level cost, then combine the three costs with sum 14−n. Thus every allowable off-center coefficient pattern is covered, including ones not satisfying any other constraints. Neither the initial heuristic prices nor a nominal inventory used only to guide that iteration are ever accepted as a bound.

The direct check is uJoint.exact (also with multipliers from broadJoint). For an unresolved price, uCosts freezes an integer G, its exact frequency table and the minimum truth contributions −G·u at the endpoints and possible midpoint of each fiber. uCon then uses L=65536 and can vary D at each node. A fresh joint price at depth 20 is also allowed: it respects any fixed truth endpoints but may relax frequency restrictions to the root's full range, retaining the same universal off-center optimization.

## Radial trees

The domains K[j] at cubic and quintic positions encode allowed values +1,−1,0 by bits 1,2,4 respectively. A cubic domain initially equals 6 and a quintic domain 7. A frequency branch chooses a nonzero sign in an undecided position, puts it alone in one child, and removes it in the other child. For any domain node, count the signs forced and still available. The number B must be between the number of forced cubic negatives and that number plus the number of available cubic negatives. Likewise n and W+n must lie between the corresponding bounds on quintic negatives and positives. Intersect the resulting n interval with [0,5]. If a count is impossible, close this node by counting. Otherwise include each fixed sign's exact transform contribution, and for each n in the interval fill the missing counts by ordered transform prices at still-available positions, independently for the two signs. This relaxes conflicts where one position admits either sign. Minimize with the off-center table and the energy subtraction at this same n.

For the truth side use folded radial layers Y_j={y:min(|y|,10−|y|)=j} for j=0,…,5 (y omits the tenth bit). Write K_e(j) for the sum of one even weight-e character on this layer. For j<5 the representatives amount to all j-sets after complementing the larger sets, and for j=5 they give half the full sum, since the character is even. Thus K_e(j) is independent of the weight-e mask; the script uses masks 0,3,15 for e=0,2,4. The sum of r on the layer equals
  s K_0(j)−B K_2(j)+W K_4(j).
Subtract the sum of lower endpoints and divide by 16. The result must be an integer from zero to the available number of steps on that layer, or this node is impossible.

Start with the sum of the lower endpoint costs, each equal to 8(Lr²−Dr) plus its precomputed least odd-channel truth cost. List all increments to the next cost. For a width-32 site check explicitly that its two increments are nondecreasing. Then the required number of least increments gives a valid minimum, since in a tie the first precedes the second. A truth branch at a width-16 site fixes it to the upper endpoint in one child and to the lower endpoint in the other, updating both the interval and corresponding odd-channel cost. The code restores the domains and costs after recursion. As for the center-only trees, every successful internal node has two successful children, with nodes=2·leaves−1. A marker 1 can signify closure by an infeasible count. Hitting a guard (14,000 nodes or depth 40) with a node not yet certified cannot be counted as success.

## Final five-label slice for size triple 777

Take the 777 raw representative 27 (zero-based) and singleton s_a=1. Write p=Δ_a f. The other three marked coordinates C are 1024,2048,4096. Of the ten exterior variables Y, the first five form a set V, the other five W (mask 992). The complete prescribed Walsh supports at the center meeting C are exactly as given next. The negative pairs in its derivative are the three C pairs. The positive quartics are any C pair together with a V edge of the five-cycle with masks [3,5,10,20,24]. No such support touches W. The other coordinates are unrestricted except for general hypotheses. 

For any b in C, d_ab(X)=p(X)−p(X+b)=1 at X⊂W by the uncharged formulas (there are no active vertices there). As p is ternary, g(X)=p(X) is binary, g(∅)=1, all singleton and pair values 0 by normalization and all-pair-one. Its ordinary multilinear coefficient on each W four-set R equals the unit-spectrum coefficient q_{aR} by multiplying the Walsh character's degree-four coefficient by 1/16. Thus
  q_{aR}=1−Σ_{T⊂R,|T|=3}g(T)+g(R) ∈ {−1,0,1}.
By degree≤4 also g(W)=1−Σg3+Σg4. Test all 2^15 assignments on W3 and W4: exactly 4758 pass these requirements. All marked supports are invariant under S5 on W; permuting entire inputs relabels the unknown part of the spectrum and all constraints. Choose least fifteen-bit word in each orbit using all 120 permutations. Exactly 73 cases.

The folded chart deletes input bit 512 by simultaneous complementation when it was 1, since p has only even-weight Walsh masks. At folded inputs representing X⊂W, the fixed term Z is 12. Thus fix the affected residual entries to 16g(X)−12. In frequency indexing the same physical bit is simply dropped, by even parity restoration, so we also fix exactly the five q_{aR} on W4. On the Walsh dual side remove those positions from sorting, add the exact five contributions and decrease required positive/negative counts by the number of fixed signs of that type. Replacing off-center costs by the universal table broad877.table(S,T,Q) above gives the exact lower bound used by costW. The pointwise ternary truth minimum and remaining sorted-sign costs are as in the joint bound above. The broadened projection just generates a price, with no convergence assumption.

## One symmetry pin for orbit 71

Only here we additionally set p({1,32})=−1 (indices are bit labels). This is WLOG, not a claim about every labeled copy. Since s_a=1, h_a=29−s_a=28 false triples through a. Exactly fifteen of these are a+one C+one W. The pairs internal to C and those in C×V all give true extensions through a. Pairs in W are also true through a because p(X)=g(X)=0 for W-pairs and f(X)=1. There are at most ten remaining false triples from pairs internal to V, so at least three false triples through a have one label in V and one in W. On orbit 71 all W4 and W5 values are 1 and the five W3 members with g=1 have omitted pairs forming a five-cycle. This cycle on W and the cycle on V are simple 2-regular graphs on five vertices, as the script checks. Each is a single C5, so their automorphisms act transitively and independently on V and W while preserving all prescribed data. Relabel one such false triple to the indicated pair. Since f({1,32})=1, its derivative p is −1. Here Z=0, so the extra input equality fixes r(33)=−16. This particular orbit certifies at integer gap 30972190; no unmatched case is omitted.

## Exactness and reproduction

The numerical iterations, including guesses of split locations and objectives, only propose multipliers and indices. All terminal inequalities use integers. The exact Walsh transforms are unnormalized addition/subtraction butterflies, sometimes grouping three binary stages. The folded prescribed Z transform uses signed bytes: the number of known slots is at most three times (16+8)=72 before removing duplicates, so all partial sums fit. A base-11 placement key encodes at most eight digits. The initial px3 multiplier is 8(X−U) with integer |X|≤10⁹ and |U|≤16·262144, hence |D|<8.1·10⁹ and |H₅₁₂D|<4.2·10¹². Even 512 such terms plus all truth terms are within 2⁵³. The initial projections maintain integers since the scaling 262144 is divisible by four and the other updates include explicit floor operations.

Subsequent exact tests check rounded multipliers against 10⁹. Including the factor 8 where applicable, each transformed price has absolute value at most 4096·10⁹. For a transformed level with sum d and cost b, Σ|z|≤d+2b, as negative magnitude is at most cost. Including the singleton baseline, the off-center bound involves at most 196−4s−2n absolute units; the marked terms involve at most 56+4s+2n more. Thus the absolute sum of frequency prices is below 1.04·10¹⁵. Single truth costs are less than 2.6·10¹¹ in magnitude; even 512 costs and 1024 differences at twice that bound, plus the frequency terms and energy corrections, fit within 2⁵³. Infinity denotes an unfilled minimum only. A large finite sentinel used to start a minimum can only lower the result. All actual prices are integral, not just near-integer displayed values. A floating run proposing unusable weights would fail verification, not eliminate a case.

From the package root with Node.js and CommonJS, run:

    node -e "console.log(JSON.stringify(require('./construction/OrdinaryStar.js')()))"

To run only one group pass an array of strings, e.g. change the final call to (['777']). The four-digit signatures start with a link of size 10; they are not four links. The script generates the geometry from scratch and expects no input ledgers. It checks the number of groups, the raw accounting and strict positivity in every terminal case. The result object is indexed by signature. Each entry carries n (number of raw placements here, not the negative count), point and dual counts, the least positive primary dual margin or null, residual count, and entries. Each element of entries is [raw_indices, singleton_1, singleton_2]. Each singleton field is [method,size,minimum]. Method p denotes the center-only tree, b a direct joint price, u a direct joint price or its radial tree, w the 73-orbit check. Size is the count of tree nodes (0 for direct joint bounds), or 73 for w. For certification, strict positivity and coverage matter; a different set of proposed multipliers may give different individual margins.

## Primary counts

The 30 signatures produce 1,589 placements with nonadjacent ports and 51,162 with adjacent ports. Of 52,751 in total, 24,629 have an empty truth interval and 27,356 more have a strict primary dual bound. Every one of the remaining 766 raw indices is accounted for by an entry with both singleton cases checked. The primary ledger in active3.json supplies an additional check on these sets of indices. Run `node construction/verify-ordinary.js` from the package root to reproduce the complete proof rather than only selected difficult placements.
