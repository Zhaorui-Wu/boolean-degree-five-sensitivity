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



function CC(n){
 let L=[[31]];
 for(let i=2;i<=n;i++)L=next(L);
 return L;
}

const V=bits(16383),F=x=>bits(x).map(y=>y^x),sub=(x,y)=>(x&y)===x;


function nears(j,def=1){
 if(!j)return [{X:[],t:[]}];
 if(j===1)return [{X:[31],t:[{u:1,m:0,w:0,n:5,r:1}]}];
 if(j===2)return [{X:[31,62],t:[{u:2,m:1,w:2-def,n:4,r:3},{u:1,m:0,w:0,n:2,r:1}]}];
 let out=[];
 for(let X of CC(j)){
    let B=0,M=V.map(x=>15);
    exact(X,j-def,z=>{if(z.e===j-def){B++;M=M.map((v,i)=>Math.min(v,z.maxV[i]))}},true);
    if(!B)continue;
    let t=[];
    for(let v of bits(union(X))){
       let r=sum(X.map((x,i)=>x&v?1<<i:0)),d=X.filter(x=>x&v),x=t.find(z=>z.r===r);
       if(x){x.n++;continue;}
       let n=0;
       while(d.length){
          let c=[d.pop()];n++;
          for(let i=0;i<c.length;i++)for(let h=d.length-1;h>=0;h--)if(pc(d[h]&c[i])===4)c.push(...d.splice(h,1));
       }
       t.push({u:pc(r),m:pc(r)-n,w:M[31-Math.clz32(v)],n:1,r});
    }
    out.push({X,t,B});
 }
 return out;
}

const cases=[[1,1,3,3,3],[2,1,4,4],[3,1,3,4],[2,2,3,4],[4,1,3,3],[3,2,3,3]];

function roleTable(A,B,p){
 let E=[A.t,B.t,...p.map(j=>[{u:j,m:j-1,w:j,n:3,core:j},{u:2,m:1,w:1,n:j,pet:j}])];
 let F=[],cols=[],r=[];
 let M=0;
 for(let L of E){
   let Y=[];
   for(let x of L){Y.push({...x,h:r.length});M+=x.m*x.n;r.push(x.n)}
   F.push(Y)
 }
 function add(i,G,y,d,m,w,c,pt){
   if(w>4)return;
   if(i<F.length){
      add(i+1,G,y,d,m,w,c,pt);
      for(let x of F[i]){
         G.push(x.h);
         add(i+1,G,y|(1<<x.h),d+x.u,m+x.m,w+x.w,x.core?x.core:c,x.pet?pt+1:pt);
         G.pop();
      }
      return;
   }
   if(!d)return;
   let ord=d>3&&(d!==4&&! (d===5&&m>2)||d===4&&m===0);
   let strong=d<=2||d===3&&c===3;
   let isolated=d===1;
   let exclusive=d===2&&pt>0||d===3&&c===3;
   let pOK=!strong&&(2*d-m>=6);
   let cost=ord?0:isolated?3:strong?2:1;
   let cs=isolated||exclusive?1:0;
   cols.push({G:G.slice(),y,d,m,w,c,pt,ord,strong,isolated,exclusive,pOK,cost,cs});
 }
 add(0,[],0,0,0,0,0,0);
 let order=r.map((x,i)=>[i,cols.filter(y=>y.G.includes(i)).length,x]);
 order.sort((a,b)=>a[1]/a[2]-b[1]/b[2]);
 let rank=Array(r.length);order.forEach(([v],i)=>rank[v]=i);
 let byorder=order.map(([v],i)=>cols.filter(x=>x.G.includes(v)&&x.G.every(b=>rank[b]>=i)));
 return {cols,M,r,F,order:order.map(x=>x[0]),byorder};
}
function roleRun(A,B,p,cb){
 let {r,F,order,byorder,M}=roleTable(A,B,p);
 let radix=[],size=1,lens=F.map(L=>L.map(x=>x.h));
 for(let j=0;j<r.length;j++){radix.push(size);size*=r[j]+1}
 for(let c of byorder)for(let x of c){x.key=sum(x.G.map(a=>radix[a]));x.price=3*x.cost+(x.exclusive||!x.ord&&!x.strong&&!x.pOK?2:0);}
 let memo=new Map();
 function lower(i,left,key){
   if(!left)return key?9999:0;
   if(!key)return 9999;
   let id=key*16+left;
   if(memo.has(id))return memo.get(id);
   while(!r[order[i]])i++;
   for(let block of lens)if(sum(block.map(h=>r[h]))>left)return 9999;
   let low=9999;
   outer:for(let x of byorder[i]){
      for(let h of x.G)if(!r[h])continue outer;
      for(let h of x.G)--r[h];
      let t=lower(i,left-1,key-x.key);
      low=Math.min(low,t+x.price);
      for(let h of x.G)++r[h];
   }
   memo.set(id,low);return low;
 }
 let R=[],nodes=Array(15).fill(0),cnt=0,stat={};
 function go(i,l,h,key){
   let d=R.length;nodes[d]++;
   while(i<order.length&&!r[order[i]]){i++;l=0}
   if(i===order.length){
      if(d!==14)return;
      cnt++;
      let code=cb(R,F,A,B,p);
      stat[code]=(stat[code]||0)+1;
      return;
   }
   if(d===14)return;
   if(lower(i,14-d,key)+h>45)return;
   let C=byorder[i];
   outer:for(let a=l;a<C.length;a++){
      let x=C[a],g=x.price+h;
      if(g>45)continue;
      for(let m of x.G)if(!r[m])continue outer;
      for(let m of x.G)--r[m];
      R.push(x);
      go(i,a,g,key-x.key);
      R.pop();
      for(let m of x.G)++r[m];
   }
 }
 go(0,0,0,size-1);
 return {M,nodes,cnt,stat,memo:memo.size};
}


