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
function broadStage(k,j,s,S=240,v=.3,e=.5,g=.6){
 let E=at3(),F=make3(E),A=glue(E);F.fwt=fwt
 let H=broadJoint(E,F),J=uJoint(E,F,H),i=0
 for(let p of A.list(...k.split("").map(Number))){
    if(i++!=j)continue
    let a=F.project(p),r=H.run(a,{S,e,v,g,s,exact:J.exact})
    if(!(r.val>0))throw Error("failed "+r.val)
    return [k,j,s,S,v,e,g,r.val]
 }
 throw Error("case")
}