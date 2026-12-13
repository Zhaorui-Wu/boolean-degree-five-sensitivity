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
 let k=[0,0,0,1,2,4,5,6][j],L=j===7?largeCC(7,10).L:CC(j),t=[],p={};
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
const P6=[[6],[3,3]],P7=[[7],[6,1],[5,2],[4,3],[5,1,1],[4,2,1],[3,3,1],[3,2,2]];
function Xset(t,P){
 let n=sum(P),H=new Map();
 function gen(i,A,e){
   if(i===P.length){
      let need=n===7&&e===5?14:n===7?10:9;
      if(pc(union(A))<need)return;
      let key=canon(A);if(!H.has(key))H.set(key,{A,e});return;
   }
   let tail=P.slice(i+1),maxE=sum(tail.map(j=>j===1?0:j===2?1:j));
   for(let a of t[P[i]]){
      let cap=e+a.e+maxE;if(cap<(n===6||P.length===1?6:5))continue;
      let need=(n===7&&cap===5?14:n===7?10:9)-sum(tail.map(j=>j+4));
      if(!i){if(pc(union(a.x))>=need)gen(i+1,a.x,e+a.e)}
      else place(A,a.x,need,B=>gen(i+1,B,e+a.e));
   }
 }
 gen(0,[],0);
 return [...H.values()];
}
function markW(X,cb,H){
 let {A:B,e}=X,n=B.length,k=9-n,U=union(B),mult=V.map(x=>B.reduce((z,a)=>z+!!(x&a),0)),allow=16383,required=[];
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
 append(B,W=>{
    if(!sub(W,allow)||B.some(x=>sub(W,x)))return;
    if(e===5&&F(W).filter(t=>B.some(x=>sub(t,x))).length<2)return;
    let L=0,z=0,o=0,w=0;
    for(let i=0;i<14;i++){
       let d=mult[i];
       if(W>>i&1){if(k===2&&!d)w++;continue;}
       L+=Math.max(4-d,0);if(!d)z++;if(d===1)o++;
    }
    if(z>1||o+z>k+2||L+w>k+12)return;
    let sb=z||o>k+1;if(sb&&L+w>k+7)return;
    H.w++;
    cb({B,e,W,k,n,U,mult,allow,required,z,o,L,w,sb});
 },4);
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
function markedAssign(o,H,cb){
 let {B,e,W,k,n,U,mult,allow,required,z:o0,o:o1,L,w,sb}=o;
 append(B.concat(W),tips=>{
    if(tips&W||required.some(u=>!(tips&u)))return;
    let m=0,p=0,l=0,y=0;
    for(let i=0;i<14;i++)if(!(W>>i&1)){
       let d=mult[i]+(tips>>i&1);if(!d)return;
       if(d===1){if(m++)return;}if(d===2)p++;
       l+=Math.max(4-d,0);
    }
    if(l+w>11||m&&l+w>6)return;
    H.tips++;
    for(let a of bits(tips)){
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
 },k+1)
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
      if(!d.length||d.length===1&&pc(d[0]&T)===1&&d[0]!==N[9])return 3;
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
 let {N,W,k,hits:D,kind}=e,A=N[9],X=N.slice(0,9-k);
 let C=components(X).map(cyc).filter(x=>x);
 let need=k===3||f0(X,W)<2?6:5,skips=e.e-need;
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
   let M=N.concat(pos),w=M.map((y,i)=>i<9?-1:i===9?-2:2);
   if(!knownValid(M,w,N,D,kind,H,B)){errs.push(7);continue;}
   return 0;
 }
 if(!errs.length)throw Error("no core choice");return Math.max(...errs)
}

function verifyH9mark(start=0,end=10){
 let t=[null],tab=[],rows=[];
 for(let j=1;j<=7;j++){
    let z=table(j);
    t.push(z.t);
    tab.push({j,classes:z.n,p:z.p,used:z.t.length});
 }
 for(let [h,P] of P6.concat(P7).entries()){
    if(h<start||h>=end)continue;
    let sets=Xset(t,P),H={P,n:sets.length,types:hist(sets.map(({A,e})=>[pc(union(A)),e])),w:0,tips:0,ten:0,domain:0,nodes:0,leaves:0,kinds:{},last:{}};
    for(let X of sets)markW(X,o=>markedAssign(o,H,r=>{
        H.kinds[r.kind]=(H.kinds[r.kind]||0)+1;
        let key=testMark2(r);if(key===0)throw Error("survivor "+JSON.stringify(r));
        H.last[key]=(H.last[key]||0)+1;
    }),H);
    rows.push(H)
 }
 return {tab,rows};
}
if(typeof process!=="undefined")console.log(JSON.stringify(verifyH9mark()));
