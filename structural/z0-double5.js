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

const nsub=(a,n)=>n===0?[[]]:a.flatMap((x,i)=>nsub(a.slice(i+1),n-1).map(U=>[x,...U]));
const F=q=>bits(q).map(x=>x^q);

const waste=A=>sum(bits(union(A)).map(v=>Math.max(0,degree(A,v)-3)));
const degree=(A,v)=>A.filter(t=>t&v).length;
const sub=(a,b)=>(a&b)===a;
const charge=z=>z<=0?0:z*(z+1)/2;
function board(A,h,kind,callback){
 const M=moments(A),Q=[...M.keys()].filter(q=>M.get(q)>=2);
 const req=8-h, w=kind.length;
 const bound=B=>sum(B.map(q=>Math.floor(M.get(q)/2)));
 if(bound(Q)<req+w)return;
 for(let W of nsub(Q,w)){
  let B=Q.filter(q=>!W.includes(q));if(bound(B)<req)continue;
  let D=[];
  if(kind==="")D.push([]);
  if(kind==="A"||kind==="AB")D.push(W);
  if(kind==="a")for(let e of F(W[0]))D.push([W[0],e]);
  if(kind==="AA"&&pc(union(W))===5&&!A.includes(union(W)))D.push([union(W)]);
  D=D.filter(R=>waste(A.concat(R))<=8);
  if(!D.length)continue;
  let free=kind==="A"?F(W[0]).map(t=>[t]):[[]];
  function go(i,P,N,E){
   if(sum(E.map(e=>e.T.length-2))+bound(B.slice(i))<req)return;
   if(A.some(s=>[...P].filter(x=>sub(x,s)).length>7))return;
   if(i<B.length){
    go(i+1,P,N,E);
    let q=B[i];
    for(let t of F(q).concat(M.get(q)>=4?[0]:[])){
     if(P.has(t))continue;
     let T=F(q).filter(y=>y!==t);
     if(T.some(y=>N.has(y)))continue;
     go(i+1,new Set([...P,...T]),new Set([...N,t]),E.concat([{q,t,T}]));
    }
    return;
   }
   if(h<=4){
    let C=new Map();
    for(let t of P)for(let v of bits(union(A)^t)){
     let q=v|t,c=(C.get(q)||0)+1;C.set(q,c);
     if(c>2&&!E.some(e=>e.q===q))return;
    }
   }
   let hit=0;
   for(let K of nsub(A,3)){
    let T=K.reduce((x,y)=>x&y);
    if(pc(T)===3&&pc(union(K))===6&&bits(union(K)^T).every(x=>M.get(T|x)===2&&E.some(e=>e.q===(T|x)&&e.t===T)))hit|=T;
   }
   let fee=Math.min(...D.map(R=>waste(A.concat(R))+bits(hit).filter(v=>degree(A.concat(R),v)===3).length));
   if(fee>8)return;
   let best=100,cap={};
   function search(Y){
    if(Y.length>best)return;
    for(let e of E){
     let T=e.T.filter(t=>!Y.includes(t)); if(T.length<=2)continue;
     if(Y.length===best)return;
     for(let t of T)search(Y.concat(t));
     return;
    }
    if(Y.length<best){best=Y.length;cap={};}
    for(let v of bits(union(A)))cap[v]=Math.max(cap[v]||0,degree(Y,v));
   }
   for(let Z of free)search(Z);
   best-=free[0].length;
   if(best<req)return;
   let R=sum(Object.values(cap).map(k=>charge(k-3)));
   if(best===req&&fee+4*R>8)return;
   callback({A,h,kind,W,E:E.map(e=>[e.q,e.t]),best,fee,R,hit,cap});
  }
  go(0,new Set(W.flatMap(F)),new Set(),[]);
 }
}
let L=[[31]],results=[];
for(let j=2;j<=5;j++){
 L=next(L);
 if(j<4)continue;
 let out=[];
 for(let A of L)for(let [h,k] of [[4,""],[5,"A"],[5,"a"],[5,"AA"],[5,"AB"],[6,"AB"]])
  board(A,h,k,x=>out.push(x));
 for(let x of out){
   let T=x.A.reduce((a,b)=>a&b);
   if(j!==5||x.h!==4||x.best!==5||pc(T)!==3||x.E.length!==5||!x.E.every(([q,t])=>t===T))throw Error("surviving class "+JSON.stringify(x));
 }
 results.push({size:j,classes:L.length,out});
}
console.log(JSON.stringify(results));