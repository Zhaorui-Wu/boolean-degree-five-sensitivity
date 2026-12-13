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

const nsub=(a,n)=>n===0?[[]]:a.flatMap((x,i)=>nsub(a.slice(i+1),n-1).map(U=>[x,...U]));
const F=q=>bits(q).map(x=>x^q);

const waste=A=>sum(bits(union(A)).map(v=>Math.max(0,degree(A,v)-3)));
const degree=(A,v)=>A.filter(t=>t&v).length;
const sub=(a,b)=>(a&b)===a;
const charge=z=>z<=0?0:z*(z+1)/2;

const V=bits(16383);
function add(U,k=5){
 const C=[16383];let L=C;
 for(let a of U)L=L.flatMap(c=>[c&a,c&~a]).filter(x=>x);
 let out=[];
 function go(i,r,q){
  if(!r){out.push(q);return;}
  if(i===L.length)return;
  let v=0;
  for(let u=L[i];;u&=u-1){
    go(i+1,r-pc(v),q|v);
    if(!u||pc(v)===r)break;v|=u&-u;
  }
 }
 go(0,k,0);return out;
}
function more(U,sep,n){
 let L=U;
 for(let k=0;k<n;k++){
   let M=new Map();
   for(let A of L)for(let r of add(A)){
    if(A.includes(r)||A.slice(0,sep).some(q=>pc(q&r)>=4)||k&&!A.slice(sep).some(q=>pc(q&r)===4))continue;
    let B=A.concat(r);if(waste(B)>8)continue;
    M.set(canon(B),B);
   }
   L=[...M.values()];
 }
 return L;
}

const cap=U=>sum([...moments(U).values()].map(x=>Math.floor(x/2)));
const keep=U=>{
 if(cap(U)<4)return false;
 let x=0,y=0,low=0;
 for(let v of V){
   let n=degree(U,v);
   if(!n)x++;
   if(n===1)y++;
 }
 return x<=4&&2*x+y<=10;
};
function prefix(p){
 let n=+p[0],U=[[31]];
 for(let i=1;i<n;i++)U=next(U).filter(A=>waste(A)<=8);
 let src=U;
 for(let i=1;i<p.length-1;i++){
   let k=+p[i];
   let need=4-sum([...p.slice(i)].map(a=>+a===1?0:+a===2?1:3));
   src=src.filter(A=>cap(A)>=need);
   src=more(src,n,k);n+=k;
 }
 let k=+p[p.length-1],need=4-(k===1?0:1);
 return src.filter(U=>cap(U)>=need);
}


