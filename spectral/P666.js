'use strict';
// Standalone universal +2 center, 666, n=3 or 4. No off-center distribution assumption.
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

function glue(E){
 let {roots,U,L,D,H,range,idx,bits}=E,X=range(10).map(i=>1<<i)
 function *embed(R,targets,known){
   let b=Array(R.n).fill(0),seen=new Set
   function *cycle(pos,u){
      if(pos<targets.length){
          let C=R.C[pos],T=targets[pos],n=C.length
          if(T.length!=n)return
          for(let shift=0;shift<(R.h?1:n);shift++)for(let sign of [-1,1]){
             let x=u,ok=true
             for(let i=R.h;i<n;i++){
                let k=idx(C[i]),v=T[(shift+sign*i+n)%n];if(b[k]){if(b[k]!=v){ok=false;break}}else if(x&v){ok=false;break}else{x|=v;b[k]=v}
             }
             if(ok)yield*cycle(pos+1,x)
             let j=x^u;if(j)for(let i=0;i<b.length;i++)if(b[i]&j)b[i]=0
          }
          return
      }
      let i=b.indexOf(0)
      if(i<0){
          let h=1e12;for(let p of R.aut){let z=0;for(let x of p)z=z*11+idx(b[idx(x)]);if(z<h)h=z}
          if(seen.has(h))return;seen.add(h)
          yield b.slice();return
      }
      let r=U&~u,p=r&~known;
      for(let z=(r&known)|(p&-p);z;z&=z-1){b[i]=z&-z;yield*cycle(pos,u|b[i]);b[i]=0}
   }
   yield*cycle(0,0)
 }
 function *list(m,n,r,demand=0){
    let [B,C,F]=[m,n,r].map(v=>roots[v-6].list)
    for(let b of B)for(let c of C)if(b.h==c.h&&b.deg[0]==c.deg[0]){
       let G=F.filter(d=>d.h==b.h&&d.deg[0]==b.deg[1]&&d.deg[1]==c.deg[1]);if(!G.length)continue
       for(let P of embed(c,[b.C[0]],b.K)){
          let k=P.reduce((u,z)=>u|z,b.K),t=c.C[1].map(x=>x>U?x:P[idx(x)])
          for(let d of G)for(let Q of embed(d,[b.C[1],t],k))yield {b,c,d,P,Q,k:Q.reduce((u,z)=>u|z,k)}
       }
    }
 }
 let groups=[]
 for(let m=6;m<=10;m++)for(let n=6;n<=Math.min(9,m);n++)for(let r=6;r<=n;r++)groups.push([m,n,r])
 function count(A=groups){let log={};for(let K of A){let t=Date.now(),stats=[0,0,0,0,0,0,0,0,0,0],S={}
   for(let p of list(...K)){stats[p.b.h]++;stats[2+10-D[p.k]]++}
   log[K.join("")]=[Date.now()-t,...stats]
 }return log}
 return {embed,list,count,groups,X}
}

