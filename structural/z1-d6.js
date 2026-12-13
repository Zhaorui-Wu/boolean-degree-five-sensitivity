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


function connected6(){
 let B=[[],[[31]]],L=[];
 function put(A,c) {
   let U=[...new Set(A)],C=bits(union(A)).map(v=>U.filter(x=>x&v).length),u=C.length,s=C.filter(x=>x>=3).length,t=C.filter(x=>x===2).length,r=u-s-t;
   // component deficit at most 2; no need for cost 8 because connected impossible
   let min=c-2;
   if(c>=6)min=c-1; // remaining cost 2 or 1 cannot be full; at least one unit wasted
   let d=repair(A,Math.max(0,min-1)).best;
   if(d>=min)L.push({A,c,d,u,s,t,r});
 }
 for(let i=1;i<=7;++i){
    if(i>=2)B.push(next(B[i-1]));
    for(let A of B[i]){
      put(A,i);
      if(i<=5)for(let m of A)put(A.concat(m),i+2);
      if(i<=3)for(let m of A)for(let n of A)if(m<n)put(A.concat(m,n),i+4);
      if(i<=2)for(let m of A)put(A.concat(m,m),i+5);
    }
 }
 return L;
}

function combo(L){
 const out=[];
 function go(i,c,d,M){
  if(c>=6&&d>=6){
    const u=sum(M.map(x=>x.u)),s=sum(M.map(x=>x.s)),t=sum(M.map(x=>x.t)),r=sum(M.map(x=>x.r)),e=8-c;
    let maxS=s+Math.min(u+5*e-13,Math.floor((t+r)/2),Math.floor((2*t+r)/3));
    if(u+5*e>=13 && maxS+e*5>=10)out.push({M,u,s,t,r,maxS,c,d,e});
  }
  for(let j=i;j<L.length;j++){
   const x=L[j];if(c+x.c>8||c+x.c-d-x.d>2)continue;
   go(j,c+x.c,d+x.d,M.concat(x));
  }
 }
 go(0,0,0,[]);return out;
}
const ALL=16383;
function petal(T,P) {
 return P.map((x,i)=>T|x|P[(i+1)%P.length]);
}
function firstCycle(j) {
 return petal(7,Array.from({length:j},(_,i)=>8<<i));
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

 return {A,L,pos,neg,cycles,needed:0,extra,sign};
}