const ALL=16383;
const SUB=Array.from({length:16384},()=>[]);
function subs(m,n){
 if(n<0||n>pc(m))return [];
 return SUB[m][n]||=nsub(bits(m),n).map(union);
}
const weight=i=>i<7?1:2;
// If 1 or 2 heavy supports still missing, require each missing one inside 
// a ten-set when even all the other missing supports would not suffice.
function requireC(N,r,P=1){
 let inside=ALL;
 for(let i=0;i<N.length;++i)for(let j=0;j<i;++j)if(!(N[i]&N[j])){
    let D=N[i]|N[j],bal=0,top=0;
    for(let k=0;k<N.length;++k)if(sub(N[k],D)){
      let l=N.indexOf(N[k]^D);
      if(l<0){let w=weight(k);bal+=w;if(top<w)top=w;}
      else if(l<k)bal-=weight(k)*weight(l);
    }
    if(bal+2*r+P*(r?2:top)<0)return 0;
    if(r&&bal+2*(r-1)+P*(r>1?2:top)<0)inside&=D;
 }
 return inside;
}
function hard3(x,y,z){
 return pc(x&~(y|z))>=3||pc(y&~(x|z))>=3||pc(z&~(x|y))>=3||pc(x&y&z)===3&&pc(x|y|z)===6;
}
function run(p,opts={}){
 const systems=opts.list,t=Date.now(),stat={p,systems:systems.length,pre:0,as:0,bs:0,tests:0,partial:0,term:{},opens:0,examples:[]};
 for(let j=opts.k||0;j<systems.length;j+=(opts.count||1)){
   let U=systems[j];
   let X=ALL^union(U),y=0,F0=0;
   let T0=U[0]&U[1]&U[2],P0=(U[0]|U[1]|U[2])^T0,W=U[3]&U[4];
   let forceS=!!(T0&W);
   if(pc(T0&W)>1||forceS&&X)continue;
   let by=V.map(v=>U.filter(u=>u&v));
   let cn=Array(7).fill(0);
   for(let i=0;i<14;i++){
     let e=by[i],v=1<<i;
     if(e.length===1)y|=v;
     cn[e.length]|=v;
     if(e.length===3&&(hard3(...e)||pc(e[0]&e[1]&e[2])===3&&pc(e[0]|e[1]|e[2])===7))F0|=v;
   }
   if(X&&!requireC(U,0)||!requireC(U,2))continue;
   let mand=(X|y),H=0;
   if(2*pc(X)+pc(y)+pc(F0)>15)continue;
   ++stat.pre;
   let Q=[...moments(U)].filter(([q,m])=>m>=2);
   let old=waste(U),eligible=ALL^X;
   let highs=ALL^(X|y|cn[2]);
   for(let A of add(U)){
      if(!sub(X,A)||U.includes(A)||pc(A&T0)>(X?1:2)||pc(A&T0)===3)continue;
      let wa=old+pc(A&highs);if(wa>8)continue;

      let m1=X|(y&~A),m2=(y&A)|(cn[2]&~A),m3=F0&~A;
      for(let v=cn[2]&A;v;v&=v-1){
        let bit=v&-v,[e,f]=by[31-Math.clz32(bit)];
        if(hard3(e,f,A))m3|=bit;
      }
      if(pc(m1)>5||2*pc(m1)+pc(m2|m3)>10||forceS&&m1)continue;
      let bMin=2*pc(m1)+pc(m2|m3),needP=m1|(m2&~A)|(X?(m3&~A):0);
      for(let v=m2&A;v;v&=v-1){
        let u=v&-v,t=by[31-Math.clz32(u)][0];
        if(pc(t&A)>=3)needP|=u;
      }
      let needB=(pc(m1)===3||bMin===8)?m1|m2|m3:m1;
      let canB=pc(m1)<=3&&bMin<=8;
      if(bMin===8&&pc(m1)<3)needB=m1;
      let canP=pc(needP)<=5;
      if(!canB&&!canP)continue;
      let req=canB?canP?needB&needP:needB:needP;
      let N=U.concat(A),L=requireC(N,1);
      if(!sub(req,L)||pc(L)<5)continue;
      ++stat.as;
      let hl=ALL^(m1|m2);
      for(let br of subs(L&~req,5-pc(req))){
        let B=br|req;
        if(B<=A||U.includes(B)||sub(W,A)&&sub(W,B))continue;
        let touch=((pc(A&B)===4&&!sub(W,A)&&!sub(W,B)?A&B:A|B)|W)&T0;
        if(pc(touch)>1||touch&&(m1||m2&~B))continue;
        let cost=wa+pc(B&hl);
        if(cost>8)continue;
        ++stat.bs;
        let D=m1|(m2&~B),T=m3&~B;
        if(touch&&pc(touch|T)>1||pc(D|T)>5||pc(D|T)>3&&!sub(needP,B))continue;
        if(cost>6&&(D&cn[2]))continue;
        for(let v=m2&B;v;v&=v-1){
          let bit=v&-v,[e,f]=by[31-Math.clz32(bit)];
          if(hard3(e,f||A,B))T|=bit;
        }
        if(pc(D|T)>5)continue;
        ++stat.tests;
        let F=N.concat(B);
        if(!requireC(F,0,1))continue;
        let e=0,markA=false,markB=false;
        for(let [q,n] of Q){
           let a=sub(q,A),b=sub(q,B);
           if(a&&!b)markA=true;
           if(!a&&b)markB=true;
           if(!a&&!b)e+=n>>1;
        }
        if(e+markA+markB<4)continue;
        ++stat.partial;
        terminal(F,by,D,T,A,B,Q,stat,opts,touch);
      }
   }
 }
 stat.sec=(Date.now()-t)/1000;
 return stat;
}


