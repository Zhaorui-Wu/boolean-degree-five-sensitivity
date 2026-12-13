'use strict';
// Three independent full 3-petal cycles; d=9 only.
const popx=new Uint8Array(1<<14);for(let i=1;i<popx.length;i++)popx[i]=popx[i>>1]+(i&1);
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

function quick(A){
 let cols=bits(union(A)).map(v=>sum(A.map((s,i)=>(s&v)?1<<i:0)));
 let score=A.map((s,i)=>sort(A.map(t=>pc(s&t))).join('')+sort(cols.filter(v=>v>>i&1).map(pc)).join('')),P=A.map((s,i)=>i).sort((i,j)=>score[i]<score[j]?-1:score[i]===score[j]?i-j:1);
 let a=cols.map(v=>P.reduce((s,i,j)=>s|((v>>i&1)<<j),0));return String.fromCharCode(...sort(a));
}
function smallD0(A) {
 let U=union(A),u=14-pc(U),m=bits(U).map(v=>sum(A.map(x=>+(!!(x&v))))),n1=m.filter(x=>x===1).length,n2=m.filter(x=>x===2).length;
 if(u>5)return false;
 if(u>=4&&3*u+2*n1+n2>15)return false;
 return true;
}
function blocks(B,V){
 let classes=[];
 outer:for(let x of bits(V)){
    for(let i=0;i<classes.length;i++){
      let y=classes[i]&-classes[i],u=x|y;
      if(B.every(a=>!(a&u)||(a&u)===u||B.includes(a^u))){classes[i]|=x;continue outer}
    }
    classes.push(x)
 }
 return classes;
}
function overlay(A,B,needTouch,cb){
 let U=union(A),W=union(B),ca=blocks(A,16383),cb2=blocks(B,W).sort((x,y)=>pc(y)-pc(x)),images=new Int32Array(14);
 function go(k,occ){
    if(k===cb2.length){
      if(needTouch&&pc(occ&U)<4)return;
      let C=B.map(w=>{let t=0;for(;w;w&=w-1)t|=images[31-Math.clz32(w&-w)];return t});
      if(C.some(b=>A.includes(b)))return;
      let touches=C.some(b=>A.some(a=>pc(a&b)===4));
      if(touches!==needTouch)return;
      cb(A.concat(C));return;
    }
    let c=cb2[k],l=pc(c);
    function project(j,left,M){
       if(!left){
          let r=c;for(let z=M;z;z&=z-1){images[31-Math.clz32(r&-r)]=z&-z;r&=r-1}
          go(k+1,occ|M);return;
       }
       if(j===ca.length)return;
       let u=ca[j]&~occ;
       project(j+1,left,M);
       for(;u&&left;u&=u-1){
         M|=u&-u;left--;project(j+1,left,M)
       }
    }
    project(0,l,0);
 }
 go(0,0);
}
function c3Overlay(){
 let X=[31,47,55],P=[X],stats=[];
 for(let k=2;k<=3;k++){
   let stats0=0,H=new Map(),C=new Map();
   for(let A of P)overlay(A,X,false,B=>{stats0++;if(k===3&&!smallD0(B))return;let id=quick(B);if(!H.has(id))H.set(id,B)});
   for(let A of H.values()){let key=canon(A);if(!C.has(key))C.set(key,A)}
   stats.push([k,stats0,H.size,C.size]);P=[...C.values()];
 }
 return {stats,P}
}


function c3info(A){
 let C=[],Q=[],H=[];
 for(let i=0;i<9;i+=3){
   let U=A.slice(i,i+3),T=U.reduce((s,m)=>s&m),P=union(U)^T;
   C.push({T,P});Q.push(...bits(P).map(x=>x|T));
   for(let x of bits(P))for(let y of bits(T))H.push((T^y)|x);
 }
 if(new Set(H).size<27)return 'share';
 if(C.some(({T})=>H.includes(T)))return 'core';
 let cap=new Int8Array(16384);
 for(let h of H){
   for(let y of bits(16383^h)){
     let t=h|y;
     if(++cap[t]>=3&&!Q.includes(t))return 'bad';
   }
   for(let x of bits(h))if(++cap[h^x]>6)return 'pair'
 }
 let all=bits(16383),H0=all.map(x=>A.filter(y=>x&y).length),M=all.map(x=>sum(C.map(({T})=>+(!!(T&x))))),P=all.map(x=>sum(C.map(({P})=>+(!!(P&x)))));
 let need=H0.map((d,i)=>d===0?3:d===1?2:d===2?2:d===3?1:0);
 let W=all.map((x,i)=>{
   let m=M[i],h=P[i];
   if(!m)return 4;
   if(m===3)return 0;
   let size=92+3*m+h,lim=h<3-m?97:98;
   return Math.min(4,lim-size);
 });
 let r1=W.reduce((s,w)=>s+(w<1?w*(w-1)/2+1-w:0),0);
 if(r1>5)return 'r1';
 let C10=[],forced=new Set();
 for(let x of A)for(let y of A)if(x<y&&!(x&y)){
    let U=x|y;
    if(C10.some(t=>t.U===U))continue;
    let L=A.filter(z=>(z&U)===z),f=L.filter(z=>A.includes(z^U)).length/2;
    let cand=L.map(z=>z^U).filter(z=>!A.includes(z)&&!Q.some(t=>(t&z)===t));
    if(!cand.length||cand.length*3<f)return 'D10';
    if(cand.length===1)forced.add(cand[0]);
    C10.push({U,f,cand});
 }
 let r=sum(need);
 if(r>5*(5-r1))return 'low';
 return {A,C,Q,H,H0,M,P,W,need,r1,C10,r,forced:[...forced]};
}

