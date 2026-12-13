#!/usr/bin/env node
// Replay the listed alternative-lane receipts. Run only with the accompanying,
// reviewed sources. Each call below is explicit; no code comes from a receipt.
// Node 20+; no third-party modules, subprocesses or writes.
'use strict';
const {readFileSync}=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const read=x=>readFileSync(path.join(__dirname,x),'utf8');
const jobs=[];
const add=(name,fn=null,src=name)=>jobs.push({name,src,fn});
const range=(n,s)=>Array.from({length:Math.ceil(n/s)},(_,i)=>[i*s,Math.min((i+1)*s,n)]);
const cuts=L=>L.slice(1).map((b,i)=>[L[i],b]);
const parts=(name,src,fn,ranges)=>ranges.forEach(([a,b],i)=>jobs.push({name,src,i,fn:fn+'('+a+','+b+')'}));
const entries=(name,src,calls)=>calls.forEach((fn,i)=>jobs.push({name,src,fn,i}));

// Graph and local guards.
for(const k of [20,21,22])jobs.push({name:'G121low',src:'G121low',i:k,fn:'kSmall('+k+')['+k+']'});
for(const p of ['highBB','BB0','BB12','pos56','pos6mix','pos5dub','posDB','twoD3free'])add(p);
entries('BBinternal','BBboth',['aa','ab','ac','ad'].flatMap(a=>[1,2].map(m=>"verifyAll(['"+a+"'],["+m+"])[0]")));
entries('BBcross','BBboth',["verifyAll(['xy'],[1])[0]","verifyAll(['xy'],[2])[0]","verifyAll(['xx'],[1])[0]"]);
entries('BBsplit','BBsplit',['333','336','337','366','367','377','666','667','677','777'].map(d=>"verify('"+d+"')"));
for(const p of ['P7end','P7revfull'])for(const b of [3,2])add(p+b,'verify7('+b+')',p);
add('P7mix22');

// One heavy negative, six through nine units.
for(const p of ['H6easy','H6main','H7mark','H7connected','H7331','H743full','C4clean','H743partial',
 'H8mark','H8part','H8wide','H853pure','H853','H8431','H8332','H9mark','H9strict'])add(p);
entries('H9high','H9high',['verifyHigh(7,8)[0]','verifyHigh(8,9)[0]']);
add('H9mid');
entries('H9three','H9three',['verify9three(3)','verify9three(5)']);
parts('H9432','H9432','verify9432',cuts([0,400,800,1100,1476]));
parts('H9333','H9333','verify9333',cuts([0,240,360,480,881]));
parts('H94311','H94311','verify94311',cuts([0,1200,2400,3600,4733]));
parts('H93321','H93321','verify93321',range(12784,800));

// H10 marked cases, a structural cross-check, and strengthened P selector.
parts('H1091','H1091','test9',cuts([0,3000,4500,5200,5600,5800,5900,6000,6057]));
parts('H10markG-a','H10markG','verifyMark',[[0,2],[3,7],[8,10],[10,12],[13,14],[15,16]]);
entries('H10markG-b','H10markG',cuts([0,3,5,6,7,10]).map(([a,b])=>'single(14,'+a+','+b+')'));
add('H10markK-7','check7()','H10markK');
add('H10markK-8','verifyMark8()','H10markK');
for (const [h,N,s] of [[16,3955,900],[17,876,120],[18,14484,300],[19,6560,800]]) {
 entries('H10markI-'+h,'H10markI',range(N,s).map(([a,b])=>'verifyHigh('+h+','+a+','+b+')'));
}
add('H10selector','whole()');
add('U11wide','whole()');
add('U11thinPrice','exports()');
add('U11concentration','exports()');

function run(job) {
 const {src,name,i,fn}=job;
 let s=read(src+'.js');
 if(src==='G121low'){
   const head=read('../structural/z1-d5.js').split('\n').filter(x=>!/^console\.log\(JSON\.stringify\(coextend/.test(x)).join('\n');
   s=head+'\n'+s;
 }
 const printed=[],logger={log:(...v)=>printed.push(v.join(' '))};
 let result;
 if(!fn){
   new Function('process','console',s)({argv:['node',src+'.js']},logger);
   assert.equal(printed.length,1,'expected one JSON record from '+src);
   result=JSON.parse(printed[0]);
 }else if(fn==='exports()'){
   const mod={};new Function('module',s)(mod);result=mod.exports();
 }else{
   // Suppress the checker's default main; unconditionally printing scripts are not in this arm.
   result=new Function('process','console',s+'\n;return ('+fn+');')(undefined,logger);
 }
 if(name==='H10markI-17'&&i===0){
   const extra=read('H10markEnd.js');
   const codes=new Function('records',s+'\n'+extra+'\n;return records.map(markEnd);')(result.row.R);
   assert.deepEqual(codes,[32,31,31]);
 }
 return result;
}
function target(j){return j.name+(j.i==null?'':':'+j.i)}
function main(args){
 if(!args.length||args[0]==='--list'){
   for(const j of jobs)console.log(target(j),j.src+'.js',j.fn||'stdout');
   return;
 }
 const all=args.length===1&&args[0]==='--all';
 if(!all)for(const a of args)assert(jobs.some(j=>j.name===a||target(j)===a),'unknown job '+a);
 const selected=jobs.filter(j=>all||args.includes(j.name)||args.includes(target(j)));
 for(const j of selected){
   const record=JSON.parse(read(j.name+'.json'));
   const expected=j.i==null?record:record[j.i];
   assert.notEqual(expected,undefined,'missing record '+target(j));
   const got=JSON.parse(JSON.stringify(run(j)));
   assert.deepEqual(got,expected,target(j)+' differs from receipt');
   console.log('OK',target(j));
 }
}
main(process.argv.slice(2));
