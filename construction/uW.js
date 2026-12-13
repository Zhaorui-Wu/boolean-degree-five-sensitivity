function broadW(E,F){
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
    let QR2=QR.filter(j=>!(opt.fixed?.has(j))),fix=Array.from(opt.fixed??[]),fp=fix.filter(x=>x[1]>0).length,fn=fix.filter(x=>x[1]<0).length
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
       cut(Y,QR2,36+sn-A.tri.length+δ-fp,δ-fn);for(let [i,d] of fix)Y[i]=d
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
function costW(E,F,H0){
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
    let [t,q,s,u,v]=J.map(ids=>ids.filter(i=>!opt.fixed?.has(i)).map(i=>G[i]).sort((x,y)=>x-y)),best=1e15
    function price(L,n,m=0){
       if(n<0||m<0||n+m>L.length)throw Error('count')
       let a=0;for(let i=0;i<n;i++)a+=L[i];for(let i=0;i<m;i++)a-=L[L.length-1-i];return a
    }
    let Cext=broad877.table(s,u,v)
    let fix=Array.from(opt.fixed??[]),fp=fix.filter(x=>x[1]>0).length,fn=fix.filter(x=>x[1]<0).length
    for(let [i,d] of fix)truth+=d*G[i]
    for(let a=opt.s||1;a<=(opt.s||2);a++)for(let n=opt.min??fn;n<=(opt.max??5);n++){
       let z=truth-N*C*(base+6*a+2*n)+a*G[0]+price(t,0,20+2*a-two.length)+price(q,36+a-tri.length+n-fp,n-fn)+Cext[a][n]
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
const Wpatterns=(m=5)=>{
 let N=1<<m,A=Array.from({length:N},(_,i)=>i),D=A.map(i=>i.toString(2).split('1').length-1),T=A.filter(i=>D[i]==3),Q=A.filter(i=>D[i]==4),R=[],perm=(a,l=[])=>a.length?a.flatMap(i=>perm(a.filter(j=>i!=j),[...l,i])):[l],P=perm(A.slice(0,m).map(i=>1<<i)).map(l=>T.concat(Q).map(i=>T.concat(Q).indexOf(l.reduce((s,x,j)=>s+((i>>j&1)?x:0),0))))
 let Ntot=0
 for(let b=0;b<(1<<(T.length+Q.length));b++){
    let v=T.filter((x,i)=>(b>>i)&1),u=Q.filter((x,i)=>(b>>(i+T.length))&1),e=1+u.length-v.length
    if(m==5&&(e<0||e>1))continue
    let c=Q.map(i=>1-v.filter(t=>(t&i)==t).length+(+u.includes(i)))
    if(c.some(x=>Math.abs(x)>1))continue
    Ntot++
    if(P.some(l=>l.reduce((s,w,j)=>s+(((b>>j)&1)<<w),0)<b))continue
    let G=A.map(i=>+(i==0||u.includes(i)||v.includes(i)||i==31&&e)),Z=A.map(i=>A.reduce((s,j)=>s+G[j]*(-1)**D[i&j],0)*16/N),K=T.map(t=>Z[t]),F=K.reduce((s,k)=>s+Math.abs(k),0),Pneg=K.reduce((s,k)=>s-Math.min(k,0),0)+c.filter(x=>x<0).length
    R.push({b,v,u,e,c,K,F,Pneg})
 }
 return {Ntot,R}
}
function universalW(lo=0,hi=73){
 let E=at3(),F=make3(E);F.fwt=fwt
 let p=[...glue(E).list(7,7,7)][27],a=F.project(p)
 if(a.tri.some(i=>i&992)||a.two.some(i=>i&992))throw Error("inactive")
 let {Ntot,R}=Wpatterns()
 if(Ntot!=4758||R.length!=73)throw Error("orbits")
 let H=broadW(E,F),U=costW(E,F,H),J=[],list=Array.from({length:hi-lo},(_,i)=>i+lo)
 let o={S:740,v:.125,trials:[40,70,100,150,210,300,420,560]}
 for(let t of list){
   let {v,u,e,c}=R[t],fixed=new Map
   for(let i=0,n=0;i<32;i++)if(E.D[i]==4)fixed.set(i<<5&511,c[n++])
   let st=[]
   for(let i=0;i<32;i++)if(E.D[i]>=3){
      let j=(i<<5);if(j&512)j^=1023
      let x=v.includes(i)||u.includes(i)||i==31&&e
      if(a.A[j]!=-12||a.B[j]!=4||a.Z[j+(i&16?3584:0)]!=12)throw Error("Z value")
      st.push([j,a.A[j],a.B[j]])
      a.A[j]=a.B[j]=x?4:-12
   }
   if(t===71){
      let A=[...new Set(a.tri.map(x=>x&31))],B=v.map(x=>31^x)
      for(let edges of [A,B]){
         if(edges.length!=5||new Set(edges).size!=5||edges.some(x=>E.D[x]!=2))throw Error("cycle")
         for(let y of [1,2,4,8,16])if(edges.filter(x=>x&y).length!=2)throw Error("degree")
      }
      if(u.length!=5||e!=1||a.Z[33]!=0||a.A[33]>-16||a.B[33]<-16)throw Error("pin")
      st.push([33,a.A[33],a.B[33]])
      a.A[33]=a.B[33]=-16
   }
   let h=H.run(a,{s:1,S:320,e:.5,g:.6,trials:[60,100,140,200,260],fixed,exact:U.exact,...o,...(t===71?{S:350,trials:[]}:{})})
   if(!(h.val>0))throw Error('unpriced W orbit '+t)
   J.push([t,...h.T.at(-1)])
   for(let [j,l,u] of st){a.A[j]=l;a.B[j]=u}
 }
 return J
}