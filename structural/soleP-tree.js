function starTree(E,F){
 let {D,H}=E,{fwt}=F,I=Array.from({length:H},(_,i)=>i),T=I.filter(i=>D[i]==1||D[i]==2),Q=I.filter(i=>D[i]==3||D[i]==4),R=I.filter(i=>D[i]>4)
 function run(A,opt={}){
    let nq=opt.neg||[],fixed=new Set(nq),Q=I.filter(i=>(D[i]==3||D[i]==4)&&!fixed.has(i)),forb=new Set(opt.forbid||[]),A0=Q.filter(i=>!forb.has(i))
    let {A:l,B:h,base,tri,two}=A,η=opt.e??.45,α=opt.al??1.7,steps=opt.S??100,δ=3,
       X=opt.X?opt.X.slice():new Float64Array(H),U=X.slice(),Y=X.slice(),s=opt.s??1,ts=Date.now(),gap=0,V=[],val=0,
       B=20+2*s-two.length,W=35+s-tri.length,goal=base+6*s+2*δ+2,t=η*8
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
       if(B<0||B>c.length||W+δ<1||W+δ>q.length)throw Error("counts")
       let z=s*Y[0]+q[0]-L*H*goal
       for(let i=0;i<B;i++)z-=c[i]
       for(let i=0;i<W+δ;i++)z+=q[i]
       for(let i of nq)z-=Y[i];
       if(δ-nq.length>r.length)throw Error("size");
       for(let i=0;i<δ-nq.length;i++)z-=r[i];
       let best=z;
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
   let nodes=0,leaves=0,low=1e15,depthMax=0,iters=0,ok=true,fail=null,cut=0;
   let extra=0,mask=new Int16Array(512);
   for(let x=1;x<=512;x*=2)if(A.tri.some(t=>t&4096&&t&x)&&!A.tri.some(t=>t&3072&&t&x))extra|=x;
   for(let q of Q)mask[q]=q|((D[q]&1)?512:0);
   
   function go(neg,forbid,X,depth){
      if(!ok)return
      if(nodes>=(options.limit??5000)){ok=false;fail="limit";return}
      nodes++;if(depth>depthMax)depthMax=depth
      let remain=optPool.filter(u=>neg.every(a=>u.includes(a))&&u.every(a=>!forbid.includes(a)));
      if(!remain.length){cut++;leaves++;return}
      let possible=new Set();
      for(let t of remain)for(let x of t)possible.add(x);
      forbid=Q.filter(j=>!possible.has(j));
      let dmin=3;
      let r=run(A,{s,neg,forbid,X,dmin,ret:true,S:!depth?(options.start??72):neg.length==3?(options.last??200):(options.steps??24),chk:options.chk??6})
      iters+=r.V.at(-1)[0]
      if(r.val>0){leaves++;low=Math.min(low,r.val);return}
      let v=fwt(r.U.slice()),j=-1
      for(let k of Q)if(!neg.includes(k)&&!forbid.includes(k)&&(j<0||v[k]<v[j]))j=k
      if(j<0||neg.length==3){ok=false;fail=[neg,forbid,r.val];return}
      go([...neg,j],forbid,r.X,depth+1)
      go(neg,[...forbid,j],r.X,depth+1)
   }

   let optPool=[];
   for(let x=extra;x;x&=x-1){
      let y=x&-x;
      for(let i=0;i<1024;i++)if(!(i&y)&&D[i]===5){
         let v=1023^y^i;
         for(let a=i;a;a&=a-1)for(let b=a&(a-1);b;b&=b-1){
            optPool.push([v&511,(i^(a&-a))&511,(i^(b&-b))&511]);
         }
      }
   }
   go([],[],null,0)
   if(ok&&(nodes!=2*leaves-1||low<=0))throw Error("tree")
   return {ok,nodes,leaves,low,layouts:optPool.length,depthMax,iters,fail,cut}
 }
 return {prove}
}


function trees(i,j){
 let b=block(i,j),t=starTree(E0,{fwt:fastF});
 return (h,m,key,l=200)=>{
   let d=b.L[h],M=projS(d,m),J=b.decode(key),P=Array(m).fill(0);
   for(let z=0;z<10;z++)if(J[z])P[ix(J[z])]=1<<z;
   let {P:p}=M.raw(P),R=F0.project(p);
   return [1,2].map(k=>t.prove(R,k,{limit:l}));
 }
}