const hcache=new Map();
function cap5(L){
 let code=L.reduce((n,x)=>n*8+Math.min(x,6)+1,0);
 if(hcache.has(code))return hcache.get(code);
 let R=-1;
 // A subset of edges is free iff its degrees are all <= 2. 
 if(L.some(x=>x<0))return -1;
 let Q=[];
 for(let i=0;i<5;i++)for(let j=0;j<i;j++)Q.push([i,j]);
 let dp=new Int8Array(1024);
 for(let m=0;m<1024;m++){
   let d=[0,0,0,0,0],size=0;
   for(let u=m;u;u&=u-1){let [i,j]=Q[31-Math.clz32(u&-u)];++d[i];++d[j];++size;}
   if(d.some(x=>x>2)){
      let z=20;
      for(let u=m;u;u&=u-1)z=Math.min(z,1+dp[m^(u&-u)]);
      dp[m]=z;
   }
   if(size>8||d.some((x,i)=>x>L[i]))continue;
   if(size+d.filter((x,i)=>x<L[i]).length<7)continue;
   if(dp[m]>R)R=dp[m];
 }
 hcache.set(code,R);return R;
}
function forced(N,P){
 const known=P?[P]:[];
 for(let i=0;i<N.length;i++)for(let j=0;j<i;j++)if(!(N[i]&N[j])){
    let D=N[i]|N[j],bal=0,pos=[];
    for(let k=0;k<N.length;k++)if(sub(N[k],D)){
      let u=N[k]^D,l=N.indexOf(u);
      if(l<0){bal+=weight(k)*(1+ +(u===P));pos.push(u);}
      else if(l<k)bal-=weight(k)*weight(l);
    }
    if(bal===0)for(let x of pos)if(!known.includes(x))known.push(x);
 }
 return known;
}
function board(N,p,X,Q){
 let A=N[7],B=N[8],P=p==='P'?X:0;
 let K=forced(N,P);
 const limit=q=>{
   let m=0;for(let j=0;j<N.length;j++)if(sub(q,N[j]))m+=weight(j);
   for(let k of K)if(sub(q,k))m-=1+ +(k===P);
   return 2+Math.floor(m/2);
 };
 let da=cap5(F(A).map(limit)),db=cap5(F(B).map(limit));
 if(da<0||db<0)return null;
 let h=da+db;

 return {limit,h};
}

function options(L){
 const M=moments(L), Q=[],k=L.length;for(let [q,m]of M)if(m>=2)Q.push(q);
 let n=1<<Q.length,D=new Int8Array(n),capAll=16383,starAll=16383,count=0;
 function go(i,P,N,E,m){
  if(L.some(s=>[...P].filter(x=>sub(x,s)).length>7))return;
  if(i<Q.length){
    go(i+1,P,N,E,m);
    let q=Q[i];
    for(let t of F(q).concat(M.get(q)>=4?[0]:[])){
     if(P.has(t))continue;
     let T=F(q).filter(y=>y!==t);
     if(T.some(y=>N.has(y)))continue;
     go(i+1,new Set([...P,...T]),new Set([...N,t]),E.concat([T]),m|(1<<i));
    }
    return;
  }
  for(let [q,b]of M)if((b<2||!(m>>Q.indexOf(q)&1))&&F(q).filter(t=>P.has(t)).length>2)return;
  let best=100,cap=0;
  function search(Y){
   if(Y.length>best)return;
   for(let e of E){
    let T=e.filter(t=>!Y.includes(t)); if(T.length<=2)continue;
    for(let t of T)search(Y.concat(t));
    return;
   }
   if(Y.length<best)cap=0;
   best=Y.length;
   if(best===3)cap|=Y.reduce((a,b)=>a&b);
  }
  search([]);
  if(best>D[m])D[m]=best;
  if(best===3){
    let star=0;
    for(let K of nsub(L,3)){
     let t=K.reduce((a,b)=>a&b);
     if(pc(t)===3&&pc(union(K))===6&&N.has(t)&&bits(union(K)^t).every(x=>M.get(t|x)===2&&(m>>Q.indexOf(t|x)&1)))star|=t;
    }
    capAll&=cap;starAll&=star;++count;
  }
 }
 go(0,new Set(),new Set(),[],0);
 for(let i=0;i<n;i++)for(let j=1;j<n;j*=2)if(i&j)D[i]=Math.max(D[i],D[i^j]);
 let T=L.reduce((a,b)=>a&b);
 return {Q,k,D,T,capAll,starAll,count};
}