function boards(R,L,A,B,p,check){
 let ID=h=>sum(R.map((x,i)=>x.G.includes(h)?1<<i:0));
 let Q=[],G=[];
 for(let [i,c] of [[0,A],[1,B]]){
   let blocks=L[i];
   if(!c.X.length)continue;
   if(c.X.length===2){
      let T=ID(blocks[0].h);
      Q.push(...bits(ID(blocks[1].h)).map(v=>v|T));
   }else for(let k=0;k<c.X.length;k++)Q.push(union(blocks.filter(x=>x.r>>k&1).map(x=>ID(x.h))));
 }
 let start=A.X.length;
 for(let i=0;i<start;i++)for(let j=start;j<Q.length;j++)if(pc(Q[i]&Q[j])>=4)return 1;
 function go(i,X,H,C){
    if(i===p.length)return check(R,X,H,C,Q.length);
    let T=ID(L[i+2][0].h),P=ID(L[i+2][1].h),J=H.concat(F(T).flatMap(e=>bits(P).map(v=>e|v)));
    if(new Set(J).size!==J.length)return 2;
    let D=C.concat({T,P});
    for(let {T:t,P:y} of D)if(J.some(z=>z===t||sub(z,t|y)&&pc(z&t)===1))return 3;
    let r=4;
    const seq=bits(P),[a,b,c,d]=seq;
    let perms=d?[seq,[a,c,b,d],[a,b,d,c]]:[seq];
    for(let Y of perms){
       let q=Y.map((v,k)=>T|v|Y[(k+1)%Y.length]);
       if(q.some(y=>X.some(x=>pc(x&y)>=4)))continue;
       let w=go(i+1,X.concat(q),J,D);
       if(!w)return 0;
       r=Math.max(r,w);
    }
    return r;
 }
 return go(0,Q,[],[]);
}
function boardGate(R,X,H,C,n){
  let B=C.flatMap(({T,P})=>bits(P).map(x=>x|T));
  for(let x of X)if(H.filter(t=>sub(t,x)).length>7)return 5;
  for(let a of H)for(let y of bits(16383^a)){
    let q=a|y;
    if(H.filter(t=>sub(t,q)).length>=3&&!B.includes(q)&&X.filter(x=>sub(q,x)).length<2)return 6;
  }
  for(let i=1;i<11;i++)for(let j=0;j<i;j++)if(!(X[i]&X[j])){
      let U=X[i]|X[j],v=0,u=0;
      for(let k=0;k<11;k++)if(sub(X[k],U)){
        let q=U^X[k],t=X.indexOf(q);
        if(t<0){if(!B.some(b=>sub(b,q)))u++}
        else if(t<k)v++;
      }
      if(v>u+Math.min(3,u))return 7;
  }
  if(sum(R.map(x=>x.cost))===15&&R.some(x=>x.d===1)&&R.filter(x=>x.cost===1).length>4)return 8;
  return 0;
}

function scan(a,b,p,d){
 let first=nears(a,d),last=nears(b),out=[];
 for(let A of first)for(let B of last){
   let data=roleRun(A,B,p,(R,F,U,V,W)=>boards(R,F,U,V,W,boardGate));
   out.push({A:A.X,B:B.X,u:A.B,v:B.B,...data});
 }
 return {a,b,p,d,out};
}
function whole(){
 return [
   ...cases.map(([a,b,...p])=>scan(a,b,p,1)),
   scan(2,0,[3,3,3],2),scan(3,0,[4,4],2),scan(4,0,[3,4],2),scan(5,0,[3,3],2)
 ];
}
