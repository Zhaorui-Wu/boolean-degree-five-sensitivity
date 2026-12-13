function at3(){
 let M=[{"m":6,"T":[7,13,19,25,38,44,50,56],"s":[0,0,0,0,0,0],"z":[0,0,0,0,0,0,0]},{"m":7,"T":[7,13,19,25,38,50,76,88,100,112],"s":[0,0,-1,0,-1,0,0],"z":[0,0,0,0,0,0,0,0]},{"m":8,"T":[7,13,19,25,38,50,76,100,152,176,200,224],"s":[0,0,-1,-1,-1,-1,0,0],"z":[0,0,0,0,0,0,0,0,0]},{"m":9,"T":[7,13,19,25,50,70,98,140,196,280,304,352,392,448],"s":[0,-1,-1,-1,-1,0,-1,0,-1],"z":[0,0,0,1,0,0,0,0,0,0]},{"m":10,"T":[7,13,19,25,50,70,98,140,196,280,304,392,608,704,800,896],"s":[0,-1,-1,-1,-1,-1,-1,-1,-1,0],"z":[0,0,0,4,0,0,0,0,0,0,0]}],range=n=>Array.from({length:n},(_,i)=>i),idx=x=>31-Math.clz32(x),bits=x=>{let a=[];for(;x;x&=x-1)a.push(x&-x);return a},w=x=>x.toString(2).split('1').length-1, U=1023,L=[1024,2048,4096],D=range(8192).map(w),H=512
 function act(row){
    let {m,T}=row,A=range(m).map(i=>1<<i),V=Array(1024).fill(0),M=A.map(a=>T.filter(t=>t&a).length)
    for(let t of T)for(let i of bits(t))V[t-i]=1
    let R=[],p=[]
    function rec(rem){
       if(!rem){R.push(p.slice());return}
       let i=p.length
       outer:for(let y=rem;y;y&=y-1){let x=y&-y
          if(M[i]!=M[idx(x)])continue
          for(let j=0;j<i;j++)if(V[A[i]|A[j]]!=V[x|p[j]])continue outer
          for(let j=0;j<i;j++)for(let k=0;k<j;k++)if(T.includes(A[i]|A[j]|A[k])!=T.includes(x|p[j]|p[k]))continue outer
          p.push(x);rec(rem^x);p.pop()
       }
    }
    rec((1<<m)-1)
    return R
 }
 function catalog(row){
    let {m,T}=row,G=act(row),J=range(m),list=[]
    for(let i of J)for(let j of J){
       if(i==j||G.some(p=>idx(p[i])*m+idx(p[j])<i*m+j))continue
       let ord=J.filter(k=>k!=i&&k!=j),map=J.map(k=>1<<(k==i?10:k==j?11:ord.indexOf(k))),
        ts=T.map(t=>bits(t).reduce((a,x)=>a|map[idx(x)],0)),n=m-2,K=(1<<n)-1,
        F=L.slice(0,2).map(b=>ts.filter(t=>t&b).map(t=>t-b)),ee=F.map(A=>A.reduce((a,x)=>a|x,0)),deg=F.map(A=>A.length),h=ee[0]&2048?1:0,
        C=F.map((A,p)=>{
          let r=L[1-p],start=h?r:A[0]&-A[0],v=[start]
          while(v.length<A.length){let i=v.at(-1),j=v.at(-2)||0;v.push(A.find(x=>x&i&&!(x&j))-i)}
          return v
        }),aut=G.filter(p=>idx(p[i])==i&&idx(p[j])==j).map(p=>ord.map(k=>map[idx(p[k])]))
       let B=new Int8Array(128*2),U0=range(1<<n)
       for(let v of U0){let E=0;for(let x of bits(v))for(let y of bits(v))if(x<y&&ts.some(t=>(t&(x|y))==(x|y)))E++
         B[v]=1-D[v]+E-ts.filter(t=>(t&v)==t).length
       }
       list.push({m,i,j,n,K,ts,F,C,h,deg,ee,aut,B})
    }
    return {m,count:G.length,list}
 }
 let roots=M.map(catalog)
 return {M,range,idx,bits,w,U,L,D,H,act,catalog,roots}
}
function make3(E){
 let {D,idx,bits,U,H,L,range}=E,ALL=8192,sgn=Int8Array.from(D,w=>w&1?-1:1),
    lut=Uint8Array.from(D,w=>w<=2?1:0),ov=Array.from({length:8},(_,i)=>i<<10)
 let Y=range(512),R=range(8),tcnt=0
 function supports(P){return P} function project(P,short=false){
    let {tri,two}=supports(P),N=8*H,Z=new Int8Array(N)
    for(let t of tri)Z[(t&H-1)+(t>>1&3584)]=1
    for(let t of two)Z[(t&H-1)+(t>>1&3584)]=-1
    fwt(Z)
    let A=new Int8Array(H),B=new Int8Array(H),E=0,F=0,M=[0,0,0,0],J=[]
    for(let i=0;i<H;i++){
       let x=-32,y=32,p=D[i],r=p>7
       for(let j=0;j<8;j++){
          let q=Z[i+j*H],k=r?13-p-D[j]:p+D[j],l=k? -16:16,h=k?16:16
          if(k==1)l=h=0;if(k==2)h=0;
          if(x<l-q)x=l-q;if(y>h-q)y=h-q
       }
       if(y<x)return
       if((y-x)%16)throw Error('mod')
       let n=1+(y-x)/16;A[i]=x;B[i]=y;M[n]++
       E+=n==3?0:Math.min(x*x,y*y);F+=Math.max(x*x,y*y)
    }
    let base=54-two.length-tri.length,lo=Math.max(1,Math.ceil((E/H-base-10)/6)),hi=Math.min(2,Math.floor((F/H-base)/6))
    return {A,B,E:E/H,F:F/H,M,tri,two,base,Z,lo,hi}
 }
 function fwt(v){for(let k=1,n=v.length;k<n;k*=2)for(let b=0;b<n;b+=2*k)for(let a=b;a<b+k;a++){let e=v[a],f=v[a+k];v[a]=e+f;v[a+k]=e-f}return v}
 return {project,supports,fwt}
}
function run3(E,F){
 let {D,H}=E, N=8*H,M=N+H,{fwt}=F,kind=new Int8Array(M),lows=new Int8Array(N),scale=1/4096
 for(let i=0;i<M;i++){
    let k=(i<H?D[i]+1:D[i-H]);k+=1-(k&1)
    kind[i]=k==1?1:k==3?3:k==5?5:0
    if(i<N){let w=D[i%H]+D[i>>9];lows[i]=w<=2?-1:w>=11?1:2}
 }
 function prep(A){
    let {A:l,B:h,Z}=A,m0=new Int8Array(N),m1=m0.slice()
    for(let i=0;i<N;i++){
       let j=i&(H-1),w=lows[i]
       if(h[j]-l[j]==32){m0[i]=2;continue}
       if(l[j]+Z[i]==0)m0[i]=w
       if(h[j]>l[j]&&h[j]+Z[i]==0)m1[i]=w
    }
    return {m0,m1}
 }
 function run(A,opt={}){
    let {A:l,B:h,Z,base}=A,{m0,m1}=prep(A),η=opt.e??.3,γ=opt.g??.5,ν=opt.v??.5,α=opt.al??1.85,steps=opt.S??100,
         λ=1,δ=opt.δ??5,X=new Float64Array(M),U=X.slice(),Y=X.slice(),R=X.subarray(0,H),W=X.subarray(H),V=Y.subarray(0,H),K=Y.subarray(H),s=opt.s,ts=Date.now(),gap=0,
         r=new Float64Array(8),J=r.slice(),G=new Int8Array(8),ret=opt.ret||false,quiet=opt.quiet||false,T=[]
    function trans(y,dir=1){
       fwt(y.subarray(0,H));fwt(y.subarray(H))
       if(dir==1){for(let i=0;i<H;i++)y[i]/=H;for(let i=H;i<M;i++)y[i]/=N}
    }
    function test(){
       let d=Y
       for(let j=0;j<M;j++)d[j]=(X[j]-U[j])/η
       let t=-γ*base*.5-δ-(14-δ)*ν
       for(let i=0;i<H;i++){
          let b=l[i],c=h[i],p=8*(γ*b*.5-d[i])*b,q=8*(γ*c*.5-d[i])*c,free=c-b==32
          for(let j=i;j<N;j+=H){
             let v=16*d[j+H],a=m0[j],e=m1[j]
             if(free)q=Math.min(q,p)
             p-=a==2?Math.abs(v):v*a
             if(!free)q-=e==2?Math.abs(v):v*e
          }
          if(free){let u=0;for(let j=i;j<N;j+=H)u-=16*Math.abs(d[j+H]);p=u;q=8*Math.min((γ*b*.5-d[i])*b,(γ*c*.5-d[i])*c)}
          t+=(b==c?p:Math.min(p,q))*scale
       }
       trans(d)
       for(let j=0;j<M;j++){
           let k=kind[j],x=d[j]
           if(k==1){if(!j)x-=3*γ;t+=!j&&s?s*x:x>0?x:2*x}
           if(k==3)t+=x>0?-x:0
           if(k==5)t+=Math.min(0,x,(j<H?1-γ:ν)-x)
       }
       return t
    }
    let val=0
    for(let step=1;step<=steps;step++){
       for(let i=0;i<H;i++){
          let b=l[i],c=h[i]
          if(b==c){
             U[i]=b
             for(let j=i;j<N;j+=H){let a=m0[j];U[j+H]=a==2?Math.max(-16,Math.min(16,X[j+H])):16*a}
             continue
          }
          let free=c-b==32,sgn=free&&X[i]<0?-1:1,u=free?0:b/16,
              vv=8*(sgn*X[i]/16-u-η*γ*(u+.5)),dd=8
          for(let j=i,k=0;j<N;j+=H,k++){
             let a=m0[j],b=m1[j],v=r[k]=X[j+H]/16
             if(a==2){G[k]=1;J[k]=1-Math.abs(v)}
             else if(b==2){G[k]=-1;J[k]=Math.abs(v)}
             else{G[k]=0;if(a){vv+=1-v*a;dd++}else if(b){vv+=v*b;dd++}}
          }
          let p=.5
          for(let it=0;it<6;it++){
             let a=vv,b=dd
             for(let k=0;k<8;k++)if((p-J[k])*G[k]>0){a+=J[k];b++}
             let v=Math.max(0,Math.min(1,a/b));if(v==p)break;p=v
          }
          U[i]=sgn*16*(u+p)
          for(let j=i,k=0;j<N;j+=H,k++){
             let a=m0[j],b=m1[j],v=r[k]
             U[j+H]=16*(a==2?Math.max(p-1,Math.min(1-p,v)):b==2?Math.max(-p,Math.min(p,v)):a*(1-p)+b*p)
          }
       }
       if(step==steps||opt.chk&&!(step%opt.chk)){
          val=test();T.push([step,val])
          if(step==steps||val>(opt.stop??.01))break
       }
       for(let j=0;j<M;j++)Y[j]=2*U[j]-X[j]
       trans(Y)
       for(let j=0;j<M;j++){
          let k=kind[j],x=Y[j]
          Y[j]=k==0?0:k==1?!j&&s?s:Math.max(1,Math.min(2,x+(!j?3*γ*η:0))):k==3?Math.max(-1,Math.min(0,x)):x>=0?Math.min(1,x):Math.max(-1,Math.min(0,x+η*(j<H?1-γ:ν)))
       }
       trans(Y,-1);gap=0
       for(let j=0;j<M;j++){let a=Y[j]-U[j];X[j]+=α*a;gap+=a*a}
    }
    return {val,gap:gap*scale,T,ms:Date.now()-ts,...(ret?{X,U}:{})}
 }
 return {run,prep,kind,lows}
}
function p3(E,F){
 let {D,H}=E,{fwt}=F,I=Array.from({length:H},(_,i)=>i),T=I.filter(i=>D[i]==1||D[i]==2),Q=I.filter(i=>D[i]==3||D[i]==4)
 function run(A,opt={}){
    let {A:l,B:h,base,tri,two}=A,η=opt.e??.35,γ=opt.g??.5,α=opt.al??1.8,steps=opt.S??100,δ=opt.δ??5,δ0=opt.δ0??0,X=new Float64Array(H),U=X.slice(),Y=X.slice(),s=opt.s,ts=Date.now(),gap=0,R=[],val=0
    let B=20-two.length,P=36-tri.length,t=η*γ*8
    function test(){
       let v=0
       for(let j=0;j<H;j++){
          let d=Y[j]=(X[j]-U[j])/η,a=l[j],b=h[j]
          v+=Math.min((γ*a*.5-d)*a,(γ*b*.5-d)*b,b-a==32?0:1e6)
       }
       fwt(Y)
       let c=T.map(j=>Y[j]).sort((a,b)=>b-a),q=Q.map(j=>Y[j]).sort((a,b)=>a-b),vv=1e20
       for(let u=1;u<=2;u++)if(!s||s==u){
          let z=u*Y[0]-γ*H*.5*(base+6*u)
          for(let i=0;i<B+2*u;i++)z-=c[i]
          for(let i=0;i<P+u;i++)z+=q[i]
          for(let n=0;n<=δ;n++){
             if(n>=δ0)vv=Math.min(vv,z)
             z+=q[P+u+n]-q[q.length-1-n]-γ*H
          }
       }
       return (v+vv)/H
    }
    for(let step=1;step<=steps;step++){
       for(let i=0;i<H;i++){
          let a=l[i],b=h[i],x=X[i]
          if(a==b)U[i]=a
          else if(b-a==32)U[i]=x>t?Math.min(16,x-t):x<-t?Math.max(-16,x+t):0
          else U[i]=Math.max(a,Math.min(b,x-η*γ*(a+8)))
       }
       if(step==steps||opt.chk&&!(step%opt.chk)){val=test();R.push([step,val]);if(step==steps||val>(opt.stop??.001))break}
       for(let j=0;j<H;j++)Y[j]=2*U[j]-X[j];fwt(Y)
       Y[0]=s||Math.max(1,Math.min(2,Y[0]/H+3*γ*η))
       for(let j=1;j<H;j++){
         let k=D[j],x=Y[j]/H
         Y[j]=k<=2?Math.max(-1,Math.min(0,x)):k<=4?x>=0?Math.min(1,x):Math.max(-1,Math.min(0,x+(1-γ)*η)):0
       }
       fwt(Y);gap=0
       for(let j=0;j<H;j++){let a=Y[j]-U[j];X[j]+=α*a;gap+=a*a}
    }
    return {val,gap:gap/H,R,ms:Date.now()-ts,...(opt.ret?{X,U}:{})}
 }
 return {run}
}
"use strict";
const pc=new Int8Array(8192);for(let j=1;j<8192;j++)pc[j]=1+pc[j&(j-1)];
const ix=x=>31-Math.clz32(x);
const arr=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const sub=(a,b)=>!(b&~a);
const masks=(a,m)=>arr(a+1).filter(i=>sub(a,i)&&pc[i]===m);
const W=1023,L=8191,Marks=[1024,2048,4096],V=masks(W,1),E=masks(W,2),T=masks(W,3),Q=masks(W,4),EL=masks(L,2),TL=masks(L,3);
function oct(a,b,c){let r=[];for(let i of a)for(let j of b)for(let k of c)r.push((1<<i)|(1<<j)|(1<<k));return r}
function template(mode) {
 const a=mode===3?0:4,g=mode===3?[1,4]:[0,1],f=[2,3],b=[6,5,4,0][mode],F=[...new Set([...oct(g,f,[11,a]).map(y=>y|1024),...oct(g,f,[10,b]).map(y=>y|2048),...oct([4,5],[6,7],[8,9]).map(y=>y|4096)])].sort((x,y)=>x-y);
 return {F,mode};
}

