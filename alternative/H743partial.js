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
function exact(A,target,cb) {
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




const pop=pc;
const V=bits(16383), sub=(x,y)=>(x&y)===x, tri=m=>Math.max(m,0)*Math.max(m+1,0)/2;
const cnt=(A,v)=>sum(A.map(x=>+!!(x&v)));
const cyc=(T,P)=>bits(P).map(x=>T|(P^x));
function append(A,cb,w=5){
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
 go(0,0,w)
}


const F=x=>bits(x).map(v=>x^v),join=A=>A.reduce((x,y)=>x|y,0),meet=A=>A.reduce((x,y)=>x&y);
const tripleList=(T,P)=>bits(P).flatMap(x=>F(T).map(t=>t|x));

function partial43(X,boards,cb){
 if(!boards.length)return;
 let a=0,b=0,c=0,d0=0;
 let lower=V.map((v,i)=>Math.min(...boards.map(z=>z.maxV[i]))),cx=V.map(v=>cnt(X,v));
 let badX=boards[0].B.filter(q=>boards.every(z=>z.B.includes(q))),px=boards[0].P.filter(t=>boards.every(z=>z.P.includes(t))),fX=badX.filter(q=>X.filter(x=>sub(q,x)).length===2);
 append(X,U=>{
  if(bits(U).some(v=>lower[31-Math.clz32(v)]>=3))return;
  append(X.concat(U),R=>{
    if(R&U)return;
    let Y=cyc(U,R),Z=X.concat(Y);
    if(X.some(x=>Y.some(y=>pop(x&y)>=4)))return;
    let faces=[...new Set([...px,...tripleList(U,R)])],bad=[...bits(R).map(x=>U|x),...badX],forbid=fX.concat(bits(R).map(x=>U|x));
    if(faces.includes(U)||Z.some(x=>faces.filter(t=>sub(t,x)).length>7))return;
    let ymax=V.map(v=>v&U?3:v&R?1:0),base=lower.map((n,i)=>n+ymax[i]);
    if(sum(base.map(x=>tri(x-3)))>4)return;
    a++;
    append(Z,A=>{
      if(bad.some(q=>sub(q,A)))return;
      if(faces.filter(t=>sub(t,A)).length>8)return;
      b++;
      let N=Z.concat(A),d=V.map(x=>cnt(N,x)),cmin=base.map((x,i)=>tri(x+(A>>i&1)-3)),single=sum(cmin);
      if(single>4)return;
      let deficit=sum(V.map((v,i)=>Math.max(0,3-d[i]-cmin[i])));
      if(deficit+5*single>20)return;
      d0++;
      let o={X,Y,N,d,T:0,P:0,U,R,A,faces,bad,forbid,single,cmin};
      if(!ten(o))return;
      c++;cb(o);
    })
  },3)
 },3)
 return [a,b,d0,c];
}
function ten(o,max=3){
 let {N}=o;for(let i=0;i<8;i++)for(let j=0;j<i;j++)if(!(N[i]&N[j])){
   let Q=N[i]|N[j],w=0;
   for(let h=0;h<8;h++)if(sub(N[h],Q)){
      let z=N.indexOf(Q^N[h]),m=h===7?2:1;
      if(z<0){
         let C=Q^N[h];
         if(!(o.forbid.some(q=>sub(q,C))))w+=m*max;
      }else if(h>z)w-=m;
   }
   if(w<0)return false;
 }
 return true;
}
const sizes=t=>({P:5,B:3,S:1})[t.toUpperCase()];
function kinds(){
 let L=[];
 for(let u of ['','s','b','p'])for(let i=0;i<=4-3*u.length;i++)for(let j=0;j<=4-3*u.length-i;j++)L.push('S'.repeat(i)+'B'.repeat(j)+'P'.repeat(4-3*u.length-i-j)+u);
 return L;
}


function prescan(o){
 let {N,U,d,cmin,A}=o,need=0,zeros=0,ones=0;
 for(let i=0;i<14;i++){
   let x=1<<i,v=d[i],hits=N.filter(y=>x&y),z=Math.max(cmin[i],3-v);
   if(U&x){
      if(v===3||v===4&&!hits.includes(A)&&hits.some(y=>pop(y&U)===1))z++;
   }else if(v===0)zeros++;
   else if(v===1&&!cmin[i])ones++;
   else if(v===2&&!hits.includes(A)&&pop(hits[0]&hits[1])===4)z=Math.max(z,2);
   else if(v===3&&hits.some(m=>pop(m&~hits.filter(r=>r!==m).reduce((a,b)=>a|b,0))>=3))z=Math.max(z,1);
   need+=z;
 }
 return {need,zeros,ones};
}
function masks(o,kind){
 let {N,T,P,U,R,A,core,d}=o,types=[...kind],ns=types.length;
 let slot=types.map(sizes);
 let ms=(t)=>sum(types.map((x,i)=>x===t?1<<i:0));
 const B=ms('B'),b=ms('b'),Q=ms('P'),q=ms('p'),S=ms('S'),s=ms('s');
 let rs=pop(S)+3*pop(s),rb=pop(B)+3*pop(b);
 if(rs<o.single||o.pre.need+4*rs+2*rb+(S&&B?0:o.pre.ones)>20)return null;
 if(o.pre.zeros&&!b&&!B&&rs<3)return null;
 let L=V.map((x,i)=>{
   let deg=d[i],hits=N.filter(y=>x&y),touch=+(!!(x&A))+ +(!!(x&(P|R))),hard=false;
   if(deg===3)hard=hits.some(m=>pop(m&~hits.filter(r=>r!==m).reduce((a,b)=>a|b,0))>=3);
   let opts=[];
   for(let h=0;h<1<<ns;h++){
      let nQ=pop(h&Q),nB=pop(h&B),wB=nB+3*pop(h&b),wS=pop(h&S)+3*pop(h&s),pay=wB+wS+nQ+3*pop(h&q);
      if(wS<o.cmin[i])continue;
      if(deg+pay<3||pop(h&(s|S))>1)continue;
      if(U&x){
         if((deg===3||deg===4&&!hits.includes(A)&&hits.some(y=>pop(y&U)===1))&&!(h&(B|b|Q|q)))continue;
      }else if(deg===0){
         if(h&q){
            if(pay<=4)continue;
         }else{
            if(nQ===1&&wB<=3||nQ===2&&wB<=2||nQ>=1&&nQ<=4&&!wB)continue;
         }
      }else if(deg===1){
         if(!(h&q)){
            if(nQ===1&&wB<=1||nQ===2&&!wB||pay===2&&!wS)continue;
         }
      }else if(deg===2){
         let mixed=hits.includes(A),inter=pop(hits[0]&hits[1]);
         if(pay===1&&(!mixed&&inter===4))continue;
      }else if(deg===3&&hard&&!pay)continue;
      opts.push(h)
   }
   return opts;
 });
 if(L.some(l=>!l.length))return null;
 const index=Array.from({length:1<<ns},(_,i)=>i),capacity=index.map(m=>sum(slot.map((x,i)=>m>>i&1?x:0)));
 while(true){
    let changed=false;
    for(let m=1;m<1<<ns;m++){
       let need=L.map(l=>Math.min(...l.map(h=>pop(h&m)))),r=sum(need),high=L.map(l=>Math.max(...l.map(h=>pop(h&m)))),v=sum(high);
       if(r>capacity[m]||v<capacity[m])return null;
       for(let i=0;i<L.length;i++){
         let s=capacity[m]-r+need[i],t=capacity[m]-v+high[i];
         let k=L[i].filter(h=>pop(h&m)<=s&&pop(h&m)>=t);
         if(!k.length)return null;
         if(k.length!==L[i].length){L[i]=k;changed=true}
       }
    }
    if(!changed)break;
 }
 return {B,b,Q,q,S,s,ns,slot,types,L};
}


function assign(o,u,cb){
 let {N}=o,{ns,slot,L,Q,q,B,b,types}=u;
 let x=V.map((v,i)=>({v,i,D:sum(N.map((e,j)=>e&v?1<<j:0)),opts:L[i]}));
 x.sort((a,b)=>a.opts.length-b.opts.length||a.D-b.D||a.v-b.v);
 let states=1<<ns,all=(1<<states)-1,R=Array(states).fill(0).map((_,j)=>j),bit=Array(ns).fill(0).map((_,j)=>1<<j);
 let C=bit.map(n=>sum(R.map(x=>x&n?1<<x:0))),agreement=R.map(m=>sum(R.map(h=>!(m&h&(b|B))&&pop(m&h&(q|Q))===1?0:1<<h)));
 let nonadj=x.map((s,i)=>x.map((t,j)=>j>i&&!(s.D&t.D)?j:-1).filter(j=>j>=0));
 
 let row=slot.slice(),hits=Array(ns).fill(0),runs=0,leaves=0;
 let M=x.map(v=>sum(v.opts.map(h=>1<<h)));
 function go(k,D,last){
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
      let m=31-Math.clz32(v&-v);
      
      let E=D.slice();
      for(let j of nonadj[k])if(!(E[j]&=agreement[m]))continue branch;
      for(let j=0;j<ns;j++)if(m>>j&1){row[j]--;hits[j]|=node.v;}
      go(k+1,E,m);
      for(let j=0;j<ns;j++)if(m>>j&1){row[j]++;hits[j]^=node.v;}
   }
 }
 go(0,M,0);
 return {runs,leaves}
}

