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

const V=bits(16383);
function add(U,k=5){
 const C=[16383];let L=C;
 for(let a of U)L=L.flatMap(c=>[c&a,c&~a]).filter(x=>x);
 let out=[];
 function go(i,r,q){
  if(!r){out.push(q);return;}
  if(i===L.length)return;
  let v=0;
  for(let u=L[i];;u&=u-1){
    go(i+1,r-pc(v),q|v);
    if(!u||pc(v)===r)break;v|=u&-u;
  }
 }
 go(0,k,0);return out;
}
function more(U,sep,n){
 let L=U;
 for(let k=0;k<n;k++){
   let M=new Map();
   for(let A of L)for(let r of add(A)){
    if(A.includes(r)||A.slice(0,sep).some(q=>pc(q&r)>=4)||k&&!A.slice(sep).some(q=>pc(q&r)===4))continue;
    let B=A.concat(r);if(waste(B)>8)continue;
    M.set(canon(B),B);
   }
   L=[...M.values()];
 }
 return L;
}
function get42(){
 const four=next(next(next([[31]])));
 const cap=U=>sum([...moments(U).values()].map(x=>Math.floor(x/2)));
 return more(four.filter(x=>cap(x)>=3),4,2);
}


const sublist=Array.from({length:16384},()=>null);
function subs(m,n){
 if(n<0||n>pc(m))return [];
 let l=sublist[m]||=[];return l[n]||=nsub(bits(m),n).map(union);
}
function conv(A,P=0){
 // Upper bound convolution cancellation; P=0 uses ordinary unit positives only, P=1 allows all positives doubled.
 const nr=A.length;
 for(let i=0;i<nr;i++)for(let j=0;j<i;j++)if(!(A[i]&A[j])){
   let W=A[i]|A[j],e=0;
   for(let k=0;k<nr;k++)if((A[k]&W)===A[k]){
    let l=A.indexOf(W^A[k]),w=k<6?1:2;
    if(l<0)e+=w*(1+P);else if(l<k)e-=w*(l<6?1:2);
   }
   if(e<0)return false;
 }
 return true;
}
function unitsInfo(U){
 let x=0,y=0;
 for(let v of V){
  let d=degree(U,v);
  if(!d)x|=v;if(d===1)y|=v;
 }
 return [x,y];
}
function fills(U,s,cb){
 let [x,y]=unitsInfo(U),F=16383;
 if(waste(U)>(s?4:8))return;
 for(let S of subs(x|y,s)){
  let pre=x&~S;
  // Private points exactly S for the complete negative family. Each originally exterior private point assigned to exactly one heavy. 
  for(let m=S&x;;m=(m-1)&(S&x)){
   let a=pre|m,b=pre|(S&x&~m);
   let z=F&~(x|S);
   for(let ar of subs(z,5-pc(a))){
    let A=a|ar;if(U.includes(A))continue;
    let B0=b|(y&~(S|ar));
    for(let br of subs(z&~B0,5-pc(B0))){
     let B=B0|br;
     if(A>=B||U.includes(B))continue;
     cb(A,B,S,x,y);
    }
   }
   if(!m)break;
  }
 }
}

function options(L){
 const M=moments(L), Q=[],k=L.length;for(let [q,m]of M)if(m>=2)Q.push(q);
 let n=1<<Q.length,D=new Int8Array(n),capAll=16383,starAll=16383,count=0;
 function go(i,P,N,E,m){
  if(L.some(s=>[...P].filter(x=>sub(x,s)).length>7))return;
  if(i<Q.length){
    go(i+1,P,N,E,m);
    let q=Q[i];
    for(let t of F(q).concat(M.get(q)>=4?[0]:[])){
     if(P.has(t))continue;
     let T=F(q).filter(y=>y!==t);
     if(T.some(y=>N.has(y)))continue;
     go(i+1,new Set([...P,...T]),new Set([...N,t]),E.concat([T]),m|(1<<i));
    }
    return;
  }
  for(let [q,b]of M)if((b<2||!(m>>Q.indexOf(q)&1))&&F(q).filter(t=>P.has(t)).length>2)return;
  let best=100,cap=0;
  function search(Y){
   if(Y.length>best)return;
   for(let e of E){
    let T=e.filter(t=>!Y.includes(t)); if(T.length<=2)continue;
    for(let t of T)search(Y.concat(t));
    return;
   }
   if(Y.length<best)cap=0;
   best=Y.length;
   if(best===3)cap|=Y.reduce((a,b)=>a&b);
  }
  search([]);
  if(best>D[m])D[m]=best;
  if(best===3){
    let star=0;
    for(let K of nsub(L,3)){
     let t=K.reduce((a,b)=>a&b);
     if(pc(t)===3&&pc(union(K))===6&&N.has(t)&&bits(union(K)^t).every(x=>M.get(t|x)===2&&(m>>Q.indexOf(t|x)&1)))star|=t;
    }
    capAll&=cap;starAll&=star;++count;
  }
 }
 go(0,new Set(),new Set(),[],0);
 for(let i=0;i<n;i++)for(let j=1;j<n;j*=2)if(i&j)D[i]=Math.max(D[i],D[i^j]);
 let T=L.reduce((a,b)=>a&b);
 return {Q,k,D,T,capAll,starAll,count};
}

