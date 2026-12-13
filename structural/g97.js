"use strict";
function extend12(R,target,visit,opts={}) {
 const orderN=opts.n||12;
 const U=Array.from({length:orderN},(_,i)=>1<<i),P=[];
 for(let i=0;i<orderN;i++)for(let j=i+1;j<orderN;j++)P.push(U[i]|U[j]);
 if(opts.limit)for(let j=P.length-1;j>=0;j--)if(opts.limit[P[j]]>=6)P.splice(j,1);
 const conflict=(x,y)=>!!(x&y)&&R.has(x|y);
 const score=new Map(P.map(x=>[x,P.filter(y=>conflict(x,y)).length]));
 P.sort((x,y)=>score.get(y)-score.get(x));
 const n=P.length,forbid=Array.from({length:n},()=>new Int32Array(3));
 const pairsThrough=Array.from({length:n},()=>[]);
 for(let i=0;i<n;i++){
   let x=P[i];
   for(let j=0;j<n;j++)if(i!==j&&x&P[j]){
     if(conflict(x,P[j]))forbid[i][j>>5]|=1<<(j&31);
     else {
       let k=P.indexOf(x^P[j]);if(k>j)pairsThrough[i].push((j<<8)|k);
     }
   }
 }
 let calls=0,count=0;
 const order=Array.from({length:target},()=>new Int8Array(n)),colors=order.map(()=>new Int8Array(n));
 let chosen=new Int16Array(target);
 function branch(d,a,b,c){
   ++calls;
   let J=order[d],C=colors[d],len=0,g=0,r=a,s=b,t=c,required=target-d;
   while(r||s||t){
    let x=r,y=s,z=t;++g;
    while(x||y||z){
      let i=x?31-Math.clz32(x&-x):y?63-Math.clz32(y&-y):95-Math.clz32(z&-z);
      J[len]=i;C[len++]=g;
      if(i<32)r^=1<<i;else if(i<64)s^=1<<(i&31);else t^=1<<(i&31);
      x&=forbid[i][0];y&=forbid[i][1];z&=forbid[i][2];
    }
   }
   for(let h=len-1;h>=0;--h){
     if(C[h]<required)break;
     let i=J[h];
     if(i<32)a^=1<<i;else if(i<64)b^=1<<(i&31);else c^=1<<(i&31);
     chosen[d]=P[i];
     if(required===1){++count;visit(chosen);continue;}
     // An otherwise compatible pair of remaining candidates may not complete a triangle.
     for(let l=0;l<pairsThrough[i].length;l++){
       let jk=pairsThrough[i][l],j=jk>>8,k=jk&255;forbid[j][k>>5]^=1<<(k&31);forbid[k][j>>5]^=1<<(j&31);
     }
     branch(d+1,a&~forbid[i][0],b&~forbid[i][1],c&~forbid[i][2]);
     for(let l=0;l<pairsThrough[i].length;l++){
       let jk=pairsThrough[i][l],j=jk>>8,k=jk&255;forbid[j][k>>5]^=1<<(k&31);forbid[k][j>>5]^=1<<(j&31);
     }
   }
 }
 const m=k=>k<=0?0:k>=32?-1:(1<<k)-1; branch(0,m(n),m(n-32),m(n-64));return {calls,count};
}