const memo=new Map();
function optionMemo(rows){let k=rows.join(',');if(!memo.has(k))memo.set(k,options(rows));return memo.get(k);}


function check43(N,p,X,A,B,Q,opts){
 const M=board(N,p,X,Q);if(!M)return 'forced';
 const {limit,h}=M;
 let T=N[0]&N[1]&N[2],P=(N[0]|N[1]|N[2])^T,W=N[3]&N[4];
 if(limit(W)<3+ +(sub(W,A)||sub(W,B))||h<4+ +(sub(W,A)||sub(W,B)))return "cost";
 let no=forcedTriple(N,p,X);if(!no)return "triple";
 for(let x of bits(P)){
   if(limit(T|x)<3||F(T|x).some(t=>t!==T&&no.has(t)))return "mandatory";
 }
 let Y=N.slice(3);if(p!=="S")Y.push(X);
 if(!F(T).some(e=>Y.some(w=>sub(e,w))))return "pair";
 if(p==="B"&&X===T&&F(T).some(e=>!Y.some(w=>w!==T&&sub(e,w))))return "only";
 for(let v of bits(T)){
   let Z=Y.filter(w=>v&w);
   if(!Z.length)return "core";
   if(Z.some(w=>pc(T&w)>1))continue;
   if(Z.length===1&&Z[0]!==A&&Z[0]!==B)return "lone";
   let all=ALL^(T|P),ok=false;
   function nb(x){return union(Z.filter(w=>x&w))&all&~x}
   for(let x of bits(all))for(let y of bits(all))if(x<y&&pc(nb(x)&nb(y))>=2)ok=true;
   if(!ok)return "square";
 }
 return '';
}
function disj(F,P){
 let n=F.length;
 for(let j=0;j<n;j++)for(let i=0;i<j;i++)if(!(F[i]&F[j])){
   let u=F[i]|F[j],d=0;
   for(let k=0;k<n;k++)if(sub(F[k],u)){
     let t=F[k]^u,l=F.indexOf(t);
     if(l<0)d+=weight(k)*(1+ +(t===P));
     else if(k<l)d-=weight(k)*weight(l);
   }
   if(d<0)return false;
 }
 return true;
}
function terminal(N,by,D,T,A,B,Q,stat,opts,touch){
 let X=D|T|touch,need=pc(X),canP=!touch,canB=!touch&&need<=3,canS=need<=1;
 const arr=[];
 for(let v of bits(D)){
   let m=N.filter(t=>t&v),[x,y]=m,n=pc(x&y),h=+(x===A)+ +(y===A||y===B);
   arr.push([v,x,y,n,h]);
   if(!h||n===4||h===1&&n===3)canP=false;
   
   canS=false;
 }
 if(!canP&&!canB&&!canS)return;
 function add(p,X){
   let k=p+'all';
   stat.term[k]=(stat.term[k]||0)+1;
   let test=check43(N,p,X,A,B,Q,opts);
   if(!test&&p==="B"&&arr.some(([v,x,y,n,h])=>n===1&&h===1&&pc((X^v)&x)===0&&pc((X^v)&y)===1))test="B2110";
   if(!test&&p==="P"&&arr.some(([v,x,y,n,h])=>n===1&&h===1&&pc((X^v)&x)===1&&pc((X^v)&y)===3))test="P110130";
   k=p+(test||('open'+diag([N,p,X])));stat.term[k]=(stat.term[k]||0)+1;
   if(!test){
     stat.opens++;
     if(stat.examples.length<(opts.max||10))stat.examples.push([N,p,X]);
   }
 }
 if(canP){
   let C=new Int16Array(16384);
   for(let t of N)for(let u=t;u;u&=u-1)C[u&-u]|=t;
   let z=ALL;
   for(let v=X;v;v&=v-1)z&=C[v&-v];
   if(sub(X,z))outer:for(let r of subs(z^X,5-need)){
     let P=X|r;if(N.includes(P))continue;
     for(let u=r;u;u&=u-1)if(!sub(P,C[u&-u]))continue outer;
     if(!disj(N,P))continue;
     add('P',P);
   }
 }
 if((canB||canS)&&disj(N,0)){
   if(canB)outer:for(let r of subs(ALL^X,3-need)){
     let b=X|r;
     for(let [v,x,y,m,h] of arr){
       let e=b^v;
       if(m===4&&!(e&(x|y)))continue outer;
       if(m===1&&(!h&&!(e&(x|y))||h===1&&!(e&x)&&pc(e&y)===1))continue outer;
     }
     add('B',b);
   }
   if(canS)for(let r of subs(ALL^X,1-need))add('S',X|r);
 }
}