function boardinfo(P,A,B){
 let left=0,right=0,s=0,d=[];
 for(let {Q,k,D,T} of P){
  let l=0;
  for(let i=0;i<Q.length;i++){
   let q=Q[i],a=sub(q,A),b=sub(q,B);
   if(a&&!b)left|=q;
   if(b&&!a)right|=q;
   if(!a&&!b)l|=1<<i;
  }
  let x=D[l];s+=x;d.push(x);
 }
 let h=4+ +!!left+ +!!right;
 if(h+s<8)return null;
 let r=h+s===8;
 if(r&&d[0]===4)return null;
 return {s,h,r,C:d};
}

function summary(U,s,cb){
 let d=V.map(v=>degree(U,v));
 let m=0;for(let i=0;i<14;i++)if(d[i]>=3)m|=1<<i;
 let w=waste(U),[x,y]=unitsInfo(U);
 if(x&&s===0&&!conv(U,1))return;
 let P=[options(U.slice(0,4)),options(U.slice(4))];
 fills(U,s,(A,B,S)=>{
  let f=w+pc(A&m)+pc(B&m)+pc(A&B&~(m|x|y));
  if(f>(s?4:8))return;
  let N=U.concat([A,B]);
  if(!conv(N,s?0:1))return;
  let b=boardinfo(P,A,B);if(!b)return;
  let low=0,double=0,hard3=0,soft3=0;
  for(let i=0;i<14;i++){
   let v=1<<i,n=d[i]+ +(!!(v&A))+ +(!!(v&B));
   
   if(n===2){
    low|=v;
    const [a,b]=N.filter(x=>x&v),m=pc(a&b);
    if(d[i]===2||m===4||m===3&&d[i]===1)double|=v;
   }
   if(n===3){
    const [a,b,c]=N.filter(x=>x&v);
    if(Math.max(pc(a&~(b|c)),pc(b&~(a|c)),pc(c&~(a|b)))>=3)hard3|=v;
   }
  }
  let bcount=pc(low)+pc(hard3)+2*s,hard=pc(double);
  let codes=[];
  if(!s&&f<=8&&bcount+hard<=10)codes.push("PP");
  if(!s&&f<=6&&hard<=3&&bcount<=8)codes.push("PB");
  if(!s&&f<=4&&hard<=1&&bcount<=6)codes.push("PS");
  if(f<=4&&bcount<=6)codes.push("BB");
  if(s<=1&&f<=2&&bcount<=4)codes.push("BS");
  if(!s&&f===0&&bcount<=2)codes.push("SS");
  if(codes.length)cb({N,b,S,f,low,double,codes,hard3,P});
 });
}

