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
const catalogs='SS SB SP BB BP PP'.split(' ').map(catalog);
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

const over=X=>sum(bits(union(X)).map(v=>Math.max(0,X.filter(y=>y&v).length-4)));
function early(X){
  let Z=0,L=0,H=0,M=0,Q=0;
  for(let v of V){
     let d=0,a=0,b=0;
     for(let y of X)if(v&y){d++;a=b;b=y;}
     if(!d)Z|=v;
     if(d===1)L|=v;
     if(d===2){if(pc(a&b)===4)H|=v;else M|=v}
     if(d===3)Q|=v;
  }
  let z=pc(Z),l=pc(L),h=pc(H),m=pc(M),q=pc(Q);
  let sb=z<=1&&z+l<=3&&h+l+z<=3&&h+m+l+z<=6&&2*h+m+q+2*l+2*z<=9;
  let ns=!z&&l<=5&&2*l+2*h+2*m+q-5-Math.min(5-l,m)<=10;
  if(!ns&&!sb)return;
  let allow=16383;
  for(let i=1;i<X.length;i++)for(let j=0;j<i;j++)if(!(X[i]&X[j])){
    let U=X[i]|X[j],b=0;
    for(let a=0;a<X.length;a++)if(sub(X[a],U)){
       let y=X.indexOf(U^X[a]);if(y<0)b+=2;else if(y<a)b--;
    }
    if(b<0)allow&=U;
  }
  if(pc(allow)<5||!sub(Z,allow)||pc(L&~allow)>+sb)return;
  return {Z,L,H,M,Q,z,l,h,m,q,ns,sb,allow};
}
function subset(X,opts,cb){
  let {Z,L,H,M,Q,sb,ns,allow}=opts,require=Z|(sb?0:L);
  if(!sub(require,allow))return;
  let inc=new Map();
  for(let v of bits(allow^require)){
    let c=0;for(let i=0;i<X.length;i++)if(X[i]&v)c|=1<<i;
    if(!inc.has(c))inc.set(c,[]);
    inc.get(c).push(v);
  }
  let C=[...inc.values()];
  function go(j,m,k){
     if(!k){if(pc(L&~m)<=+sb&&!X.includes(m))cb(m);return}
     if(j===C.length)return;
     go(j+1,m,k);
     for(let v of C[j]){if(!k)break;go(j+1,m|=v,--k)}
  }
  go(0,require,5-pc(require));
}
function roles(X,h,cb){
  h.X++;
  let opts=early(X);if(!opts)return;
  h.early++;
  subset(X,opts,A=>{
    h.A++;
    let N=X.concat(A),g=V.map(v=>gtype(N,v)),types=feasible(g);
    if(!types.length)return;
    h.adm++;
    if(!ten9(N))return; h.d10++;
    for(let t of types){
       let u={...t,L:g.map(i=>t.table[i])};
       let k=assign({N},u,D=>{
          h.lf++;cb({N,kind:t.kind,D:D.slice()});
       });
       h.nodes+=k.runs;
    }
  })
}
function lgr(){return {X:0,early:0,A:0,adm:0,d10:0,lf:0,nodes:0}}

function high(j){
   let L=j===7?CC(7):largeCC(8,10).L,p=0,t=[],h=lgr(),raw=0;
   for(let x of L){
       let u=pc(union(x));
       if(stats(x).cap<j-1||over(x)>(j===8&&u===10?5:9))continue;
       raw++;
       let keep=false;
       exact(x,j-1,z=>{
           if(z.e!==j-1)return;
           p++;keep=true;
       },true);
       if(keep)t.push(x)
   }
   let B=j===7?[31,62]:[31];
   for(let x of t)place(x,B,13,y=>roles(y,h,r=>{throw Error("survivor "+JSON.stringify(r))}));
   return {j,classes:L.length,raw,p,t,h}
}
function verifyHigh(start=7,end=9){
   let out=[];for(let j=start;j<end;j++)out.push(high(j));return out;
}
if(typeof process!=="undefined")console.log(JSON.stringify(verifyHigh()));