function make3(E){
 let {D,idx,bits,U,H,L,range}=E,ALL=8192,sgn=Int8Array.from(D,w=>w&1?-1:1),
    lut=Uint8Array.from(D,w=>w<=2?1:0),ov=Array.from({length:8},(_,i)=>i<<10)
 let Y=range(512),R=range(8),tcnt=0
 function supports(P){
    let {b,c,d,P:A,Q:B}=P,tri=new Set,two=new Set, reps=[[b,L[0],Y.slice(0,b.n).map(i=>1<<i),L[1],L[2]],[c,L[1],A,L[0],L[2]],[d,L[2],B,L[0],L[1]]]
    for(let [r,k,p,j,l] of reps){
       let M=[...p];M[10]=j;M[11]=l
       let F=r.ts.map(t=>bits(t).reduce((s,x)=>s|M[idx(x)],0))
       for(let v of F)tri.add(k|v)
       for(let x of [...p,j,l])if(F.filter(t=>t&x).length==5)two.add(k|x)
    }
    return {tri:[...tri],two:[...two]}
 }
 function project(P,short=false){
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


function outerDP(){
 const profiles=Array.from({length:15},()=>[])
 function rec(j,c,pos,neg){
    if(!j){profiles[c].push([pos,neg]);return}
    let w=j*(j+1)/2
    for(let p=0;c+p*w<=14;p++)for(let n=0;c+(p+n)*w<=14;n++)
       rec(j-1,c+(p+n)*w,pos.concat(Array(p).fill(j+1)),neg.concat(Array(n).fill(j)))
 }
 rec(4,0,[],[])
 function costs(Z,d){
    let best=Array(15).fill(Infinity),N=Z.length
    for(let c=0;c<=14;c++)for(let [pos,neg] of profiles[c]){
       let v=0,b=d,i=0,h=N
       if(pos.length+neg.length>N)continue
       for(let k of pos){v+=k*Z[i++];b-=k}
       for(let k of neg){v-=k*Z[--h];b+=k}
       if(b<0||i+b>h)continue
       for(let j=0;j<b;j++)v+=Z[i+j]
       if(!Number.isSafeInteger(v))throw Error("cost")
       if(v<best[c])best[c]=v
    }
    return best
 }
 function table(S,T,Q){
    if(S.length!=13||T.length!=286||Q.length!=1287)throw Error("sizes")
    for(let A of [S,T,Q])for(let i=0;i<A.length;i++)
       if(!Number.isSafeInteger(A[i])||Math.abs(A[i])>4096e9||i>0&&A[i-1]>A[i])throw Error("price order/range")
    let C=[[],[],[]],B=S.reduce((s,t)=>s+t,0),U=T.slice().reverse().map(x=>-x)
    for(let s=1;s<=2;s++){
       let a=costs(S,3-s),b=costs(U,84-2*s),c=costs(Q,68-s)
       for(let n=0;n<=5;n++){
          let v=Infinity
          for(let i=0;i<=14-n;i++)for(let j=0;j+i<=14-n;j++)v=Math.min(v,B+a[i]+b[j]+c[14-n-i-j])
          if(!Number.isSafeInteger(v))throw Error("full cost")
          C[s][n]=v
       }
    }
    return C
 }
 return {table,profiles,costs}
}
const broad877=outerDP();
function uJoint(E,F,H0){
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
    let Cext=broad877.table(s,u,v)
    for(let a=opt.s||1;a<=(opt.s||2);a++)for(let n=3;n<=4;n++){
       let z=truth-N*C*(base+2+6*a+2*n)+a*G[0]+price(t,0,20+2*a-two.length)+price(q,35+a-tri.length+n,n)+q[0]+Cext[a][n+1]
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

function broadJoint(E,F){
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
 let ID=Array.from({length:M},(_,i)=>i),TR=ID.filter(i=>i<H&&kind[i]==3),QR=ID.filter(i=>i<H&&kind[i]==5),SU=ID.filter(i=>i>=H&&kind[i]==1),TU=ID.filter(i=>i>=H&&kind[i]==3),QU=ID.filter(i=>i>=H&&kind[i]==5)
 function cap(A,Y,S,k){
   if(!S)return 1e8
   let t=0,a=-1e8,b=1e8
   for(let i=0;i<15;i++){
      let y=0,r=0,u=1e8,l=-1e8
      for(let j=0;j<A.length;j++){let x=k*Y[A[j]]-t;if(x>=1){y++;if(x<u)u=x}else if(x>0){y+=x;r++}else if(x>l)l=x}
      y-=S;if(Math.abs(y)<1e-8)break
      if(y>0){a=t;t+=r?y/r:u-.999}
      else{b=t;t+=r?y/r:l-.001}
      if(t<=a||t>=b)t=.5*(a+b)
   }
   return t
 }
 function cut(Y,A,P,R,B=0){
    let p=cap(A,Y,P,1),n=cap(A,Y,R,-1)
    for(let j=0;j<A.length;j++){let i=A[j],x=Y[i];Y[i]=B+Math.max(0,Math.min(1,x-p))-Math.max(0,Math.min(1,-x-n))}
 }
 function convex(Y,A,P,B,k,t){
   let a=0,l=-1e6,h=1e6
   for(let i=0;i<20;i++){
      let sum=0,n=0,next=-1e7,prev=1e7
      for(let j=0;j<A.length;j++){
         let x=k*(Y[A[j]]-B)-a,v=Math.floor(x/(1+t)),r=x-v*(1+t)
         if(r<1){sum+=v+r;n++}
         else{sum+=v+1;next=Math.max(next,r-(1+t));prev=Math.min(prev,r-1)}
      }
      let diff=sum-P
      if(Math.abs(diff)<1e-8)break
      if(diff>0){l=a;a+=n?diff/n:prev+.001}
      else{h=a;a+=n?diff/n:next-.001}
      if(a>=h||a<=l)a=.5*(l+h)
   }
   for(let j=0;j<A.length;j++){
      let i=A[j],x=k*(Y[i]-B)-a,v=Math.floor(x/(1+t)),r=x-v*(1+t)
      Y[i]=B+k*(v+Math.min(1,r))
   }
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
       if(step==steps||opt.trials?.includes(step)){
          val=opt.exact(A,X,U,opt);T.push([step,val])
          if(step==steps||val>(opt.stop??.01))break
       }
       for(let j=0;j<M;j++)Y[j]=2*U[j]-X[j]
       trans(Y)
       let sn=s||1
       for(let j=0;j<M;j++)if(!kind[j])Y[j]=0
       Y[0]=sn
       cut(Y,TR,0,20+2*sn-A.two.length)
       cut(Y,QR,36+sn-A.tri.length+δ,δ)
       convex(Y,SU,3-sn,1,1,η*ν)
       convex(Y,TU,84-2*sn,0,-1,η*ν)
       convex(Y,QU,68-sn,0,1,η*ν)
       trans(Y,-1);gap=0
       for(let j=0;j<M;j++){let a=Y[j]-U[j];X[j]+=α*a;gap+=a*a}
    }
    return {val,gap:gap*scale,T,ms:Date.now()-ts,...(ret?{X,U}:{})}
 }
 return {run,prep,kind,lows}
}

function verify(){
 const E=at3(),F=make3(E),H=broadJoint(E,F),J=uJoint(E,F,H),G=glue(E),L=[...G.list(6,6,6)];
 if(L.length!==2)throw Error('shape coverage');
 let rows=[];
 for(let j=0;j<2;j++){
  let A=F.project(L[j]),tri=A.tri.slice().sort((a,b)=>a-b);
  if(A.two.length||tri.length!==14-2*j)throw Error("placements");
  for(let s=1;s<=2;s++){
   const S=j===1&&s===2?240:120;
   let r=H.run(A,{S,e:.5,v:.3,g:.6,s,exact:J.exact});
   if(!(r.val>0))throw Error("failed "+r.val);
   rows.push({j,s,S,tri,n:[3,4],minimum:r.val});
  }
 }
 return rows
}
if(typeof module!=="undefined")module.exports=verify;
verify