const targets=[0,0,0,1,2,4,8,13,20,30,42,57,75,97];
const rng=n=>Array.from({length:n},(_,i)=>i);
const sort=A=>A.sort((x,y)=>x-y);
const V=n=>rng(n).map(i=>1<<i);
function layer(parent,n,cb=null,flags={}){
 let target=targets[n],q=1<<(n-1),vert=V(n),stat={n,parent:parent.length,branches:0,nodes:0,trials:0,mindeg:0,canonical:0,noniso:0,reps:0,classes:{}};
 const map=new Map(),output=[];
 const D=new Int16Array(1<<n),Z=new Uint8Array(1<<n),C=new Int16Array(1<<n);
 function onclass(H,d){
  output.push(H);
  ++stat.reps;
  stat.classes[H.length]=(stat.classes[H.length]||0)+1;
  if(cb)cb(H,d);
 }
 function testiso(H,I,G,J){
  let xs=Array.from(vert),P=new Int16Array(1<<n);
  for(let t of G)C[t]=1;
  let cand=vert.map(x=>vert.filter(y=>I[31-Math.clz32(x)]===J[31-Math.clz32(y)]));
  xs.sort((x,y)=>cand[31-Math.clz32(x)].length-cand[31-Math.clz32(y)].length);
  const E=new Int16Array(1<<n);
  for(let t of G)for(let v of vert)if(v&t)++E[t^v];
  function go(k,U){
   if(k===n)return true;
   let x=xs[k];
   outer:for(let y of cand[31-Math.clz32(x)]){
     if(U&y)continue;
     for(let j=0;j<k;j++){
       let w=xs[j],e=P[w]|y;
       if(D[w|x]!==E[e])continue outer;
       for(let i=0;i<j;i++)if(Z[w|x|xs[i]]!==C[e|P[xs[i]]])continue outer;
     }
     P[x]=y;
     if(go(k+1,U|y))return true;
   }
   return false;
  }
  let ok=go(0,0);
  for(let t of G)C[t]=0;
  return ok;
 }
 function visit(R,k,Y){
  ++stat.trials;
  for(let i=0;i<k;i++){
    let p=Y[i],a=p&-p,b=p^a;
    ++D[a];++D[b];++D[p];++D[q|a];++D[q|b];
  }
  D[q]=k;
  work:{
   for(let x of vert)if(D[x]<k||D[x]>30)break work;
   if(n>=11)for(let i=0;i<k;i++)if(D[q|(Y[i]&-Y[i])]>6||D[q|(Y[i]^(Y[i]&-Y[i]))]>6)break work;
   ++stat.mindeg;
   let I=new Float64Array(n);
   for(let x of vert){
     let r=[];for(let y of vert)if(x!==y)r.push(D[x|y]);
     r.sort((x,y)=>x-y);
     let s=0;for(let v of r)s=s*13+v;
     I[31-Math.clz32(x)]=s;
   }
   for(let x of vert)if(D[x]===k&&I[31-Math.clz32(x)]>I[31-Math.clz32(q)])break work;
   ++stat.canonical;
   let H=R.concat(Array.from(Y,e=>e|q));
   let B=new Int32Array(n);
   for(let t of H)for(let obs=t;obs;obs&=obs-1){
    let x=obs&-obs,r=t^x,u=r&-r,v=r^u;
    let lo=Math.min(I[31-Math.clz32(u)],I[31-Math.clz32(v)]),hi=Math.max(I[31-Math.clz32(u)],I[31-Math.clz32(v)]);
    let h=Math.imul((lo^(lo/4294967296))|0,73856093)^Math.imul((hi^(hi/4294967296))|0,19349663)^Math.imul(D[r],83492791);
    h=(h^(h>>>16))|0;
    B[31-Math.clz32(x)]+=Math.imul(h,0x45d9f3b)^(h>>>9);
   }
   let min=2**31;
   for(let x of vert)if(D[x]===k&&I[31-Math.clz32(x)]===I[31-Math.clz32(q)])min=Math.min(min,B[31-Math.clz32(x)]);
   if(B[n-1]!==min)break work;
   let key=String.fromCharCode(...new Uint16Array(B.sort().buffer)),pool=map.get(key);
   if(pool){
    for(let t of H)Z[t]=1;
    let distinct=!pool.some(O=>testiso(H,I,Array.from(O.H,x=>x.charCodeAt(0)),O.I));
    for(let t of H)Z[t]=0;
    if(!distinct)break work;
    ++stat.noniso;
   }else map.set(key,pool=[]);
   H=String.fromCharCode(...H);pool.push({H,I});
   onclass(H,I);
  }
  for(let i=0;i<k;i++){
    let p=Y[i],a=p&-p,b=p^a;
    --D[a];--D[b];--D[p];--D[q|a];--D[q|b];
  }
 }
 for(let G of parent){let R=Array.from(G,x=>x.charCodeAt(0));
  D.fill(0);for(let t of R)for(let x=t;x;x&=x-1){let v=x&-x;++D[v];++D[t^v];}
  if(n>=11&&vert.some(x=>vert.some(y=>x!==y&&D[x|y]>6)))continue;
  let H=new Set(R);
  for(let k=Math.max(0,target-R.length);k<=Math.min(Math.floor(3*R.length/(n-3)),Math.floor((n-1)**2/4));k++){
   if(n>=11&&vert.some(x=>x!==q&&D[x]<k-6))continue;
   if(n===13&&(k+R.length!==97||k<19))continue;
   ++stat.branches;
   if(!k){visit(R,0,[]);continue;}
   let t=extend12(H,k,Y=>visit(R,k,Y),{n:n-1,limit:n>=11?D:null});
   stat.nodes+=t.calls;
  }
 }
 return {stat,output};
}
function run(max=9,report=console.log){
 let P=[String.fromCharCode(7)];
 for(let n=4;n<=max;n++){let {stat,output}=layer(P,n);report(stat);P=output;}
 return P;
}