function symmetry(A){
 let H=[];
 for(let i=0;i<A.length;i++){
   if(i+2<A.length){
    let T=A[i]&A[i+1]&A[i+2],P=(A[i]|A[i+1]|A[i+2])^T;
    if(pc(T)===3&&pc(P)===3&&new Set([A[i],A[i+1],A[i+2]]).size===3){
      H.push(T,P);i+=2;continue;
    }
   }
   H.push(A[i]);
 }
 return H;
}
function insert(A,B,lo,cb) {
 let V=bits(union(A)),R=bits(union(B));
 // Equal old and new columns are interchangeable while keeping support rows fixed.
 let H=symmetry(A),K=symmetry(B);
 let old=V.map(v=>sum(H.map((t,i)=>v&t?1<<i:0)));
 R.sort((v,w)=>sum(K.map((t,i)=>((v&t?1:0)-(w&t?1:0))<<i)));
 let cols=R.map(v=>sum(K.map((t,i)=>v&t?1<<i:0)));
 let used=[],last=cols.map((x,i)=>cols.slice(0,i).lastIndexOf(x));
 let prev=old.map((x,i)=>old.slice(0,i).lastIndexOf(x));
 function go(i,h,U) {
  let m=V.length+i-h;
  if(m>14||m+R.length-i<lo)return;
  if(i===R.length){
    let C=B.map(t=>sum(R.map((v,j)=>v&t?used[j]:0)));
    if(C.some(t=>A.some(s=>pc(t&s)>=4)))return;
    cb(A.concat(C));return;
  }
  let min=last[i]<0?0:used[last[i]];
  if(m<14){used.push(1<<m);go(i+1,h,U);used.pop();}
  for(let j=0;j<V.length;j++){
   let v=V[j];if(v<=min||v&U||prev[j]>=0&&!(U>>prev[j]&1))continue;
   used.push(v);go(i+1,h+1,U|v);used.pop();
  }
 }
 go(0,0,0);
}
function place({M,e,d},cb){
 let full=M.filter(x=>x.c===x.d), f=Math.max(0,full.length-(d-6));
 // If d>6 designate only f cycles as full; try every choice.
 for(let mask=0;mask<1<<full.length;mask++)if(pc(mask)===f){
  let L=[],B=[],i=0;
  for(let x of M){
   if(x.c===x.d&&mask>>i++&1)L.push(x.c);else B.push(x);
  }
  if(L.some(j=>j>6&&e<2))continue;
  L.sort((a,b)=>b-a);B.sort((a,b)=>b.u-a.u);
  let C=L.map(firstCycle).concat(B.map(x=>x.A));
  function go(i,A){
   if(i===C.length){
     let first=0,second=0,third=0;
     for(let j=0;j<A.length;j++){
      let x=A[j];if(A.indexOf(x)!==j)continue;
      third|=x&second;second|=x&first;first|=x;
     }
     if(pc(third)+5*e<10||e<=1&&pc(first)<10||e===1&&pc(third)<7&&pc(second)<10)return;
     let D=setup(A,L);if(!D)return;
     cb(D);return;
   }
   let lo=13-5*e-sum(C.slice(i+1).map(x=>pc(union(x))));
   insert(A,C[i],lo,Y=>go(i+1,Y));
  }
  go(1,C[0]);
 }
}
function extensions(D,r,cb,F){
 let {A,pos,neg,cycles}=D;
 let unique=[...new Set(A)], Z=ALL^union(A),R=0,S=0,mx=2+F;
 for(let v of bits(ALL)){
  let n=occ(unique,v);if(n<3)R|=v;if(n<2)S|=v;
 }
 if(pc(R)>mx+r*5||r<=1&&pc(Z)>mx)return;
 const sign=n=>n===1?[0]:n===3?[-2,1]:[2];
 function go(E,p){
   if(E.length===r){
     let need=(R&~union(E))|(Z&~(E.length===2?(E[0]&E[1]):0));
     if(pc(need)>mx||pc(Z&~union(E))>1)return;
     for(let X of E){
      let n=pc(X),O=E.filter(Y=>X!==Y),other=O[0]||0;
      if(n===1)need|=(S&X&~other);
      if(n===5){
       for(let e of pairs(X))if(!occ(A,e)&&!inside(e,other))need|=e;
      }
     }
     if(pc(need)>mx)return;
     let J=[];
     function enumerate(i){
      if(i===E.length){cb({...D,E,J,needed:need});return;}
      for(let z of sign(pc(E[i]))){J.push(z);enumerate(i+1);J.pop();}
     }
     enumerate(0);return;
   }
   let C=symmetry(A).concat(E),cols=bits(ALL).map(v=>sum(C.map((t,i)=>v&t?1<<i:0)));
   let prev=cols.map((x,i)=>cols.slice(0,i).lastIndexOf(x));
   let f=r-E.length-1;
   function add(i,k,X,n){
     if(!k){
      if(A.includes(X)||E.includes(X))return;
      if(n===5&&cycles.some(({T,P})=>inside(T,X)&&(P&X)))return;
      if(pc(Z&~(union(E)|X))>1+5*f||pc(R&~(union(E)|X))>mx+5*f)return;
      if(r===2&&pc(Z&~X)>mx)return;
      go(E.concat(X),n);return;
     }
     if(i+k>14)return;
     add(i+1,k,X,n);
     if(prev[i]<0||(X>>prev[i]&1))add(i+1,k-1,X|1<<i,n);
   }
   for(let n of [1,3,5])if(n>=p){
     if(pc(R&~union(E))>mx+5*f+n)continue;
     if(pc(Z&~union(E))>1+5*f+n)continue;
     add(0,n,0,n);
   }
 }
 go([],1);
}
function mark(D,cb,F=3){
 const {A,needed,cycles}=D,V=bits(ALL);
 let isolated=ALL^(union(A)|union(D.E)),C=symmetry(A).concat(D.E);
 const cols=V.map(v=>sum(C.map((t,i)=>v&t?1<<i:0)));
 const prev=cols.map((x,i)=>cols.slice(0,i).lastIndexOf(x));
 function rec(i,e,W,ne,nw){
  if(ne>2||nw>F||ne+nw+(14-i)<2+F||ne+nw+pc(needed>>i)>2+F||ne+pc(isolated>>i)>2)return;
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
 const {A,cycles,pos,neg,E,J}=D;
 const doubles=E.filter(t=>pc(t)===5).concat(A.filter((t,i)=>A.indexOf(t)!==i));
 const extraPositive=t=>E.some((x,j)=>x===t&&J[j]===1);
 const eta=t=>E.some((x,j)=>x===t&&J[j]===-2)?2:1;
 for(let {T,P} of cycles)if(inside(ab,T|P)&&pc(ab&P)<2)return 0;
 function mmax(t){return inside(ab,t)?(t&W?2:1):pos.has(t)?0:1;}
 function dirtyAt(t){return mmax(t)>1||occ(A,t)>0||occ(E,t)>0;}
 for(let {T,P,R,j,B} of cycles){
  const U=bits(R),E=pairs(T);
  const clean=E.filter(e=>!(e&ab&&e&W)&&occ(A,e)===j&&!occ(D.E,e));
  if(j>=4) {
    let plus=0;
    for(let u of U){
      let maxU=inside(ab,T|u)?3:2;
      for(let e of E){let t=e|u;maxU=Math.min(maxU,Math.floor((4*mmax(t)+1+2*occ(A,t)+2*occ(doubles,t)+eta(t)-1)/3));}
      plus+=Math.max(0,maxU-1);
    }
    if(plus<2*j-7-Number(extraPositive(T)))return 1;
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

function cheap(D,ab,W) {
 let {A,E,J}=D,F=pc(W);
 let target=F*(F+3)/2+2,cap=0;
 for(let X of A)if(pc(ab&X)===1)cap+=3*pc(W&X);
 for(let i=0;i<E.length;i++){
   let X=E[i];
   if(pc(X)===1&&ab&X)cap++;
   if(J[i]===-2&&pc(ab&X)===1)cap+=pc(W&X);
   if(J[i]===1&&inside(ab,X))cap+=pc(W&X);
   if(J[i]===2&&inside(ab,X))cap+=4*pc(W&X);
 }
 return cap>=target;
}
function isolated(D,ab,W) {
 if(D.E.length||D.A.length!==new Set(D.A).size)return true;
 let u=union(D.A);
 if(inside(ab,u))return true;
 let a=ab&u,upper=0;
 for(let w of bits(W)){
  let t=a|w;
  let N=occ(D.A,t);
  let multiple=bits(ALL^(ab|w)).filter(k=>occ(D.A,t|k)>=2).length;
  upper+=Math.min(3*N,multiple>=4?4:3);
 }
 return upper>=pc(W)*(pc(W)+3)/2+2;
}
function run(R,F){
 let H={},out=[];
 for(let Q of R){
  let key=Q.M.map(x=>x.c+'_'+x.d).sort().join('-'),h=H[key]||=(Array(10).fill(0));
  place(Q,D=>{
   ++h[0];
   extensions(D,Q.e,C=>{
    ++h[1];
    mark(C,(ab,W)=>{
     ++h[2];
     if(!cheap(C,ab,W))return;
     ++h[3];
     let k=prep(C,ab,W);++h[4+k];
     if(k===4){
       let alive=isolated(C,ab,W);
       if(out.length<80)out.push([C.A,C.L,C.E,C.J.slice(),ab,W,+alive]);
       if(alive)h[9]++;
     }
    },F);
   },F);
  });
 }
 return {F,H,out};
}
const L=connected6(),R=combo(L);
console.log(JSON.stringify({components:L.length,partitions:R.length,weightedComponentRows:L.filter(x=>x.A.length!==x.c).length,weightedPartitions:R.filter(x=>x.M.some(y=>y.A.length!==y.c)).length}));
for(let F=0;F<=2;++F){
 let report=run(R,F);
 console.log(JSON.stringify(report));
 if(Object.values(report.H).some(a=>a[9]))throw Error("nonempty profile set");
}
