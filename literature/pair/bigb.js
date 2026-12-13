"use strict";
// Endpoint links for one exceptional b_e=3, no nonbinary quartic.
// Use eval(source)() or call require("./bigb.js")().
const pop=x=>{let n=0;while(x){x&=x-1;++n;}return n;};
const rng=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const bit=x=>31-Math.clz32(x);
const bits=x=>{let b=[];for(let m=x;m;m&=m-1)b.push(m&-m);return b;};
const within=(p,s)=>!(p&~s);
const masks=(m,k)=>rng(1<<m).filter(v=>pop(v)===k);
const perm=a=>a.length?a.flatMap(i=>perm(a.filter(j=>j!==i)).map(b=>[i,...b])):[[]];
// Enumerate all ordinary triangle links up to arbitrary relabelling,
// allowing duplicate isomorphic leaves and disconnected components.
// h=0 means all vertex-links C4 or C5; otherwise vertex 0 is
// distinguished and its link is any simple 2-regular graph of size h.
function normal(V,h=0){
 const F=2*V-4-2*(h===3),n5=3*F-(h?h+4*(V-1):4*V),n4=V-!!h-n5;
 if(n4<0||n5<0)return {V,h,ret:[],visits:0};
 const limit=i=>h&&i===0?h:5;
 const deg=new Uint8Array(V),edge=new Uint8Array(1<<V),used=new Uint8Array(1<<V),faces=[];
 const inc=Array.from({length:V},()=>new Uint16Array(V)),L=rng(V,i=>rng(V,j=>i===j?0:(1<<i)|(1<<j)).filter(Boolean));
 const ret=[];
 let visits=0;
 function step(f,v){
  for(let t=f;t;t&=t-1){
   let x=t&-t,y=f^x,a=y&-y,b=y^a;
   edge[y]+=v;deg[bit(x)]+=v;inc[bit(x)][bit(a)]^=b;inc[bit(x)][bit(b)]^=a;
  }
  used[f]=+(v===1);if(v===1)faces.push(f);else faces.pop();
 }
 function possible(f){
  for(let t=f;t;t&=t-1){
   let x=t&-t,u=bit(x),v=f^x,z=v&-v;
   if(h&&u===0)continue; // do not force a single component here
   let start=z,prev=0,w=0;
   while(z){
      w++;let nx=inc[u][bit(z)]&~prev;
      prev=z;z=nx&-nx;
      if(z===start)break;
   }
   if(z===start&&(w<4||deg[u]!==w))return false;
  }
  return true;
 }
 function go(k){
  visits++;
  const r=F-faces.length;
  let closed=0,four=0,five=0,score=-1,pick=0,need=(V-k)*4;
  for(let i=0;i<k;i++){
   let q=0,last=0;for(let e of L[i])if(edge[e]===1){q++;last=e;}
   if(h&&i===0){
    if(deg[i]+(q>>1)>h)return;
    need+=h-deg[i];
    if(!q){if(deg[i]===h)closed|=1;continue;}
   }else{
    if(!q){if(deg[i]<4)return;closed|=1<<i;if(deg[i]===4)four++;else five++;continue;}
    let v=Math.max(4-deg[i],q>>1);
    if(deg[i]+v>5)return;need+=v;
   }
   let s=deg[i]*5+q;if(s>score){score=s;pick=last;}
  }
  if(need>3*r||four>n4||five>n5)return;
  if(!r){
   if(k<V||pick)return;
   ret.push(faces.slice());return;
  }
  if(!pick){
   if(h&&deg[0]<h){
    if(k+2>V)return;
    let v=1|(3<<k);step(v,1);go(k+2);step(v,-1);return;
   }
   if(k+3>V)return;
   let v=7<<k;step(v,1);go(k+3);step(v,-1);return;
  }
  let a=pick&-pick,b=pick^a;
  if(deg[bit(a)]===limit(bit(a))||deg[bit(b)]===limit(bit(b)))return;
  for(let m=((1<<Math.min(k+1,V))-1)&~(closed|pick);m;m&=m-1){
   let x=m&-m,f=pick|x,j=bit(x);
   if(used[f]||deg[j]===limit(j)||edge[a|x]===2||edge[b|x]===2)continue;
   let nw=k+(j===k);
   step(f,1);if(possible(f))go(nw);step(f,-1);
  }
 }
 go(+!!h);return {V,h,ret,visits};
}

function verify(){
 let ledger=[];
 for(let h of [3,7])for(let V=1;V<=12;V++){
    let z=normal(V,h);
    if(z.ret.length)throw Error('unexpected exceptional endpoint link');
    ledger.push([h,V,z.visits,z.ret.length]);
 }
 return ledger;
}
if(typeof module!=='undefined')module.exports=verify;
verify