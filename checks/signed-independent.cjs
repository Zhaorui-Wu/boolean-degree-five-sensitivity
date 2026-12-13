// Run from the release. Generate via multisets and the energy identity,
// compare the complete vectors only at the end. The incidence guard is assumed.
'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('fs');
const wt=[-2376,7700,-6825,2002,-1001,1050,-550],x=[0,1,2,5,10,13,14];
console.log("moments",wt.slice(0,6).map((_,d)=>wt.reduce((s,w,i)=>s+w*x[i]**d,0)));
function* extras(min,max,cost,prefix=[]){
 yield prefix;
 for(let i=min;i<=max;i++){
 const n=i*(i-1)/2;
 if(n && n<=cost) yield* extras(i,max,cost-n,prefix.concat(i));
 }
}
const vals=(n,a,off,lim)=>Array.from(extras(-5,6,lim)).flatMap(e=>{
 const b=a-n*off-e.reduce((x,y)=>x+y,0),c=n-e.length-b;
 if(b<0 || c<0)return [];
 const v=e.map(x=>x+off)
 return [{v,cost:e.reduce((s,x)=>s+x*(x-1)/2,0),energy:b*(1+off)**2+c*off**2+v.reduce((s,x)=>s+x*x,0)}];
});
const rows=[], ledger={}, glob={};
let raw=0;
assert(wt.slice(0,6).every((_,d)=>wt.reduce((s,w,i)=>s+w*x[i]**d,0)===0));
let minusFour=0;
const S=vals(14,16,1,5),T=vals(364,-104,-1,5), Q=vals(2002,104,0,14)
const hist=(v,L)=>L.map(x=>v.filter(y=>y===x).length);
for(const q of Q){
 const neg=q.v.filter(x=>x<0);
 const c=neg.reduce((s,x)=>s+x*(x-1)/2,0);
 if(c<9)continue;
 for(const s of S)for(const t of T){
 if(s.energy+t.energy+q.energy!==256)continue;
 raw++; if(neg.includes(-4)) {minusFour++; continue;}
 if(s.cost+3*t.cost+5*(q.cost-c+neg.length)<42)continue;
 const a=hist(q.v,[-1,-2,-3]);
 const r=[...a,...hist(s.v,[-1,0,3,4]),...hist(t.v,[-3,-2,1,2]),...hist(q.v,[2,3])];
 rows.push(r.join(','));
 ledger[a]=(ledger[a]||0)+1;
 glob[neg.filter(x=>x!==-1)]=(glob[neg.filter(x=>x!==-1)]||0)+1;
 }
}
const comp=JSON.parse(fs.readFileSync(path.resolve(__dirname,'../structural/upstream-counts.json'))).rows.map(x=>x.join(','));
console.log("Raw including -4",raw,"screened",rows.length,"distinct",new Set(rows).size,glob,ledger,'symmetric diff',rows.filter(x=>!comp.includes(x)).length+comp.filter(x=>!rows.includes(x)).length);

console.log({minusFour,afterExcludingMinusFour:raw-minusFour});
assert.equal(new Set(rows).size,rows.length);
assert.deepEqual(rows.sort(),comp.sort());
