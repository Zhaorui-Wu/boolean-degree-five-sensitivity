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
const PC=new Int8Array(2048);
for(let i=1;i<PC.length;i++)PC[i]=PC[i&(i-1)]+1;
function pairs(G,n=10,probe=false){
 let w=n-7,{D,L,o}=links(G,n,n===10?14:17);
 let stat={L:L.length,calls:o.calls,pairs:L.length*(L.length-1)/2,candidate:0,small:0,big:0,cliques:0,final:0};

 const E=Array.from({length:L.length},()=>new Map());
 const buf=new Uint16Array(2048);
 function cand(a,b,d,e,size){
    let m=0;
    for(let t=0;t<n;t++)if(!(a[t]&b[t])&&d[t]+e[t]<=n-size)m|=1<<t;
    if(PC[m]<size)return 0;
    let c=0;
    for(let A=m;PC[A]>=size;A&=A-1){
     let x=A&-A,r=31-Math.clz32(x);
     for(let B=A&~(x|a[r]|b[r]);PC[B]>=size-1;B&=B-1){
      let y=B&-B,s=31-Math.clz32(y);
      for(let C=B&~(y|a[s]|b[s]);PC[C]>=size-2;C&=C-1){
       let z=C&-C,t=31-Math.clz32(z);if(size===3){buf[c++]=x|y|z;continue;}
       for(let F=C&~(z|a[t]|b[t]);PC[F]>=size-3;F&=F-1){
        let v=F&-F,j=31-Math.clz32(v);if(size===4){buf[c++]=x|y|z|v;continue;}
        for(let J=F&~(v|a[j]|b[j]);J;J&=J-1)buf[c++]=x|y|z|v|(J&-J);
       }
      }
     }
    }
    return c;
 }
 for(let i=0;i<L.length;i++){
   let a=L[i].a,d=L[i].d;
   for(let j=0;j<i;j++){
    let m=cand(a,L[j].a,d,L[j].d,w+1);
    if(!m)continue;
    ++stat.big;let z=buf.slice(0,m);E[i].set(j,z);E[j].set(i,z);
   }
 }
 let row=new Int16Array(n);
 function check(I,A){
   ++stat.cliques;
   let m=I.length;
   for(let t=0;t<n;t++){
     let g=D[1<<t];for(let x of I)g+=L[x].d[t];
     if(g>28||g+(m===3?2:4)<26)return;
     row[t]=g;
   }
   ++stat.candidate;
   let lists=[],F=[];
   for(let i=0;i<m;i++)for(let j=0;j<i;j++){
     let W=i===1?A:E[I[i]].get(I[j]);
     if(!W || !W.length)throw Error("empty W");
     lists.push([i,j,W]);
   }
   lists.sort((a,b)=>a[2].length-b[2].length);
   function rec(i){
     if(i===lists.length){
       ++stat.final;
       let R=Array.from(G,w=>w.charCodeAt(0));let Z=[];
       for(let x=0;x<m;x++){
         Z[x]=1<<(n+x);
         let a=L[I[x]].a;
         for(let t=0;t<n;t++)for(let u=0;u<t;u++)if(a[t]>>u&1)R.push(Z[x]|1<<t|1<<u);
       }
       for(let j=0;j<F.length;j++){
        let [a,b]=lists[j];for(let u=F[j];u;u&=u-1)R.push(Z[a]|Z[b]|(u&-u));
       }
       if(R.length===122)verify(R);else if(R.length===121&&m===4){verify(R.concat(Z[0]|Z[1]|Z[2]));verify(R.concat(Z[0]|Z[1]|Z[3]));}else throw Error("edge accounting");
       return;
     }
     for(let W of lists[i][2]){
       let ok=true;F[i]=W;
       for(let t=0;t<n;t++){
         let g=row[t]+(W>>t&1);
         if(g>28||g+(lists.length-i-1)<26){ok=false;break;}
       }
       if(!ok)continue;
       for(let x=W;x;x&=x-1)++row[31-Math.clz32(x&-x)];
       rec(i+1);
       for(let x=W;x;x&=x-1)--row[31-Math.clz32(x&-x)];
     }
   }
   rec(0);
 }
 function verify(R){
   let P=new Int8Array(16384),H=new Int8Array(16384);
   for(let t of R){
    if(P[t])throw Error("duplicate triple");P[t]=1;
    for(let x=t;x;x&=x-1){let v=x&-x;++P[v];++P[t^v];}
    for(let v=1;v<16384;v*=2)if(!(t&v)&&++H[t|v]>2)return;
   }
   for(let x=1;x<16384;x*=2){
    if(P[x]<26||P[x]>28)return;
    for(let y=1;y<x;y*=2)if(P[x|y]>6||P[x]+P[y]-P[x|y]<48)return;
   }
   throw Error("near26 survivor "+JSON.stringify(R));
 }
 for(let k=0;k<L.length;k++){
   if(E[k].size<2)continue;
   function apex(U,l){
    for(let i of U)for(let j of U)if(i<j){
      let count=cand(L[i].a,L[j].a,L[i].d,L[j].d,w);
      if(count){
        ++stat.small;check(n===11?[i,j,k]:[i,j,k,l],buf.slice(0,count));
      }
      if(n===10&&l<i&&E[i].has(j))check([i,j,k,l],E[i].get(j));
    }
   }
   if(n===11)apex(Array.from(E[k].keys()),-1);
   else for(let l of E[k].keys())if(k<l){
     let U=[];for(let i of E[k].keys())if(E[l].has(i))U.push(i);
     if(U.length>=2)apex(U,l);
   }
 }
 return stat;
}
function near(P,n){
 let D={roots:0};
 for(let G of P)if(G.length===(n===10?42:57)){
  D.roots++;
  let q=pairs(G,n);for(let k in q)D[k]=(D[k]||0)+q[k];
 }
 return D;
}
function nearShard(P,k,count=40){
 let R=P.filter((g,i)=>i%count===k);
 let Q=near(R,10);
 let {stat,output}=layer(R,11);
 let N=near(output,11);
 return {k,count,Q,stat,N};
}
if(typeof nearOutput==='function')nearOutput(nearShard,run);
