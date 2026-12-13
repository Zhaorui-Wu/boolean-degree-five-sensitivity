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
function next(P,lower=0,upper=14,excess=99) {
  const B=new Map();
  for(const A of P) {
    let W=union(A),X=W|(W+1);
    for(let S of A)for(let a of bits(S))for(let b of bits(X^S)) {
      let U=a^b^S;if(A.includes(U)||pc(W|U)<lower)continue;
      const M=A.concat(U);if(pc(W|U)>upper||excess<99&&over(M)>excess)continue;let k=canon(M);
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
function exact(A,target,cb,other=false) {
  // A multiset of quintics (negative magnitude = number of copies).
  const M=moments(A), C=[...M.keys()].filter(q=>M.get(q)>=2).sort((x,y)=>M.get(y)-M.get(x));
  const U=sort([...new Set(C.flatMap(q=>bits(q).map(v=>q^v)))]);
  const best=target-1;
  if(!C.length)return;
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
  
  function solve(){
    let P=U.filter(t=>pos[t]===1);
    if(A.some(x=>P.filter(t=>(t&x)===t).length>7))return;
    if(!other){let loads=new Map();
    for(let t of P)for(let x of bits(union(A)^t)){
       let q=x|t,c=(loads.get(q)||0)+1;loads.set(q,c);
       if(c>2&&!B.includes(q))return;
    }
    }
    let bestHere=100,maxV=Array(14).fill(0),deg=Array(14).fill(0);
    function rec(k){
      let pivot=B.find(q=>counts[q]>2);
      if(!pivot){
         if(k<bestHere){bestHere=k;maxV.fill(0);}
         for(let x=0;x<14;x++)maxV[x]=Math.max(maxV[x],deg[x]);
         return;
      }
      if(k>=bestHere)return;
      for(let t of faces[pivot])if(pos[t]===1){
         pos[t]=-1;
         for(let q of inc[t])--counts[q];
         for(let v of bits(t))deg[31-Math.clz32(v)]++;
         rec(k+1);
         for(let v of bits(t))deg[31-Math.clz32(v)]--;
         for(let q of inc[t])++counts[q];
         pos[t]=1;
      }
    }
    rec(0);
    if(bestHere>=target)cb({A,P,maxV,e:bestHere,B:B.slice()});
  }
  function visit(i) {
    if(rem[i]<=best&&score(best+1)<=best-rem[i])return;
    if(i===C.length){
      solve();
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
}



function append(A,cb,k=5){
 let groups=new Map();
 for(let x of bits(16383)){
    let k=sum(A.map((R,i)=>R&x?1<<i:0));if(!groups.has(k))groups.set(k,[]);groups.get(k).push(x);
 }
 let W=[...groups.values()];
 function go(i,m,left){
     if(!left){cb(m);return;}
     if(i===W.length)return;
     go(i+1,m,left);for(let x of W[i]){if(--left<0)break;m|=x;go(i+1,m,left)}
 }
 go(0,0,k)
}

function CC(n){
 let L=[[31]];
 for(let i=2;i<=n;i++)L=next(L);
 return L;
}

function largeCC(goal=8,atleast=11){
 let L=[[31]],H=[];
 for(let j=2;j<=goal;j++){
   L=next(L,atleast-(goal-j));
   H.push([j,L.length]);
 }
 return {L,H}
}

function stats(X){
 let U=union(X),d=bits(U).map(v=>X.filter(t=>t&v).length),Q=moments(X),cap=sum([...Q.values()].map(m=>Math.min(2,m>>1))),a=d.filter(v=>v===1).length,b=d.filter(v=>v===2).length,c=d.filter(v=>v===3).length,m=14-d.length;
 return {m,a,b,c,cap};
}

const V=bits(16383),F=x=>bits(x).map(y=>y^x),sub=(x,y)=>(x&y)===x;


const phi=n=>n<=2?0:(n-1)*(n-2)/2;
const over=X=>sum(bits(union(X)).map(v=>Math.max(0,X.filter(y=>y&v).length-4)));

function exactStrict(j,L){
 const R={j,n:L.length,raw:0,h:{}};
 for(let x of L){
   let {cap}=stats(x),u=pc(union(x));
   if(cap<(j===8?10:j===7?9:j===6?7:j===5?3:j===4?3:2))continue;
   R.raw++;
   exact(x,j===3?2:j===4?3:j-2,z=>{
      let r=R.h[z.e]??={n:0,min:100,cost:100,u:{}};
      let m=sum(z.maxV),a=sum(z.maxV.map(phi));
      r.n++;r.min=Math.min(r.min,m);r.cost=Math.min(r.cost,a);
      if(z.e===j-2&&m===3*z.e||j===3&&z.e===2)r.u[u]=(r.u[u]||0)+1;
      if(j===3&&z.e===2&&!(u===7&&cap===2||u===6&&cap===3))throw Error("3 shape");
   },true)
 }
 return R;
}
function verify9strict(){
 let P=[[31]],out=[];
 for(let j=2;j<=7;j++){
    P=next(P);
    if(j>2)out.push(exactStrict(j,P));
 }
 let L=P.filter(A=>9<=pc(union(A))&&pc(union(A))<=10&&over(A)<=5);
 let F=next(L,10,10,5);out.push(exactStrict(8,F));return out;
}
if(typeof process!=="undefined")console.log(JSON.stringify(verify9strict()));