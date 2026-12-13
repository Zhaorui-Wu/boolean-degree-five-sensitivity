'use strict';
// Node.js replay driver for the U9 and U10 inventory exclusions at d>=9.
// The low-degree local inputs and d>=9 are separate proofs.
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const u9=['xconn','xjoin','c3one','p4path','c333'];
const u10=['fullpp','pairCore','cleanCube','star','center','Xedge','d9conn','d9pieces','d9minor','d9one','d9last','d9last433'];
const all=[...u9,...u10];
const args=process.argv.slice(2);
const jobs=args.length?args.flatMap(k=>k==='U9'?u9:k==='U10'?u10:k==='all'?all:[k]):all;
for(const k of jobs)if(!all.includes(k))throw new Error('Specify U9, U10, all or a module name: '+all.join(', '));
function read(name,extension) {
  return fs.readFileSync(path.join(__dirname,u9.includes(name)?'unit9':'unit10',name+'.'+extension),'utf8');
}
function verifier(name) {
  const body=read(name,'js'),mod={};
  const out=new Function('module','source','return eval(source);')(mod,body);
  if(typeof out==='function')return out;
  if(typeof mod.exports==='function')return mod.exports;
  throw new Error(name+': expected verifier');
}
let local;
function fresh(){
  if(!local)local=JSON.stringify(verifier('d9pieces').near());
  return JSON.parse(local);
}
for(const name of new Set(jobs)){
  const verify=verifier(name);
  const result=name==='d9last'?verify(fresh(),[3,3,4])
      :name==='d9last433'?verify(fresh(),[4,3,3])
      :['d9minor','d9one'].includes(name)?verify(fresh())
      :verify();
  const ledger=read(name==='d9last'?'d9last334':name,'json');
  assert.deepStrictEqual(JSON.parse(JSON.stringify(result)),JSON.parse(ledger),name+' ledger mismatch');
  console.log(name+': OK');
}
