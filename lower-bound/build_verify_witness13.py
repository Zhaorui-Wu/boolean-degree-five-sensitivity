#!/usr/bin/env python3
"""Build and exactly verify a 13-variable degree-5 sensitive-star witness.

Variable convention: bit 0 of a mask is x1, ..., bit 12 is x13.

Construction:
    F(x1,...,x13) = Q(N(x1,x2,x3), N(x4,x5,x6), x7,...,x13),
where N is the 3-variable NAE function and Q is the 9-variable truth
table encoded by OUTER_HEX.  The first two inputs of Q have weight 2
and the remaining seven have weight 1.  Exact Mobius inversion verifies
that every nonzero monomial of Q has weighted degree at most 5.
"""

from __future__ import annotations

import csv
import hashlib
import json
from collections import Counter
from pathlib import Path


HERE = Path(__file__).resolve().parent

# Bit i of this integer is Q evaluated at input mask i.  In a Q mask,
# bits 0 and 1 are the two weight-2 inputs and bits 2,...,8 are weight 1.
OUTER_HEX = (
    "18fafcee88a0c0e788caacee8800007788aaccee81a5c3e78103057781050377"
    "88c0a0e788a0c0e781c3a5e711335577880000771135537781030577113f5f7e"
)


def mobius(values: list[int], n: int) -> list[int]:
    """Return exact multilinear coefficients from a Boolean-cube table."""
    coeff = values.copy()
    for i in range(n):
        bit = 1 << i
        for mask in range(1 << n):
            if mask & bit:
                coeff[mask] -= coeff[mask ^ bit]
    return coeff


def zeta(coeff: list[int], n: int) -> list[int]:
    """Evaluate a multilinear coefficient table on every Boolean input."""
    values = coeff.copy()
    for i in range(n):
        bit = 1 << i
        for mask in range(1 << n):
            if mask & bit:
                values[mask] += values[mask ^ bit]
    return values


def anf(values: list[int], n: int) -> list[int]:
    """Return algebraic-normal-form coefficients over F_2."""
    coeff = values.copy()
    for i in range(n):
        bit = 1 << i
        for mask in range(1 << n):
            if mask & bit:
                coeff[mask] ^= coeff[mask ^ bit]
    return coeff


def walsh(values: list[int], n: int) -> list[int]:
    """Return the unnormalized Walsh spectrum of a Boolean table."""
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


def nae3(mask: int) -> int:
    return int(mask.bit_count() in (1, 2))


def subset_name(mask: int, n: int) -> str:
    if mask == 0:
        return "1"
    return "*".join(f"x{i + 1}" for i in range(n) if mask & (1 << i))


def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as stream:
        for block in iter(lambda: stream.read(1 << 20), b""):
            h.update(block)
    return h.hexdigest()


def build_outer() -> tuple[list[int], list[int]]:
    encoded = int(OUTER_HEX, 16)
    values = [(encoded >> mask) & 1 for mask in range(1 << 9)]
    coeff = mobius(values, 9)

    assert values[0] == 0
    assert all(values[1 << i] == 1 for i in range(9))

    weights = (2, 2, 1, 1, 1, 1, 1, 1, 1)
    for mask, c in enumerate(coeff):
        if c:
            weighted_degree = sum(weights[i] for i in range(9) if mask & (1 << i))
            assert weighted_degree <= 5, (mask, c, weighted_degree)
    assert coeff[11] == 1  # q1*q2*q4
    return values, coeff


def build_witness(outer: list[int]) -> tuple[list[int], list[int]]:
    values: list[int] = []
    for mask in range(1 << 13):
        qmask = nae3(mask & 0b111)
        qmask |= nae3((mask >> 3) & 0b111) << 1
        qmask |= ((mask >> 6) & 0b1111111) << 2
        values.append(outer[qmask])

    coeff = mobius(values, 13)
    assert zeta(coeff, 13) == values
    assert values[0] == 0
    assert all(values[1 << i] == 1 for i in range(13))
    degree = max(mask.bit_count() for mask, c in enumerate(coeff) if c)
    assert degree == 5
    assert all(c == 0 for mask, c in enumerate(coeff) if mask.bit_count() > 5)
    assert all(c in (-1, 0, 1) for c in coeff)
    assert coeff[155] == 1  # x1*x2*x4*x5*x8
    return values, coeff


def write_outer(outer: list[int], coeff: list[int]) -> list[Path]:
    truth_path = HERE / "witness13_outer_truth.csv"
    with truth_path.open("w", newline="", encoding="utf-8") as stream:
        writer = csv.writer(stream, lineterminator="\n")
        writer.writerow(("mask", "bits_q9...q1", "value"))
        for mask, value in enumerate(outer):
            writer.writerow((mask, f"{mask:09b}", value))

    coeff_path = HERE / "witness13_outer_coefficients.csv"
    weights = (2, 2, 1, 1, 1, 1, 1, 1, 1)
    with coeff_path.open("w", newline="", encoding="utf-8") as stream:
        writer = csv.writer(stream, lineterminator="\n")
        writer.writerow(("mask", "subset", "ordinary_degree", "weighted_degree", "coefficient"))
        for mask, c in enumerate(coeff):
            if c:
                weighted_degree = sum(weights[i] for i in range(9) if mask & (1 << i))
                writer.writerow((mask, subset_name(mask, 9), mask.bit_count(), weighted_degree, c))
    return [truth_path, coeff_path]


