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
function coarse(N,W){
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
     if(c!==N[8]||pc(a&~(b|c))>=3||pc(b&~(a|c))>=3||pc(c&~(a|b))>=3||pc(a&b&c)===4||pc(a&b&c)===3&&pc(a|b|c)===6)need++;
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
    if(c!==N[8]||pc(a&~(b|c))>=3||pc(b&~(a|c))>=3||pc(c&~(a|b))>=3||pc(a&b&c)===4||pc(a&b&c)===3&&pc(a|b|c)===6)return 5;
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
      if(k===3&&!(m&(B|b|Q|q)))continue;

      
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




function low(X){
 let d=bits(16383).map(v=>X.filter(t=>t&v));
 let m=d.filter(a=>!a.length).length,a=d.filter(a=>a.length===1).length,b=d.filter(a=>a.length===2).length,c=d.filter(a=>a.length===2&&pc(a[0]&a[1])===4).length;
 let r=3*m+2*a+b+c-5;
 return [r-Math.min(c,5),r-Math.min(c,5-m)+m,m,a,b,c];
}

function cycle0(m){
 let T=7,P=((1<<m)-1)<<3,H=bits(P),X=H.map((x,i)=>T|x|H[(i+1)%m]),r=[],seen=new Set();
 append(X,U=>{
  if(pc(U&T)>(m===4?1:2))return;
  append(X.concat(U),R=>{
   if(U&R||pc(T|P|U|R)<(m===4?6:5))return;
   let Y=F(R).map(p=>U|p),N=X.concat(Y);
   if(X.some(x=>Y.some(y=>pc(x&y)>=4)))return;
   let b=bits(P).map(p=>T|p).concat(bits(R).map(p=>U|p)),l=bits(P).flatMap(p=>F(T).map(t=>t|p)).concat(bits(R).flatMap(p=>F(U).map(t=>t|p)));
   if(l.includes(T)||l.includes(U)||new Set(l).size<l.length||N.some(n=>l.filter(t=>sub(t,n)).length>7))return;
   let k=canon(N,m);if(seen.has(k))return;seen.add(k);
   r.push({m,T,P,U,R,X,Y,N,b,l});
  },3);
 },3);
 return r
}
function grow(o,cb,H){
 let {m,T,P,U,R,X,Y,N,b,l}=o;
 let seen=new Set(),raw=union(N);
 function try1(A,W){
    let E=N.concat(...A);
    if(pc(union(E))<11)return;
    H.union++;
    let [zero,full]=low(E); if(zero>9&&full>15)return;
    H.low++;
    let k=canon(E,m);if(seen.has(k))return;seen.add(k);
    H.canon++;cb({m,T,P,U,R,X,Y,W,N:E,bad:W?b.concat(W):b,l})
 }
 if(m===4){
   append(N,I=>{
       if(N.some(x=>pc(x&I)>=4))return;
       try1([I],0)
   })
 }else {
   append(N,W=>{
      if(pc(raw|W)<9||N.some(x=>sub(W,x))||l.some(t=>sub(t,W)))return;
      append(N.concat(W),tips=>{
         if(tips&W||N.some(x=>bits(tips).some(v=>pc(x&(v|W))>=4)))return;
         try1(bits(tips).map(v=>v|W),W)
      },2)
   },4)
 }
}
function pointCut(N,D,U,kind,Y){
 const A=N[8], others=N.filter(x=>x!==A&&!Y.includes(x)).concat(A,...D).filter(x=>pc(x)>1);
 if(!others.some(x=>pc(x&U)>=2&&(x!==U||kind.includes('b'))))return 0;
 for(let i of bits(U)){
   let hit=others.filter(x=>x&i);
   if(!hit.length||hit.length===1&&pc(hit[0]&U)===1&&hit[0]!==A)return 0;
 }
 return 5;
}

function testCycle(N,D,kind,T,P){
 let A=N[8],m=pc(P),inA=sub(T,A);
 let need=2*m-7+(inA?2:0)-(D.includes(T)?kind[D.indexOf(T)]==='b'?2:1:0);
 if(need<=0)return true;
 let S=N.concat(D),Y=16383^(T|P);if(inA)Y&=~A;
 for(let y of bits(Y)){
    if(D.some(d=>sub(T|y,d))||F(T).every(p=>S.some(s=>(s&(T|y))===(p|y))))need--;
 }
 return need<=0
}
function terminal(o,N,D,kind){
 const k=pointCut(N,D,o.U,kind,o.Y);if(k<5)return k;
 if(o.m===3){if(pointCut(N,D,o.T,kind,o.X)===0)return 0;}
 else if(!F(o.T).every(p=>N.slice(4).concat(...D).some(y=>sub(p,y))))return 0;
 if(!testCycle(N,D,kind,o.T,o.P)||!testCycle(N,D,kind,o.U,o.R))return 4;let ban=o.bad;
 let pos=D.filter(x=>pc(x)===5),W=N.concat(pos),w=W.map((x,i)=>i<8?-1:i===8?-2:kind[D.indexOf(x)]==='p'?3:2);
 const blocked=C=>ban.some(q=>sub(q,C));
 
 if(pos.some(blocked))return 5;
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


function prep(o){
 let {N,bad}=o,allow=16383,must=0,conditions=[];
 for(let i=0;i<8;i++){
    let E=[];
    for(let j=0;j<8;j++)if(i!==j){
       E.push(N[j]&~N[i]);
       if(j<i&&!(N[i]&N[j])){
          let Q=N[i]|N[j],upper=0;
          for(let k=0;k<8;k++)if(sub(N[k],Q)){
             let C=Q^N[k],v=N.indexOf(C);
             if(v<0){if(!bad.some(q=>sub(q,C)))upper+=3;}
             else if(v<k)upper--;
          }
          if(upper<0)allow&=Q;
       }
    }
    conditions.push(E);
 }
 return {allow,conditions}
}
function passA(N,A,G,bad){
 if(A&~G.allow)return false;
 for(let i=0;i<8;i++)if(!(N[i]&A)){
    let ok=false;
    for(let m of G.conditions[i])if(!(m&~A)){ok=true;break;}
    if(!ok)return false;
 }
 return true;
}

function must(o,A){
 let N=o.N,Z=0;
 for(let [T,P,Y] of [[o.T,o.P,o.X],[o.U,o.R,o.Y]]){
    let S=N.filter(n=>!Y.includes(n)).concat(A);
    if(pc(P)===3){
      for(let x of bits(T)){
         let ext=S.filter(n=>n&x);
         if(!ext.length||ext.length===1&&pc(ext[0]&T)===1&&ext[0]!==A)Z|=x;
      }
    }
    let inA=sub(T,A);
    if(pc(P)===4||inA){
        for(let p of F(T))if(!S.some(x=>(x&T)===p&&x&~(T|P|(inA?A:0))))Z|=p;
    }
 }
 return Z;
}
function run(m,start=0,end=100) {
 let t=Date.now(),C=cycle0(m),rows=[],ex=[],tally={};
 for(let j=start;j<Math.min(C.length,end);j++){
    let c=C[j],r={j,union:0,low:0,canon:0,a:0,coarse:0,ten:0,boards:0,node:0,leaves:0,term:Array(7).fill(0)};
    grow(c,o=>{
        let X=o.N,G=prep(o);if(pc(G.allow)<5)return;
        append(X,A=>{
           if(!passA(X,A,G,o.bad)||X.includes(A)||o.bad.some(q=>sub(q,A)))return;
           r.a++;
           let N=X.concat(A);
           if(!coarse(N))return;
           r.coarse++;
           if(!ten(N,o.bad))return;
           r.ten++;
           let M=must(o,A),g=V.map(x=>M&x?3:groupType(N,x));
           for(let d of catalogs){
             let u=domain(d,g);if(!u)continue;
             r.boards++;
             let z=assign({N},u,hits=>{
                let k=terminal(o,N,hits,u.kind);r.term[k]++;
                if(k===6){
                    tally[u.kind]=(tally[u.kind]||0)+1;
                    if(ex.length<200)ex.push({N,U:o.U,T:o.T,kind:u.kind,hits:hits.slice()});
                }
             });
             r.node+=z.runs;r.leaves+=z.leaves;
           }
        })
    },r);
    rows.push(r)
 }
 return {m,rows,ex,tally,time:Date.now()-t};
}
function verify431(start=0,end=66){
 let {m,rows,ex,tally}=run(4,start,end);
 return {m,rows,ex,tally};
}
if(typeof process!=="undefined")console.log(JSON.stringify(verify431()));
