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

function links(G,n,t){
 let D=new Int8Array(1<<n),R=new Set();
 for(let z of G){let x=z.charCodeAt(0);R.add(x);for(let u=x;u;u&=u-1){let v=u&-u;D[v]++;D[x^v]++;}}
 let L=[];let o=extend12(R,t,Y=>{
   let a=new Uint16Array(n),d=new Int8Array(n);
   for(let i=0;i<Y.length;i++){let p=Y[i],v=p&-p,w=p^v,x=31-Math.clz32(v),y=31-Math.clz32(w);
    ++d[x];++d[y];a[x]|=w;a[y]|=v;}
   let ok=true,h=0;for(let i=0;i<n;i++){if(d[i]>6)ok=false;if(d[i]>4)h+=d[i]-4;}
   if(!ok)return;
   L.push({a,d});
 },{n,limit:D});
 return {D,L,o};
}

const PC=new Int8Array(4096);
for(let i=1;i<PC.length;i++)PC[i]=PC[i&(i-1)]+1;
function lowPart(P){
 let s={roots:0,generated:0,links:0,nodes:0,cases:0,trials:0,lists:0,max:0,pairs:0,degrees:0,codegrees:0};
 for(let G of P)if(G.length===75||G.length===76){
   ++s.roots;
   function dom(m){
     let {D,L,o}=links(G,12,m);++s.generated;
     s.links+=L.length;s.nodes+=o.calls;s.max=Math.max(s.max,L.length);return {D,L};
   }
   let pack=dom(G.length===75?21:20),D=pack.D;
   function buckets(L,w,only){
    let B=new Map();
    ++s.cases;
    for(let A of L){
     let m=0,ok=true;
     for(let t=0;t<12;t++){
       let v=D[1<<t],q=v+A.d[t];
       if(q<20||q>28){ok=false;break;}
       if(A.d[t]<6&&v>=13+w&&q<=27)m|=1<<t;
     }
     if(!ok||PC[m]<w)continue;
     ++s.trials;
     function rec(u,m,z){
      if(!z){
       if(only&&!only.has(u))return;
       if(!B.has(u))B.set(u,[]);
       B.get(u).push(A);++s.lists;
       return;
      }
      for(let x=m;PC[x]>=z;x&=x-1){
       let y=x&-x;
       rec(u|y,x&~(y|A.a[31-Math.clz32(y)]),z-1);
      }
     }
     rec(0,m,w);
    }
    return B;
   }
   function join(M,N){
    for(let [W,U] of M){
     let V=N.get(W);if(!V)continue;
     for(let i=0;i<U.length;i++){
      let a=U[i];
      outer:for(let j=0;j<(M===N?i:V.length);j++){
       let b=V[j];++s.pairs;
       for(let t=0;t<12;t++){
         let m=W>>t&1,g=D[1<<t]+a.d[t]+b.d[t]+m;
         if(g<26||g>28||m&&(a.a[t]&b.a[t]))continue outer;
       }
       ++s.degrees;
       for(let t=0;t<12;t++)for(let u=0;u<t;u++)if(D[1<<t|1<<u]+(a.a[t]>>u&1)+(b.a[t]>>u&1)>6)continue outer;
       ++s.codegrees;
       let R=Array.from(G,x=>x.charCodeAt(0));
       for(let t=0;t<12;t++){
         if(W>>t&1)R.push(12288|1<<t);
         for(let u=0;u<t;u++){
           if(a.a[t]>>u&1)R.push(4096|1<<t|1<<u);
           if(b.a[t]>>u&1)R.push(8192|1<<t|1<<u);
         }
       }
       throw Error("low-loss G survivor "+JSON.stringify(R));
      }
     }
    }
   }
   if(G.length===75){
    let S=buckets(pack.L,5);join(S,S);
    let Y=buckets(pack.L,6);if(Y.size){let X=dom(20);join(Y,buckets(X.L,6,Y));}
   }else {
    let S=buckets(pack.L,6);join(S,S);
   }
 }
 return s;
}
function lowShard(P,k,count=40){
 let R=P.filter((g,i)=>i%count===k);
 let x=layer(R,11),y=layer(x.output,12);
 return {k,count,start:R.length,stats:[x.stat,y.stat],end:lowPart(y.output)};
}
if(typeof lowOutput==='function')lowOutput(lowShard,run,lowPart);
