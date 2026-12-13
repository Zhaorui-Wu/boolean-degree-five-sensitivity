# A second witness for the degree-five bound

Zhaorui Wu independently obtained this construction on **12 August 2026** while investigating the 14-variable problem. It was not released at the time. The date records the author's research history, not a public timestamp. **No priority claim is made** for the lower bound or for this equivalence class. The comparison below concerns the specific [witness of Wei et al.](https://github.com/exusiaiwei/degree-sensitivity-lean/blob/f7a8c3809d42ae46e320923751cfc1deb499f9f9/DegreeSensitivity/Witnesses.lean#L115), not a classification of all witnesses.

## Construction

Let $N(a,b,c)=a+b+c-ab-ac-bc$, the indicator that the three bits are not all equal. Define

$$
F(x)=Q(N(x_1,x_2,x_3),N(x_4,x_5,x_6),x_7,\ldots,x_{13}).
$$

The following hexadecimal integer encodes $Q$. Its bit at position $m$ (least significant bit numbered zero) is $Q(q)$ for $m=\sum_{j=1}^9 2^{j-1}q_j$.

```text
18fafcee88a0c0e788caacee8800007788aaccee81a5c3e7810305778105037788c0a0e788a0c0e781c3a5e711335577880000771135537781030577113f5f7e
```

The [outer table](witness13_outer_truth.csv) gives $Q(0)=0$ and $Q(e_j)=1$ for all nine coordinates. Flipping any one of the 13 input bits at zero flips exactly one outer input, so $s(F,0)=13$.

By integer Möbius inversion, the coefficient on a subset $S$ is $\sum_{T\subseteq S}(-1)^{|S|-|T|}Q(1_T)$. With input weights $(2,2,1,1,1,1,1,1,1)$, the [outer expansion](witness13_outer_coefficients.csv) has no term of weight above five. Substituting the two quadratic functions therefore gives degree at most five. The [full expansion](witness13_coefficients.csv) has 13, 78, 188, 212 and 90 nonzero terms of degrees one through five respectively, all with coefficient $\pm1$. In particular the real degree is exactly five.

## Why the witnesses are inequivalent

For each fixed pair of NAE outputs, count ones over the 128 assignments of the seven remaining bits. In our encoding, count the bits of $Q$ at positions congruent to $a+2b$ modulo four. In Wei et al.'s `outerG9Tree`, count the true leaves in each consecutive block of 128: [the tree evaluator](https://github.com/exusiaiwei/degree-sensitivity-lean/blob/f7a8c3809d42ae46e320923751cfc1deb499f9f9/DegreeSensitivity/WitnessEngine.lean) branches on the first input first.

| NAE outputs | Assignments of the first six bits | August | Wei et al. |
|---|---:|---:|---:|
| 00 | 4 | 56 | 64 |
| 01 | 12 | 56 | 64 |
| 10 | 12 | 56 | 64 |
| 11 | 36 | 56 | 64 |

Each NAE block has two zero inputs and six one inputs. Thus the weights of the full truth tables are $64\cdot56=3584$ and $64\cdot64=4096$. Permuting or complementing input coordinates merely permutes the truth table. Complementing the output changes weight $w$ to $8192-w$. Neither 3584 nor 4608 equals 4096, so the two functions are **NPN-inequivalent**.

## Reproduce from the repository root

Use Python 3.10+ with the standard library, without optimization (the historical verifiers use assertions).

```sh
python -B lower-bound/verify_witness13_from_artifacts.py
python -B lower-bound/compare.py
```

The first command is offline. It evaluates the sparse polynomial at all 8,192 inputs and checks the archived data. The second downloads only the pinned Lean source, checks its SHA-256 and reads the Boolean leaves as data. It reconstructs both functions and checks their degrees, sensitivities at zero and weights. To run offline, pass the unmodified [source file](https://raw.githubusercontent.com/exusiaiwei/degree-sensitivity-lean/f7a8c3809d42ae46e320923751cfc1deb499f9f9/DegreeSensitivity/Witnesses.lean) as the argument to `compare.py`. The expected last line is `NPN-inequivalent by truth-table weight.`

Optional: `python -B lower-bound/build_verify_witness13.py` regenerates and **overwrites** the five data files and [manifest](witness13_manifest.json) in this directory. The two original verification programs and six data/manifest files are preserved byte for byte from the August archive. The comparison script and this note were added for publication.
