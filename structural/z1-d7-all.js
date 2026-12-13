"use strict";
const bits=n=>{let a=[];for(let i=n;i;i&=i-1)a.push(i&-i);return a};
const pc=n=>{let c=0;for(;n;n&=n-1)c++;return c};
const union=A=>A.reduce((m,x)=>m|x,0);
const sum=A=>A.reduce((m,x)=>m+x,0);
const sort=A=>A.sort((a,b)=>a-b);
const sortd=A=>A.sort((a,b)=>b-a);
const hist=A=>{let h={};for(let a of A)h[a]=(h[a]||0)+1;return h};
const canon=A=>{
  const V=bits(union(A)), n=A.length;
  // columns labelled by incidence with supports, repeated when identical
  const C=V.map(v=>sum(A.map((e,i)=>v&e?1<<i:0)));
  // sort rows by pairwise intersection histogram and their column counts
  const R=A.map((e,i)=>sort(A.map(f=>pc(e&f))).join("")+":"+sort(C.filter(x=>x&(1<<i)).map(pc)).join(""));
  const U=[...R].sort();
  let best;
  function rec(i,m,H) {
    if(i===n) {
      let t=String.fromCharCode(...sort(H.map(x=>x+32)));
      if(best===undefined||t<best)best=t;
      return;
    }
    const seen=[];
    for(let j=0;j<n;++j) if(!(m>>j&1)&&R[j]===U[i]) {
      // twin supports: transposition preserves the multiset of columns
      if(seen.some(k=>C.every((x,l)=>!((x>>j^x>>k)&1)||C.includes(x^(1<<j)^(1<<k))&&C.filter(y=>y===x).length===C.filter(y=>y===(x^(1<<j)^(1<<k))).length))) continue;
      seen.push(j);
      rec(i+1,m|(1<<j),H.map((v,l)=>v|((C[l]>>j&1)<<i)));
    }
  }
  rec(0,0,V.map(()=>0));
  return best;
};
function next(P) {
  const B=new Map();
  for(const A of P) {
    let W=union(A),X=W|(W+1);
    for(let S of A)for(let a of bits(S))for(let b of bits(X^S)) {
      let U=a^b^S;if(A.includes(U))continue;
      const M=A.concat(U), k=canon(M);
      if(!B.has(k)) B.set(k,M);
    }
  }
  return [...B.values()];
}
const moments=A=>{
  let M=new Map();
  A.forEach((x,i)=>{for(let a of bits(x)){let q=a^x;M.set(q,(M.get(q)||0)+1);}});
  return M;
};
function repair(A,floor=0) {
  // A multiset of quintics (negative magnitude = number of copies).
  const M=moments(A), C=[...M.keys()].filter(q=>M.get(q)>=2).sort((x,y)=>M.get(y)-M.get(x));
  const U=sort([...new Set(C.flatMap(q=>bits(q).map(v=>q^v)))]);
  let best=floor,bestWitness=[];
  if(!C.length)return {best,bestWitness};
  const Q=[...M.keys()], pos=new Int8Array(16384),counts=new Int8Array(16384), cap=new Int8Array(16384);
  for(let q of Q)cap[q]=Math.min(4,2+Math.floor(M.get(q)/2));
  const inc={}, faces={};
  for(let t of U)inc[t]=Q.filter(q=>(t&q)===t);
  for(let q of Q)faces[q]=bits(q).map(v=>q^v);
  let rem=[0];for(let q of C.slice().reverse())rem.push(rem.at(-1)+cap[q]-2);rem.reverse();
  const B=[];
  function score(stop) {
    let d=stop;
    function hit(k){
      let pivot=0,max=0;
      for(let q of B)if(counts[q]>2){pivot=q;max=Math.max(max,counts[q]-2);}
      if(!pivot){d=Math.min(d,k);return;}
      if(k+max>=d)return;
      for(let t of faces[pivot]) if(pos[t]===1){
        pos[t]=-1;for(let q of inc[t])--counts[q];hit(k+1);for(let q of inc[t])++counts[q];pos[t]=1;
      }
    }
    hit(0);return d;
  }
  function visit(i) {
    if(rem[i]<=best&&score(best+1)<=best-rem[i])return;
    if(i===C.length){
      let s=score(99);
      if(s>best){best=s;bestWitness=U.filter(t=>pos[t]===1);}
      return;
    }
    const q=C[i],F=faces[q],max=cap[q];
    for(let t0 of max===4?[0,...F]:F) {
      if(t0&&pos[t0]===1)continue;
      if(F.some(t=>t!==t0&&pos[t]===-1))continue;
      const P=F.filter(t=>t!==t0&&!pos[t]);let ok=true;
      for(let t of P){pos[t]=1;for(let r of inc[t])if(++counts[r]>cap[r])ok=false;}
      let flag=t0&&!pos[t0];if(flag)pos[t0]=-1;
      if(ok){B.push(q);visit(i+1);B.pop();}
      if(flag)pos[t0]=0;
      for(let t of P){pos[t]=0;for(let r of inc[t])--counts[r];}
    }
    if(counts[q]<=2){cap[q]=2;visit(i+1);cap[q]=max;}
  }
  visit(0);
  return {best,bestWitness};
}


