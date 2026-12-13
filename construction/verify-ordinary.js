'use strict';
// Node/CommonJS. Usage: node construction/verify-ordinary.js [666 766 ...]
const check=require('./OrdinaryStar.js');
const primary=require('./active3.json');
const groupKeys=[];
for(let a=6;a<=10;a++)for(let b=6;b<=Math.min(a,9);b++)for(let c=6;c<=b;c++)groupKeys.push([a,b,c].join(''));
const want=process.argv.slice(2);
const yes=(v,s)=>{if(!v)throw Error(s)};
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
yes(eq(groupKeys,Object.keys(primary)),'primary signatures');
if(!want.length)want.push(...groupKeys);
yes(new Set(want).size===want.length,'repeated signature');
const sums=[0,0,0,0,0],types={};
for(const k of want){
 yes(groupKeys.includes(k),'unknown signature '+k);
 const row=check([k])[k],{ct,un,low}=primary[k];
 yes(eq([row.n,row.point,row.dual,row.residual,row.low],[ct[0]+ct[1],ct[2],ct[3],ct[4],ct[3]?low:null]),'primary counts '+k);
 const raws=row.entries.flatMap(x=>x[0]).sort((x,y)=>x-y);
 yes(eq(raws,un.map(x=>x[0])),'supplement index cover '+k);
 for(const z of row.entries){
  yes(z.length===3&&z[0].length>0,'incomplete singleton coverage');
  for(const [tag,n,gap] of z.slice(1)){
   yes(['b','u','p','w'].includes(tag)&&Number.isSafeInteger(n)&&n>=0&&Number.isSafeInteger(gap)&&gap>0,'certificate');
   types[tag]=(types[tag]||0)+1;
  }
 }
 [row.n,row.point,row.dual,row.residual,row.entries.length].forEach((n,i)=>sums[i]+=n);
 console.log(JSON.stringify({k,row}));
}
if(want.length===30)yes(eq(sums.slice(0,4),[52751,24629,27356,766]),'totals');
console.log(JSON.stringify({groups:want.length,sums,types}));