function forced(o,kind,D){
 let {T,P,U,R,I,A,N}=o;
 let C=meet(o.X);
 if(o.X[0]===31&&o.X[1]===62&&o.X[2]===93&&o.X[3]===124&&!N.slice(4).concat(D).some(x=>x&C&&pop(x)>1))return 6;
 let pos=D.filter(x=>pop(x)===5);
 const forbidden=C=>o.forbid.some(q=>sub(q,C));
 let W=N.concat(pos);
 let w=W.map((x,i)=>i<7?-1:i===7?-2:kind[D.indexOf(x)]==='p'?3:2),fset=new Set();
 for(let i=0;i<W.length;i++)for(let j=0;j<i;j++)if(!(W[i]&W[j])&&w[i]*w[j]>0){
    let Q=W[i]|W[j],upper=0,hits=[];
    for(let h=0;h<W.length;h++)if(sub(W[h],Q)){
      let C=Q^W[h],k=W.indexOf(C);
      if(k<0){if(h<8&&!forbidden(C)){upper-=w[h];hits.push([C,-w[h]])}}
      else if(k<h)upper-=w[h]*w[k];
    }
    if(upper<0)return 2;
    for(let [x,pay] of hits)if(upper<pay)fset.add(x);
 }
 let L=[...fset];
 for(let k=2;k<L.length;k++)for(let j=1;j<k;j++)for(let i=0;i<j;i++){
    let t=L[i]&L[j]&L[k];
    if(pop(t)===3&&pop(L[i]|L[j]|L[k])===6&&!D.includes(t)&&!W.some(x=>sub(t,x)))return 4;
 }

 return 5
}



