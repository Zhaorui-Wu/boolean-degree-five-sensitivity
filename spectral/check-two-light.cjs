'use strict';
// The range filter is necessary, not sufficient. Test the surviving pairs too.
const assert = require('node:assert/strict');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const result = JSON.parse(execFileSync(process.execPath,
  [path.join(__dirname, 'pure14-triangle-anyunit.js')], {encoding:'utf8'}));
assert.deepEqual(result, require('./pure14-triangle-anyunit.json'));
assert.equal(result.result[1][3], 4);
assert.equal(result.delta5.length, 4);
for (const row of result.delta5) {
  assert.equal(row.stats.tail, 0);
  assert.equal(row.stats.hits, 0);
}
console.log('Two light links, r=1: four shift-compatible pairs, zero extensions at incidence five.');
