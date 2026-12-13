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
function get33(){
 const three=next(next([[31]]));
 const cap=U=>sum([...moments(U).values()].map(x=>Math.floor(x/2)));
 return more(three,3,3).filter(x=>cap(x)>=4);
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

function components(U){
 return [U.slice(0,3),U.slice(3)].map(rows=>{
   const Q=[...moments(rows)].filter(([q,m])=>m>=2).map(([q])=>q);
   const T=rows.reduce((x,y)=>x&y),r=pc(union(rows));
   return {Q,T,r,rows};
 });
}
function boardinfo(P,A,B){
 let left=0,right=0,ext=[];
 for(let {Q} of P){
  let k=0;
  for(let q of Q){
   let a=sub(q,A),b=sub(q,B);
   if(a&&!b)left=1;
   if(b&&!a)right=1;
   if(!a&&!b)k++;
  }
  ext.push(k);
 }
 let h=4+left+right;
 if(h+sum(ext)<8)return null;
 return {h,ext};
}
function summary(U,s,cb){
 let d=V.map(v=>degree(U,v));
 let m=0;for(let i=0;i<14;i++)if(d[i]>=3)m|=1<<i;
 let w=waste(U),[x,y]=unitsInfo(U);
 if(x&&s===0&&!conv(U,1))return;
 let P=components(U);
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
 const {N,P,b}=x;
 let bound=b.h,parts=[];
 for(let i=0;i<2;i++){
  const {Q,T,r,rows}=P[i];
  let k=b.ext[i];
  let clean=bits(T).some(v=>degree(N,v)===3&&!R.some(w=>w&v)&&!(sin&v));
  if(clean&&Q.length===3)return 'triangle';
  if(clean&&Q.length===2)k=Math.min(k,1);
  bound+=k;parts.push(k);
 }
 if(bound<8)return 'path';
 if(bound!==8||b.h!==4||sin)return 'open';
 const A=N[6],B=N[7],hit=pc(A&B)===4?A&B:A|B;
 for(let i=0;i<2;i++)if(parts[i]===3){
   let {T,rows}=P[i],X=N.filter(v=>!rows.includes(v)).concat(R);
   if(T&hit)return 'cap';
   if(!F(T).some(p=>X.some(w=>sub(p,w))))return 'pair';
   for(let v of bits(T)){
    let Z=X.filter(w=>w&v);
    if(!Z.length)return 'core';
    if(Z.length===1&&pc(T&Z[0])===1&&Z[0]!==A&&Z[0]!==B)return 'lone';
   }
 }
 return 'open';
}
const units=get33(),ledger=[],examples=[];
for(let s of [0,1,2]){
 let hist={},n=0,terminal=0;
 for(let U of units)summary(U,s,x=>{
  ++n;
  assign(x,(x,code,R,sin)=>{
    ++terminal;
    let key=finish(x,code,R,sin);
    if(key==='open'&&examples.length<10)examples.push([x.N,code,R,sin,x.b]);
    let k=[code,x.b.h,key].join(',');
    hist[k]=(hist[k]||0)+1;
  });
 });
 ledger.push({s,n,terminal,hist});
}
console.log(JSON.stringify({units:units.length,ledger,examples}));
if(examples.length)throw Error("survivor");