function pscan(A){
 let total=[];
 for(let [X,Z] of A)if(Z.length){
 let nodes=0,leaves=0,s1=0,s2=0,H={},nout=0,tally=Array(7).fill(0);
 let L=partial43(X,Z,o=>{
   let p=prescan(o);o.pre=p;
   if(p.need+4*o.single>20)return;
   s1++;
   for(let k of kinds()){
      let u=masks(o,k);if(!u)continue;
      s2++;H[k]=(H[k]||0)+1;
      let z=assign(o,u,hits=>{let j=forced(o,k,hits);tally[j]++;if(j===5)throw Error("candidate "+JSON.stringify([o.N,k,hits]))});
      if(z.leaves)nout++;
      nodes+=z.runs;leaves+=z.leaves;
   }
 });
 total.push({X,L,s1,s2,H,nodes,leaves,tally,nout});
 }
 return total;
}
function verifyPartial(){
 let L=[[31]];
 for(let i=2;i<=4;i++)L=next(L);
 let A=L.map(X=>{
   let boards=[];
   exact(X,3,z=>{if(z.e===3)boards.push(z)});
   return [X,boards];
 });
 let summary=A.map(([X,Z])=>[X,Z.length]);
 return {summary,total:pscan(A)};
}
if(typeof process!=='undefined')console.log(JSON.stringify(verifyPartial()));