// Helpers for incidence placement. Use bit masks for vertices and supports.
const ALL=16383;
function petal(T,P) {
 return P.map((x,i)=>T|x|P[(i+1)%P.length]);
}
function firstCycle(j) {
 return petal(7,Array.from({length:j},(_,i)=>8<<i));
}
function need(A) {
 let z=ALL^union(A);
 if(pc(z)>1)return null;
 for(let v of bits(union(A))){
  let D=A.filter(t=>t&v);
  if(D.length<2 || D.length===2&&pc(D[0]&D[1])===4)z|=v;
 }
 return pc(z)>5?null:z;
}
// Append a component with h interchangeable core vertices and p interchangeable
// petals; p=0 means one support, p=2 means a single Johnson edge, p=3 a cycle.
function append(A,p,cb,last=true){
 const h=p===3?3:p===2?4:5,u=pc(union(A));
 const col=bits(union(A)).map(v=>sum(A.map((t,i)=>t&v?1<<i:0)));
 const prev=col.map((x,i)=>col.slice(0,i).lastIndexOf(x));
 const fresh=(r,v)=>((1<<r)-1)<<v;
 function rec(i,t,x,a,b){
   if(a>h||b>p||u+h+p-a-b-(u-i)>14)return;
   if(last&&u+h+p-a-b<13)return;
   if(i===u){
     let T=t|fresh(h-a,u),P=x|fresh(p-b,u+h-a);
     const B=p===3?petal(T,bits(P)):p===2?bits(P).map(y=>T|y):[T];
     if(B.some(t=>A.some(s=>pc(s&t)>=4)))return;
     const C=A.concat(B);
     if(last&&need(C)===null)return;
     cb(C);return;
   }
   let k=prev[i],flag=k<0?2:t>>k&1?2:x>>k&1?1:0;
   rec(i+1,t,x,a,b);
   if(flag>=1)rec(i+1,t,x|1<<i,a,b+1);
   if(flag>=2)rec(i+1,t|1<<i,x,a+1,b);
 }
 rec(0,0,0,0,0);
}
// Append arbitrary second component, up to permutation of new points.
function attach(A,B,cb) {
 const U=bits(union(A)),R=bits(union(B)),m=U.length+R.length;
 const image=[];
 function go(i,r){
  if(m-r<13||m-r-(R.length-i)>14)return;
  if(i===R.length){
   let D=B.map(t=>sum(R.map((v,j)=>v&t?image[j]:0)));
   if(D.some(x=>A.some(t=>pc(x&t)>=4)))return;
   let C=A.concat(D);if(need(C)!==null)cb(C);return;
  }
  image.push(1<<(U.length+i-r));go(i+1,r);image.pop();
  for(let v of U)if(!image.includes(v)){image.push(v);go(i+1,r+1);image.pop();}
 }
 go(0,0);
}
function profiles() {
 const G=[[],[[31]]];
 for(let n=2;n<=5;++n)G[n]=next(G[n-1]);
 const result=[];
 for(let j of [6,5,4,3]){
  const H=[];
  for(let B of G[8-j]){
    if(repair(B).best+j<7)continue;
    attach(firstCycle(j),B,A=>{H.push(A);});
  }
  for(let A of H.values())result.push({A,L:[j]});
 }
 for(let j of [4,3]){
   const H=[],M=[];
   append(firstCycle(j),3,A=>{M.push(A)},false);
   for(let C of M.values())append(C,j===4?0:2,A=>{H.push(A)});
   for(let A of H.values())result.push({A,L:[j,3]});
 }
 return result;
}
const pairs=U=>bits(U).flatMap(x=>bits(U).filter(y=>y>x).map(y=>x|y));
const faces=T=>bits(T).map(x=>T^x);
const inside=(x,t)=>(x&t)===x;
function occ(A,t){let k=0;for(let S of A)if(inside(t,S))++k;return k;}
function setup(A,L,extra=0,sign=0) {
 let pos=new Set(),neg=new Set(),cycles=[],i=0;
 for(let j of L){
   let B=A.slice(i,i+j);i+=j;
   let T=B.reduce((x,y)=>x&y),P=union(B)^T,R=ALL^(T|P);
   if(pc(T)!==3||pc(P)!==j)throw Error("core");
   neg.add(T);
   for(let p of pairs(T))for(let x of bits(P)) {
     if(pos.has(p|x))return null;
     pos.add(p|x);
   }
   cycles.push({B,T,P,R,j});
 }
 for(let t of neg)if(pos.has(t))return null;

 return {A,L,pos,neg,cycles,needed:extra?ALL^union(A):need(A),extra,sign};
}
function mark(D,cb,F=3){
 const {A,needed,cycles}=D,V=bits(ALL);
 let isolated=ALL^(union(A)|D.extra);
 const cols=V.map(v=>sum(A.concat(D.extra).map((t,i)=>v&t?1<<i:0)));
 const prev=cols.map((x,i)=>cols.slice(0,i).lastIndexOf(x));
 function rec(i,e,W,ne,nw){
  if(ne>2||nw>F||ne+nw+(14-i)<2+F)return;
  if(i===14){cb(e,W);return;}
  let v=V[i],q=prev[i],f=q<0?2:e>>q&1?2:W>>q&1?1:0;
  if(f>=2)rec(i+1,e|v,W,ne+1,nw);
  if(isolated&v)return;
  if(f>=1)rec(i+1,e,W|v,ne,nw+1);
  if(!(needed&v))rec(i+1,e,W,ne,nw);
 }
 rec(0,0,0,0,0);
}
function prep(D,ab,W) {
 const {A,cycles,pos,neg,extra,sign}=D;
 for(let {T,P} of cycles)if(inside(ab,T|P)&&pc(ab&P)<2)return 0;
 function mmax(t){return inside(ab,t)?(t&W?2:1):pos.has(t)?0:1;}
 function dirtyAt(t){return mmax(t)>1||occ(A,t)>0||inside(t,extra);}
 for(let {T,P,R,j,B} of cycles){
  const U=bits(R),E=pairs(T);
  const clean=E.filter(e=>!(e&ab&&e&W)&&occ(A,e)===j&&!inside(e,extra));
  if(j>=4) {
    let plus=0;
    for(let u of U){
      let maxU=inside(ab,T|u)?3:2;
      for(let e of E){let t=e|u;maxU=Math.min(maxU,Math.floor((4*mmax(t)+1+2*occ(A,t)+2*(+inside(t,extra)))/3));}
      plus+=Math.max(0,maxU-1);
    }
    if(plus<2*j-7-Number(extra===T&&sign===1))return 1;
  }
  if(j!==3||!clean.length) continue;
  let O=0,zero=0;
  for(let u of U){
    let z=+(inside(ab,T|u)),min=0,max=0;
    for(let e of E) {
      let t=e|u;
      if(inside(ab,t)){min+=+( !(t&W));max+=+(!(t&W));continue;}
      if(pos.has(t)){if(clean.includes(e))return 2;++min;++max;}
      else if(!neg.has(t)&&!clean.includes(e))++max;
    }
    if(min>2+z||max<z)return 2;
    if(max>=1+z)O|=u; // u may have v=0
    if(min>1+z)zero|=u; // u must have v=0
  }
  if(!O||pc(zero)>1||(zero&&!(O&zero)))return 2;
  let centers=bits(T).filter(i=>clean.filter(e=>e&i).length>=2);
  if(!centers.length)continue;
  let allowed=[];
  for(let uv of pairs(R)){
    if(occ(A,T|uv))continue;
    if(centers.some(i=>!dirtyAt(i|uv)))continue;
    allowed.push(uv);
  }
  let ok=false;
  for(let o of bits(zero||O)){
    let g=allowed.filter(uv=>!(uv&o)&&clean.every(e=>!occ(A,e|o|uv)));
    if(g.length<4)continue;
    for(let p of pairs(R^o)){
      let [x,y]=bits(p),common=0;
      for(let z of U)if(!(z&(o|p))&&g.includes(x|z)&&g.includes(y|z))common++;
      if(common>=2){ok=true;break;}
    }
    if(ok)break;
  }
  if(!ok)return 3;
 }
 return 4;
}
function residualProfiles(){
 const G=[],out=[];
 append(firstCycle(4),3,A=>{G.push(A)},false);
 for(let A of G.values()){
   let Z=ALL^union(A);if(pc(Z)>5)continue;
   let B=setup(A,[4,3]);if(!B)continue;
   let col=bits(ALL).map(v=>sum(A.map((S,i)=>S&v?1<<i:0)));
   let prev=col.map((x,i)=>col.slice(0,i).lastIndexOf(x));
   function emit(X,n) {
     if(pc(Z&~X)>1)return;
     // A nonendpoint pair inside the four-cycle core needs another incidence.
     if(!pairs(7).some(e=>occ(A,e)>4||inside(e,X)))return;
     let necessary=Z;
     if(n===5){
       if(A.includes(X))return;
       for(let {T,P} of B.cycles)if(inside(T,X)&&(P&X))return;
       for(let e of pairs(X))if(!occ(A,e))necessary|=e;
       if(pc(necessary)>5)return;
     }
     for(let sign of n===1?[0]:n===3?[-2,1]:[2]){
        out.push({A,L:[4,3],extra:X,sign,necessary});
     }
   }
   function go(i,X,r,n){
     if(!r){emit(X,n);return;}
     if(i+r>14)return;
     go(i+1,X,r,n);
     if(prev[i]<0||(X>>prev[i]&1))go(i+1,X|1<<i,r-1,n);
   }
   for(let n of [1,3,5])go(0,0,n,n);
 }
 return out;
}
function exclusion7(F) {
 const summary={};
 const one=D=>{
  const lab=D.extra?("residual sign "+D.sign):("full cycles "+D.L.join("+"));
  const a=summary[lab]||=(Array(6).fill(0));++a[0];
  mark(D,(ab,W)=>{
   let k=prep(D,ab,W);++a[1+k];
   if(k===4)throw Error("surviving family "+JSON.stringify([D.A,D.L,D.extra,ab,W]));
  },F);
 };
 for(let {A,L} of profiles()){const D=setup(A,L);if(D)one(D);}
 for(let {A,L,extra,sign,necessary} of residualProfiles()){
   const D=setup(A,L,extra,sign);D.needed=necessary;one(D);
 }
 return summary;
}
for(let F=0;F<=3;F++)console.log(JSON.stringify([F,exclusion7(F)]));
