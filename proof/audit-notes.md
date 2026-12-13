# Adversarial review and corrections

[Dependency map](global-proof-final-root.md) · [Commands](../VERIFY.md) · [Replay scope](../REPLAY-STATUS.md)

This review combined rederivation, weakened pruning, alternative enumerators and replays of existing programs. It is an AI-assisted internal review. A successful replay is evidence about an implementation; it is not an independent proof that the implementation covers its domain.

## A correction that changes the numerical results

The old two-light argument assigned the same linear term to all eight exterior coordinates in the mixed difference. At the distinguished coordinate $z$, however, $2T_{bcz}$ is the signed degree **zero**. Consequently the correct shift is

$$
D(A)=1+|A\cap P|-|A\cap O|+\mathbf{1}_{z\in A}+G[A].
$$

In particular $D(\{z\})=1$, not zero. This is a change to the mathematics, not a rounding issue. With one extra whole-core unit, four of ten pairs pass the corrected screen. With two, 206 of 420 pass. **The unrestricted zero-survivor claim is withdrawn.** These are compatible link pairs, not Boolean functions.

The [U12 argument](../spectral/pure12-common.md) needs only incidence five at an ordinary center:

* One extra whole-core unit leaves one unknown negative quartet. The [extended check](../spectral/pure14-triangle-anyunit.md) considers all four pairs. Across both singleton choices it tries 808 completions, accepts 36 interval updates and reaches no terminal search.
* Two extra whole-core units cover at most nine of the thirteen derivative labels together with the three petal rows. Four uncharged partners remain and the three petal rows are mutually adjacent. This is within the [ordinary-center theorem](ordinary-universal-atlas-root.md). It does not require rejecting the 206 pairs by shifts alone.

For the light-side hypotheses see the [degree and parity argument](../computational/one211-triangle-light.md). The [old single-extra scope](../spectral/pure14-triangle-oneextra.md) is not a universal exclusion for a negative double.

### Independent test at incidence five

The optional [SAT projection](../checks/fourlinks.py) uses only the four surviving link pairs as inputs, not the recursive extension procedure. Its unknowns are the signs of the 330 quartets on the other eleven labels and activity bits for their 55 pairs. Exactly one quartet is negative. At each pair the signed incident sum must be four times its activity bit or one more. For every two- or three-set of the eleven labels, independently adjoin neither, either or both marked coordinates. Compute twice the derivative by the integer identity

$$
2p(X)=2-2|X|+2\sum_{e\subseteq X}a_e
-\sum_{t\subseteq X}\sum_{D\supseteq t}q_D+2\sum_{D\subseteq X}q_D.
$$

Here $e,t,D$ have sizes 2, 3 and 4. Require the result to be in $\{-2,0,2\}$. No unmarked quartet is contained in these test sets. The solver is therefore testing necessary conditions without the peeling order or the full degree budget. The two backends use the same encoding. This diagnostic does not reconstruct the initial four-pair list or supply a proof log.

## Other gaps addressed

* **Two active edges:** the [exterior-label count](triplestar-twoedge-fast-proof-root.md) now proves the size-sum cutoff of 22 directly. The 13 smaller groups produced no layouts with the cutoff removed.
* **Two heavy supports:** the [relaxed six-unit replay](../structural/z0-double6.md) omits the unsupported isolated-heavy test. For seven and eight units use [direct incidence counting](../structural/upstream-counts.md). The same note explains the U10 and H8 boundary counts. The −3 exclusion uses §E of the upstream argument, not the earlier missing cubic certificate.
* **U11:** the [one-defect cycle checker](../literature/unit11/nearClean.md) is a reconstruction, not the missing original. It gives five four-cycle links and no five-cycle link. The [connected argument](../literature/unit11/conn11.md) now treats a lone high-cost singleton directly. The [PPP matching argument](../construction/U11PPP.md) counts missing shared triples at both ends. The [BBB selector](../computational/pure11-BBB.md) uses universal outside pricing.
* **Scope:** references in earlier working notes can describe superseded computations. Use the dependency map and the stage-specific replay instructions. In particular neither a historic zero count nor a failed numerical search excludes a configuration.

## Optional cross-checks

From the repository root:

```sh
node checks/signed-independent.cjs
python checks/fourlinks.py cadical195
python checks/fourlinks.py glucose4
```

The last two commands require Python and the optional package `python-sat` (tested with 1.9.dev15). The default Node.js suite does not need it. The independent multiset count gives 1,919 rows before removing 137 rows with a −4, 1,782 afterwards, and 726 distinct rows after the incidence screen. The symmetric difference from the original table is empty. These are coefficient multiplicities, not placements.
