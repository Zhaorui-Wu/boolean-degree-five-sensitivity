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
function joint(A,w,freedom=true){
 let M=moments(A),Q=[...M.keys()].filter(q=>M.get(q)>=2);
 let best=0;
 for(let W of nsub(Q,w)){
   let forced=new Set(W.flatMap(F));
   let B=Q.filter(q=>!W.includes(q));
   const cls=freedom?W.map(q=>F(q)):[];
   function visit(i,P,N,edges){
    if(i<B.length){
     visit(i+1,P,N,edges);
     for(let n of F(B[i])){
       let u=F(B[i]).filter(t=>t!==n);
       if(P.has(n)||u.some(t=>N.has(t)))continue;
       visit(i+1,new Set([...P,...u]),new Set([...N,n]),edges.concat([u]));
     }
     return;
    }
    if(edges.length<=best||A.some(x=>[...P].filter(t=>(t&x)===t).length>7))return;
    function cover(E){
     if(!E.length)return 0;
     return 1+Math.min(...E[0].map(t=>cover(E.filter(q=>!q.includes(t)))));
    }
    function use(i,D,E){
     if(i===D.length)return cover(E);
     return Math.min(...D[i].map(t=>use(i+1,D,E.filter(q=>!q.includes(t)))));
    }
    best=Math.max(best,use(0,cls,edges));
   }
   visit(0,forced,new Set(),[]);
 }
 return best;
}

let classes=[[31]];
for(let i=1;i<4;i++)classes=next(classes);
const out=classes.map(A=>[A,joint(A,1,false),joint(A,3,false),joint(A,2,true)]);
if(out.length!==10||out.some(([A,x,y,z])=>x>2||y>1||z>1))throw Error("window failure");
console.log(JSON.stringify(out));