function supports(F){let c=new Int8Array(8192);for(let q of F)for(let u=q;u;u=(u-1)&q)c[u]++;
 let two=EL.filter(x=>x>=1024&&c[x]===5);
 if(!EL.every(x=>x<1024||!c[x]||c[x]===4||c[x]===5))throw Error("bad");
 return {tri:F,two}}
let E0=at3(),F0=make3(E0),A=p3(E0,F0),B=run3(E0,F0);

function sole(E){
 let {M,act,range,idx,bits,D,L}=E;
 function table(T,n){
   let e=new Int8Array(1<<n);e[0]=-1;
   for(let x of T) {
     e[x]=1;
     for(let u of bits(x)){e[u]=1;e[x^u]=-1;}
   }
   for(let i=1;i<e.length;i*=2)for(let j=0;j<e.length;j+=2*i)for(let k=j;k<j+i;k++)e[k+i]+=e[k];
   return e;
 }
 let shapes=M.map((r)=>{
   let G=act(r),{m,T}=r,idxs=range(m),base=table(T,m),
      R=idxs.filter(i=>!G.some(p=>p[i]<1<<i)).map(i=>{
        let w=1<<i,cy=T.filter(x=>x&w).map(x=>x^w),C=[bits(cy[0])[0],bits(cy[0])[1]],k=cy.length;
        while(C.length<k){
          let x=C.at(-1),y=C.at(-2);C.push(cy.find(t=>t&x&&!(t&y))^x);
        }
        let ord=[w,...C,...idxs.map(j=>1<<j).filter(x=>x!==w&&!C.includes(x))];
        function trans(A){return T.map(t=>bits(t).reduce((z,x)=>z|A[ord.indexOf(x)],0));}
        return {i,m,k,ord,trans};
      });
   let orbs=idxs.map((i,j)=>G.filter(p=>idxs.slice(0,j).every(a=>p[a]===1<<a)).map(p=>idx(p[i])));
   return {G,m,T,R,base,orbs}
 });
 function starts(i,j,f){
   for(let b of shapes[i].R)for(let c of shapes[j].R){
     if(b.k!==c.k)continue;
     let k=b.k,B=b.trans([2048,...range(b.m-1).map(a=>1<<a)]),db=table(B,12);
     let D=new Set;
     for(let direction of [1,-1])for(let off=0;off<k;off++){
       let A=[1024,...range(k).map(t=>1<<((k+off+t*direction)%k))];
       rec((1<<k)-1,b.m-1);
       function rec(used,n){
          if(A.length<c.m){
            for(let t=k;t<=n&&t<10;t++)if(!(used>>t&1)){
              A.push(1<<t);rec(used|(1<<t),Math.max(n,t+1));A.pop();
            }
            return;
          }
          let C=c.trans(A),sig=C.slice().sort((x,y)=>x-y).join();
          if(D.has(sig))return;
          D.add(sig);
          let dc=table(C,11),F=[],W=new Int8Array(1024),sum=new Int8Array(1024),lo=new Int8Array(1024),hi=lo.slice();
          for(let x=0;x<1024;x++){
            let u=db[x],v=dc[x],z=u+dc[x|1024];
            if(z!==v+db[x|2048])throw Error("inconsistent");
            let w=Math.max(0,u,v,z)-Math.min(0,u,v,z);
            if(w===2)F.push(x);
            if(w>2)return;
            W[x]=w;sum[x]=u+v+z;lo[x]=Math.min(0,u,v,z);hi[x]=Math.max(0,u,v,z);
          }
          f({B,C,k,F,W,n,b,c,lo,hi,sum});
       }
     }
   }
 }

 function perms(A,cb,j=0){
  if(j===A.length)return cb(A);
  for(let k=j;k<A.length;k++){
    [A[j],A[k]]=[A[k],A[j]];
    perms(A,cb,j+1);
    [A[j],A[k]]=[A[k],A[j]];
  }
 }
 function canon(i,j,D){
   let {b,c,n,B,C}=D,r=b.m-1,SG=[],best=null,current=null;
   let Q=C.filter(v=>!(v&1024));
   let T=Q.map(x=>bits(x).map(idx));
   for(let p of shapes[i].G)if(p[b.i]===1<<b.i){
     let map=b.ord.slice(1).map(x=>1<<(b.ord.indexOf(p[idx(x)])-1));
     perms(range(n-r).map(i=>1<<(i+r)),S=>{
       let P=map.concat(S),sig=T.map(([u,v,w])=>P[u]|P[v]|P[w]).sort((x,y)=>x-y).join();
       if(best===null||sig<best)best=sig;
       if(P.every((v,i)=>v===1<<i))current=sig;
       if(T.every(([u,v,w])=>Q.includes(P[u]|P[v]|P[w])))SG.push(P);
     })
   }
   if(current===null||!SG.length)throw Error("SG");
   return {key:b.i+":"+best,SG}
 }
 function cases(i,j){
  let L=[],seen=new Set;
  starts(i,j,D=>{
    let {key,SG}=canon(i,j,D);
    if(seen.has(key))return;seen.add(key);
    D.SG=SG;L.push(D);
  });
  return L;
 }
 function main(D,m,cb=null,hist=null){
   let {base,G,T}=shapes[m-6],q2=range(1<<m).filter(x=>base[x]===2||base[x]===-2).filter(x=>E.D[x]===3).map(x=>bits(x).map(idx));
   let R=range(10).map(i=>1<<i),{lo,hi,W,F}=D;
   let need=0;
   for(let x of R)if(lo[x]<0)need|=x;
   if(E.D[need]>m)return 0;
   let Z=F.filter(x=>x<512||E.D[x]<5);
   let what=x=> (need&x?1e5:0)+F.reduce((t,y)=>t+((y&x)?1<<(10-E.D[y]):0),0);
   R=R.map(x=>[x,what(x)-(x>=1<<D.n?1e6:0)]).sort((a,b)=>b[1]-a[1]).map(([x])=>x);
   
   let O=R.map(idx),SG=D.SG.filter(p=>p.some((x,t)=>x!==1<<t)).map(p=>O.slice(0,D.n).map(x=>idx(p[x])));
   let GM=G.map(p=>{let v=new Int16Array(513);for(let i=0;i<m;i++)v[1<<i]=p[i];return v});
   function valid(){
     for(let s of SG) nxt:for(let p of GM){
       for(let a=0;a<D.n;a++){
         let x=p[J[s[a]]],y=J[O[a]];
         if(x<y)return false;
         if(x>y)continue nxt;
       }
     }
     return true;
   }
   let N=0,Ns=0,J=new Int16Array(10);
   let check=R.map((x,i)=>{
    let p=R.slice(0,i+1).reduce((t,y)=>t|y,0);
    return Z.filter(y=>(y&x)&&!(y&~p)).map(y=> bits(y).map(idx));
   });
   let M=range(m),B=0,ids=0,cnt=0,Y=[];
   function rec(i,rem,H){
    if(i===D.n){if(E.D[rem]!==10-D.n)return;
      if(hist)hist.mid++;
      if(!valid())return;
      if(D.n<10){
        let p=rem;
        for(let l=D.n;l<10;l++){
          if(!p)throw Error("unused");
          J[O[l]]=p&-p;p&=p-1;
        }
        if(p)throw Error("excess");
        for(let l=D.n;l<10;l++)if(!local(l))return;
      }
      
      let P=Array(m).fill(0);for(let i=0;i<10;i++)if(J[i])P[idx(J[i])]=1<<i;
      if(m>=9)for(let t of q2){
        let v=P[t[0]]|P[t[1]]|P[t[2]];
        if(D.W[v])return;
        if(m===9&&D.W[v|1023^P.reduce((u,v)=>u|v,0)])return;
      }
      if(hist)hist.end++;
      if(cb)cb(J,T,D,P);
      N++;return;
    }
    let x=R[i],j=idx(x);
    if(!(need&x)&&E.D[rem]<10-i){
      J[j]=0;
      if(local(i))rec(i+1,rem,H);
    }
    for(let r=rem;r;r&=r-1){
       let v=r&-r,a=idx(v);
       if(H.some(p=>p[a]<v))continue;
       J[j]=v;
       if(local(i))rec(i+1,rem^v,H.length===1?H:H.filter(p=>p[a]===v));
    }
   }
   function local(i){
     for(let S of check[i]){
       let r=0;for(let t of S)r|=J[t];
       if(base[r])return false;
     }
     return true;
   }
   rec(0,(1<<m)-1,G);return N;
 }
 return {shapes,starts,table,cases,main}
}

