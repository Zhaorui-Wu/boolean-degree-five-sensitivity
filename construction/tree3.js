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

function treeStage(k,un,opts={}){
 let E=at3(),F=make3(E),A=glue(E);F.fwt=fwt
 let V=starTree(E,F),C=canon3(E),g=A.groups.find(g=>g.join("")==k),n=0,results=[],seen=new Map,lookup=new Set(un.map(x=>x[0])),count=0,ms=Date.now()
 for(let p of A.list(...g)){
    let j=n++;if(!lookup.has(j))continue
    count++
    let a=F.project(p)
    if(!a)throw Error('null')
    let code=C(g,a)
    if(!code)throw Error('key')
    if(seen.has(code)){seen.get(code).list.push(j);continue}
    let z={list:[j],sol:[1,2].map(s=>V.prove(a,s,opts))}
    seen.set(code,z);results.push(z)
 }
 if(count!=un.length)throw Error('coverage')
 return {results,ms:Date.now()-ms}
}