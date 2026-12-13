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

function proj9(j,depth=2){
  if(j===1)return [{X:[31],e:0}];
  if(j===2)return [{X:[31,62],e:1}];
  let L=CC(j),t=[];
  for(let X of L){
     if(stats(X).cap<j-depth||over(X)>9)continue;
     let e=0;
     exact(X,j-depth,z=>{e=Math.max(e,z.e)},true);
     if(e)t.push({X,e});
  }
  return t;
}
const parts=[[6,3],[6,2,1],[5,4],[5,3,1],[5,2,2],[4,4,1],[4,3,2],[4,3,1,1],[3,3,3],[3,3,2,1]];

function left(t,part,cb){
  let H=new Set(),q=0,L=[];
  function rec(A,e,j){
    if(j===part.length-1){
      q++;
      let k=canon(A);if(H.has(k))return;
      H.add(k);L.push({A,e});return;
    }
    let tail=part.slice(j+1),need=13-sum(tail.map(m=>m+4)),
       needE=7-sum(tail.map(m=>m<=2?m-1:m));
    if(tail.length===1&&tail[0]===1)need=10;
    for(let {X,e:d} of t[part[j]]){
       if(j===1&&d<e)continue;
       if(e+d<needE||pc(union(A))+pc(union(X))<need)continue;
       if(!j)rec(X,d,j+1);
       else place(A,X,need,B=>{if(over(B)>(tail.length===1&&tail[0]===1&&pc(union(B))===10?5:9))return;rec(B,e+d,j+1)})
    }
  }
  rec([],0,0);return {q,L};
}function screen(r){
 let {N,D,kind,e}=r,X=N.slice(0,9),A=N[9],C=components(X).map(cyc).filter(x=>x);
 let failures=[];
 for(let skip=0;skip<(1<<C.length);skip++){
    if(pc(skip)>e-7)continue;
    let err=0,H=[],B=[];
    for(let i=0;i<C.length;i++)if(!(skip>>i&1)){
       err=cycleCheck(C[i],{N,hits:D,kind,W:0},H,B);
       if(err)break;
    }
    if(err){failures.push(err);continue}
    H=[...new Set(H)];
    if(B.some(q=>sub(q,A))||H.some(t=>C.some((c,i)=>!(skip>>i&1)&&t===c.T))){failures.push(6);continue}
    if(X.some(n=>H.filter(t=>sub(t,n)).length>7)||H.filter(t=>sub(t,A)).length>8){failures.push(7);continue}
    let P=D.filter(x=>pc(x)===5);
    if(P.some(t=>B.some(q=>sub(q,t)))){failures.push(8);continue}
    let M=N.concat(P),w=M.map((y,i)=>i<9?-1:i===9?-2:2);
    if(!knownValid(M,w,N,D,kind,H,B)){failures.push(9);continue}
    return 0;
 }
 if(!failures.length)throw Error("empty");
 return Math.max(...failures)
}
function mixed({N,D}){
  let A=N[9];
  for(let v of bits(A)){
    let x=N.filter(n=>n&v),d=D.filter(n=>n&v);
    if(x.length!==2||d.length!==1)continue;
    if(pc(d[0])===3&&pc(A&x[0])===1)return 10;
    if(pc(d[0])===5&&(pc(A&x[0])!==1||pc(A&d[0])!==3))return 11;
  }
  return 0
}