function fastF(v){for(let a=0;a<512;a+=8)for(let j=a;j<a+1;j++){let x0=v[j+0],x1=v[j+1],x2=v[j+2],x3=v[j+3],x4=v[j+4],x5=v[j+5],x6=v[j+6],x7=v[j+7],y0=x0+x1,y1=x0-x1,y2=x2+x3,y3=x2-x3,y4=x4+x5,y5=x4-x5,y6=x6+x7,y7=x6-x7,z0=y0+y2,z1=y1+y3,z2=y0-y2,z3=y1-y3,z4=y4+y6,z5=y5+y7,z6=y4-y6,z7=y5-y7;v[j+0]=z0+z4;v[j+1]=z1+z5;v[j+2]=z2+z6;v[j+3]=z3+z7;v[j+4]=z0-z4;v[j+5]=z1-z5;v[j+6]=z2-z6;v[j+7]=z3-z7}for(let a=0;a<512;a+=64)for(let j=a;j<a+8;j++){let x0=v[j+0],x1=v[j+8],x2=v[j+16],x3=v[j+24],x4=v[j+32],x5=v[j+40],x6=v[j+48],x7=v[j+56],y0=x0+x1,y1=x0-x1,y2=x2+x3,y3=x2-x3,y4=x4+x5,y5=x4-x5,y6=x6+x7,y7=x6-x7,z0=y0+y2,z1=y1+y3,z2=y0-y2,z3=y1-y3,z4=y4+y6,z5=y5+y7,z6=y4-y6,z7=y5-y7;v[j+0]=z0+z4;v[j+8]=z1+z5;v[j+16]=z2+z6;v[j+24]=z3+z7;v[j+32]=z0-z4;v[j+40]=z1-z5;v[j+48]=z2-z6;v[j+56]=z3-z7}for(let a=0;a<512;a+=512)for(let j=a;j<a+64;j++){let x0=v[j+0],x1=v[j+64],x2=v[j+128],x3=v[j+192],x4=v[j+256],x5=v[j+320],x6=v[j+384],x7=v[j+448],y0=x0+x1,y1=x0-x1,y2=x2+x3,y3=x2-x3,y4=x4+x5,y5=x4-x5,y6=x6+x7,y7=x6-x7,z0=y0+y2,z1=y1+y3,z2=y0-y2,z3=y1-y3,z4=y4+y6,z5=y5+y7,z6=y4-y6,z7=y5-y7;v[j+0]=z0+z4;v[j+64]=z1+z5;v[j+128]=z2+z6;v[j+192]=z3+z7;v[j+256]=z0-z4;v[j+320]=z1-z5;v[j+384]=z2-z6;v[j+448]=z3-z7}return v}
function px3(E,F){
 let {D,H}=E,fwt=fastF,c=new Float64Array(45),q=new Float64Array(210),I=Array.from({length:H},(_,i)=>i),T=I.filter(i=>D[i]==1||D[i]==2),Q=I.filter(i=>D[i]==3||D[i]==4),P=262144,
 X=new Float64Array(H),U=X.slice(),Y=X.slice(),trans=t=>Math.floor((t+256)/512)
 function checker(A,opt={}){
    let {A:l,B:h,base,tri,two}=A,steps=opt.S??60,δ=opt.δ??3,ck=opt.ck??[2,4,8,16,32,60],B=20-two.length,W=36-tri.length,
        gap=0,best=-1e16,it=0
    X.fill(0)
    function test(){
       let v=0
       for(let j=0;j<H;j++){
          let d=Y[j]=8*(X[j]-U[j]),a=l[j],b=h[j]
          v+=Math.min((P*a-d)*a,(P*b-d)*b,b-a==32?0:1e15)
       }
       fwt(Y)
       for(let i=0;i<45;i++)c[i]=-Y[T[i]];for(let i=0;i<210;i++)q[i]=Y[Q[i]];c.sort();q.sort();let vv=1e15
       for(let u=1;u<=2;u++){
          let z=u*Y[0]-P*H*(base+6*u+2*δ+2)
          if(B+2*u<0||B+2*u>45||W+u+δ-2<0||W+u+2*δ-1>210)continue
          for(let i=0;i<B+2*u;i++)z+=c[i]
          z+=q[0];for(let i=0;i<W+u+δ-1;i++)z+=q[i]
          for(let n=0;n<δ;n++)z-=q[q.length-1-n]
          if(z<vv)vv=z
       }
       if(!Number.isSafeInteger(v+vv))throw Error('gap')
       return v+vv
    }
    for(let step=1;step<=steps;step++){
       for(let i=0;i<H;i++){
          let a=l[i],b=h[i],x=X[i],u
          if(a==b)u=P*a
          else if(b-a==32)u=x>2*P?Math.min(16*P,x-2*P):x<-2*P?Math.max(-16*P,x+2*P):0
          else u=Math.max(P*a,Math.min(P*b,x-P*(a+8)/4))
          U[i]=u;Y[i]=2*u-x
       }
       if(step==steps||ck.includes(step)){
          gap=test()
          if(gap>best)best=gap
          if(gap>0||step==steps)return [step,best]
          for(let j=0;j<H;j++)Y[j]=2*U[j]-X[j]
       }
       fwt(Y)
       Y[0]=Math.max(P,Math.min(2*P,trans(Y[0])+3*P/4))
       for(let j=1;j<H;j++){
         let k=D[j]
         if(k>4){Y[j]=0;continue}
         let x=trans(Y[j])
         Y[j]=k<=2?Math.max(-P,Math.min(0,x)):x>=0?Math.min(P,x):Math.max(-P,Math.min(0,x+P/4))
       }
       fwt(Y)
       for(let j=0;j<H;j++){
         X[j]+=Math.floor((9*(Y[j]-U[j])+2)/5)
         if(Math.abs(X[j])>1e9)throw Error('range')
       }
    }
 }
 return {checker}
}
function ux3(E,F,H0){
 let {D,H}=E,N=8*H,M=N+H,{fwt}=F,{prep,kind}=H0,range=n=>Array.from({length:n},(_,i)=>i), R0=range(H),R1=range(N).map(i=>H+i),J=[R0.filter(i=>kind[i]==3),R0.filter(i=>kind[i]==5),R1.filter(i=>kind[i]==1),R1.filter(i=>kind[i]==3),R1.filter(i=>kind[i]==5)]
 function exact(A,X,U,opt={}){
    let {A:l,B:h,Z,base,tri,two}=A,{m0,m1}=prep(A),η=opt.e??.3,γ=opt.g??.5,δ=opt.δ??5,
        P=65536,C=Math.round(γ*P/2),G=new Float64Array(M),truth=0
    for(let i=0;i<M;i++){G[i]=Math.round(P*(X[i]-U[i])/η);if(!(Math.abs(G[i])<=1e9))throw Error('range')}
    for(let i=0;i<H;i++){
       let v=1e15
       for(let r=l[i];r<=h[i];r+=16){
          let z=8*(C*r-G[i])*r
          for(let j=i;j<N;j+=H)if(!Z[j]&&!r||r+Z[j]==0){
             let x=G[j+H],w=(D[j&(H-1)]+D[j>>9])
             z-=16*(w<=2?-x:w>=11?x:Math.abs(x))
          }
          v=Math.min(v,z)
       }
       truth+=v
    }
    fwt(G.subarray(0,H));fwt(G.subarray(H))
    for(let i=0;i<H;i++)G[i]*=8
    let [t,q,s,u,v]=J.map(ids=>ids.map(i=>G[i]).sort((x,y)=>x-y)),best=1e15
    function price(L,n,m=0){
       if(n<0||m<0||n+m>L.length)throw Error('count')
       let a=0;for(let i=0;i<n;i++)a+=L[i];for(let i=0;i<m;i++)a-=L[L.length-1-i];return a
    }
    for(let a=1;a<=2;a++)for(let n=0;n<=δ;n++){
       if(20+2*a-two.length<0||36+a-tri.length+n<0)continue;let z=truth-N*C*(base+6*a+2*n)+a*G[0]+price(t,0,20+2*a-two.length)+price(q,36+a-tri.length+n,n)+price(s,s.length)+price(s,3-a)+price(u,0,84-2*a)+price(v,82-a-n,14-n)
       if(!Number.isSafeInteger(z))throw Error('unsafe')
       best=Math.min(best,z)
    }
    return best
 }
 function solve(A,opt={}){
    let o={ret:true,...opt},r=H0.run(A,o),gap=exact(A,r.X,r.U,o)
    return {val:r.val,gap,g:gap/(65536*N),ms:r.ms}
 }
 return {exact,solve}
}
let ZZ=sole(E0),ppx=px3(E0,F0),uuu=ux3(E0,F0,B);
function projS(d,m) {
 let {m:bM}=d.b,{m:cM}=d.c;
 let known=[...d.B.map(x=>x|1024),...d.C.filter(x=>!(x&1024)).map(x=>x|2048)];
 let a=supports(known),tri=known.length+2*m-4,two=a.two.length+2*m-12,base=54-tri-two;
 let {lo,hi,sum}=d,U=Uint8Array,L=new Int8Array(512*5),H=new Int8Array(512*5);
 for(let x=0;x<512;x++)for(let v=-2;v<=2;v++){
   let i=512*(v+2)+x,y=1023^x;
   let l=Math.max(-1-lo[x]-Math.min(v,0),pc[x]<2?1-pc[x]:-1),
       h=Math.min(1-hi[x]-Math.max(v,0),pc[x]<=2?+(x===0):1);
   for(let z=y;z>=0&&pc[y]<=2;z=-1){
     // hick: p(X+bcd) shift g=all bc, not given by sum; lo/hi reversed at y determines it
     let g=lo[x]-lo[y]+v;
     l=Math.max(l,(pc[y]<2?1-pc[y]:-1)-g);
     h=Math.min(h,+(y===0)-g);
   }
   L[i]=16*l+4*sum[x]+8*v;H[i]=16*h+4*sum[x]+8*v;
 }
 let wz=ZZ.shapes[m-6].base,Z=new Int16Array(512),
     A=new Int8Array(512),B=A.slice(),r={A,B,base,tri:{length:tri},two:{length:two}};
 function run(J){
  let E=0,F=0;
  for(let x=0;x<512;x++){
   let j=x?(Z[x]=Z[x&(x-1)]|J[ix(x&-x)]):0,v=512*(wz[j]+2)+x,l=L[v],h=H[v]; 
   if(l>h)return;
   A[x]=l;B[x]=h;
   E+=h-l===32?0:Math.min(l*l,h*h);F+=Math.max(l*l,h*h);
  }
  r.E=E/512;r.F=F/512;
  r.lo=Math.max(1,Math.ceil((r.E-base-8)/6),tri-36-1,Math.ceil((two-20)/2));r.hi=Math.min(2,Math.floor((r.F-base-8)/6));
  return r;
 }
 function raw(P){
    let F=known.concat(ZZ.shapes[m-6].T.map(z=>4096|E0.bits(z).reduce((y,t)=>y|P[ix(t)],0)));
    return {F,P:supports(F)};
 }
 return {run,raw,tri,two};
}

