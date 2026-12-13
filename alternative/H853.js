"use strict";
const bits=n=>{let a=[];for(let i=n;i;i&=i-1)a.push(i&-i);return a};
const pc=n=>{let c=0;for(;n;n&=n-1)c++;return c};
const union=A=>A.reduce((m,x)=>m|x,0);
const sum=A=>A.reduce((m,x)=>m+x,0);
const sort=A=>A.sort((a,b)=>a-b);
const sortd=A=>A.sort((a,b)=>b-a);
const hist=A=>{let h={};for(let a of A)h[a]=(h[a]||0)+1;return h};
const canon=(A,split)=>{
  const V=bits(union(A)), n=A.length;
  // columns labelled by incidence with supports, repeated when identical
  const C=V.map(v=>sum(A.map((e,i)=>v&e?1<<i:0)));
  // sort rows by pairwise intersection histogram and their column counts
  const R=A.map((e,i)=>(i<split?"A":"B")+sort(A.map(f=>pc(e&f))).join("")+":"+sort(C.filter(x=>x&(1<<i)).map(pc)).join(""));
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

function classes(n,goal){
 let L=[];
 for(let X of CC(n)){
   let B=[];exact(X,goal,z=>{if(z.e>=goal)B.push(z)},true);
   if(B.length)L.push({X,B});
 }
 return L;
}
const V=bits(16383), F=x=>bits(x).map(v=>x^v), sub=(x,y)=>(x&y)===x;
function cycles(R,cb){
 let z=R&-R;
 function go(a,n){
    if(!n){if(a[1]<a.at(-1))cb(a.map((x,i)=>x|a[(i+1)%a.length]));return;}
    for(let v of bits(n))go(a.concat(v),n^v);
 }
 go([z],R^z);
}
const multiple=(Q,N)=>N.filter(x=>sub(Q,x)).length;
function genTwo(n,cb){
 let C=classes(n,n-1),m=8-n,H=[],seen=new Set();
 for(let {X,B} of C){
   let a=0,b=0,c=0,d=0;
   let raw=union(X),mb=B[0].B.filter(q=>B.every(z=>z.B.includes(q))),px=B[0].P.filter(t=>B.every(z=>z.P.includes(t))),forbid=mb.filter(q=>multiple(q,X)===2);
   append(X,U=>{
      append(X.concat(U),R=>{
          if(U&R||pc(raw|U|R)<11)return;
          let Ybad=bits(R).map(x=>U|x),YP=bits(R).flatMap(x=>F(U).map(t=>t|x)),bad=mb.concat(Ybad),ban=forbid.concat(Ybad),faces=[...new Set(px.concat(YP))];
          if(faces.includes(U))return;
          if(X.some(s=>faces.filter(t=>sub(t,s)).length>7))return;
          a++;
          cycles(R,L=>{
            let Y=L.map(e=>e|U),N=X.concat(Y);
            if(X.some(s=>Y.some(y=>pc(s&y)>=4)))return;
            if(Y.some(s=>faces.filter(t=>sub(t,s)).length>7))return;
            b++;
            let key=canon(N,n);
            if(seen.has(key))return;seen.add(key);
            c++;cb({N,X,Y,U,R,faces,bad,ban,B})
          })
      },m)
   },3)
   H.push({X,a,b,c})
 }
 return H
}function coarse(N,W){
 let need=0,z=0,o=0;
 for(let x of V){
   let a=0,b=0,c=0,d=0;
   for(let n of N)if(x&n){
      d++;if(d===1)a=n;else if(d===2)b=n;else if(d===3)c=n;else break;
   }
   if(d===0){z++;need+=3}
   else if(d===1){o++;need+=2}
   else if(d===2){
     let k=pc(a&b),m=b===N[8];
     need++;
     if(!m&&k===4)need++;

   }else if(d===3){
     if(pc(a&~(b|c))>=3||pc(b&~(a|c))>=3||pc(c&~(a|b))>=3||pc(a&b&c)===4||pc(a&b&c)===3&&pc(a|b|c)===6)need++;
   }
   if(need>(z?9:15))return false;
 }
 return z?need<=9:need+Math.min(6,o)<=15;
}
function ten(N,forbid,max=3){
 for(let i=1;i<9;i++)for(let j=0;j<i;j++)if(!(N[i]&N[j])){
   let Q=N[i]|N[j],upper=0;
   for(let h=0;h<9;h++)if(sub(N[h],Q)){
       let C=Q^N[h],v=N.indexOf(C),m=h===8?2:1;
       if(v<0){if(!forbid.some(q=>sub(q,C)))upper+=m*max;}
       else if(v<h)upper-=m;
   }
   if(upper<0)return false;
 }
 return true;
}
const pop=pc,sub2=(x,y)=>(x&y)===x;
function groupType(N,v){
 let A=N.filter(x=>v&x),d=A.length;
 if(d<2)return d;
 if(d===2){
    let k=pc(A[0]&A[1]),m=A[1]===N[8];
    return !m&&k===4?2:4;
 }
 if(d===3){
    let [a,b,c]=A;
    if(pc(a&~(b|c))>=3||pc(b&~(a|c))>=3||pc(c&~(a|b))>=3||pc(a&b&c)===4||pc(a&b&c)===3&&pc(a|b|c)===6)return 5;
 }
 return 6;
}
function catalog(kind){
 let types=[...kind],ns=types.length,slot=types.map(t=>({S:1,s:1,B:3,b:3,P:5,p:5})[t]);
 const ms=t=>sum(types.map((x,i)=>x===t?1<<i:0));
 const B=ms('B'),b=ms('b'),Q=ms('P'),q=ms('p'),S=ms('S'),s=ms('s');
 let table=[];
 for(let k=0;k<7;k++){
   let C=[];
   for(let m=0;m<1<<ns;m++){
      let nB=pc(m&B),nQ=pc(m&Q),nS=pc(m&S),w=pc(m)+2*pc(m&(s|q|b));
      if(pc(m&(S|s))>1)continue;
      if(k===0&&(w<3||m&(q|Q)))continue;
      if(k===1){
         if(w<2||w===2&&!(nS&&nB))continue;
         if(nQ===1&&nB<=1||nQ===2&&!nB)continue;
      }
      if(k===2&&w<2)continue;

      
      if((k===4||k===5)&&!w)continue;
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
const catalogs='PPP BPP BBP BBB SPP SBP SBB SSP SSB SSS p b s'.split(' ').map(catalog);
function domain(u,g){
 let L=g.map(i=>u.table[i]);if(L.some(A=>!A.length))return null;
 for(let {m,cap,low,high} of u.limits){
   let a=0,b=0;for(let i of g){a+=low[i];b+=high[i];}
   if(a>cap||b<cap)return null;
 }
 return {...u,L};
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





function pointCut(N,D,U,kind){
 const A=N[8], others=N.slice(0,5).concat(A,...D).filter(x=>pc(x)>1);
 if(!others.some(x=>pc(x&U)>=2&&(x!==U||kind.includes('b'))))return 0;
 for(let i of bits(U)){
   let hit=others.filter(x=>x&i);
   if(!hit.length||hit.length===1&&pc(hit[0]&U)===1&&hit[0]!==A)return 0;
 }
 if(kind==='b'&&V.some(x=>!multiple(x,N)))return 1;
 if(kind==='PPP'){
    let G=D[0]&D[1]&D[2];
    for(let x of bits(G))for(let y of bits(G^x))if(!multiple(x|y,N))return 2;
    for(let v of bits(G))if(multiple(v,N)===1){
       let Q=N.find(x=>x&v);
       for(let y of V)if(!(y&Q)){
          let H=D.filter(d=>d&y);
          if(H.length!==2||pc(H[0]&H[1])!==3)continue;
          let L=H[0]^H[1];
          for(let a of bits(L))for(let b of bits(L^a))
            if(!sub(a|b,Q)&&multiple(a|b,D)===2)return 3;
       }
    }
    if(pc(G)===3&&sub(G,A)&&bits(G).every(v=>multiple(v,N)===1)&&
       D.every(x=>(x&A)===G)&&pc(union(D))===6)return 4;
 }
 return 5;
}
function terminal(o,N,D,kind){
 const k=pointCut(N,D,o.U,kind);if(k<5)return k;
 let {ban}=o;
 let pos=D.filter(x=>pc(x)===5),W=N.concat(pos),w=W.map((x,i)=>i<8?-1:i===8?-2:kind[D.indexOf(x)]==='p'?3:2);
 const blocked=C=>ban.some(q=>sub(q,C));
 
 for(let i=0;i<W.length;i++)for(let j=0;j<i;j++)if(!(W[i]&W[j])&&w[i]*w[j]>0){
    let Q=W[i]|W[j],upper=0;
    for(let h=0;h<W.length;h++)if(sub(W[h],Q)){
      let C=Q^W[h],k=W.indexOf(C);
      if(k<0){if(h<9&&!blocked(C)){upper-=w[h];}}
      else if(k<h)upper-=w[h]*w[k];
    }
    if(upper<0)return 5;
 }
 return 6;
}
function verify53(){
 const n=5;
 let H={},ex=[],total=Array(7).fill(0);
 let data=genTwo(n,o=>{
    let {N:X,U,R,bad,ban,faces}=o;
    let row=H[o.X.join()]??={row:o.X,classes:0,tot:0,coarse:0,ten:0,boards:0,node:0,leaves:0};
    row.classes++;
    append(X,A=>{
       if(X.includes(A)||bad.some(q=>sub(q,A)))return;
       row.tot++;
       let N=X.concat(A);
       if(!coarse(N))return;
       row.coarse++;
       if(!ten(N,ban))return;
       row.ten++;
       let g=V.map(x=>groupType(N,x));
       for(let c of catalogs){
         let u=domain(c,g);if(!u)continue;
         row.boards++;
         let z=assign({N},u,hits=>{
             let k=terminal(o,N,hits,u.kind);
             total[k]++;
             if(k===6&&ex.length<10)ex.push({N,U,R,kind:u.kind,hits:hits.slice()});
         });
         row.node+=z.runs;row.leaves+=z.leaves;
       }
    })
 });
 return {n,data,rows:Object.values(H),total,ex}
}
if(typeof process!=="undefined")console.log(JSON.stringify(verify53()));
