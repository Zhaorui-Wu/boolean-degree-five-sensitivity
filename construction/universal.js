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
    for(let a=opt.s||1;a<=(opt.s||2);a++)for(let n=opt.min??0;n<=(opt.max??5);n++){
       let z=truth-N*C*(base+6*a+2*n)+a*G[0]+price(t,0,20+2*a-two.length)+price(q,36+a-tri.length+n,n)+Cext[a][n]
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
function uCosts(E,F,A,r,opt={}){
 let {D,H}=E,{fwt}=F,N=8*H,P=65536,U=new Float64Array(N),η=opt.e??.6,γ=opt.g??.7,rate=opt.rate??1
 let {A:l,B:h,Z,base,tri,two}=A,
      pL=new Float64Array(H),pU=pL.slice(),pM=pL.slice(),slope=pL.slice(),
      S=[],T=[],Q=[],C=[[],[],[]],X=r.X.slice(0,H)
 for(let i=0;i<N;i++){
    let v=U[i]=Math.round(2*rate*P*(r.X[i+H]-r.U[i+H])/(η*γ));if(!(Math.abs(v)<=1e9))throw Error("G")
    let j=i&(H-1),z=Z[i],w=D[j]+D[i>>9],a=-16*(w<=2?-v:w>=11?v:Math.abs(v))
    if(l[j]+z==0)pL[j]+=a
    if(h[j]+z==0)pU[j]+=a
    if(z==0)pM[j]+=a
 }
 for(let i=0;i<H;i++){
    if(h[i]-l[i]==32)slope[i]=8-pM[i]/(256*P)
    else slope[i]=8+l[i]+(pU[i]-pL[i])/(256*P)
 }
 fwt(U)
 for(let i=0;i<N;i++){let k=D[i];k+=1-(k&1);if(k==1)S.push(U[i]);else if(k==3)T.push(U[i]);else if(k==5)Q.push(U[i])}
 for(let A of [S,T,Q])A.sort((a,b)=>a-b)
 function pr(A,n,m=0){let y=0;for(let i=0;i<n;i++)y+=A[i];for(let i=0;i<m;i++)y-=A[A.length-1-i];return y}
 C=broad877.table(S,T,Q)
 return {C,slope,pL,pU,pM,X}
}
function uCon(E,F,G){
 let {D,H}=E,{fwt}=F,I=Array.from({length:H},(_,i)=>i),T=I.filter(i=>D[i]==1||D[i]==2),Q=I.filter(i=>D[i]==3||D[i]==4),R=I.filter(i=>D[i]>4)
 const radial=I.map(i=>Math.min(D[i],10-D[i])), layers=Array.from({length:6},(_,i)=>I.filter(j=>radial[j]==i)), Ks=[0,3,15].map(M=>layers.map(L=>L.reduce((s,j)=>s+(-1)**(D[M&j]),0)))
 function run(A,opt={}){
    let {C,slope,pL,pU,pM}=G,{K}=opt,nq=[],pq=[],A0=[],Q0=[],nt=[],T0=[]
    for(let i of Q){
       if(K[i]==1)pq.push(i)
       else if(K[i]==2)nq.push(i)
       else{if(K[i]&1)Q0.push(i);if(K[i]&2)A0.push(i)}
    }
    for(let i of T){if(K[i]==2)nt.push(i);if(K[i]==6)T0.push(i)}
    let {A:l,B:h,base,tri,two}=A,η=opt.e??.45,α=opt.al??1.7,steps=opt.S??100,δ=opt.δ??5,
       X=opt.X?opt.X.slice():new Float64Array(H),U=X.slice(),Y=X.slice(),s=opt.s??1,ts=Date.now(),gap=0,V=[],val=0,
       B=20+2*s-two.length,W=36+s-tri.length,goal=base+6*s+2*δ,t=η*8
    let n0=Math.max(nq.length,pq.length-W,0),n1=Math.min(δ,nq.length+A0.length,pq.length+Q0.length-W)
    if(n0>n1||B<nt.length||B>nt.length+T0.length)return {val:1,V:[[0,1]]}
    function cap(Q,S,neg=false){
       if(S==0)return neg?1e6:1e6
       let k=neg?-1:1,theta=0,a=-1e6,b=1e6
       for(let l=0;l<20;l++){
          let sum=0,n=0,lower=-1e6,upper=1e6
          for(let m=0;m<Q.length;m++){let x=k*Y[Q[m]]-theta
             if(x<=0){if(x>lower)lower=x}
             else if(x>=1){sum++;if(x<upper)upper=x}
             else {sum+=x;n++}
          }
          if(Math.abs(sum-S)<1e-9)return theta
          if(sum>S){a=theta;let d=n?(sum-S)/n:upper-1+.001;theta=Math.min(theta+d,b==1e6?1e6:.5*(a+b))}
          else{b=theta;let d=n?(S-sum)/n:.001-lower;theta=Math.max(theta-d,a==-1e6?-1e6:.5*(a+b))}
       }
       return theta
    }
    function proj(){
       Y[0]=s
       for(let j of R)Y[j]=0
       for(let j of T)Y[j]/=H
       for(let j of Q)Y[j]/=H
       let a=cap(T0,B-nt.length,true),b=cap(Q0,W+n1-pq.length),c=cap(A0,n1-nq.length,true)
       for(let j of T)Y[j]=K[j]==2?-1:K[j]==4?0:-Math.max(0,Math.min(1,-Y[j]-a))
       for(let j of Q)Y[j]=K[j]==2?-1:K[j]==1?1:(K[j]&1?Math.max(0,Math.min(1,Y[j]-b)):0)-(K[j]&2?Math.max(0,Math.min(1,-Y[j]-c)):0)
    }
    let counts=layers.map((v,i)=>(Ks[0][i]*s-Ks[1][i]*B+Ks[2][i]*W-v.reduce((z,x)=>z+l[x],0))/16)
    for(let i=0;i<6;i++)if(counts[i]<0||counts[i]>layers[i].reduce((s,j)=>s+h[j]-l[j],0)/16||!Number.isInteger(counts[i]))return {val:1,V:[[0,1]]}
    function test(){
       const L=65536
       let v=0
       for(let i=0;i<6;i++){
          let inc=[]
          for(let j of layers[i]){
             let d=Y[j]=Math.round((X[j]-U[j])*2*L/η),a=l[j],b=h[j]
             if(!(Math.abs(d)<=1e9))throw Error("range")
             let left=8*(L*a-d)*a+pL[j],right=8*(L*b-d)*b+pU[j];v+=left
             if(b-a==16)inc.push(right-left)
             else if(b-a==32){
                if(pM[j]-left>right-pM[j])throw Error("convex")
                inc.push(pM[j]-left,right-pM[j])
             }
          }
          inc.sort((x,y)=>x-y)
          for(let j=0;j<counts[i];j++)v+=inc[j]
       }
       fwt(Y)
       let c=T0.map(j=>Y[j]).sort((a,b)=>b-a),q=Q0.map(j=>Y[j]).sort((a,b)=>a-b),r=A0.map(j=>Y[j]).sort((a,b)=>b-a)
       let z=s*Y[0]-L*H*(goal-2*δ+2*n0)
       for(let i=0;i<B-nt.length;i++)z-=c[i]
       for(let i=0;i<W+n0-pq.length;i++)z+=q[i]
       for(let i=0;i<n0-nq.length;i++)z-=r[i]
       for(let i of nq)z-=Y[i];for(let i of nt)z-=Y[i];for(let i of pq)z+=Y[i]
       let best=8*z+C[s][n0]
       for(let n=n0;n<n1;n++){
          z+=q[W+n-pq.length]-r[n-nq.length]-2*L*H
          best=Math.min(best,8*z+C[s][n+1])
       }
       if(!Number.isSafeInteger(v+best))throw Error("integer")
       return v+best
    }
    for(let step=1;step<=steps;step++){
       for(let i=0;i<H;i++){
          let a=l[i],b=h[i],x=X[i]
          if(a==b)U[i]=a
          else if(b-a==32){let t=η*slope[i];U[i]=x>t?Math.min(16,x-t):x<-t?Math.max(-16,x+t):0}
          else U[i]=Math.max(a,Math.min(b,x-η*slope[i]))
       }
       if(step==steps||opt.chk&&!(step%opt.chk)){val=test();V.push([step,val]);if(step==steps||val>0)break}
       for(let j=0;j<H;j++)Y[j]=2*U[j]-X[j]
       fwt(Y);proj();fwt(Y);gap=0
       for(let j=0;j<H;j++){let a=Y[j]-U[j];X[j]+=α*a;gap+=a*a}
    }
    return {val,gap:gap/H,V,ms:Date.now()-ts,...(opt.ret?{X,U}:{})}
 }
 function prove(A,s,options={}){
   if(s!=1&&s!=2)throw Error("s")
   let nodes=0,leaves=0,low=1e15,depthMax=0,iters=0,ok=true,fail=null
   let K=new Uint8Array(H),memo=[]
   for(let i of T)K[i]=6
   for(let i of Q)K[i]=7
   function go(X,depth){
      if(!ok)return
      if(nodes>=(options.limit??5000)){ok=false;fail="limit";return}
      nodes++;if(depth>depthMax)depthMax=depth
      let r=run(A,{s,K,X,ret:true,S:!depth?(options.start??72):(options.steps??24),chk:options.chk??6})
      iters+=r.V.at(-1)[0]
      if(r.val>0){leaves++;low=Math.min(low,r.val);return}
      if(depth==20){let m=options.reprice(A,s);if(m>0){leaves++;low=Math.min(low,m);return}}
      let v=fwt(r.U.slice()),j=-1,mx=-Infinity,bit=0,count=0
      for(let i of Q)if(K[i]==2)count++
      function consider(i,b,t,wt){
         let a=options.nearest?Math.min(t,1-t):t,score=wt*a
         if(score>mx){mx=score;j=i;bit=b}
      }
      for(let i of Q)if(K[i]>4){
         if(K[i]&2&&count<5)consider(i,2,-v[i]/512,options.wn??1)
         if(K[i]&1)consider(i,1,v[i]/512,options.wp??.8)
      }
      for(let i of T)if(K[i]==6)consider(i,2,-v[i]/512,options.wt??.65)
      for(let i=0;i<H;i++)if(A.B[i]-A.A[i]==16){let u=(r.U[i]-A.A[i])/16;consider(i,8,A.B[i]-A.A[i]==32?Math.max(0,u-1):u,(D[i]==2||D[i]==8?options.ww??1:options.wr??0))}
if(memo.length<25)memo.push([depth,r.val,count,j,bit,+(mx).toFixed(2)])
      if(j<0||depth>=(options.deep??50)){ok=false;fail=[depth,r.val,K];return}
      if(bit==8){
 let a=A.A[j],b=A.B[j]
 if(b-a!=16)throw Error("truth split")
 let xx=G.pL[j],yy=G.pU[j];A.A[j]=b;G.pL[j]=yy;go(r.X,depth+1);G.pL[j]=xx;A.A[j]=a;A.B[j]=a;G.pU[j]=xx;go(r.X,depth+1);G.pU[j]=yy;A.B[j]=b
 return
}
let old=K[j];K[j]=bit;go(r.X,depth+1);K[j]=old^bit;go(r.X,depth+1);K[j]=old
   }
   go(options.X??null,0)
   if(ok&&(nodes!=2*leaves-1||low<=0))throw Error("tree")
   return {ok,nodes,leaves,low,depthMax,iters,fail,memo}
 }
 return {prove}
}
function universalStage(k,j,s,S=420,params={}){
 let E=at3(),A=glue(E),F=make3(E);F.fwt=fwt
 let H=joint(E,F),J=uJoint(E,F,H),i=0
 for(let p of A.list(...k.split("").map(Number))){
   if(i++!=j)continue
   let a=F.project(p),o={S,s,e:.5,g:.6,v:.25,exact:J.exact,rate:1,ret:true},r=H.run(a,o)
   if(r.val>0)return [k,j,s,S,0,r.val,0,[]]
   let G=uCosts(E,F,a,r,o),V=uCon(E,F,G)
   let X=Float64Array.from(r.U.slice(0,512),(u,i)=>u+(r.X[i]-u)*o.rate/o.g)
   let reprices=[]
   function reprice(A,sing){
      let y=H.run(A,{...o,s:sing,S:180,trials:[10,20,32,56,96,140]})
      reprices.push(y.T.at(-1));return y.val
   }
   let t=V.prove(a,s,{limit:14000,nearest:true,deep:40,wr:0,X,ww:3,reprice,steps:22,chk:11,...params})
   if(!t.ok)throw Error("no exact certificate "+[k,j,s,t.nodes])
   return [k,j,s,S,t.nodes,t.low,t.depthMax,reprices]
 }
 throw Error("case")
}