function support(N,R,sin){
 for(let v of V){
  const B=N.filter(x=>v&x),C=R.filter(x=>v&x),d=B.length;
  const shots=C.length+ +(!!(sin&v));
  if(d+shots<3)return 'low';
  if(d===1&&C.some(x=>pc(x)===5))return 'onepos';
  if(d===2&&shots===1){
   let [x,y]=B,m=pc(x&y),l=B.filter(z=>N.slice(6).includes(z)).length;
   if(!C.length)continue;
   else if(pc(C[0])===5){
    if(l===0||m===4||l===1&&m===3)return 'twoP';
   }else{
    let e=C[0]^v;
    if(m===4&&!(e&(x|y)))return 'twoB0';
   }
  }
  if(d===3&&!shots){
   let [x,y,z]=B;
   if(Math.max(pc(x&~(y|z)),pc(y&~(x|z)),pc(z&~(x|y)))>=3)return 'private';
  }
 }
 const q=R.filter(x=>pc(x)===5);
 for(let i=0;i<N.length+q.length;i++)for(let j=0;j<i;j++){
   let a=i<8?N[i]:q[i-8],b=j<8?N[j]:q[j-8];
   if((i<8)!==(j<8)||a&b)continue;
   let u=a|b,c=0;
   for(let k=0;k<N.length;k++)if(sub(N[k],u)){
    let t=N[k]^u,l=N.indexOf(t),w=k<6?1:2;
    if(l<0)c+=w*(q.includes(t)?2:1);
    else if(k<l)c-=w*(l<6?1:2);
   }
   if(q.length===2&&!(q[0]&q[1])&&(q[0]|q[1])===u)c-=4;
   if(c<0)return 'conv';
 }
 return '';
}

function assign(x,cb){
 let {N,b,S,f,low,double,codes,hard3}=x;
 let D=low|hard3|S;
 const cover=new Int16Array(16384);
 for(let v of V)for(let t of N)if(t&v)cover[v]|=t;
 function uncovered(q){
  let U=0;for(let x=q;x;x&=x-1){let v=x&-x,w=q&~cover[v];if(w)U|=w|v;}return U;
 }
 for(let code of codes){
  let a=code[0],r=code[1];
  let alen=a==="P"?5:a==="B"?3:1,blen=r==="P"?5:r==="B"?3:1;
  let mustA=S,mustB=S;
  if(a==="P"){mustB|=double;if(r==="P")mustA|=double;}
  if(pc(mustA)>alen||pc(mustB)>blen||pc(D)>alen+blen-pc(mustA&mustB))continue;
  for(let ar of subs(16383^mustA,alen-pc(mustA))){
    let A=ar|mustA;
    if(alen===5&&N.includes(A))continue;
    let B0=mustB|(D&~A);
    if(pc(B0)>blen)continue;
    if(alen===5){
      let F=uncovered(A);if(r==="S"&&F)continue;
      B0|=F;
    }
    if(pc(B0)>blen)continue;
    for(let br of subs(16383^B0,blen-pc(B0))){
      let B=br|B0;
      if(alen===blen&&A>=B)continue;
      if(blen===5&&(N.includes(B)||uncovered(B)&~A))continue;
      let R=[A,B].filter(t=>pc(t)>1),sin=(alen===1?A:0)|(blen===1?B:0);
      if(support(N,R,sin))continue;
      cb(x,code,R,sin);
    }
  }
 }
}

function finish(x,code,R,sin){
 const {N,P,b}=x,A=N[6],B=N[7],W=N[4]&N[5],C=P[0];
 if(!b.r||b.C[0]!==3||!C.count||sin||pc(A&B)===4||C.Q.some(q=>sub(q,A)||sub(q,B)))return 'open';
 if(b.h===4&&(sub(W,A)||sub(W,B)))return 'open';
 if(b.h===5&&!(sub(W,A)||sub(W,B)))return 'open';
 if(C.capAll&(A|B|W))return 'cap';
 if(bits(C.starAll).some(v=>degree(N,v)===3&&!R.some(t=>v&t)))return 'petal';
 return 'open';
}
const units=get42(),ledger=[];
for(let s of [0,1,2]){
 let hist={},n=0,terminal=0;
 for(let U of units)summary(U,s,x=>{
  ++n;
  assign(x,(x,code,R,sin)=>{
    ++terminal;
    let key=finish(x,code,R,sin);
    if(key==='open')throw Error(JSON.stringify([x,code,R,sin]));
    let k=[x.N.slice(0,4).join('-'),code,x.b.h,key].join(',');
    hist[k]=(hist[k]||0)+1;
  });
 });
 ledger.push({s,n,terminal,hist});
}
console.log(JSON.stringify({units:units.length,ledger}));