const capsCache=new Map();
function profile(g){
 let k=g.join();if(capsCache.has(k))return capsCache.get(k);
 let c=cyc(g),n=g.length,cap=stats(g).cap;
 let e=0,M=V.map(x=>0),B=[],H=[],Z=[];
 if(n===2){
    let q=g[0]&g[1];e=1;B=[q];M=V.map(x=>+(!!(x&q)));
 }else if(c){
    e=n;M=V.map(v=>v&c.T?n:v&c.P?1:0);
    for(let p of bits(c.P)){B.push(c.T|p);H.push(...F(c.T).map(t=>t|p))}
 }else if(n>2){
    exact(g,n-2,z=>{
       if(z.e<e)return;
       if(z.e>e){e=z.e;M=z.maxV.slice();H=z.P;B=z.B;return}
       M=M.map((v,i)=>Math.min(v,z.maxV[i]));
       H=H.filter(t=>z.P.includes(t));B=B.filter(q=>z.B.includes(q))
    },true)
 }
 Z=B.filter(q=>mult(q,g)===2);
 let info={e,cap,M,B,H,Z,c};
 if(n>=3&&!c&&capsCache.size<10000)capsCache.set(k,info);
 return info;
}
function joinProf(C){
 let e=0,cap=0,B=[],H=[],Z=[],D=[],M=V.map(()=>0);
 for(let x of C){
   e+=x.e;cap+=x.cap;B.push(...x.B);H.push(...x.H);Z.push(...x.Z);
   if(x.c)D.push(x.c);for(let i=0;i<14;i++)M[i]+=x.M[i];
 }
 let tight=e===7, nine=tight&&cap<=9,l5=0,l4=0;
 if(!tight){B=[];H=[];Z=[];D=[];}
 H=[...new Set(H)];
 if(nine)for(let i=0;i<14;i++){
    if(M[i]>5)return;
    if(M[i]===5)l5|=1<<i;
    if(M[i]===4)l4|=1<<i;
 }
 if(pc(l5)>2)return;
 return {e,cap,B,H,Z,D,l5,l4,nine,M}
}
function validD(N,D,s){
 let P=D.filter(x=>pc(x)===5);
 if(P.some(t=>s.Z.some(q=>sub(q,t))))return 12;
 let M=N.concat(P),w=M.map((y,i)=>i<9?-1:i===9?-2:2);
 if(!knownValid(M,w,N,D,"",s.H,s.Z))return 13;
 return 0;
}
function mustC(X,s){
 let must=0,m3=0;
 for(let {T,P,g} of s.D){
   let A=X.filter(x=>!g.includes(x));
   if(g.length===3){
      for(let v of bits(T)){
          let L=A.filter(x=>x&v);
          if(!L.length||L.length===1&&pc(T&L[0])===1)must|=v;
      }
   }else{
      for(let p of F(T)){
        if(!A.some(x=>pc((x&T)^p)===0&&(x&~(T|P))))must|=p;
      }
   }
 }
 return must;
}
function shape9(Y,h,cb){
 h.X++;
 let opts=early(Y);if(!opts)return;h.early++;
 let s=joinProf(components(Y).map(profile));if(!s)return;
 let {Z,L,H,M,Q,sb,ns,allow}=opts;
 let {l4,l5}=s;
 if(s.H.some(t=>s.D.some(c=>t===c.T))||Y.some(x=>s.H.filter(t=>sub(t,x)).length>7))return;
 if((Z|L)&l5&&!sb)return;
 if(s.nine&&!sb&&pc(l5)+pc(l4&L)>2)return;
 let must=mustC(Y,s);
 let nei=Array(14).fill(0);
 for(let n of Y)for(let v of bits(n))nei[31-Math.clz32(v)]|=n;
 let pre=V.map(v=>Y.filter(x=>x&v)),base=V.map((v,i)=>{let n=pre[i].length;return n===0?0:n===1?1:n===2?2:n===3?4:6});
 h.project++;
 subset(Y,opts,A=>{
    if(A&l5||pc(l5)+pc(A&l4)>2||s.B.some(q=>sub(q,A)))return;
    h.A++;
    let forceS=l5|(A&l4),d2=(M|H)&~A,
        d1=(L|(H&A)|(Q&~A)|(must&~A))&~d2,
        dual=pc(d2),inc=dual*2+pc(d1);
    if(dual>5||inc>10-4*pc(forceS))return;
    let nOnly=16383;for(let v of bits(d2))nOnly&=nei[31-Math.clz32(v)];
    let minBP=dual+pc(d1&~nOnly);
    let pp=pc(d1&~nOnly)+inc<=10&&minBP<=5;
    if(!pp&&inc>8||inc>6&&minBP>3&&!pp)return;
    let N=Y.concat(A),g=base.slice();
    for(let v of bits(A)){
       let i=31-Math.clz32(v),r=pre[i];if(!r.length)g[i]=1;else if(r.length===1)g[i]=5;else if(r.length===2)g[i]=gtype(N,v);else g[i]=6;
    }
    let kinds=feasible(g);if(!kinds.length)return;
    h.adm++;
    if(!ten9(N,s.Z))return;
    h.d10++;
    for(let t of kinds){
      if(t.kind==="BP"&&minBP>3||t.kind==="PP"&&!pp||inc>t.slot[0]+t.slot[1]||pc(t.S)<pc(forceS))continue;
      let L=g.map((i,j)=>t.table[i].filter(m=>{
        if(forceS>>j&1&&!(m&t.S))return false;
        if((must&~A)>>j&1&&!(m&(t.B|t.Q)))return false;
        if(t.kind==="BP"&&!(nOnly>>j&1)&&m===t.Q)return false;
        if(t.kind==="PP"&&!(nOnly>>j&1)&&pc(m)===1)return false;
        return true;
      }));
      if(L.some(x=>!x.length))continue;
      let k=assign({N},{...t,L},D=>{
        h.lf++;cb({N,D:D.slice(),e:s.e,kind:t.kind},s)
      });h.nodes+=k.runs;
    }
 })
}
function mix3({N,D}){
 let A=N[9];
 for(let v of bits(A)){
   let x=N.filter(n=>v&n),d=D.filter(n=>v&n);
   if(x.length!==2||d.length!==1||pc(d[0])!==3||pc(x[0]&A)!==3)continue;
   if(d[0]===(x[0]&A))return 14;
   if((d[0]&(x[0]|A))===v)return 15;
 }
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
function attach(A,X,a,cb){
 let {bag,out}=a, n=X.length,t=X.reduce((a,b)=>a&b),c=cyc(X),split=n===2||c||n===3&&pc(t)===4;
 let B=split?[t,union(X)^t]:X;
 place(A,B,13,Y=>{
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

function cleanCube(c,N,D) {
 let {g,T,P}=c,m=g.length;
 let E=N.filter(y=>!g.includes(y)).concat(D).filter(q=>pc(q&T)>=2);
 if(m!==3||E.length===0||E.some(q=>pc(q&T)!==2))return 0;
 let p=E[0]&T;
 if(!E.every(q=>(q&T)===p))return 0;
 if(E.length===1&&N.slice(0,9).includes(E[0]))return 16;
 if(E.every(x=>pc(x)===3)&&(E.length!==2||E.some(q=>q&P)))return 17;
 return 0;
}
function partial4(c,r){
 const {T,P,g}=c,{N,D}=r,A=N[9],extra=N.filter(y=>!g.includes(y)).concat(D).filter(x=>pc(x)>1&&x&T);
 if(extra.some(q=>pc(q&T)>=2))return true;
 for(let x of bits(P)){
    let W=16383^(T|P);
    for(let i of bits(T))W&=union(extra.filter(q=>sub(i|x,q)));
    if(pc(W)>=2)return true;
 }
 return false;
}
function trim(r){
 let {N,e,D,kind}=r,X=N.slice(0,9),G=components(X),C=G.map(cyc).filter(Boolean);
 let fail=[];
 for(let skip=0;skip<1<<C.length;skip++){
   if(pc(skip)>e-7)continue;
   let H=[],B=[],err=0;
   for(let i=0;i<C.length;i++){
      let c=C[i];
      if(skip>>i&1){
         if(c.g.length===4&&e===8&&!partial4(c,r))err=18;
      }else err=cycleCheck(c,{N,hits:D,kind,W:0},H,B)||cleanCube(c,N,D);
      if(err)break;
   }
   if(err){fail.push(err);continue;}
   if(B.some(q=>sub(q,N[9])||D.some(p=>sub(q,p)))){fail.push(19);continue}
   let M=N.concat(D.filter(x=>pc(x)===5)),w=M.map((y,i)=>i<9?-1:i===9?-2:2);
   if(!knownValid(M,w,N,D,kind,[...new Set(H)],B)){fail.push(19);continue}
   return 0;
 }
 return Math.max(...fail)
}
function strong(t,L,k,start=0,end=L.length){
 let part=parts[k],h={...lgr(),project:0},ho={},remaining=[],why={},joined=0;
 let j=part.at(-1);
 for(let i=start;i<Math.min(end,L.length);i++){
   let {A,e}=L[i],a=motions(A);
   for(let {X,e:d} of t[j]){
      if(e+d<7||d!==3)continue;
      let c=components(A),u=pc(union(A));attach(A,X,a,Y=>{
        let g=Y.slice(6);if(c.some((h,l)=>cyc(h)&&pc(union(c[1-l].concat(g)))<u))return;
         joined++;
         shape9(Y,h,(r,s)=>{
           ho[r.kind]=(ho[r.kind]||0)+1;
           let hit=mixed(r)||screen(r)||validD(r.N,r.D,s)||mix3(r)||trim(r)||post9(r)||e8late(r);
           why[hit]=(why[hit]||0)+1;
           if(!hit&&remaining.length<10000)remaining.push(r);
         });
      })
   }
 }
 return {part,start,end,k,joined,h,ho,why,remaining}
}

function verify9333(start=0,end){let k=8;
 let t=[null];
 for(let j=1;j<=parts[k][0];j++)t.push(proj9(j));
 let {q,L}=left(t,parts[k]);
 let row=strong(t,L,k,start,end);
 
 if(row.why[0])throw Error('survivor '+JSON.stringify(row.remaining.slice(0,3)));return {q,L:L.length,row};
}

function fullpp(c,N,D){
 let {T,P,g}=c,A=N[9];
 if(!D.every(x=>pc(x)===5)||g.some(x=>pc(x&A)>=4)||sub(T,A)&&pc(A&P)>=2)return 0;
 let ext=N.filter(x=>!g.includes(x));
 for(let v of bits(P|(g.length===3?T:0)))if(D.every(x=>x&v)&&!ext.some(x=>x&v))return 22;
 return 0;
}
function pairCore(c,N,D){
 let {g,T,P}=c,q=N.filter(x=>!g.includes(x)).concat(D);
 for(let p of F(T)){
    let a=q.filter(x=>sub(p,x));
    if(a.length!==1||a[0]===N[9])continue;
    let x=a[0],m=N.includes(x)?-1:pc(x)===5?2:0;
    if(m===2&&g.some(y=>pc(x&y)>=4))continue;
    if(g.length===3){
       if(m===0&&x&(T^p|P))return 23;
       if(m===2&&pc(x&P))return 24;
    }
    if(g.length===4){
       if(m===-1&&(sub(T,x)||pc(x&P)>1))return 25;
       if(m===0||m===2&&(!sub(T,x)||pc(x&P)))return 26;
    }
 }
 return 0;
}
function checkT(c,N,D){
 let {T,P,g}=c,A=N[9];
 if(g.length!==3||!sub(T,A)||A&P)return false;
 return N.filter(x=>!g.includes(x)&&x!==A).concat(D).every(q=>pc(q&T)<2);
}
function strongT(r){
 let {N,D,e}=r,C=components(N.slice(0,9)).map(cyc).filter(Boolean);
 if(e!==7)return 0;
 for(let c of C){
    let w=fullpp(c,N,D)||pairCore(c,N,D)||(checkT(c,N,D)?27:0);if(w)return w;
 }
 return 0;
}
function cubeOverlap(c,N,D){
 let {T,P,g}=c,A=N[9],aux=N.filter(y=>!g.includes(y)).concat(D),a=aux.filter(x=>pc(x&T)>=2);
 if(g.length!==3||a.length!==1||a[0]!==A||pc(A&T)!==2)return 0;
 if(A&P)return 0;
 let i=T&~A,S=aux.filter(x=>x&i),E=16383^(T|P);
 for(let v of bits(E&~A)){
    let square=v|(A&~T);
    for(let a of bits(square^(square&-square))){
       let d=a|(square&-square),u=square^d,C=bits(d).flatMap(x=>bits(u).map(y=>x|y));
       if(C.every(x=>S.some(q=>sub(x|i,q))))return 0;
    }
 }
 return 21;
}
function cleanCheck(O,T,P,pairs,forced,w,H,N,D,kind,bad){
 const ext=16383^(T|P),A=N[9],S=N.concat(D),sumknown=q=>sum(forced.map((x,i)=>sub(q,x)?w[i]:0));
 const can=(q)=>!bad.some(b=>sub(b,q))&&(!forced.includes(q)||w[forced.indexOf(q)]===1);
 let edges=[];
 for(let e=ext;e;e=(e-1)&ext)if(pc(e)===2&&can(T|e))edges.push(e);
 let require=forced.filter(x=>sub(T,x)&&!(x&P)).map(x=>x^T);
 let cycleMasks=0,geos=0;
 for(let square=ext;square;square=(square-1)&ext)if(pc(square)===4){
   if(pairs.length>=2){
     let i=pairs[0]&pairs[1],Q=S.filter(x=>!sub(T,x)&&x&i);
     if(bits(square).some(x=>pc(union(Q.filter(y=>y&x))&square)<3))continue;
   }
   let L=ext^square;
   for(let a of bits(square^(square&-square))){
      let d=a|(square&-square),u=square^d,C=bits(d).flatMap(x=>bits(u).map(y=>x|y));
      if(C.some(x=>!edges.includes(x)))continue;
      if(pairs.length>=2){
         let i=pairs[0]&pairs[1];if(C.some(x=>!S.some(q=>sub(x|i,q))))continue;
      }
      cycleMasks++;
      for(let o of bits(L)){
         let B=C.concat(F(L^o));
         if(B.some(x=>!edges.includes(x))||require.some(x=>!B.includes(x)))continue;
         let plus=B.map(x=>T|x).concat(pairs.flatMap(p=>C.map(x=>p|o|x)));
         if(plus.some(x=>!can(x)))continue;
         geos++;
         let q=forced.slice(),g=w.slice();
         for(let x of plus)if(!q.includes(x)){q.push(x);g.push(1)}
         if(!knownValid(q,g,N,D,kind,H,bad))continue;
         let enough=false;
         function rec(i,M,z){
            if(enough)return;
            if(i===pairs.length){enough=true;return;}
            let p=pairs[i],Y=L^o,pts=bits(P);
            for(let a of bits(Y))for(let b of bits(Y^a)){
               let r=[a,b,Y^a^b],plus2=pts.flatMap((x,j)=>[(P^x)|r[j]|p,(Y^r[j])|x|p]);
               if(plus2.some(x=>!can(x)))continue;
               let q1=M.slice(),w1=z.slice(),ok=true;
               for(let x of plus2){if(!q1.includes(x)){q1.push(x);w1.push(1)}else if(w1[q1.indexOf(x)]!==1)ok=false}
               if(!ok||!knownValid(q1,w1,N,D,kind,H,bad))continue;
               if(pairs.slice(0,i+1).some(t=>q1.filter(x=>sub(t,x)).length!==20))continue;
               rec(i+1,q1,w1);
               if(enough)return;
            }
         }
         rec(0,q,g);if(enough)return {pass:true,plus,cycleMasks,geos};
      }
   }
 }
 return {pass:false,cycleMasks,geos}
}

function post9(r){
 let {N,D,kind,e}=r,X=N.slice(0,9),s=joinProf(components(X).map(profile));
 if(e!==7){
    if(e===8&&s.cap<=9){
       let C=components(X).map(cyc).filter(Boolean);
       if(C.some(c=>c.g.length===4&&cycleCheck(c,{N,hits:D,W:0},[],[]))&&C.some(c=>checkT(c,N,D)))return 30;
    }
    return 0;
 }
 let error=strongT(r);if(error)return error;
 let M=N.concat(D.filter(t=>pc(t)===5)),w=M.map((x,i)=>i<9?-1:i===9?-2:2); 
 if(!knownValid(M,w,N,D,kind,s.H,s.Z))return 28;
 for(let c of s.D)if(c.g.length===3){
    let {g,T,P}=c,err=cubeOverlap(c,N,D);if(err)return err;
    let ex=N.filter(y=>!g.includes(y)).concat(D),pairs=F(T).filter(p=>!ex.some(y=>sub(p,y)));
    if(pairs.length&&!cleanCheck(null,T,P,pairs,M,w,s.H,N,D,kind,s.Z).pass)return 29;
 }
 return 0;
}
function e8late(r){
 let {N,D,kind,e}=r,X=N.slice(0,9),A=N[9],G=components(X),p=G.map(profile);
 if(e!==8||p.length!==3||G.some(g=>g.length!==3))return 0;
 let why=[];
 function choice(skip,omit=0){
   let Q=p.map((u,j)=>{
      if(skip!==j)return u;
      if(!u.c)return {H:[],B:[],Z:[],M:V.map(()=>0)};
      let {T,P}=u.c,B=bits(P^omit).map(v=>T|v);
      return {H:bits(P^omit).flatMap(v=>F(T).map(f=>f|v)),B,Z:B,M:V.map(v=>v&T?2:+!!(v&(P^omit)))}
   });
   let H=[...new Set(Q.flatMap(x=>x.H))],bad=Q.flatMap(x=>x.Z),C=Q.map(x=>x.c).filter(Boolean);
   if(bad.some(q=>sub(q,A)||D.some(x=>sub(q,x)))||Q.some(x=>x.B.some(q=>sub(q,A))))return 32;
   if(C.some(c=>H.includes(c.T)))return 32;
   if(X.some(x=>H.filter(t=>sub(t,x)).length>7)||H.filter(t=>sub(t,A)).length>8)return 32;
   if(skip>=0){
       if(V.some((v,i)=>sum(Q.map(x=>x.M[i]))>4+(+D.includes(v))))return 33;
       if(C.some(c=>checkT(c,N,D)))return 34;
   }
   let M=N.concat(D.filter(t=>pc(t)===5)),w=M.map((x,i)=>i<9?-1:i===9?-2:2); 
   if(!knownValid(M,w,N,D,kind,H,bad))return 35;
   for(let c of C){
      let err=cycleCheck(c,{N,hits:D,kind,W:0},[],[])||cubeOverlap(c,N,D);
      if(err)return 36;
      let {g,T,P}=c,ex=N.filter(y=>!g.includes(y)).concat(D),pairs=F(T).filter(p=>!ex.some(y=>sub(p,y)));
      
   }
   return 0;
 }
 why.push(choice(-1));
 for(let j=0;j<3;j++)for(let v of p[j].c?bits(p[j].c.P):[0])why.push(choice(j,v));
 return why.includes(0)?0:Math.max(...why);
}

if(typeof process!=="undefined")console.log(JSON.stringify(verify9333()));