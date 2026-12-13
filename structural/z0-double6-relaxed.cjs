'use strict';
// Replay the three original searches without the isolated-double premise.
// Source and historical ledgers stay unchanged. Run from the package root:
// node structural/z0-double6-relaxed.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

for (const part of ['iso', '42', '33']) {
  const file = 'z0-double6' + part + '.js';
  let source = fs.readFileSync(path.join(__dirname, file), 'utf8');
  // In both the preliminary and the final N the last two rows are A, B.
  // If their sole common point is v, skip the entire three-private test at v.
  const guard = '(!(N.at(-2) & N.at(-1) & v) || pc(N.at(-2) & N.at(-1)) > 1)';
  for (const [a,b,c] of ['abc','xyz']) {
    const test = 'Math.max(pc(' + a + '&~(' + b + '|' + c + ')),pc(' +
      b + '&~(' + a + '|' + c + ')),pc(' + c + '&~(' + a + '|' + b + ')))>=3';
    const old = 'if(' + test + ')';
    assert.equal(source.split(old).length, 2, file + ': expected one ' + old);
    source = source.replace(old, 'if(' + guard + ' && ' + test + ')');
  }
  const output = [];
  Function('console', source)({log: line => output.push(JSON.parse(line))});
  assert.equal(output.length, 1, file);
  const result = output[0];
  if (part === 'iso') {
    assert.equal(result.n, 42);
    for (const counts of Object.values(result.ledger)) assert.ok(!counts.open);
  } else {
    assert.equal(result.units, part === '42' ? 2076 : 873);
    assert.deepEqual(result.ledger.map(x => x.s), [0, 1, 2]);
    for (const {hist} of result.ledger)
      assert.ok(!Object.keys(hist).some(key => key.endsWith(',open')), file);
  }
  if (part !== '42') assert.deepEqual(result.examples, [], file);
  console.log(JSON.stringify({file, ...result}));
}
