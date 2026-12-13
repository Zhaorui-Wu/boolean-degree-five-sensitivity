'use strict';
// Replay the finite steps of the compact eleven-unit proof, not its upstream lemmas.
// Works from this file's directory (literature/unit11/) or the proof package root.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const names = ['outer','conn11','large10','d9pieces','nineSmall','large9','near83','nearClean','pair7465','wi6','budget','U11thinPrice','U11wide'];
const quick = ['outer','nearClean','U11thinPrice','U11wide','budget'];
const args = process.argv.slice(2);
const jobs = !args.length || args.includes('all') ? names : args.flatMap(x=>x==='quick'?quick:[x]);
if (jobs.some(x=>!names.includes(x))) throw new Error('Choose all, quick, or: '+names.join(', '));
const roots = [__dirname, path.resolve(__dirname,'../..'), process.cwd()];
function read(name,ext) {
  const file=name+'.'+ext;
  const suffix=name.startsWith('U11')?
     ['alternative/'+file, file] :
     ['literature/'+(name==='d9pieces'?'unit10':'unit11')+'/'+file,file];
  for(const root of roots)for(const s of suffix){
    const p=path.resolve(root,s);
    if(fs.existsSync(p))return fs.readFileSync(p,'utf8');
  }
  throw new Error('File not found: '+file);
}
function run(name){
  // Source files end in a value expression, except for U11wide which defines whole.
  return new Function('module','source','"use strict"; return eval(source);')({},read(name,'js')+(name==='U11wide'?'\n;whole()':''));
}
let near;
for (const name of new Set(jobs)) {
  const f=run(name);
  let result;
  if(['budget','wi6','pair7465'].includes(name)&&!near)near=run('d9pieces').near();
  if(name==='wi6')result={wi71:f(near,7,1,3),wi61:f(near,6,1,4),wi62:f(near,6,2,3)};
  else if(name==='budget'||name==='pair7465')result=f(near);
  else if(name==='U11wide')result=f;
  else result=f();
  const wanted=name==='outer'?{splits:43,sizes:17}:JSON.parse(read(name,'json'));
  assert.deepStrictEqual(JSON.parse(JSON.stringify(result)),wanted,name+' receipt mismatch');
  console.log(name+': OK');
}