function coarse(r){
 let surv=[];
 for(let R1=r.r1;R1<=5;R1++)for(let R3=0;R3<=5-R1;R3++)for(let T=0;T<=1;T++){
  let P=5-R1-R3-T*3;if(P<0)continue;
  let avail=5*P+5*T+3*R3+R1;
  let need=r.H0.reduce((s,d,i)=>s+(d===0?3:d===2||d===3?2:0),r.r1);
  if(need>avail)continue;
  if(P===5&&r.H0.filter(x=>!x).length>1)continue;
  if(T===1&&R1===0&&R3===0&&r.H0.filter(x=>!x).length>2)continue;
  let order=r.H0.map((d,i)=>i).filter(i=>r.H0[i]<=3).sort((i,j)=>r.H0[i]-r.H0[j]);
  let cache=new Map();
  function rec(k,p,t,a,b){
    if(k===order.length)return true;
    let key=(((k*30+p)*6+t)*18+a)*7+b;
    if(cache.has(key))return false;
    let i=order[k],d=r.H0[i];
    for(let x=0;x<=Math.min(P,p);x++)for(let u=0;u<=Math.min(T,t);u++)for(let y=0;y<=Math.min(R3,a);y++)for(let z=0;z<=Math.min(R1,b);z++){
      if(d===3&&x+u+y<2||d===2&&x+u+y+z<2)continue;
      if(d===0){
         if(x+u+y+z<3)continue;
         if(u){if(x+y+z<=1)continue;}
         else if(x===1&&y<=3||x===2&&y<=2||x>=3&&x<=4&&y===0)continue;
      }
      if(rec(k+1,p-x,t-u,a-y,b-z))return true;
    }
    cache.set(key,true);return false;
  }
  if(rec(0,5*P,5*T,3*R3,R1-r.r1))surv.push([R1,R3,P,T])
 }
 return surv;
}

