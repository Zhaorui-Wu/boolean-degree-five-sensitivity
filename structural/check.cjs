// Node CommonJS runner for the structural chapter. No downloads or external packages.
'use strict';
const fs=require('node:fs'), path=require('node:path');
const required=["REPLAY.md","upstream.md","z2.md","z2-direct.js","z2-direct.json","z1-near.md","z1-near.js","z1-repair.md","z1-components.js","z1-four.md","z1-cost.js","z1-joint.js","z1-three.md","z1-catalog123.js","z1-joint123.js","z1-high.md","link-test.js","z1-petal3.md","z1-two.md","z1-d7-all.js","z1-d6.md","z1-d6.js","z1-d6.json","z1-lower.md","z1-d5.md","z1-d5.js","z1-d5.json","z1-repair.js","z0-shadow.md","z0-shadow.js","z0-shadow.json","z0-window.js","z0-122.md","z0-122.js","z0-122.json","g97-proof.md","g97.js","g97-parts.ndjson","g97-aggregate.json","near26.md","near26.js","near26-parts.ndjson","near26-aggregate.json","lowloss.js","lowloss-parts.ndjson","lowloss-aggregate.json","lowloss-rescue36.ndjson","lowloss-compare.json","g121-k23.md","g121-k23.js","g121-k23.ndjson","g121-k23.json","z0-window.json","upstream-counts.md","upstream-counts.js","upstream-counts.json","z0-inventory.md","z0-inventory.js","z0-inventory.json","z0-repair.md","z0-double-small.md","z0-double-small.js","z0-double4.md","z0-double4.js","z0-double4.json","z0-double5.md","z0-double5.js","z0-double5.json","z0-double5-csp.js","z0-double5-csp.json","z0-double6.md","z0-double6iso.js","z0-double6iso.json","z0-double642.js","z0-double642.json","z0-double633.js","z0-double633.json","z0-double7.md","z0-double7A.js","z0-double7A.json","u7T421.js","u7T331.js","u7T421-parts.ndjson","u7T331-parts.ndjson","u7parity.js","z0-double7B.js","z0-double7B.json","z0-double7C.js","u7T322.js","u7T3211.js","u7T322-parts.ndjson","u7T3211-parts.ndjson","z0-double7C322.json","z0-double7C3211.json","four-unit.md","fouriso.js","fouriso.json","fouriso-v2.ndjson","four43.js","four43.json","four143.md","four143.js","four143.json","four143-r0.ndjson","four143-r7.ndjson","five43.md","five43.js","five43.json","fiveiso7.md","fiveiso7.js","fiveiso7.json","fiveiso7.ndjson","pure14-triple.md","pure14-triple.js","pure14-triple.json","pure14-shared.md","pure14-shared.js","pure14-shared.json","pure14-bad.md","pure14-bad.js","pure14-bad.json","pure14-core.md","pure14-core.js","pure14-core.json","pure13-B.md","pure13-P.md","pure13-Pfast.js","pure13-Pfast.json","pure12-S.md","H10-select.md","pure11-S.md","four143-r1.ndjson","four143-r2.ndjson","four143-r3.ndjson","four143-r4.ndjson","four143-r5.ndjson","four143-r6.ndjson","sole.md","sole.js","sole-tree-core.js","sole-final.json","sole-tailkeys.json","sole-universal.md","sole-universal.js","sole-universal-check.js","sole-universal-keys.json","sole-universal-summary.json","sole-universal-vec.json","sole-universal-last.json","soleP.md","soleP.js","soleP-tree.js","soleP-check.js","soleP-tree.json","soleP-final.json","soleP-universal.js","soleP-universal.json","AP.md","AP.js","Pfirm.js","AP-check.js","AP-777.json","AP-876.json","AP-877.json","AP-ledger.json","Pfirm-sample.json"];
function assert(v,msg){if(!v)throw new Error(msg)}
function read(name){
  assert(/^[A-Za-z0-9_-]+\.(?:md|js|json|ndjson)$/.test(name),'invalid path: '+name);
  return fs.readFileSync(path.join(__dirname,name),'utf8').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n');
}
const json=name=>JSON.parse(read(name+'.json'));
const records=name=>read(name+'.ndjson').split('\n').filter(l=>l.trim()).map(l=>JSON.parse(l));
function norm(x){
  if(Array.isArray(x))return x.map(norm);
  if(typeof x==='object'&&x!==null)return Object.fromEntries(Object.keys(x).sort().map(k=>[k,norm(x[k])]));
  return x;
}
const str=x=>JSON.stringify(norm(x));
function same(got,want,where){
  if(str(got)===str(want))return;
  throw new Error('mismatch '+where+'\nobserved '+String(str(got)).slice(0,750)+'\nexpected '+String(str(want)).slice(0,750));
}
const tasks=[], fast=[], slow=[];
function add(quick,name,fn){tasks.push(name);(quick?fast:slow).push(name);add.fns[name]=fn}
add.fns=Object.create(null);
function emit(x){console.log(JSON.stringify(x))}
function code(names){return names.split(' ').map(n=>read(n+'.js')).join('\n;\n')}
// Isolate top-level declarations between proofs. Two u7 scripts read
// their supplied four inputs in this directory; no other modules needed.
function execute(source,argv=[]){
  const lines=[];
  const req=n=>{assert(n==='fs'||n==='node:fs','unexpected import '+n);return {readFileSync:read}};
  const log=(...args)=>{let x=args.length===1?args[0]:args;
    if(typeof x==='string'){try{x=JSON.parse(x)}catch{}}
    lines.push(x)};
  const value=new Function('console','process','require',source)({log},{argv:['node','check.cjs',...argv]},req);
  return {lines,value};
}
function run(names,extra='',argv=[]){return execute(code(names)+'\n;'+extra,argv)}
function cmpLast(names,target=names,extra='',argv=[]){
  const {lines}=run(names,extra,argv);
  assert(lines.length>0,'empty output '+names);
  same(lines.at(-1),json(target),target)
}
function ranged(args,N,cb){
  assert(args.length===0||args.length===2,'optional range: start end');
  const [a,b]=args.length?args.map(Number):[0,N];
  assert(Number.isInteger(a)&&Number.isInteger(b)&&0<=a&&a<b&&b<=N,'bad half-open range, N='+N);
  for(let i=a;i<b;i++)cb(i);
}