def write_witness(values: list[int], coeff: list[int]) -> list[Path]:
    truth_path = HERE / "witness13_truth.csv"
    with truth_path.open("w", newline="", encoding="utf-8") as stream:
        writer = csv.writer(stream, lineterminator="\n")
        writer.writerow(("mask", "bits_x13...x1", "value"))
        for mask, value in enumerate(values):
            writer.writerow((mask, f"{mask:013b}", value))

    bits_path = HERE / "witness13_truth_bits.txt"
    # Write fixed LF bytes so the artifact is identical on Windows and Unix.
    bits_path.write_bytes(("".join(map(str, values)) + "\n").encode("ascii"))

    coeff_path = HERE / "witness13_coefficients.csv"
    with coeff_path.open("w", newline="", encoding="utf-8") as stream:
        writer = csv.writer(stream, lineterminator="\n")
        writer.writerow(("mask", "subset", "degree", "coefficient"))
        for mask, c in enumerate(coeff):
            if c:
                writer.writerow((mask, subset_name(mask, 13), mask.bit_count(), c))
    return [truth_path, bits_path, coeff_path]


def main() -> None:
    outer, outer_coeff = build_outer()
    values, coeff = build_witness(outer)
    paths = write_outer(outer, outer_coeff) + write_witness(values, coeff)

    dual = [value ^ (mask.bit_count() & 1) for mask, value in enumerate(values)]
    dual_anf = anf(dual, 13)
    dual_spectrum = walsh(dual, 13)
    dual_degree = max(mask.bit_count() for mask, c in enumerate(dual_anf) if c)
    assert sum(dual) == 4096
    assert dual[0] == 0 and all(dual[1 << i] == 0 for i in range(13))
    assert dual_degree == 5 and dual_anf[155] == 1
    assert all(dual_spectrum[mask] == 0 for mask in range(1 << 13)
               if mask.bit_count() <= 7)

    walsh_multiplicities = Counter(dual_spectrum)
    walsh_by_weight = Counter(
        mask.bit_count() for mask, value in enumerate(dual_spectrum) if value
    )
    max_walsh = max(map(abs, dual_spectrum))
    dual_nonlinearity = (1 << 12) - max_walsh // 2
    assert dict(sorted(walsh_multiplicities.items())) == {
        -1024: 19, -512: 52, 0: 8026, 512: 84, 1024: 11
    }
    assert dict(sorted(walsh_by_weight.items())) == {
        8: 90, 9: 5, 10: 57, 11: 6, 12: 7, 13: 1
    }
    assert dual_nonlinearity == 3584

    degree_counts = {
        str(d): sum(1 for mask, c in enumerate(coeff) if c and mask.bit_count() == d)
        for d in range(6)
    }
    weighted_counts: dict[str, int] = {}
    weights = (2, 2, 1, 1, 1, 1, 1, 1, 1)
    for mask, c in enumerate(outer_coeff):
        if c:
            d = sum(weights[i] for i in range(9) if mask & (1 << i))
            weighted_counts[str(d)] = weighted_counts.get(str(d), 0) + 1

    manifest = {
        "construction": "F=Q(NAE3(x1,x2,x3),NAE3(x4,x5,x6),x7,...,x13)",
        "indexing": "mask bit 0 is x1 (or q1); truth bits are ordered by increasing mask",
        "outer_hex": OUTER_HEX,
        "outer_nonzero_coefficients_by_weighted_degree": weighted_counts,
        "witness_degree": 5,
        "witness_sensitivity_at_zero": 13,
        "witness_ones": sum(values),
        "witness_nonzero_coefficients": sum(c != 0 for c in coeff),
        "witness_nonzero_coefficients_by_degree": degree_counts,
        "parity_dual": {
            "algebraic_degree": dual_degree,
            "nonlinearity": dual_nonlinearity,
            "ones": sum(dual),
            "resiliency": 7,
            "walsh_multiplicities": {
                str(value): count
                for value, count in sorted(walsh_multiplicities.items())
            },
            "walsh_support_by_frequency_weight": {
                str(weight): count
                for weight, count in sorted(walsh_by_weight.items())
            },
        },
        "sha256": {path.name: sha256(path) for path in paths},
    }
    manifest_path = HERE / "witness13_manifest.json"
    manifest_path.write_bytes(
        (json.dumps(manifest, indent=2, sort_keys=True) + "\n").encode("utf-8")
    )

    print("Exact witness verification passed.")
    print(json.dumps(manifest, indent=2, sort_keys=True))


if __name__ == "__main__":
    main()
