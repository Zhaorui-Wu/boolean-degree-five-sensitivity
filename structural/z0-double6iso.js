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

const T=28,P=35,V=bits(16383),I=bits(T),O=bits(16383^(T|P));
function disconnected(){
 let out=new Map(),U=[31,62,61];
 for(let a=0;a<=3;a++)for(let b=0;b<=3;b++){
  let c=4-a-b;if(c<0)continue;
  let W=(((1<<a)-1)<<2)|[0,1,3,35][b]|(((1<<c)-1)<<6);
  let L=[T,P,4095^63].flatMap(g=>bits(g&~W).slice(0,2));
  for(let [x,y]of nsub(L,2)){
   if(U.some(r=>pc(r&(W|x))>=4||pc(r&(W|y))>=4))continue;
   let A=U.concat([W|x,W|y]);out.set(canon(A),A);
  }
 }
 return [...out.values()];
}
function rows(A,cb){
 let C=[16383];
 for(let a of A){
  let Z=[];
  for(let u of C){if(u&a)Z.push(u&a);if(u&~a)Z.push(u&~a);}
  C=Z;
 }
 let left=C.map((_,i)=>sum(C.slice(i).map(pc)));
 function go(i,k,R){
  if(!k){if(!A.includes(R))cb(R);return;}
  if(i>=C.length||left[i]<k)return;
  let v=0;
  for(let x=C[i];;x&=x-1){
   go(i+1,k-pc(v),R|v);
   if(!x||pc(v)>=k)break;
   v|=x&-x;
  }
 }
 go(0,5,0);
}
function adj(N,e){for(let r of N)if(sub(e,r))return true;return false;}
function check(N,R,triple){
 const X=N.slice(3).concat(R);
 // Affects a pair of the three core labels; and a core-only exceptional
 // cubic by itself is not enough at any of the three pairs.
 if(!F(T).some(e=>adj(X,e)))return 'pair';
 if(R.includes(T)&&F(T).some(e=>!adj(X.filter(x=>x!==T),e)))return 'core';
 for(let i of I)if(!X.some(x=>(x&i)&&pc(x&T)>1)){
  let D=X.filter(x=>x&i);
  if(D.length===1&&!N.slice(6).includes(D[0]))return 'tip';
  let ok=false;
  for(let u of O)for(let v of O)if(v<u&&O.filter(w=>w!==u&&w!==v&&adj(D,u|w)&&adj(D,v|w)).length>=2)ok=true;
  if(!ok)return 'cycle';
 }
 for(let r of R)if(pc(r)===5)for(let Q of F(r))for(let t of F(Q)){
   let upper=(pc(t&T)===2&&pc(t&P)===1?1:5)+(R.includes(t)?1:0);
   let odd=0,occupied=[];
   for(let i=0;i<N.length;i++)if(sub(t,N[i])){
     if(i<6){upper++;odd^=t^N[i];}else upper+=2;
     occupied.push(t^N[i]);
   }
   for(let x of R)if(pc(x)===5&&sub(t,x)){
     upper-=triple?3:2;if(triple)odd^=t^x;
     occupied.push(t^x);
   }
   if(upper<pc(odd)/2||upper===1&&occupied.includes(odd))return 'parity';
 }
 return 'open';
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
   if(pc(C[0])===5){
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

const masks=[0,1,2,3,4,5,6,7],pop=masks.map(pc);
const ledger={};
let examples=[];
function record(N,B,sin,kind,stat){
 let [unit,...R]=B;
 if(N.slice(0,5).some(x=>pc(x&unit)>=4))return;
 let L=N.slice(0,5).concat(unit,N.slice(5));
 let key=support(L,R,sin)||check(L,R,false);
 if(key==='open'&&examples.length<100)examples.push([L,R,sin,kind]);
 stat[key]=(stat[key]||0)+1;
}
function cases(N,touch){
 let S=bits(touch&T);
 if(S.length>1)return;
 let allowed=16383;
 for(let i=0;i<7;i++)for(let j=0;j<i;j++)if(!(N[i]&N[j])){
  let t=N[i]|N[j];
  if(!N.some(x=>sub(x,t)&&!N.includes(x^t)))allowed&=t;
 }
 if(pc(allowed)<5)return;
 let X=V.map(v=>{
  let F=N.filter(t=>v&t),d=F.length,g=N.slice(0,5).filter(t=>v&t).length;
  let nec=0;if(d===3){let [a,b,c]=F;if(Math.max(pc(a&~(b|c)),pc(b&~(a|c)),pc(c&~(a|b)))>=3)nec=1;}
  let positive=false;
  if(d===2){let o=pc(F[0]&F[1]);positive=g===2||o===4||g===1&&o===3;}
  let id=sum(N.map((x,i)=>(x&v)?1<<i:0));
  return {v,d,g,nec,positive,id};
 });
 let base=sum(X.map(({v,d,nec})=>Math.max(3-d+((v&T)?1:0),nec)));
 if(base>15)return;
 for(let kind of S.length?[10,1]:[20,11,2,10,1]){
  let stat=ledger[kind]||={};
  let a=Math.floor(kind/10),b=kind%10,l=a+b+1,pl=(1<<(a+1))-2,ql=(1<<l)-1,max=5*(a+1)+3*b;
  if(base>max+(l===2?1:0))continue;
  for(let sin of l===2?(S.length?S:V):[0]){
   let Z=[],min=0;
   for(let {v,d,g,nec,positive,id} of X){
    let hit=sin===v,need=3-d+((v&T)?1:0)-((hit&&!(v&T))?1:0);
    if(nec&&!hit)need=Math.max(need,1);
    let dom=masks.filter(m=>m<=ql&&pop[m]>=need);
    if(!(allowed&v))dom=dom.filter(m=>!(m&1));
    if(positive&&!hit)dom=dom.filter(m=>pop[m]!==1||!(m&pl));
    if(a)dom=dom.filter(m=>d+(m&1)>=2);
    if(!hit&&d===1&&g===1)dom=dom.filter(m=>!(m&1)||pop[m]!==2||!(m&pl));
    min+=Math.min(17,...dom.map(m=>pop[m]));
    if(min>max)break;
    Z.push({v,dom,id:id+(hit?128:0)});
   }
   if(min>max)continue;
   Z.sort((x,y)=>x.dom.length-y.dom.length||+!!(y.v&T)-+!!(x.v&T)||x.id-y.id);
   let mins=[0];
   for(let i=13;i>=0;i--)mins.unshift(mins[0]+Math.min(17,...Z[i].dom.map(m=>pop[m])));
   const R=[0,0,0],cap=masks.slice(0,l).map(i=>i<=a?5:3);
   const ng=Z.map(x=>Z.map(y=>!adj(N,x.v|y.v)));
   let M=[];
   function go(i,left){
    if(i===14){
      let B=R.slice(0,l);
      if(new Set(B).size===l&&!B.some(x=>N.includes(x)))record(N,B,sin,kind,stat);
      return;
    }
    let {dom,id,v}=Z[i],prev=i&&id===Z[i-1].id?M[i-1]:0;
    loop: for(let m of dom){
     if(m<prev||left-pop[m]<mins[i+1])continue;
     for(let j=0;j<i;j++)if(ng[i][j]&&(m&M[j]&pl)&&pop[m&M[j]]===1)continue loop;
     for(let j=0;j<l;j++)if(cap[j]-(m>>j&1)<0||cap[j]-(m>>j&1)>13-i)continue loop;
     for(let j=0;j<l;j++)if(m>>j&1){cap[j]--;R[j]|=v;}
     M[i]=m;go(i+1,left-pop[m]);
     for(let j=0;j<l;j++)if(m>>j&1){cap[j]++;R[j]^=v;}
    }
   }
   go(0,max);
  }
 }
}
let n=0,m=0,g=0;
for(let U of disconnected()){
 ++n;
 let W=U[3]&U[4];
 rows(U,A=>{
  if(bits(P).some(x=>sub(T|x,A)))return;
  rows(U.concat(A),B=>{
   if(bits(P).some(x=>sub(T|x,B)))return;
   ++m;
   let N=U.concat([A,B]);
   let y=sub(W,A)+sub(W,B);if(y>1)return;
   let touch=pc(A&B)===4&&y===0?W|(A&B):W|A|B;
   let s=waste(N)+I.filter(v=>degree(N,v)===3).length;
   if(s+4*pc(T&touch)>8)return;
   ++g;
   cases(N,touch);
  });
 });
}
console.log(JSON.stringify({n,m,g,ledger,examples}));
if(examples.length)throw Error('open');