(function(){
function degree(R,n){
 let d=new Int16Array(n);
 for(let x of R)while(x){++d[31-Math.clz32(x&-x)];x&=x-1;}
 return d;
}
function goodmin(H,Y,n,k){
 let d=H.slice();
 for(let j=0;j<Y.length;j++){
   let m=Y[j];
   ++d[31-Math.clz32(m&-m)];
   ++d[31-Math.clz32(m&(m-1))];
 }
 for(let i=0;i<n;i++)if(d[i]<k)return false;
 return true;
}
const rng=n=>Array.from({length:n},(_,i)=>i),sum=L=>L.reduce((a,b)=>a+b,0),bits=m=>V.filter(v=>v&m),faces=m=>bits(m).map(v=>m^v);
const V=rng(14).map(i=>1<<i),EE=[],TT=[],QQ=[],SS=[];
for(let i=1;i<16384;i++){let l=bits(i).length; if(l>=2&&l<=5)[EE,TT,QQ,SS][l-2].push(i)}
function deg(H){let d=new Int16Array(1<<14);for(let e of H)for(let v of V)if(v&e){d[v]++;d[e^v]++}return d}
const charge=x=>x>0?x*(x+1)/2:0;
function rawB(H,Z=TT){
 const D=deg(H),A=new Set(H),n=130-H.length;
 if(EE.some(e=>D[e]>6))return null;
 let S=sum(EE.map(e=>(6-D[e])**2));
 let P=sum(V.map(v=>charge(D[v]-28))),M=0,T=0,C=new Int16Array(16384),B=new Int16Array(16384);
 for(let t of TT){
  let d=sum(faces(t).map(e=>D[e]))-15;C[t]=d;
  M+=charge(d);T+=charge(d+(+A.has(t)));
  if(A.has(t))for(let v of V)if(!(t&v))++B[t|v];
 }
 let K=sum(QQ.map(q=>Math.max(0,B[q]-2)));let top=[S+2*P+2*M-392+3*K,S+2*P+2*M-374+2*K,2*(T+P)-28+K,P+T-5];
 let opts=[];
 if(top[2]>0||top[3]>0)return {top,opts};
 for(let t of Z)if(!A.has(t)&&!faces(t).some(e=>D[e]>=6)){
  let c=V.filter(v=>!(t&v)&&B[v|t]>=2).length;if(!c)continue;
  let s=2*C[t]-3,p=sum(bits(t).map(v=>Math.max(0,D[v]-27)));
  let m=charge(C[t]+3)-charge(C[t]),a=charge(C[t]+4)-charge(C[t]);
  for(let e of faces(t))for(let v of V)if(!(t&v)){
    let u=e|v;
    m+=Math.max(0,C[u]+1);a+=Math.max(0,C[u]+1+(+A.has(u)));
  }
  opts.push({t,c,cost:[s+3*c+2*(p+m),s+2*c+2*(p+m),c+2*(p+a),p+a]});
 }
 return {top,opts};
}
function search(H){
 let nodes=0,solution=null,root={};
 function go(U,X){
   ++nodes;
   
   let n=130-U.length,x=rawB(U,X);if(!x)return;
   let {top,opts}=x;
   if(opts.length<n||top.slice(2).some(v=>v>0))return;
   if(!n){if(top.some(v=>v>0))return;throw Error("surviving extension "+JSON.stringify(U));}
   let cuts=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[0,1,1,0],[0,1,2,0],[1,0,1,0],[1,0,2,0],[0,1,1,1],[1,0,1,2]];
   for(let [a,b,c,d]of cuts){
      let dot=z=>a*z[0]+b*z[1]+c*z[2]+d*z[3];
      let cost=opts.map(y=>dot(y.cost)).sort((p,q)=>p-q);
      let m=dot(top)+sum(cost.slice(0,n-1));
      if(m+cost[n-1]>0)return;
      opts=opts.filter(y=>m+dot(y.cost)<=0);
   }
   opts.sort((a,b)=>a.cost[0]-b.cost[0]);
   if(nodes===1)root={top,choices:opts.length};
   for(let i=0;i<=opts.length-n;i++){
     go(U.concat(opts[i].t),opts.slice(i+1).map(y=>y.t));
     
   }
 }
 go(H);
 return {nodes,solution,root};
}
const V14=Array.from({length:14},(_,i)=>1<<i),E14=[],T14=[];
for(let i=0;i<14;i++)for(let j=0;j<i;j++){
 E14.push(1<<i|1<<j);
 for(let k=0;k<j;k++)T14.push(1<<i|1<<j|1<<k);
}
function evalG(H){
 let D=new Int16Array(16384);
 for(let t of H){
  D[t]=1;
  for(let x=t;x;x&=x-1){let v=x&-x;++D[v];++D[t^v];}
  for(let v of V14)if(!(v&t))++D[t|v];
 }
 let S=0,R=0;
 for(let e of E14)S+=(6-D[e])**2;
 for(let v of V14)if(D[v]>28)R+=(D[v]-28)*(D[v]-27)/2;
 let A=[],B=[],C=[];
 for(let t of T14)if(!D[t]){
  let price=0,k=-33;
  for(let v of V14)if(!(v&t)&&D[t|v]===2)++price;
  if(!price)continue;
  for(let x=t;x;x&=x-1)k+=2*D[t^(x&-x)];
  A.push(k+3*price);B.push(k+2*price);C.push(price);
 }
 let n=130-H.length,sum=a=>a.sort((x,y)=>x-y).slice(0,n).reduce((s,t)=>s+t,0);
 return [S,S+sum(A),S+sum(B),sum(C),R];
}

function last(P){
 let r={roots:P.length,branches:0,nodes:0,links:0,min:0,tests:0,dfs:0};
 for(let G of P){
   let R=Array.from(G,t=>t.charCodeAt(0)),D=deg(R);
   if(V.slice(0,13).some(x=>D[x]<19||D[x]>30))continue;
   ++r.branches;
   let e=extend12(new Set(R),25,Y=>{
     ++r.links;
     let d=degree(R,13);
     for(let p of Y){let a=p&-p,b=p^a;d[31-Math.clz32(a)]++;d[31-Math.clz32(b)]++;}
     if(d.some(k=>k<25||k>30))return;
     let H=R.concat(Array.from(Y,t=>t|8192));
     let x=deg(H);if(EE.some(p=>x[p]>6))return;
     ++r.min;
     let [S,L,M,K,Z]=evalG(H);
     if(L+2*Z>392||M+2*Z>374||K+2*Z>28)return;
     ++r.tests;
     r.dfs+=search(H).nodes;
   },{n:13,limit:D});
   r.nodes+=e.calls;
 }
 return r;
}
function shard(P,k,count=40,progress=null){
 let start=P.filter((x,i)=>i%count===k),R=start,stats=[];
 for(let n=11;n<=13;n++){
  let {stat,output}=layer(R,n);stats.push(stat);R=output;
  if(progress)progress(stat);
 }
 return {k,count,start:start.length,stats,end:last(R)};
}
if(typeof shardOutput==='function')shardOutput(shard,run);
})();
