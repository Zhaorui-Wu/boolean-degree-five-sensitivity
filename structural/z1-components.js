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

function checkComponent(A,cost) {
  const mass=moments(A);
  const cap=sum([...mass.values()].map(m=>Math.min(2,m>>1)));
  if(cap<cost)return false;
  const d=repair(A,cost-1).best;
  if(d<cost)return false;
  // Equality is possible only in the simple cycle pattern.
  if(d>cost||cost!==A.length||cost<3||new Set(A).size!==cost)
      throw Error("unexpected equality/overflow: "+A);
  const T=A.reduce((x,y)=>x&y), X=bits(union(A)^T);
  if(pc(T)!==3||X.length!==cost)throw Error("not a petal family");
  if(X.some(x=>mass.get(T|x)!==2)||cap!==cost)
      throw Error("petal incidence");
  // Every support consists of the common T and two petals. Every petal
  // belongs to two supports. The family is connected, hence a single cycle.
  return true;
}
function runComponents(stop=8) {
  let P=[[31]];
  for(let j=1;j<=stop;++j) {
    if(j>1)P=next(P);
    const counts={}, seen=new Set(), equal=[];
    for(const A of P) {
      // All-unit case.
      if(checkComponent(A,j))equal.push(A);
      if(j>=7) continue;
      // Nonunit assignments, retaining one representative per matrix.
      function choose(i,cost,B){
        if(i===j){
          if(cost===j)return;
          const key=canon(B);
          if(seen.has(key))return;
          seen.add(key);
          const k=cost+"/"+B.length;
          counts[k]=(counts[k]||0)+1;
          if(checkComponent(B,cost))throw Error("weighted equality");
          return;
        }
        for(let m=1;m<=3;++m) {
          const c=cost+m*(m+1)/2;
          if(c+j-i-1>8)continue;
          choose(i+1,c,B.concat(Array(m).fill(A[i])));
        }
      }
      choose(0,0,[]);
    }
    if(equal.length!==(j>=3?1:0))throw Error("cycle count "+j);
    console.log(JSON.stringify({supports:j,unit:P.length,weightedByCostMass:counts,equal}));
  }
}
runComponents();
