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

function append(A,cb){
 let groups=new Map();
 for(let x of bits(16383)){
    let k=sum(A.map((R,i)=>R&x?1<<i:0));if(!groups.has(k))groups.set(k,[]);groups.get(k).push(x);
 }
 let W=[...groups.values()];
 function go(i,m,left){
     if(!left){if(!A.includes(m))cb(m);return;}
     if(i===W.length)return;
     go(i+1,m,left);for(let x of W[i]){if(--left<0)break;m|=x;go(i+1,m,left)}
 }
 go(0,0,5)
}
function units(){
 let families=[],L=[[31]];
 for(let n=2;n<=5;n++){
    L=next(L);
    if(n===5){families.push(...L);break;}
    if(n===3||n===4){
        let T=7,P=(1<<(n+3))-8,C=bits(P).map((x,i)=>T|x|bits(P)[(i+1)%n]);
        let B=new Map();
        append(C,Q=>{
           if(C.some(c=>pc(c&Q)>=4))return;
           if(n===4){let M=C.concat(Q);B.set(canon(M),M);return;}
           append(C.concat(Q),U=>{
              if(pc(U&Q)!==4||C.some(c=>pc(c&U)>=4))return;
              let M=C.concat(Q,U);B.set(canon(M),M)
           })
        });
        families.push(...B.values());
    }
 }
 return families;
}
function exactBoards(A,target,cb){
 const M=moments(A),Q=[...M.keys()].filter(q=>M.get(q)>=2);
 const upper=m=>Math.min(2,m>>1),cap=[0];
 for(let q of Q.slice().reverse())cap.push(cap.at(-1)+upper(M.get(q)));cap.reverse();
 if(cap[0]<target)return;
 function go(i,P,N,E,d){
    if(d+cap[i]<target)return;
    if(A.some(s=>[...P].filter(x=>sub(x,s)).length>7))return;
    if(i<Q.length){
       let q=Q[i];
       go(i+1,P,N,E,d);
       for(let t of F(q).concat(M.get(q)>=4?[0]:[])){
          if(P.has(t))continue;
          let T=F(q).filter(y=>y!==t);if(T.some(y=>N.has(y)))continue;
          go(i+1,new Set([...P,...T]),new Set([...N,t]),E.concat([{q,t,T}]),d+T.length-2);
       }
       return;
    }
    let C=new Map();
    for(let t of P)for(let v of bits(union(A)^t)){
       let q=v|t,c=(C.get(q)||0)+1;C.set(q,c);if(c>2&&!E.some(e=>e.q===q))return;
    }
    let best=100,capV=Array(14).fill(0),list=[];
    function search(Y){
       if(Y.length>best)return;
       for(let e of E){
          let T=e.T.filter(t=>!Y.includes(t));if(T.length<=2)continue;
          if(Y.length===best)return;
          for(let t of T)search(Y.concat(t));return;
       }
       if(Y.length<best){best=Y.length;capV.fill(0);list=[];}
       for(let v of bits(union(A))){
          let i=31-Math.clz32(v);
          capV[i]=Math.max(capV[i],degree(Y,v));
       }
       list.push(Y);
    }
    search([]);if(best<target)return;
    cb({A,M,P,N,E,best,capV,list});
 }
 go(0,new Set(),new Set(),[],0)
}
function tryW(z,cb){
 const {A,M,P,N,E,best,capV}=z;
 // choose two distinct required faces of W among triples in represented supports
 let triples=[...new Set(A.flatMap(u=>F(u).flatMap(F)))];
 let Ws=new Set();
 for(let t of triples)for(let s of triples)if(pc(t|s)===4)Ws.add(t|s);
 for(let W of Ws){
    if(A.some(u=>sub(W,u)))continue;
    if(F(W).some(t=>P.has(t)))continue;
    if(A.some(s=>[...P,...F(W)].filter(x=>sub(x,s)).length>7))continue;
    let cost=sum(capV.map((k,i)=>charge(k+(W>>i&1)*3-3)));
    if(cost>4)continue;
    cb({W,cost,capV,A})
 }
}

function touch(){
 const W=15,A=31,T=F(W),X=[...new Set(F(A).flatMap(F))].filter(y=>!(y&W)||!sub(y,W));
 if(X.length!==6)throw Error('exterior faces');
 let count=0,tests=0;
 for(let j=0;j<64;j++)if(pc(j)<=4){
    count++;
    let L=T.concat(X.filter((_,i)=>j>>i&1));
    let mandatory=F(A).filter(q=>q!==W&&F(q).every(t=>L.includes(t))).map(q=>q&W);
    for(let t of [0,...T])if(mandatory.every(v=>v===t)){
       tests++;
       if(!nsub(L,3).some(Y=>(!t||Y.includes(t))&&F(A).every(q=>F(q).filter(x=>L.includes(x)&&!Y.includes(x)).length<=2)))throw Error('uncovered W-faces');
    }
 }
 return {count,tests}
}
function verifyMark(){
 let L=units(),touchCheck=touch(),stages=[0,0],boards=0,trials=0,deficit=0,ten=0,byCost={};
 for(let A of L)exactBoards(A,4,z=>{
    if(z.best>5)throw Error('excess');
    stages[z.best-4]++;
    if(z.best!==4)return;
    tryW(z,({W,cost,capV})=>{
      boards++;
      byCost[cost]=(byCost[cost]||0)+1;
      let avail=bits(16383^W),req=capV.map((k,i)=>charge(k+(W>>i&1)*3-3));
      for(let x of avail)for(let y of avail)if(x<y)for(let a of avail)if(a!==x&&a!==y){
         let N=A.concat([W|x,W|y,W|a]);trials++;
         let gaps=bits(16383).map((v,i)=>Math.max(0,3-degree(N,v)-req[i]));
         if(Math.max(...gaps)>4-cost||sum(gaps)>5*(4-cost)){deficit++;continue;}
         let impossible=false,max=cost>=2?2:3;
         for(let i=0;i<8;i++)for(let j=0;j<i;j++)if(!(N[i]&N[j])){
            let H=N[i]|N[j],t=0;
            for(let k=0;k<8;k++)if(sub(N[k],H)){
               let b=N.indexOf(H^N[k]);
               if(b<0)t+=max*(k===7?2:1);else if(b<k)t-=k===7?2:1;
            }
            if(t<0)impossible=true;
         }
         if(impossible){ten++;continue;}
         throw Error('uneliminated negative placement');
      }
    });
 });
 return {touchCheck,families:L.length,stages,boards,byCost,trials,deficit,ten};
}
if(typeof process!=='undefined')console.log(JSON.stringify(verifyMark()));
