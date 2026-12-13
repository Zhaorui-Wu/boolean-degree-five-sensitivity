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
function next(P,lower=0) {
  const B=new Map();
  for(const A of P) {
    let W=union(A),X=W|(W+1);
    for(let S of A)for(let a of bits(S))for(let b of bits(X^S)) {
      let U=a^b^S;if(A.includes(U)||pc(W|U)<lower)continue;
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
function table(j){
 if(j<3)return {n:1,p:{},t:[{x:j===1?[31]:[31,62],e:j-1}]};
 let k=[0,0,0,1,1,2,4,6][j],L=j===7?largeCC(7,9).L:CC(j),t=[],p={};
 for(let x of L){
    if(stats(x).cap<k)continue;
    let best=0;
    exact(x,k,a=>{
       best=Math.max(best,a.e);
       let key=a.e,r=p[key]??={n:0,m:99};r.n++;r.m=Math.min(r.m,sum(a.maxV));
    },true);
    if(best)t.push({x,e:best});
 }
 return {n:L.length,p,t};
}
function place(A,B,need,cb){
 let orig=union(A),X=new Map(),Z=new Map();
 for(let x of V){
   let k=sum(A.map((y,i)=>x&y?1<<i:0));if(!X.has(k))X.set(k,[]);X.get(k).push(x);
 }
 for(let x of bits(union(B))){let k=sum(B.map((y,i)=>x&y?1<<i:0));Z.set(k,(Z.get(k)||0)+1);}
 let colors=[...X.values()],parts=[...Z].sort((a,b)=>b[1]-a[1]),D=B.map(()=>0);
 function assign(g,busy){
   if(g===parts.length){
      if(pc(orig|busy)<need||A.some(x=>D.some(y=>pc(x&y)>=4)))return;
      cb(A.concat(D));return;
   }
   let [k,n]=parts[g];
   function go(i,m,z){
      if(!z){
         for(let h=0;h<D.length;h++)if(k>>h&1)D[h]|=m;
         assign(g+1,busy|m);
         for(let h=0;h<D.length;h++)if(k>>h&1)D[h]^=m;
         return;
      }
      if(i===colors.length)return;
      go(i+1,m,z);
      for(let x of colors[i])if(!(x&busy)){if(--z<0)break;m|=x;go(i+1,m,z);}
   }
   go(0,0,n);
 }
 assign(0,0);
}

function parts(n,d=n,r=n===8?5:6){
 if(n===0)return r<=0?[[]]:[];
 let p=[];
 for(let i=Math.min(d,n);i>0;i--)for(let x of parts(n-i,i,r-(i===1?0:i===2?1:i)))p.push([i,...x]);
 return p;
}
const P=parts(6).concat(parts(7),parts(8).slice(1));
const over=X=>sum(bits(union(X)).map(v=>Math.max(0,X.filter(y=>y&v).length-4)));
function may(B,e,n=B.length){
  let U=pc(union(B)),k=10-n;
  if(U<(e===5?14:k===2?11:10)||over(B)>(k===2?5:9))return false;
  let w0=k===2?14-U:0,inc=5*n,L=0,M=0,Q=0;
  for(let v of V){let d=0;for(let y of B)if(v&y)d++;if(!d)continue;if(d===1)L++;if(d===2)M++;if(d===3)Q++;}
  if(k===2&&w0&&L+M+Q>U-10+6-w0)return false;
  if(e===5&&L>3)return false;
  if(L>U-9||L+M>U-9+k||L+M+Q>U-9+k+5-w0)return false;
  return true;
}
function Xset(t,P,st=0,ed=Infinity){
 let n=sum(P),H=new Map(),total=0,fold=P.map(()=>new Set());
 function gen(i,A,e){
   if(i===P.length){
      total++;
      if(!may(A,e))return;
      let key=canon(A);if(!H.has(key))H.set(key,{A,e});return;
   }
   if(i>=2){let k=canon(A);if(fold[i].has(k))return;fold[i].add(k)}
   let tail=P.slice(i+1),maxE=sum(tail.map(j=>j===1?0:j===2?1:j));
   for(let a of i?t[P[i]]:t[P[i]].slice(st,ed)){
      let cap=e+a.e+maxE;if(cap<(n<8?6:5))continue;
      let need=(cap===5?14:10)-sum(tail.map(j=>j+4));
      if(cap===5&&tail.length===1&&tail[0]===1)need=12;
      if(!i){if(pc(union(a.x))>=need)gen(i+1,a.x,e+a.e)}
      else place(A,a.x,need,B=>gen(i+1,B,e+a.e));
   }
 }
 gen(0,[],0);
 return {L:[...H.values()],total};
}

function pick(B,must,all,n,cb){
 if(must&~all)return;
 let left=n-pc(must);if(left<0)return;
 let rest=all^must;
 if(!left){cb(must);return;}
 if(left>pc(rest))return;
 let prev=[],bag={};
 for(let r=rest;r;r&=r-1){
    let v=r&-r,k=0;
    for(let i=0;i<B.length;i++)if(v&B[i])k|=1<<i;
    if(bag[k])prev[31-Math.clz32(v)]=bag[k];bag[k]=v;
 }
 function go(M,R,K,m){
   for(;m>=K;m--){
      let v=R&-R;R^=v;
      if(prev[31-Math.clz32(v)]&~M)continue;
      if(K===1)cb(M|v);else go(M|v,R,K-1,m-1);
   }
 }
 go(must,rest,left,pc(rest));
}

function tryMarks(B,U,e,allow,cb){
 if(e!==5){pick(B,16383^U,allow,4,cb);return;}
 // First component in high cases with E=5: cycle whenever four rows in 4+2+1+1,
 // guaranteed C3 at 3+2+2+1; otherwise no first component assumption.
 let A=allow;
 let c=cyc(B.slice(0,4));
 if(c)c=4;
 else if(cyc(B.slice(0,3)))c=3;
 if(c){
    let T=B.slice(0,c).reduce((v,x)=>v&x);
    if(!B.slice(c).some(y=>B.slice(0,c).some(x=>pc(y&x)>=4)))A&=~T;
 }
 let L=0,M=0,Q=0;
 for(let v of V){
   let d=0;for(let x of B)if(v&x)d++;
   if(d===1)L|=v;if(d===2)M|=v;if(d===3)Q|=v;
 }
 let Z=L|M|Q,seen=new Set();
 for(let i=1;i<B.length;i++){
    let I=B[i]&A;
    if(pc(I)<3)continue;
    for(let j=0;j<i;j++){
       let J=B[j]&A,T=J&I;
       if(pc(T)<2||pc(J)<3)continue;
       for(let a=I^T;a;a&=a-1)for(let b=J^T;b;b&=b-1){
          let d=(a&-a)|(b&-b);
          for(let x=T;x;x&=x-1)for(let y=x&(x-1);y;y&=y-1){
             let W=d|(x&-x)|(y&-y);
             if(pc(L&~W)>1||pc((L|M)&~W)>3||pc(Z&~W)>8||seen.has(W))continue;
             seen.add(W); cb(W);
          }
       }
    }
 }
}
function markW(X,cb,H){
 let {A:B,e}=X,n=B.length,k=10-n,U=union(B),mult=V.map(x=>B.reduce((z,a)=>z+!!(x&a),0)),allow=16383,required=[];
 for(let i=1;i<n;i++)for(let j=0;j<i;j++)if(!(B[i]&B[j])){
   let Q=B[i]|B[j],net=0;
   for(let h=0;h<n;h++)if(sub(B[h],Q)){
      let v=B.indexOf(Q^B[h]);
      if(v<0)net+=2;
      else if(v<h)net--;
   }
   if(net<0){allow&=Q;required.push(Q);}
 }
 if(pc(allow)<4)return;
 tryMarks(B,U,e,allow,W=>{
    if(!sub(W,allow)||B.some(x=>sub(W,x)))return;
    if(e===5&&F(W).filter(t=>B.some(x=>sub(t,x))).length<2)return;

    let L=0,O=0,M=0,Q=0,w=0;
    for(let i=0;i<14;i++){
       let d=mult[i];
       if(W>>i&1){if(k===2&&!d)w++;continue;}
       if(!d)return;
       if(d===1)O|=1<<i;if(d===2)M|=1<<i;if(d===3)Q|=1<<i;
       L+=Math.max(4-d,0);
    }
    if(pc(O)>1||pc(O|M)>k+1||L+w>k+7)return;
    let volume=w+pc(O)+Math.max(0,pc(O|M)-1)+Math.max(0,pc(O|M|Q)-k-1);
    if(volume>5||w&&(volume>3||L+w>k+5)&&pc(O|M|Q)>k+1)return;
    H.w++;
    cb({B,e,W,k,n,U,mult,allow,required,O,M,Q,w});
 });
}
const pop=pc;function catalog(kind){
 let types=[...kind],ns=types.length,slot=types.map(t=>({S:1,s:1,B:3,b:3,P:5,p:5})[t]);
 const ms=t=>sum(types.map((x,i)=>x===t?1<<i:0));
 const B=ms('B'),b=ms('b'),Q=ms('P'),q=ms('p'),S=ms('S'),s=ms('s');
 let table=[];
 for(let k=0;k<7;k++){
   let C=[];
   for(let m=0;m<1<<ns;m++){
      let nB=pc(m&B),nQ=pc(m&Q),nS=pc(m&S),w=pc(m)+2*pc(m&(s|q|b));
      if(pc(m&(S|s))>1)continue;
      if(k===0)continue;
      if(k===1&&!(nS&&nB))continue;
      if(k===2&&w!==2)continue;
      if(k===3&&!(nB||nQ))continue;
      if(k===4&&!w)continue;
      if(k===5&&(!w||w===1&&nS))continue;
      C.push(m);
   }
   table.push(C);
 }
 const masks=Array.from({length:1<<ns},(_,i)=>i);
 const limits=masks.slice(1).map(m=>({
     m, cap:sum(slot.map((x,i)=>m>>i&1?x:0)), 
     low:table.map(C=>C.length?Math.min(...C.map(x=>pc(m&x))):99),
     high:table.map(C=>C.length?Math.max(...C.map(x=>pc(m&x))):-99)
 }));
 return {types,kind,slot,ns,B,b,Q,q,S,s,table,limits}
}
const catalogs='S B P'.split(' ').map(catalog);
function domain(u,g){
 let L=g.map(i=>u.table[i]);if(L.some(A=>!A.length))return null;
 for(let {m,cap,low,high} of u.limits){
   let a=0,b=0;for(let i of g){a+=low[i];b+=high[i];}
   if(a>cap||b<cap)return null;
 }
 return {...u,L};
}

const seenG=new Map();
function feasible(g){
 let k=0;for(let i of g)k+=1<<(4*i);
 if(!seenG.has(k))seenG.set(k,catalogs.filter(u=>domain(u,g)));
 return seenG.get(k);
}
function assign(o,u,cb){
 let {N}=o,{ns,slot,L,Q,q,B,b,types}=u;
 let x=[];for(let i=0;i<14;i++){let v=1<<i,d=0;for(let j=0;j<N.length;j++)if(N[j]&v)d|=1<<j;x.push({v,i,D:d,opts:L[i]})}
 x.sort((a,b)=>a.opts.length-b.opts.length||a.D-b.D||a.v-b.v);
 let states=1<<ns,all=(1<<states)-1,R=Array(states).fill(0).map((_,j)=>j),bit=Array(ns).fill(0).map((_,j)=>1<<j);
 let C=bit.map(n=>sum(R.map(x=>x&n?1<<x:0))),agreement=R.map(m=>sum(R.map(h=>!(m&h&(b|B))&&pop(m&h&(q|Q))===1?0:1<<h)));
 let nonadj=x.map((s,i)=>x.map((t,j)=>j>i&&!(s.D&t.D)?j:-1).filter(j=>j>=0));
 
 let row=slot.slice(),hits=Array(ns).fill(0),runs=0,leaves=0;
 let M=x.map(v=>sum(v.opts.map(h=>1<<h)));
 function go(k,D,last,ties){
   runs++;
   if(k===14){
      let X=N.concat(hits);
      if(new Set(X).size!==X.length)return;
      if(hits.some((h,j)=>pop(h)!==slot[j]))throw Error('capacity');
      leaves++;cb(hits);return;
   }
   let force=all;
   for(let j=0;j<ns;j++){
      let lo=0,hi=0;
      for(let l=k;l<14;l++){
        if(D[l]&C[j])hi++;
        if(!(D[l]&~C[j]))lo++;
      }
      if(row[j]<lo||row[j]>hi)return;
      if(row[j]===hi&&(D[k]&C[j]))force&=C[j];
      if(row[j]===lo&&(D[k]&~C[j]))force&=~C[j];
   }
   let node=x[k],min=k&&x[k-1].D===node.D?last:0;
   branch:for(let v=D[k]&force&~((1<<min)-1);v;v&=v-1){
      let m=31-Math.clz32(v&-v);if(ties&~m&(m>>1))continue;
      
      let E=D.slice();
      for(let j of nonadj[k])if(!(E[j]&=agreement[m]))continue branch;
      for(let j=0;j<ns;j++)if(m>>j&1){row[j]--;hits[j]|=node.v;}
      go(k+1,E,m,ties&~(m^(m>>1)));
      for(let j=0;j<ns;j++)if(m>>j&1){row[j]++;hits[j]^=node.v;}
   }
 }
 go(0,M,0,sum(types.map((t,i)=>t===types[i+1]?1<<i:0)));
 return {runs,leaves}
}





function gtype(N,v){
 let R=N.filter(x=>x&v),d=R.length,A=N.at(-1);
 if(d<2)return d;
 let marked=R[d-1]===A;
 if(d===2)return marked?5:2;
 if(d!==3)return 6;
 let [a,b,c]=R;
 if(!marked||pc(a&b)===4||pc(a&~(b|c))>=3||pc(b&~(a|c))>=3||pc(c&~(a|b))>=3||pc(a&b&c)===3&&pc(a|b|c)===6)return 4;
 return 6;
}
function ten9(N,ban=[],max=2){
 for(let i=1;i<N.length;i++)for(let j=0;j<i;j++)if(!(N[i]&N[j])){
   let Q=N[i]|N[j],upper=0;
   for(let h=0;h<N.length;h++)if(sub(N[h],Q)){
       let C=Q^N[h],v=N.indexOf(C),m=h===N.length-1?2:1;
       if(v<0){if(!ban.some(q=>sub(q,C)))upper+=m*max;}
       else if(v<h)upper-=m;
   }
   if(upper<0)return false;
 }
 return true;
}

function markedAssign({B,e,W,k,n,U,mult,allow,required,O,M,Q,w},H,cb){
 pick(B.concat(W),O|M,16383^W,k+1,tips=>{
    if(tips&W||!sub(O|M,tips)||required.some(u=>!(tips&u)))return;
    if(w&&w+pc(O)+Math.max(0,pc(O|M)-1)+pc(Q&~tips)>3&&(Q&~tips))return;
    H.tips++;
    for(let a of bits(tips)){
       if(O&&O!==a)continue;
       let N=B.concat(bits(tips^a).map(x=>x|W),a|W);
       if(!ten9(N,k===2?[W]:[]))continue;
       H.ten++;
       let g=V.map(x=>gtype(N,x)); 
       for(let d of feasible(g)){
          H.domain++;
          let u={...d,L:g.map(i=>d.table[i])};
          let node=assign({N},u,hits=>cb({N,W,k,e,kind:d.kind,hits:hits.slice()}));
          H.nodes+=node.runs;H.leaves+=node.leaves;
       }
    }
 })
}
const mult=(q,X)=>X.reduce((s,x)=>s+(+sub(q,x)),0);
function knownValid(M,w,N,D,kind,H,bad){
 const blocked=z=>bad.some(q=>sub(q,z));
 for(let i=0;i<M.length;i++)for(let j=0;j<i;j++)if(!(M[i]&M[j])&&w[i]*w[j]>0){
    let Q=M[i]|M[j],upper=0,hits=[];
    for(let h=0;h<M.length;h++)if(sub(M[h],Q)){
      let C=Q^M[h],k=M.indexOf(C);
      if(k<0){if(h<N.length&&!blocked(C)){upper-=w[h];hits.push([C,-w[h]])}}
      else if(k<h)upper-=w[h]*w[k];
    }
    if(upper<0)return false;
    for(let [x,pay] of hits)if(upper<pay&&!M.includes(x)){M.push(x);w.push(1);}
 }
 for(let x of M)for(let q of F(x)){
    let known=sum(M.map((n,i)=>sub(q,n)?w[i]:0)),v=Math.ceil(known/2);
    if(v>2-H.filter(t=>sub(t,q)).length)return false;
 }
 for(let x of M)for(let t of tri(x)){
   let value=0,odd=0;
   for(let i=0;i<M.length;i++)if(sub(t,M[i])){value+=w[i];if(w[i]&1)odd^=M[i]^t;}
   const k=pc(odd), min=value+k/2+(k===2&&M.includes(t|odd)?1:0),b=D.includes(t)?kind==='b'?3:2:1;
   if(min>(H.includes(t)?0:4)+b)return false;
 }
 return true;
}

const tri=x=>F(x).flatMap(q=>F(q)).filter((x,i,A)=>A.indexOf(x)===i);


function components(X){
 let todo=X.slice(),G=[];
 while(todo.length){
    let c=[todo.pop()];
    for(let i=0;i<c.length;i++)for(let j=todo.length-1;j>=0;j--)if(pc(c[i]&todo[j])===4)c.push(...todo.splice(j,1));
    G.push(c);
 }
 return G;
}
function f0(X,W){return F(W).filter(t=>mult(t,X)).length}
function cyc(g){
 let T=g.reduce((m,x)=>m&x),P=union(g)^T;
 if(pc(T)!==3||pc(P)!==g.length||bits(P).some(x=>mult(x,g)!==2))return null;
 return {T,P,g};
}
function cycleCheck(c,e,H,B){
 let {N,W,hits:D,kind}=e,{T,P,g}=c;
 if(sub(T,W))return 1;
 for(let p of bits(P)){
    if(pc((T|p)&W)>=3)return 1;
    B.push(T|p);H.push(...F(T).map(t=>t|p));
 }
 let ex=N.filter(x=>!g.includes(x)).concat(...D).filter(q=>pc(q)>1),m=g.length;
 if(m===3){
    if(!ex.some(x=>x!==T&&pc(x&T)>=2))return 2;
    for(let v of bits(T)){
      let d=ex.filter(x=>x&v);
      if(!d.length||d.length===1&&pc(d[0]&T)===1&&d[0]!==N[10])return 3;
    }
 }else{
    if(!F(T).every(p=>ex.some(x=>sub(p,x))))return 4;
    let need=2*m-7-(D.includes(T)?1:0);
    for(let y of bits(16383^(T|P))){
       if(D.some(d=>sub(T|y,d))||F(T).every(p=>ex.some(x=>(x&(T|y))===(p|y))))need--;
    }
    if(need>0)return 5;
 }
 return 0;
}
function testMark2(e){
 let {N,W,k,hits:D,kind}=e,A=N[10],X=N.slice(0,10-k);
 let C=components(X).map(cyc).filter(x=>x);
 let need=k>=3||f0(X,W)<2?6:5,skips=e.e-need;
 let errs=[];
 for(let m=0;m<1<<C.length;m++){
   if(pc(m)>skips)continue;
   let H=F(W),B=k===2?[W]:[],err=0;
   for(let i=0;i<C.length;i++)if(!(m>>i&1)){
      err=cycleCheck(C[i],e,H,B);if(err)break;
   }
   if(err){errs.push(err);continue;}
   H=[...new Set(H)];let pos=D.filter(x=>pc(x)===5);
   if(pos.some(t=>B.some(q=>sub(q,t)))){errs.push(6);continue;}
   let M=N.concat(pos),w=M.map((y,i)=>i<10?-1:i===10?-2:2);
   if(!knownValid(M,w,N,D,kind,H,B)){errs.push(7);continue;}
   return 0;
 }
 if(!errs.length)throw Error("no core choice");return Math.max(...errs)
}


function local({N,hits:[D],kind}){
 let A=N[10];
 for(let v of bits(A)){
    let q=N.filter(t=>t&v);if(q.length!==2)continue;
    let I=q[0],z=pc(I&A);
    if(kind==='P'&&(z!==1||pc(D&A)!==3))return 8;
    if(kind==='B'&&z===1)return 9;
    if(kind==='B'&&z===3&&(D===(A&I)||(D&(A|I))===v))return 10;
    if(kind==='B'&&z===4&&(D&(A|I))===v)return 11;
    if(kind==='B'&&z===2&&pc(D&(A^I))===0)return 12;
 }
 return 0;
}
function checkSets(P,{L,total}){
 let H={P,n:L.length,total,types:hist(L.map(({A,e})=>[pc(union(A)),e])),w:0,tips:0,ten:0,domain:0,nodes:0,leaves:0,kinds:{},last:{},R:[]};
 for(let X of L)markW(X,o=>markedAssign(o,H,r=>{
    H.kinds[r.kind]=(H.kinds[r.kind]||0)+1;
    let key=local(r)||testMark2(r)||late(r)||remC(r);if(key===0&&H.R.length<50)H.R.push(r);
    H.last[key]=(H.last[key]||0)+1;
 }),H);
 return H;
}
function verifyMark(start=0,end=P.length){
 let t=[null],tab=[],rows=[],needed=[...new Set(P.slice(start,end).flat())];
 for(let j=1;j<=7;j++){
    if(!needed.includes(j))continue;
    let z=table(j);
    t[j]=z.t;
    tab.push({j,classes:z.n,p:z.p,used:z.t.length});
 }
 for(let h=start;h<Math.min(P.length,end);h++)rows.push(checkSets(P[h],Xset(t,P[h])));
 return {tab,rows};
}

function late(r){
 const {N,e,W,k,kind,hits:D}=r,X=N.slice(0,10-k),C=components(X),need=f0(X,W)<2?6:5;
 if(e>need)return 0;
 let M=V.map(v=>need===5&&W&v?3:0),bad=k===2?[W]:[],H=F(W);
 for(let Y of C){
   if(Y.length===1)continue;
   let d=0,L=[],H0=[],Z=[];
   exact(Y,Math.max(1,Y.length-(X.length-e)),z=>{
     if(z.e<d)return;
     if(z.e>d){d=z.e;L=z.maxV;H0=z.P;Z=z.B;}
     else{
       L=L.map((q,i)=>Math.min(q,z.maxV[i]));
       H0=H0.filter(q=>z.P.includes(q));
       Z=Z.filter(q=>z.B.includes(q));
     }
   },true);
   if(!d)throw Error("missing");
   for(let i=0;i<M.length;i++)M[i]+=L[i];
   if(M.some((a,i)=>a>4+ +(D[0]===V[i])))return 13;
   H.push(...H0);
   for(let q of Z)if(mult(q,N)===2&&!sub(q,N[10]))bad.push(q);
 }
 H=[...new Set(H)];
 if(N.some((x,i)=>H.filter(t=>sub(t,x)).length>(i===10?8:7)))return 14;
 let P=N.concat(kind==="P"?D:[]),w=P.map((x,i)=>i<10?-1:i===10?-2:2);
 if(kind==="P"&&bad.some(q=>sub(q,D[0])))return 15;
 if(!knownValid(P,w,N,D,kind,H,bad))return 16;
 return 0;
}

function verifyMark8(a=0,b=24113){
 let {L,H}=largeCC(8,11),p=0,q=0,r=0,M=[],z={};
 for(let i=a;i<Math.min(b,L.length);i++){
   let X=L[i];
   if(!may(X,6))continue;p++;
   if(stats(X).cap<6)continue;q++;
   let e=0;exact(X,6,u=>{e=Math.max(e,u.e);z[u.e]=(z[u.e]||0)+1;},true);
   if(e)M.push({A:X,e});
 }
 return {H,p,q,z,row:checkSets([8],{L:M,total:L.length})};
}

function single(h,st=0,ed=10000){
 let t=[];
 for(let j of new Set(P[h]))t[j]=table(j).t;
 return {l:t[P[h][0]].length,st,ed,row:checkSets(P[h],Xset(t,P[h],st,ed))};
}
function partial4(c,r){
 const {T,P,g}=c,{N,D}=r,A=N[10],extra=N.filter(y=>!g.includes(y)).concat(D).filter(x=>pc(x)>1&&x&T);
 if(extra.some(q=>pc(q&T)>=2))return true;
 for(let x of bits(P)){
    let W=16383^(T|P);
    for(let i of bits(T))W&=union(extra.filter(q=>sub(i|x,q)));
    if(pc(W)>=2)return true;
 }
 return false;
}

function remC(e){
 let {N,W,k,hits:D}=e,X=N.slice(0,10-k),R=components(X),C=R.map(cyc).filter(x=>x),need=f0(X,W)<2?6:5;
 let m=e.e;
 for(let c of C){
   if(cycleCheck(c,e,[],[])||cleanCube(c,N,D)){
      m--;
      if(c.g.length===4&&!partial4(c,{N,D}))m--;
   }
 }
 return m<need?17:0;
}
function cleanCube(c,N,D) {
 let {g,T,P}=c,m=g.length;
 let E=N.filter(y=>!g.includes(y)).concat(D).filter(q=>pc(q&T)>=2);
 if(m!==3||E.length===0||E.some(q=>pc(q&T)!==2))return 0;
 let p=E[0]&T;
 if(!E.every(q=>(q&T)===p))return 0;
 if(E.length===1&&N.slice(0,10).includes(E[0]))return 16;
 if(E.every(x=>pc(x)===3)&&(E.length!==2||E.some(q=>q&P)))return 17;
 return 0;
}
function motions(A){
  const n=A.length,cols=new Map(),R=A.map(x=>A.map(y=>pc(x&y)));
  for(let v of V){
     let k=0;for(let i=0;i<n;i++)if(v&A[i])k|=1<<i;
     cols.set(k,(cols.get(k)||0)|v);
  }
  const keys=[...cols.keys()],bag=keys.map(k=>cols.get(k)),cnt=bag.map(pc),idx=new Map(keys.map((k,i)=>[k,i]));
  const sig=A.map((_,i)=>sort(R[i].slice()).join('')+'-'+sort(keys.flatMap((x,j)=>x>>i&1?[pc(x)*16+cnt[j]]:[])).join(','));
  let P=[],out=[],Q=new Set();
  function rec(i,used){
    if(i===n){
       let w=[];
       for(let j=0;j<keys.length;j++){
           let r=0;for(let k=0;k<n;k++)if(keys[j]>>k&1)r|=1<<P[k];
           let b=idx.get(r);if(b===undefined||cnt[b]!==cnt[j])return;
           w.push(b);
       }
       if(w.some((b,j)=>b!==j)&&!Q.has(w+'')){out.push(w);Q.add(w+'')}
       return;
    }
    tryJ:for(let j=0;j<n;j++)if(!(used>>j&1)&&sig[i]===sig[j]){
       for(let k=0;k<i;k++)if(R[i][k]!==R[j][P[k]])continue tryJ;
       P[i]=j;rec(i+1,used|1<<j);
    }
  }
  rec(0,0);
  return {bag,out};
}
function attach(A,X,a,cb,need=13){
 let {bag,out}=a, n=X.length,t=X.reduce((a,b)=>a&b),c=cyc(X),split=n===2||n===3&&c||n===3&&pc(t)===4;
 let B=split?[t,union(X)^t]:X;
 place(A,B,need,Y=>{
   let W=Y.slice(A.length);
   if(out.length){
      let seq=[];
      for(let x of W)for(let b of bag)seq.push(pc(b&x));
      test:for(let p of out){
        for(let i=0;i<seq.length;i++){
           let k=i%p.length,j=i-k+p[k];if(seq[i]>seq[j])continue test;
           if(seq[i]<seq[j])return;
        }
      }
   }
   if(split){
      let [T,R]=W;
      W=bits(R).map(v=>T|(c?R^v:v));
      if(W.some(x=>A.some(y=>pc(x&y)>=4)))return;
      Y=A.concat(W);
   }
   cb(Y)
 });
}

function attach1(A,a,cb){
 const {bag,out}=a;
 pick(A,16383^union(A),16383,5,U=>{
   if(A.some(y=>pc(y&U)>3))return;
   if(out.length){
      let seq=bag.map(b=>pc(b&U));test:for(let p of out)for(let i=0;i<p.length;i++){
         if(seq[i]>seq[p[i]])continue test;
         if(seq[i]<seq[p[i]])return;
      }
   }
   cb(A.concat(U))
 });
}

function prefix(h,st=0,ed=Infinity){
 let p=P[h],t=[];
 for(let j of new Set(p))t[j]=table(j).t;
 let L=[{A:[],e:0}],tab=[];
 for(let j=0;j<p.length-1;j++){
    let last=j===p.length-2,W=[],cap=p.slice(j+1),seen=new Set(),raw=0;
    for(let {A,e} of L){
       let a=motions(A);
       for(let {x:X,e:d} of t[p[j]]){
           let r=e+d+sum(cap.map(k=>k<3?k-1:k));
           if(r<5)continue;
           let need=(r===5?14:11)-sum(cap.map(k=>k+4));
           if(r===5&&last&&p.at(-1)===1)need=12;
           function use(Y){
             if(pc(union(Y))<need||over(Y)>5)return;
             raw++;
             let key=canon(Y);if(seen.has(key))return;seen.add(key);
             W.push({A:Y,e:e+d});
           }
           if(A.length)attach(A,X,a,use,need);else use(X);
       }
    }
    L=W;tab.push([raw,W.length]);
 }
 return {L,tab,t};
}
function verifyHigh(h,st=0,ed=Infinity){
 let p=P[h],{L,tab,t}=prefix(h);ed=Math.min(ed,L.length);if(!ed)return {h,tab};
 let row=checkSets(p,{L:[],total:0});
 for(let i=st;i<ed;i++){
   let {A,e}=L[i],a=motions(A);
   for(let {x:X,e:d} of t[p.at(-1)]){
      if(e+d<5)continue;
      let need=e+d===5?14:11;
      function use(B){
         row.total++;
         if(!may(B,e+d))return;
         let z=checkSets(p,{L:[{A:B,e:e+d}],total:1});
         row.n++;
         for(let v of ['w','tips','ten','domain','nodes','leaves'])row[v]+=z[v];
         for(let v of ['types','kinds','last'])for(let u in z[v])row[v][u]=(row[v][u]||0)+z[v][u];
         if(row.R.length<100)row.R.push(...z.R);
      }
      if(need===14&&p.at(-1)===1)attach1(A,a,use);else attach(A,X,a,use,need);
   }
 }
 return {h,tab,st,ed,row};
}
