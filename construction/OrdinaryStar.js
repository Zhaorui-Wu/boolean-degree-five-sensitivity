'use strict';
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

function px3(E,F){
 let {D,H}=E,{fwt}=F,I=Array.from({length:H},(_,i)=>i),T=I.filter(i=>D[i]==1||D[i]==2),Q=I.filter(i=>D[i]==3||D[i]==4),P=262144,
 X=new Float64Array(H),U=X.slice(),Y=X.slice(),trans=t=>Math.floor((t+256)/512)
 function checker(A,opt={}){
    let {A:l,B:h,base,tri,two}=A,steps=opt.S??60,δ=opt.δ??5,ck=opt.ck??[4,8,16,32,60],B=20-two.length,W=36-tri.length,
        gap=0,best=-1e16,it=0
    X.fill(0)
    function test(){
       let v=0
       for(let j=0;j<H;j++){
          let d=Y[j]=8*(X[j]-U[j]),a=l[j],b=h[j]
          v+=Math.min((P*a-d)*a,(P*b-d)*b,b-a==32?0:1e15)
       }
       fwt(Y)
       let c=T.map(j=>Y[j]).sort((a,b)=>b-a),q=Q.map(j=>Y[j]).sort((a,b)=>a-b),vv=1e15
       for(let u=1;u<=2;u++){
          let z=u*Y[0]-P*H*(base+6*u+2*δ)
          if(B+2*u<0||B+2*u>45||W+u<0||W+u+2*δ>210)throw Error('counts')
          for(let i=0;i<B+2*u;i++)z-=c[i]
          for(let i=0;i<W+u+δ;i++)z+=q[i]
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
function fwt(x){
 let n=x.length
 for(let m=1;m<n;m*=8){
   let h=m*4,t=m*8
   for(let k=0;k<n;k+=t)for(let i=k;i<k+m;i++){
      let a=i+m,b=a+m,c=b+m,d=c+m,e=d+m,f=e+m,g=f+m,
          x0=x[i]+x[a],x1=x[i]-x[a],x2=x[b]+x[c],x3=x[b]-x[c],
          x4=x[d]+x[e],x5=x[d]-x[e],x6=x[f]+x[g],x7=x[f]-x[g],
          y0=x0+x2,y2=x0-x2,y1=x1+x3,y3=x1-x3,
          y4=x4+x6,y6=x4-x6,y5=x5+x7,y7=x5-x7
      x[i]=y0+y4;x[d]=y0-y4;x[a]=y1+y5;x[e]=y1-y5;x[b]=y2+y6;x[f]=y2-y6;x[c]=y3+y7;x[g]=y3-y7
   }
 }
 return x
}

function starTree(E,F){
 let {D,H}=E,{fwt}=F,I=Array.from({length:H},(_,i)=>i),T=I.filter(i=>D[i]==1||D[i]==2),Q=I.filter(i=>D[i]==3||D[i]==4),R=I.filter(i=>D[i]>4)
 function run(A,opt={}){
    let nq=opt.neg||[],fixed=new Set(nq),Q=I.filter(i=>(D[i]==3||D[i]==4)&&!fixed.has(i)),forb=new Set(opt.forbid||[]),A0=Q.filter(i=>!forb.has(i))
    let {A:l,B:h,base,tri,two}=A,η=opt.e??.45,α=opt.al??1.7,steps=opt.S??100,δ=opt.δ??5,
       X=opt.X?opt.X.slice():new Float64Array(H),U=X.slice(),Y=X.slice(),s=opt.s??1,ts=Date.now(),gap=0,V=[],val=0,
       B=20+2*s-two.length,W=36+s-tri.length,goal=base+6*s+2*δ,t=η*8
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
       let a=cap(T,B,true),b=cap(Q,W+δ),c=cap(A0,δ-nq.length,true)
       for(let j of nq)Y[j]=-1;
       for(let j of T)Y[j]=-Math.max(0,Math.min(1,-Y[j]-a))
       for(let j of Q)Y[j]=Math.max(0,Math.min(1,Y[j]-b))-(forb.has(j)?0:Math.max(0,Math.min(1,-Y[j]-c)))
    }
    function test(){
       const L=65536
       let v=0
       for(let j=0;j<H;j++){
          let d=Y[j]=Math.round((X[j]-U[j])*2*L/η),a=l[j],b=h[j]
          if(!(Math.abs(d)<=1e9))throw Error('range')
          v+=Math.min((L*a-d)*a,(L*b-d)*b,b-a==32?0:1e15)
       }
       fwt(Y)
       let c=T.map(j=>Y[j]).sort((a,b)=>b-a),q=Q.map(j=>Y[j]).sort((a,b)=>a-b),r=A0.map(j=>Y[j]).sort((a,b)=>b-a)
       if(B<0||B>c.length||W<0||W+δ>q.length)throw Error("counts")
       let z=s*Y[0]-L*H*(goal-2*δ+2*nq.length)
       for(let i=0;i<B;i++)z-=c[i]
       for(let i=0;i<W+nq.length;i++)z+=q[i]
       for(let i of nq)z-=Y[i]
       let best=z
       for(let n=0;n<Math.min(A0.length,δ-nq.length);n++){
          z+=q[W+nq.length+n]-r[n]-2*L*H
          if(z<best)best=z
       }
       if(!Number.isSafeInteger(v+best))throw Error("integer")
       return v+best
    }
    for(let step=1;step<=steps;step++){
       for(let i=0;i<H;i++){
          let a=l[i],b=h[i],x=X[i]
          if(a==b)U[i]=a
          else if(b-a==32)U[i]=x>t?Math.min(16,x-t):x<-t?Math.max(-16,x+t):0
          else U[i]=Math.max(a,Math.min(b,x-η*(a+8)))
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
   function go(neg,forbid,X,depth){
      if(!ok)return
      if(nodes>=(options.limit??5000)){ok=false;fail="limit";return}
      nodes++;if(depth>depthMax)depthMax=depth
      let r=run(A,{s,neg,forbid,X,ret:true,S:!depth?(options.start??72):neg.length==5?(options.last??200):(options.steps??24),chk:options.chk??6})
      iters+=r.V.at(-1)[0]
      if(r.val>0){leaves++;low=Math.min(low,r.val);return}
      let v=fwt(r.U.slice()),j=-1
      for(let k of Q)if(!neg.includes(k)&&!forbid.includes(k)&&(j<0||v[k]<v[j]))j=k
      if(j<0||neg.length==5){ok=false;fail=[neg,forbid,r.val];return}
      go([...neg,j],forbid,r.X,depth+1)
      go(neg,[...forbid,j],r.X,depth+1)
   }
   go([],[],null,0)
   if(ok&&(nodes!=2*leaves-1||low<=0))throw Error("tree")
   return {ok,nodes,leaves,low,depthMax,iters,fail}
 }
 return {prove}
}

function canon3(E){
 let {D,H,U,range,L,idx,bits}=E,X=range(10).map(i=>1<<i),P=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]
 return function key(sig,Z){
    let {tri,two}=Z,codes=[],h=tri.map(bits),best=null
    for(let order of P){
       if(order.some((x,i)=>sig[x]!=sig[i]))continue
       let p=order.map(i=>L[i]),co=new Map,m=X.map(x=>p.reduce((a,y)=>a*8+tri.filter(q=>q&x&&q&y).length,0)),adj=X.map(x=>X.map(y=>x==y?0:p.reduce((a,z)=>2*a+Number(tri.some(q=>q&x&&q&y&&q&z)),0)))
       for(let r=0;r<2;r++){
          let newc=m.map((v,i)=>v+':'+m.map((a,j)=>a*8+adj[i][j]).sort((a,b)=>a-b).join()),seq=[...new Set(newc)].sort()
          m=newc.map(a=>seq.indexOf(a))
       }
       let a=new Int16Array(13),orderY=range(10).sort((i,j)=>m[i]-m[j]);for(let i=0;i<3;i++)a[10+order[i]]=L[i]
       function rec(j){
          if(j==10){
             let val=tri.map(q=>{let z=0;for(let t=q;t;t&=t-1)z|=a[idx(t&-t)];return z}).sort((a,b)=>a-b).join()+';'+two.map(q=>{let z=0;for(let t=q;t;t&=t-1)z|=a[idx(t&-t)];return z}).sort((a,b)=>a-b).join()
             if(best==null||val<best)best=val
             return
          }
          let r=m[orderY[j]]
          for(let i of orderY)if(!a[i]&&m[i]==r){a[i]=1<<j;rec(j+1);a[i]=0;if(!tri.some(q=>q&X[i]))break}
       }
       rec(0)
    }
    return best
 }
}
function joint(E,F){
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
       cut(Y,SU,3-sn,0,1)
       cut(Y,TU,0,84-2*sn)
       cut(Y,QU,82-sn-δ,14-δ)
       trans(Y,-1);gap=0
       for(let j=0;j<M;j++){let a=Y[j]-U[j];X[j]+=α*a;gap+=a*a}
    }
    return {val,gap:gap*scale,T,ms:Date.now()-ts,...(ret?{X,U}:{})}
 }
 return {run,prep,kind,lows}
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
// Returns [kind, certificate size, minimum]. Input j is a zero-based raw index.
function priceStar(k,j,s){
 const direct=(n,opt)=>{let x=universalStage(k,j,s,n,opt);return ["u",x[4],x[5]]};
 const broad=(n,v)=>["b",0,broadStage(k,j,s,n,v).at(-1)];
 if(k==="666")return broad(120);
 if(k==="766"||k==="866"||k==="988")return direct(200);
 if(k==="776"){
    if(j===1)return broad(240);
    if(s===1&&(j===5||j===6))return broad(120);
 }
 if(k==="777"&&s===1){
    if(j===15||j===17)return direct(420);
    if(j===23)return broad(150,.125);
    if(j===27){let z=universalW();if(z.length!==73)throw Error("W");return ["w",73,Math.min(...z.map(r=>r.at(-1)))]}
 }
 if(k==="876"){
    if(j===2)return direct(120);
    if(j===9&&s===1)return direct(180);
    if(j===11)return s===2?direct(440):direct(260,{ww:6,steps:14,chk:7});
    if(j===6)return direct(s===1?260:420);
    if(j===13&&s===1)return direct(420);
 }
 if(k==="877"){
    if(j===37)return direct(s===1?340:120);
    if((j===43&&s===2)||([38,47,49].includes(j)&&s===1))return direct(420);
 }
 if(k==="887"&&s===1&&[144,183,243,271].includes(j))return direct(200);
}
function ordinaryStar(keys=null){
 const E=at3(),A=glue(E),F=make3(E),X=px3(E,F),C=canon3(E),result={};
 F.fwt=fwt;
 const V=starTree(E,F);
 if(A.groups.length!==30)throw Error("group count");
 for(let g of A.groups){
    let k=g.join("");
    if(keys!==null&&!keys.includes(k))continue;
    let n=0,point=0,dual=0,low=null,residual=0,seen=new Map,entries=[];
    for(let p of A.list(...g)){
       let j=n++,a=F.project(p);
       if(!a){point++;continue}
       let z=X.checker(a)[1];
       if(z>0){dual++;low=low===null?z:Math.min(low,z);continue}
       residual++;
       let code=["666","766","866","988"].includes(k)?j:C(g,a);
       if(seen.has(code)){seen.get(code).push(j);continue}
       let raw=[j],R=[raw];
       seen.set(code,raw);
       for(let s of [1,2]){
          let row=priceStar(k,j,s);
          if(!row){
             let y=V.prove(a,s,{limit:5200});
             if(!y.ok)throw Error("p-only "+[k,j,s,y.nodes]);
             row=["p",y.nodes,y.low];
          }
          if(!Number.isSafeInteger(row[2])||row[2]<=0)throw Error("nonpositive");
          R.push(row)
       }
       entries.push(R)
    }
    if(point+dual+residual!==n||entries.reduce((u,z)=>u+z[0].length,0)!==residual)throw Error("accounting");
    result[k]={n,point,dual,low,residual,entries}
 }
 if(keys!==null&&Object.keys(result).length!==keys.length)throw Error("keys");
 return result
}
if(typeof module!=="undefined")module.exports=ordinaryStar;
ordinaryStar