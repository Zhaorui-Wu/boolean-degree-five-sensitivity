#!/usr/bin/env python3
"""Independent checker using only the packaged truth/coefficient artifacts."""

from __future__ import annotations

import csv
import hashlib
import json
from collections import Counter
from pathlib import Path


HERE = Path(__file__).resolve().parent


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def anf(values: list[int], n: int) -> list[int]:
    coeff = values.copy()
    for i in range(n):
        bit = 1 << i
        for mask in range(1 << n):
            if mask & bit:
                coeff[mask] ^= coeff[mask ^ bit]
    return coeff


def walsh(values: list[int], n: int) -> list[int]:
    spectrum = [1 - 2 * value for value in values]
    for i in range(n):
        step = 1 << i
        for start in range(0, 1 << n, 2 * step):
            for offset in range(step):
                left = start + offset
                right = left + step
                a, b = spectrum[left], spectrum[right]
                spectrum[left], spectrum[right] = a + b, a - b
    return spectrum


def swap_bits(mask: int, i: int, j: int) -> int:
    if ((mask >> i) ^ (mask >> j)) & 1:
        mask ^= (1 << i) | (1 << j)
    return mask


def main() -> None:
    manifest = json.loads((HERE / "witness13_manifest.json").read_text(encoding="utf-8"))
    for name, expected in manifest["sha256"].items():
        actual = sha256(HERE / name)
        assert actual == expected, (name, expected, actual)

    truth = [None] * (1 << 13)
    with (HERE / "witness13_truth.csv").open(newline="", encoding="utf-8") as stream:
        for row in csv.DictReader(stream):
            truth[int(row["mask"])] = int(row["value"])
    assert all(value in (0, 1) for value in truth)

    coeff = [0] * (1 << 13)
    with (HERE / "witness13_coefficients.csv").open(newline="", encoding="utf-8") as stream:
        for row in csv.DictReader(stream):
            mask = int(row["mask"])
            coeff[mask] = int(row["coefficient"])
            assert mask.bit_count() == int(row["degree"])

    # Direct evaluation from the sparse polynomial, independent of Mobius inversion.
    reconstructed = []
    support = [(mask, c) for mask, c in enumerate(coeff) if c]
    for point in range(1 << 13):
        reconstructed.append(sum(c for mask, c in support if mask & point == mask))
    assert reconstructed == truth
    assert set(reconstructed) <= {0, 1}

    degree = max(mask.bit_count() for mask, c in support)
    sensitivity = sum(truth[1 << i] != truth[0] for i in range(13))
    assert (truth[0], degree, sensitivity) == (0, 5, 13)
    assert all(truth[1 << i] == 1 for i in range(13))
    assert sum(truth) == 3584
    assert len(support) == 581
    assert all(c in (-1, 1) for _, c in support)
    assert Counter(mask.bit_count() for mask, _ in support) == {
        1: 13, 2: 78, 3: 188, 4: 212, 5: 90
    }
    assert coeff[155] == 1  # x1*x2*x4*x5*x8

    packed = (HERE / "witness13_truth_bits.txt").read_text(encoding="ascii").strip()
    assert packed == "".join(map(str, truth))

    dual = [value ^ (mask.bit_count() & 1) for mask, value in enumerate(truth)]
    dual_anf = anf(dual, 13)
    dual_spectrum = walsh(dual, 13)
    assert sum(dual) == 4096
    assert dual[0] == 0 and all(dual[1 << i] == 0 for i in range(13))
    assert max(mask.bit_count() for mask, c in enumerate(dual_anf) if c) == 5
    assert dual_anf[155] == 1
    assert all(dual_spectrum[mask] == 0 for mask in range(1 << 13)
               if mask.bit_count() <= 7)
    assert Counter(dual_spectrum) == {
        -1024: 19, -512: 52, 0: 8026, 512: 84, 1024: 11
    }
    assert Counter(
        mask.bit_count() for mask, value in enumerate(dual_spectrum) if value
    ) == {8: 90, 9: 5, 10: 57, 11: 6, 12: 7, 13: 1}
    assert (1 << 12) - max(map(abs, dual_spectrum)) // 2 == 3584

    # Generator swaps establish the stated S3 x S3 permutation symmetry.
    for i, j in ((0, 1), (1, 2), (3, 4), (4, 5)):
        assert all(dual[mask] == dual[swap_bits(mask, i, j)]
                   for mask in range(1 << 13))
    for direction, expected in ((7, 1), (56, 1), (63, 0)):
        assert all((dual[mask] ^ dual[mask ^ direction]) == expected
                   for mask in range(1 << 13))

    assert manifest["parity_dual"] == {
        "algebraic_degree": 5,
        "nonlinearity": 3584,
        "ones": 4096,
        "resiliency": 7,
        "walsh_multiplicities": {
            "-1024": 19, "-512": 52, "0": 8026, "512": 84, "1024": 11
        },
        "walsh_support_by_frequency_weight": {
            "8": 90, "9": 5, "10": 57, "11": 6, "12": 7, "13": 1
        },
    }
    print("Independent artifact verification passed.")
    print("degree =", degree, "; sensitivity at zero =", sensitivity)
    print("nonzero sparse coefficients =", len(support))
    print("parity dual: balanced, 7-resilient, ANF degree 5, nonlinearity 3584")


if __name__ == "__main__":
    main()
