'use strict';
// C3 petal core, one exceptional cubic involving exactly one other core label.

function pairC3(mark=-1,t=0,noOct=true,cb){
 const pts=Array.from({length:11},(_,i)=>1<<i),P=7,full=2047,
       cycles=[[3,4],[4,5],[5,3],[6,7],[7,8],[8,9],[9,6]].map(([a,b])=>(1<<a)|(1<<b)),
       boundary=[3,5,6,...cycles],odd=new Uint8Array(2048),occ=new Uint8Array(2048),
       deg=new Int16Array(11),used=new Uint8Array(2048);
 let faces=[],ledger=[0,0,0,0],stats={},result=[];
 for(let x of boundary)odd[x]=1;
 for(let x of cycles)for(let v=0;v<11;v++)if((x>>v)&1)deg[v]++;
 const V=Array.from({length:11},(_,i)=>{
  if(i<3)return mark===i?[2-t]:[2,3];
  if(i===mark)return [4-t];
  if(i===10)return [0,4,5];
  return [4,5];
 });
 const mn=V.map(v=>Math.min(...v)),mx=V.map(v=>Math.max(...v)),edges=[];
 for(let x of pts)for(let y of pts)if(x<y)edges.push(x|y);
 const cap=new Uint8Array(2048),opts=[];
 for(let e of edges){
   cap[e]=2-odd[e];
   opts[e]=pts.filter(p=>!(p&e)).map(p=>p|e).filter(v=>v!==7&&(!noOct||!cycles.slice(3).includes(v^1024)));
 }
 function dfs(F){
   ledger[0]++;
   let order=null,pick=0,open=0,budget=(F-faces.length)*3;
   let need=0,room=0;
   for(let j=0;j<11;j++){
     if(deg[j]>mx[j])return;
     need+=Math.max(0,mn[j]-deg[j]);room+=mx[j]-deg[j];
   }
   if(need>budget||room<budget)return;
   for(let e of edges)if((occ[e]^odd[e])&1)open++;
   if(open>budget)return;
   function can(v){
     if(used[v])return false;
     for(let x=v;x;x&=x-1){let b=x&-x,i=31-Math.clz32(b);if(deg[i]===mx[i]||occ[v^b]===cap[v^b])return false;}
     return true;
   }
   if(faces.length===F){
      if(open)return;
      ledger[1]++;
      if(!V.every((d,j)=>d.includes(deg[j])))return;
      let M=7+ +(deg[10]>0);
      if(F!==2*M-6)return;
      ledger[2]++;let k=[...deg].join('');stats[k]=(stats[k]||0)+1;
      if(cb)cb(faces.slice(),[...deg]);
      return;
   }
   if(!open){
      ledger[3]++;
      order=[...new Set(edges.flatMap(e=>opts[e]).filter(can))];
   }else for(let e of edges)if((occ[e]^odd[e])&1){
      let v=opts[e].filter(can);if(!v.length)return;
      if(!order||v.length<order.length)order=v;
   }
   for(let v of order){
     for(let x=v;x;x&=x-1){let b=x&-x,i=31-Math.clz32(b);deg[i]++;occ[v^b]++}
     used[v]=1;faces.push(v);dfs(F);faces.pop();used[v]=0;
     for(let x=v;x;x&=x-1){let b=x&-x,i=31-Math.clz32(b);deg[i]--;occ[v^b]--}
   }
 }
 dfs(8);dfs(10);
 return {mark,t,noOct,ledger,stats}
}
function verify(){
 const controls=[pairC3(-1,0,false)],remaining=[];
 for(let w of [0,3,6,10])for(let t of [-2,1]){
    controls.push(pairC3(w,t,false));
    let r=pairC3(w,t,true);
    if(r.ledger[2])throw Error("surviving pair");
    remaining.push(r)
 }
 return {controls,remaining};
}
if(typeof module!=="undefined"&&module.exports)module.exports=verify;
verify;