const decks={g97:'shardOutput',near26:'nearOutput',lowloss:'lowOutput'};
function numericSummary(rows,expected,label){
  // Compare only fields in the published aggregate (e.g. omit class histograms).
  const acc=(xs,E,key='')=>Object.fromEntries(Object.entries(E).map(([k,w])=>[k,
       k==='max'?Math.max(...xs.map(x=>x[k])):xs.reduce((s,x)=>s+(x[k]||0),0)]));
  for(let [k,v] of Object.entries(expected)){
     if(k==='stats')for(let i=0;i<v.length;i++)same(acc(rows.map(r=>r.stats[i]),v[i]),v[i],label+' layer '+i);
     else if(typeof v==='number')same(rows.reduce((s,x)=>s+x[k],0),v,label+' '+k);
     else same(acc(rows.map(r=>r[k]),v),v,label+' '+k);
  }
}
add(true,'fixtures',()=>{
  for(let n of required){
    let s=read(n);assert(s.trim().length,n+' empty');
    if(n.endsWith('.json'))JSON.parse(s);
    if(n.endsWith('.ndjson'))for(let l of s.split('\n'))if(l.trim())JSON.parse(l);
  }
  let base=records('g97-parts');
  for(let k of Object.keys(decks)){
    const R=records(k+'-parts');
    assert(R.length===40,'all 40 shards '+k);
    for(let [i,r] of R.entries()){
       assert(r.k===i&&r.count===40,'shard index '+k);
       let a=k==='near26'?[r.stat]:r.stats;
       same(a,base[i].stats.slice(0,a.length),'matching layer stats '+k);
       assert(a[0].parent===(i<37?1067:1066),'first layer count '+k);
    }
    numericSummary(R,json(k+'-aggregate'),k);
  }
  const rows=records('g121-k23');
  assert(rows.length===18,'18 windows');
  for(let [i,r] of rows.entries())assert(r.lo===25*i&&r.hi===Math.min(25*(i+1),438)&&r[23].roots===r.hi-r.lo,'438 catalog windows');
  numericSummary(rows,json('g121-k23'),'g121');
  emit({files:required.length,graphShards:120,g121Windows:18});
});
function catalogCode(){
  let t=code('z1-d5'),src=t.replace(/^console\.log\(JSON\.stringify\(coextend.*$/m,'');
  assert(t!==src,'coextension boundary'); return src;
}
add(true,'window',()=>same(execute(catalogCode()+'\n;\n'+code('z0-window')).lines,json('z0-window'),'window'));
add(false,'z0-122',()=>same(execute(catalogCode()+'\n;\n'+code('z0-122')).lines.at(-1),json('z0-122'),'z0-122'));
for(let [k,callback] of Object.entries(decks)){
  add(false,k,args=>{
    let deck=code(k),R=records(k+'-parts');
    let [shard,init]=execute('let parts;function '+callback+'(a,b){parts=[a,b]}\n'+deck+'\n;return parts;').value;
    let inputs=init(10,()=>{});
    assert(inputs.length===42677,'n10 root count');
    ranged(args,40,i=>{
      same(shard(inputs,i,40),R[i],k+' shard '+i);
      emit({part:k,index:i});
    });
  });
}
add(false,'g121',args=>{
   const rows=records('g121-k23');
   ranged(args,18,j=>{
      let {lo,hi,...ref}=rows[j];
      let z=execute('const lo='+lo+', hi='+hi+';\n'+code('g121-k23')).lines.at(-1);
      same(z,ref,'g121 interval '+j);
      emit({lo,hi});
   });
});


// Selected deterministic outputs from the original proof tables, also regenerated in V8.
const tables={"z1-near":[{"checked":75,"zeroPairs":325,"minMatching":5,"minEdges":[23,18,13,8,3,1,0]}],"link-test":[[{"n":7,"graphs":155,"feasible":0,"triplesets":0,"commonHistogram":{}},{"n":8,"graphs":4831,"feasible":48,"triplesets":48,"commonHistogram":{"2":48}}]],"z1-repair":[{"supports":1,"cost":1,"mass":1,"classes":1,"histogram":{"0":1}},{"supports":1,"cost":3,"mass":2,"classes":1,"histogram":{"2":1}},{"supports":1,"cost":6,"mass":3,"classes":1,"histogram":{"2":1}},{"supports":2,"cost":2,"mass":2,"classes":1,"histogram":{"1":1}},{"supports":2,"cost":4,"mass":3,"classes":1,"histogram":{"2":1}},{"supports":2,"cost":6,"mass":4,"classes":1,"histogram":{"4":1}},{"supports":3,"cost":3,"mass":3,"classes":3,"histogram":{"1":1,"2":1,"3":1}},{"supports":3,"cost":5,"mass":4,"classes":4,"histogram":{"2":1,"3":3}},{"supports":4,"cost":4,"mass":4,"classes":10,"histogram":{"2":5,"3":4,"4":1}},{"supports":4,"cost":6,"mass":5,"classes":20,"histogram":{"2":1,"3":13,"4":6}},{"supports":5,"cost":5,"mass":5,"classes":52,"histogram":{"2":9,"3":32,"4":10,"5":1}},{"supports":6,"cost":6,"mass":6,"classes":496,"histogram":{"2":14,"3":218,"4":245,"5":18,"6":1}}],"z0-double-small":[{"7,1,4,6":20,"7,2,4,3":20,"8,2,3,2":60,"8,1,4,4":15}],"z1-near z1-cost":[{"checked":75,"zeroPairs":325,"minMatching":5,"minEdges":[23,18,13,8,3,1,0]},{"classes":[1,5,75],"positivePrefix":[[4,8,12,16,20,24,28,32],[3,6,9,12,15,18,22,26],[1,2,4,6,8,10,12,14]],"rawPrefix":[[4,8,12,16,20,24,28,32],[0,3,6,9,12,15,18,22],[0,0,2,4,6,8,12,14]],"size125FirstNine":[[0,3,3,4,4,4,4,4,4],[0,3,3,3,4,4,4,4,4],[0,3,3,3,3,3,3,4,4],[0,3,3,3,3,4,4,4,4],[0,4,4,4,4,4,4,4,4]]}],"z1-near z1-joint":[{"checked":75,"zeroPairs":325,"minMatching":5,"minEdges":[23,18,13,8,3,1,0]},{"F":3,"edges":126,"classes":1,"counters":[880,0,0,0,0,0]},{"F":3,"edges":125,"classes":5,"counters":[5060,0,0,0,0,0]},{"F":3,"edges":124,"classes":75,"counters":[71500,0,0,0,0,0]},{"F":4,"edges":126,"classes":1,"counters":[1980,0,0,0,0,0]},{"F":4,"edges":125,"classes":5,"counters":[11385,0,0,0,0,0]},{"F":4,"edges":124,"classes":75,"counters":[160875,15,3,0,0,0]},{"F":5,"edges":126,"classes":1,"counters":[3168,0,0,0,0,0]},{"F":5,"edges":125,"classes":5,"counters":[18216,0,0,0,0,0]},{"F":5,"edges":124,"classes":75,"counters":[257400,40,38,10,748,0]}],"z1-d7-all":[[0,{"full cycles 4":[9,0,0,0,0,0],"full cycles 3":[20,0,0,0,0,0],"full cycles 4+3":[2754,0,0,0,0,0],"full cycles 3+3":[7432,0,0,0,0,0],"residual sign -2":[69,0,112,0,0,0],"residual sign 1":[69,0,103,8,1,0],"residual sign 2":[479,0,0,0,0,0]}],[1,{"full cycles 4":[9,0,0,0,0,0],"full cycles 3":[20,0,0,0,0,0],"full cycles 4+3":[2754,0,88,0,0,0],"full cycles 3+3":[7432,0,0,228,0,0],"residual sign -2":[69,14,1219,0,0,0],"residual sign 1":[69,14,1145,65,9,0],"residual sign 2":[479,0,8,0,0,0]}],[2,{"full cycles 4":[9,0,0,0,0,0],"full cycles 3":[20,0,0,0,0,0],"full cycles 4+3":[2754,0,2460,0,0,0],"full cycles 3+3":[7432,0,0,6573,123,0],"residual sign -2":[69,123,6469,2,0,0],"residual sign 1":[69,123,6183,251,37,0],"residual sign 2":[479,0,96,0,0,0]}],[3,{"full cycles 4":[9,0,36,0,0,0],"full cycles 3":[20,0,0,80,0,0],"full cycles 4+3":[2754,203,26829,0,0,0],"full cycles 3+3":[7432,414,0,70654,4230,0],"residual sign -2":[69,560,22274,23,1,0],"residual sign 1":[69,560,21568,636,94,0],"residual sign 2":[479,342,1790,50,4,0]}]],"z1-near z1-catalog123 z1-joint123":[{"checked":75,"zeroPairs":325,"minMatching":5,"minEdges":[23,18,13,8,3,1,0]},{"size":123,"classes":1062,"zeroPairs":4596,"positivePrefix":[1,2,3,4,5,6,8,11]},{"F":0,"counters":[4596,0,0,0,0,0],"minPriceCommon":25},{"F":1,"counters":[55152,0,0,0,0,0],"minPriceCommon":23},{"F":2,"counters":[303336,0,0,0,0,0],"minPriceCommon":19},{"F":3,"counters":[1011120,12,0,0,0,0],"minPriceCommon":16},{"F":4,"counters":[2275020,188,51,0,0,0],"minPriceCommon":13}]};
for(let names of Object.keys(tables)){
   add(['link-test','z0-double-small','z1-near','z1-near z1-cost','z1-near z1-joint'].includes(names),names.split(' ').at(-1),()=>{
     same(run(names).lines,tables[names],names);
   });
}
for(let k of ['z2-direct','z0-inventory','upstream-counts','z0-double4','z0-double5','pure14-triple','pure14-shared','pure14-bad','pure14-core']){
   add(true,k,()=>cmpLast(k));
}
for(let k of ['z1-d5','z1-d6'])add(false,k,()=>same(run(k).lines,json(k),k));
add(false,'z0-shadow',()=>same(run('z1-near z1-catalog123 z0-shadow').lines,json('z0-shadow'),'shadow'));
add(false,'z1-components',()=>{
   let rows=run('z1-components').lines;
   same(rows.map(x=>x.supports),[1,2,3,4,5,6,7,8],'connected sizes');
   same(rows.map(x=>x.unit),[1,1,3,10,52,496,7539,167168],'unit components');
   same(rows.map(x=>x.equal.length),[0,0,1,1,1,1,1,1],'equalities');
   same(rows.map(x=>x.weightedByCostMass),[{'3/2':1,'6/3':1},{'4/3':1,'6/4':1,'7/4':1},{'5/4':4,'7/5':4,'8/5':4},{'6/5':20,'8/6':30},{'7/6':176},{'8/7':2407},{},{}],'weight classes');
});
for(let k of ['z0-double5-csp','z0-double6iso','z0-double642','z0-double633','z0-double7A','fouriso','four43','four143','five43','fiveiso7'])add(false,k,()=>cmpLast(k));
for(let p of ['421','331','322','3211']){
   const B=p==='421'||p==='331';
   add(false,'u7-'+p,()=>{
      let want=B?json('z0-double7B').find(z=>z.p===p):json('z0-double7C'+p);
      assert(want&&want.p===p&&want.open===0,'recorded terminal');
      let got=run(B?'z0-double7B':'z0-double7C','',[p]).lines;
      same(got,[[want]],'u7 '+p);
   });
}
add(false,'pure13-Pfast',()=>same(run('pure13-Pfast','return petalP()').value,json('pure13-Pfast'),'pure13-Pfast'));


const SOLE='sole sole-universal sole-tree-core sole-universal-check';
const SOLEP='soleP soleP-universal soleP-tree soleP-check';
const AP='AP Pfirm AP-check';
const sampleFields=['i','j','L','rows','skip','mid','end','empty','energy','step','pGap','tails'];
function star(P,i,j){
  const k=P?'soleP':'sole', n=k+'-'+i+'-'+j;
  const raw=json(k+'-final').per;
  const want=raw.map(x=>P?x.z:x).find(r=>r.i===i&&r.j===j);
  const v=run(P?SOLEP:SOLE,'return verify'+(P?'SoleP':'Sole')+'('+i+','+j+');').value;
  for(let key of sampleFields)same(v.s[key],want[key],n+' '+key);
  const rows=P?json('soleP-universal').filter(([a,b])=>a===i&&b===j).map(z=>z.slice(2)):
    json('sole-universal-keys').find(([a,b])=>a===i&&b===j)?.[2]||[];
  if(!P)same(v.keys,rows,n+' complete tails');
  else {
    same(v.keys.filter(z=>z[4]>0),rows,n+' positive tails');
    const anchor=i===7&&j===7?json('soleP-tree'):[];
    same(v.ct,anchor,n+' support trees');
    same(v.keys.filter(z=>z[4]<=0).map(x=>x.slice(0,3)),anchor.map(x=>x.slice(0,3)),n+' split keys');
  }
  emit(v.s);
}
add(false,'vectors',()=>{
   let z=run(SOLE,'return [vectorSole(),lastSole()]').value;
   same(z[0],json('sole-universal-vec'),'ordinary universal prices');
   same(z[1],json('sole-universal-last'),'ordinary split prices');
   let all=json('soleP-universal'), go=run(SOLEP,'return vecall;').value;
   const seen=new Map();
   assert(all.length===13,'positive universal key count');
   for(let [i,j,h,m,c,k,g] of all){
      if(!seen.has(10*i+j))seen.set(10*i+j,go(i,j));
      same(seen.get(10*i+j)(h,m,c),[k,g],'positive universal prices');
      assert(g>0,'nonpositive price');
   }
});
for(let P of [0,1])for(let i=6;i<=(P?9:10);i++)for(let j=i;j<=(P?9:10);j++){
   add(false,(P?'soleP-':'sole-')+i+'-'+j,()=>star(P,i,j));
}
for(let k of ['777','876','877']){
  add(false,'AP-'+k,()=>{
    const z=run(AP,'return verifyAP("'+k+'")').value;
    same(z,json('AP-'+k),'AP '+k);
    if(k==='777')same(z.firm,json('Pfirm-sample'),'five rooted support trees');
  });
}


function main(){
  const [mode='list',...args]=process.argv.slice(2);
  if(mode==='list'||mode==='--help'){
    console.log('Usage: node structural/check.cjs quick|slow|all|list|TARGET [START END]');
    console.log('quick: integrity, precomputed shard reconciliation and short checks only.');
    console.log('slow: remaining full recomputations. all: quick followed by slow.');
    console.log('Only g97, near26, lowloss (40 shards) and g121 (18 windows) take zero-based half-open START END.');
    console.log('Each sole-i-j or soleP-i-j target processes all rows of that ordered size pair.');
    console.log('An individual target is not the complete structural proof. Other chapters are separate.');
    emit({quick:fast,slow});return;
  }
  let names=mode==='all'?[...fast,...slow]:mode==='quick'?fast:mode==='slow'?slow:[mode];
  if(args.length)assert(Object.hasOwn(decks,mode)||mode==='g121','range not accepted on '+mode);
  let done=0;
  for(const k of names){
    const fn=add.fns[k];assert(typeof fn==='function','unknown target '+k+' (try list)');
    const start=Date.now();
    emit({begin:k,piece:args.length?args:undefined});
    fn(args);
    done++;emit({passed:k,ms:Date.now()-start});
  }
  emit({chapter:'structural',mode,done,fullChapter:mode==='all'});
}
main();
