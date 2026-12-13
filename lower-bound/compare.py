"""Compare the August witness with the pinned Wei et al. tree, without executing Lean."""
import hashlib
import json
import re
import sys
from pathlib import Path
from urllib.request import urlopen

HERE = Path(__file__).resolve().parent
URL = ("https://raw.githubusercontent.com/exusiaiwei/degree-sensitivity-lean/"
       "f7a8c3809d42ae46e320923751cfc1deb499f9f9/DegreeSensitivity/Witnesses.lean")
SHA256 = "8b92a095cf8075bf382e4e6f41e2df397426c701ef692c26ab415c5c5b4cb37a"


def wei_table():
    if len(sys.argv) == 2:
        raw = Path(sys.argv[1]).read_bytes()
    elif len(sys.argv) == 1:
        with urlopen(URL, timeout=30) as response:
            raw = response.read()
    else:
        raise SystemExit("Usage: python compare.py [Witnesses.lean]")
    if hashlib.sha256(raw).hexdigest() != SHA256:
        raise SystemExit("Expected the exact, unmodified Witnesses.lean at " + URL)
    # BoolTree.eval takes the low branch first. bt4 and bt2 preserve leaf
    # order. The first two inputs select consecutive blocks of 128 leaves.
    tree = raw.decode().split("def outerG9Tree", 1)[1].split("def weights13", 1)[0]
    leaves = re.findall(r"\b(?:true|false)\b", tree)
    if len(leaves) != 512:
        raise ValueError("Unexpected tree size")
    return [int(x == "true") for x in leaves]


def expand(table):
    # Both tables use lexicographic order here, first variable most significant.
    out = []
    for mask in range(8192):
        a = int((mask & 7) not in (0, 7))
        b = int(((mask >> 3) & 7) not in (0, 7))
        tail = int(f"{mask >> 6:07b}"[::-1], 2)
        out.append(table[256*a + 128*b + tail])
    return out


def check(name, table, expected):
    blocks = [sum(table[i:i+128]) for i in range(0, 512, 128)]
    values = expand(table)
    coeff = values.copy()
    for j in range(13):
        bit = 1 << j
        for m in range(8192):
            if m & bit:
                coeff[m] -= coeff[m ^ bit]
    degree = max(m.bit_count() for m, c in enumerate(coeff) if c)
    sensitivity = sum(values[1 << j] != values[0] for j in range(13))
    print(name, "blocks:", blocks, "weight:", sum(values),
          "degree:", degree, "sensitivity at zero:", sensitivity)
    if (blocks, degree, sensitivity) != ([expected]*4, 5, 13):
        raise ValueError(name)
    return values


def main():
    q = int(json.loads((HERE / "witness13_manifest.json").read_text())["outer_hex"], 16)
    ours = [(q >> int(f"{i:09b}"[::-1], 2)) & 1 for i in range(512)]
    f = check("August", ours, 56)
    if "".join(map(str, f)) != (HERE / "witness13_truth_bits.txt").read_text().strip():
        raise ValueError("August truth table mismatch")
    g = check("Wei et al.", wei_table(), 64)
    if sum(g) in (sum(f), len(f) - sum(f)):
        raise ValueError("Weight does not separate the witnesses")
    print("NPN-inequivalent by truth-table weight.")


if __name__ == "__main__":
    main()
