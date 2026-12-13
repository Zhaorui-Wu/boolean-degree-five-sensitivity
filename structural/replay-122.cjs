'use strict';
// Each congruence class is checked against the full stored JSON, not only the final count.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const read = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const requested = process.argv.slice(2).map(Number);
const parts = requested.length ? requested : Array.from({length:40},(_,i)=>i);
assert(parts.every(k=>Number.isInteger(k) && k>=0 && k<40), 'Expected shard IDs in 0..39');
for (const [name,callback] of [['g97','shardOutput'],['near26','nearOutput'],['lowloss','lowOutput']]) {
  const refs=read(name+'-parts.ndjson').trim().split(/\r?\n/).map(x=>JSON.parse(x));
  assert.deepEqual(refs.map(x=>x.k).sort((x,y)=>x-y),Array.from({length:40},(_,i)=>i));
  let checked=0;
  function test(shard,run) {
    const roots=run(10,()=>{});
    assert.equal(roots.length,42677);
    for (const k of parts) {
      const actual=shard(roots,k,40);
      assert.deepEqual(JSON.parse(JSON.stringify(actual)), refs.find(x=>x.k===k));
      console.log(name,k,'OK');
      checked++;
    }
  }
  new Function(callback,read(name+'.js'))(test);
  assert.equal(checked,parts.length);
}