function block(i,j){
 if(!(6<=i&&i<=j&&j<=10))throw Error("range");
 let L=ZZ.cases(i-6,j-6);
 function code(J){let r=0;for(let v of J)r=11*r+(v?ix(v)+1:0);return r.toString(36)}
 function decode(x){let v=parseInt(x,36),J=new Int16Array(10);for(let i=9;i>=0;i--){let t=v%11;v=(v-t)/11;J[i]=t?1<<(t-1):0}return J}
 function row(h,m,tail=false){
  if(!L[h]||m<6||m>10)throw Error("case");
  if(j===10||m<j||L[h].n===10)return [h,m,"blocked"];
  let d=L[h],M=projS(d,m),hist={mid:0,end:0},r=[0,0,0,0,0,0,0,0],left=[],min=1e15;
  ZZ.main(d,m,(J,T,D,P)=>{
    let a=M.run(J);
    if(!a){r[0]++;return}
    if(a.lo>a.hi){r[1]++;return}
    let [t,g]=ppx.checker(a);
    if(g>0){r[[2,4,8,16,32,60].indexOf(t)+2]++;min=Math.min(min,g);return}
    let raw=F0.project(M.raw(P).P);
    if(!raw||raw.A.some((x,k)=>x!==a.A[k]||raw.B[k]!==a.B[k])||raw.base!==a.base)throw Error("bad image");
    left.push(code(J));
  },hist);
  if(hist.end!==left.length+r.reduce((x,y)=>x+y,0))throw Error("tallies");
  return [h,m,hist.mid,hist.end,...r,min,left.join('.')];
 }
 return {L,row,decode};
}