function extension(U,p){
 let k=+p[p.length-1],W=more([U],U.length,k);
 return W.filter(Z=>keep(Z)&&pc(ALL^union(Z))<=3);
}

function piece(p,R,lo,hi){
 let G={p,lo,hi,z:0,pre:0,as:0,bs:0,tests:0,partial:0,term:{},opens:0,examples:[]};
 let count=0;
 for(let j=lo;j<hi;++j){
   let U=extension(R[j],p),r=run(p,{list:U,max:3,p});
   for(let k of ['pre','as','bs','tests','partial','opens'])G[k]+=r[k];
   G.z+=U.length;
   for(let [k,v]of Object.entries(r.term))G.term[k]=(G.term[k]||0)+v;
   if(r.opens&&G.examples.length<8)G.examples.push([j,...r.examples[0]]);
 }
 return G;
}
if(typeof receive==='function')receive(prefix,piece);

function diag([N,p,X]){
 let out=[];
 for(let v of V){
    let M=N.filter(t=>t&v),[a,b,c]=M;
    if(M.length===2){
      let h=+(N.indexOf(a)>=7)+ +(N.indexOf(b)>=7),m=pc(a&b);
      let E=pc(a&b&(X^v)),k=pc(a&X&~b),r=pc(b&X&~a);
      out.push(p+[h,m,E,k,r].join(''));
    }
 }
 return sortStr([...new Set(out)]).join(',');
}
const sortStr=A=>A.sort((a,b)=>a<b?-1:a>b?1:0);

function forcedTriple(N,p,X){
 let P=p==='P'?X:0,known=forced(N,P),all=N.concat(known),D=new Map();
 for(let i=0;i<all.length;i++){
   let t=all[i],w=i<N.length?-weight(i):t===P?2:1;
   for(let u of subs(t,3)){
    let a=D.get(u)||[0,0];
    a[0]+=w;if(w%2)a[1]^=t^u;
    D.set(u,a);
   }
 }
 let no=new Set();
 for(let [t,[x,r]] of D){
   let b=+(p==='B'&&X===t);
   let m=x+pc(r)/2+ +(pc(r)===2&&all.includes(t|r));
   if(m>5+b)return null;
   if(m>1+b)no.add(t);
 }
 return no;
}
function parityBound(N,p,X,A,B,Q){
 let no=forcedTriple(N,p,X);if(!no)return 'triple';
 let M=board(N,p,X,Q);if(!M)return 'forced';
 let {h,limit}=M;
 let la=0,lb=0,Y=[];
 for(let [q,n] of Q){
   let a=sub(q,A),b=sub(q,B),f=F(q).filter(t=>!no.has(t));
   if(a&&!b&&limit(q)>=4&&f.length===4)la|=q;
   if(b&&!a&&limit(q)>=4&&f.length===4)lb|=q;
   if(!a&&!b&&limit(q)>=3&&f.length>=3)Y.push(f.length===3?f:[]);
 }
 h=Math.min(h,4+ +!!la+ +!!lb);
 if(h+Y.length<8)return 'less';
 function cover(V){
    if(!V.length)return 0;
    let score=100;
    for(let t of V[0])score=Math.min(score,1+cover(V.filter(e=>!e.includes(t))));
    return score;
 }
 let F1=Y.filter(a=>a.length);
 return h+Y.length-F1.length+cover(F1)<8?'parity':'';
}