function countSign(r,profile,cap=2e6,cb=null){
 let [R1,R3,p,T]=profile;
 if(T||R1>1||R1&&R3)throw Error('coarse profile');
 let nb=R3+p,pm=(1<<p)-1,bm=((1<<R3)-1)<<p,B=bits(pm|bm),H0=r.H0;
 const id=x=>31-Math.clz32(x),Z=Array.from({length:14},(_,j)=>j);
 let opts=Z.map(j=>Array.from({length:1<<nb},(_,i)=>i).filter(s=>{
    let x=pc(s&pm),a=pc(s&bm);
    if(H0[j]===0){
       if(x+a<3)return false;
       if(x===1&&a<=3||x===2&&a<=2||x===3&&!a||x===4&&!a)return false;
    }
    if((H0[j]===2||H0[j]===3)&&x+a<2)return false;
    return true;
 }));
 let together=Z.map(j=>r.A.reduce((s,e)=>s|(e>>j&1?e:0),0));
 let order=[],used=0;
 for(let j of Z){
   let v=Z.filter(i=>!(used>>i&1)).sort((i,k)=>opts[i].length-opts[k].length+pc(used&together[i])-pc(used&together[k])||H0[i]-H0[k]||i-k)[0];
   order.push(v);used|=1<<v;
 }
 let masks=Array(14).fill(0),A=Array(nb).fill(0),R=B.map(x=>x&pm?5:3);
 const lower=order.map((v,i)=>order.slice(i).reduce((s,j)=>s+Math.min(...opts[j].map(pc)),0));
 let req=Array.from({length:nb},()=>0),neg=Array.from({length:14},(_,v)=>r.A.filter(w=>w>>v&1));
 let visits=0,hits=0,counts=Array(15).fill(0),full=0,halt=false;
 function rec(d,total){
    if(++visits>cap)throw Error("budget "+profile);counts[d]++;
    if(d===14){
       full++;
       if(new Set(A.slice(0,p)).size!==p)return false;
       for(let {T:t,P} of r.C){
         let clean=[];
         for(let x of bits(t)){
            let e=t^x;
            if(r.A.filter(a=>(a&e)===e).length>3)continue;
            let y=e&-e,z=e^y,g=masks[id(y)]&masks[id(z)];
            clean.push(g);
         }
         if(clean.length===3&&clean.every(m=>!m))return false;
         if(clean.includes(0)&&clean.some(m=>!(m&pm)&&pc(m&bm)===1))return false;
       }
       hits++;return cb?.(A.slice(),masks.slice())||false;
    }
    if(total<lower[d])return false;
    let v=order[d],need=0,forbid=0,eq=0;
    for(let j=0;j<nb;j++){
       if(R[j]===14-d)need|=1<<j;
       if(!R[j])forbid|=1<<j;
       if(j&&j!==p&&A[j]===A[j-1])eq|=1<<j;
    }
    next:for(let x of opts[v]){
       if((need&~x)||(x&forbid)||x&eq&~(x<<1))continue;
       if(total-pc(x)<(lower[d+1]||0))continue;
       let demands=[];
       for(let b=x&bm;b;b&=b-1)if(req[id(b&-b)]&~x)continue next;
       for(let a=0;a<d;a++){
          let w=order[a];if(together[v]>>w&1)continue;
          let z=masks[w]&x;
          if(!(z&bm)&&popx[z&pm]%2)continue next;
          if(popx[z&bm]===1&&popx[z&pm]===1){let b=id(z&bm),j=id(z&pm);if(A[b]&~A[j])continue next;demands.push([b,z&pm]);}
       }
       for(let b=x&pm;b;b&=b-1){
          let j=id(b&-b),C=A[j]|1<<v;
          for(let a of neg[v])if(popx[C&a]>3)continue next;
       }
       let copy=demands.length?req.slice():null;for(let [b,u] of demands)req[b]|=u;
       masks[v]=x;
       for(let b=x;b;b&=b-1){let j=id(b&-b);A[j]|=1<<v;R[j]--}
       if(rec(d+1,total-pc(x)))return true;
       for(let b=x;b;b&=b-1){let j=id(b&-b);A[j]^=1<<v;R[j]++}
       if(copy)req=copy;
       masks[v]=0;
    }
    return false;
 }
 halt=rec(0,5*p+3*R3);
 return {visits,full,hits,halt,counts,order};
}

function forcePos(A,D){
 let M=A.concat(D),Ten=new Set(),W=new Map(),C=[];
 for(let n of M)for(let m of M)if(!(n&m))Ten.add(n|m);
 for(let U of Ten){
   let tot=0,need=0;
   for(let v of M)if((v&U)===v){
      if(M.includes(U^v))tot+=(A.includes(v)?-1:2)*(A.includes(U^v)?-1:2);
      else if(A.includes(v))need++;
   }
   if(tot>2*need)return ['D10',U,tot/2,need];
 }
 return ['ok'];
}

function verify(){
 const {P,stats}=c3Overlay();
 let screens={},pass=0,totals={},cases=0,mineffective=99,residual=[];
 for(let A of P){
    let r=c3info(A);
    if(typeof r==="string"){screens[r]=(screens[r]||0)+1;continue}
    pass++;
    let need=r.H0.reduce((s,d)=>s+(d===0?3:d===2||d===3?2:0),r.r1);
    mineffective=Math.min(mineffective,need);
    for(let z of coarse(r)){
       cases++;
       let key=z.join(''),s=totals[key]??={profiles:0,visits:0,full:0,eligible:0,ten:0,path:0};
       s.profiles++;
       if(z[3])throw Error('unclassified tripled quintic');
       if(key==='0500'&&r.H0.filter(x=>!x).length===5){s.path++;continue}
       let row=countSign(r,z,Infinity,(D,masks)=>{
          if(key!=='0050'||forcePos(A,D)[0]!=='D10')throw Error("open signed placement "+A+" / "+D);
          s.ten++;
          return false;
       });
       s.visits+=row.visits;s.full+=row.full;s.eligible+=row.hits;
       if(row.hits)residual.push({A,z,hits:row.hits});
    }
 }
 return {stats,screens,pass,mineffective,cases,totals,residual};
}
if(typeof module!=='undefined'&&module.exports)module.exports=verify;
verify;