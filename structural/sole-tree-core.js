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
       let best=nq.length>=opt.dmin?z:1e15
       for(let n=0;n<Math.min(A0.length,δ-nq.length);n++){
          z+=q[W+nq.length+n]-r[n]-2*L*H
          if(nq.length+n+1>=opt.dmin&&z<best)best=z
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
   let nodes=0,leaves=0,low=1e15,depthMax=0,iters=0,ok=true,fail=null,cut=0;
   let extra=0,mask=new Int16Array(512);
   for(let x=1;x<=512;x*=2)if(A.tri.some(t=>t&4096&&t&x)&&!A.tri.some(t=>t&3072&&t&x))extra|=x;
   for(let q of Q)mask[q]=q|((D[q]&1)?512:0);
   function legal(u){return !(u&~extra)&&!(u&(u-1));}
   function go(neg,forbid,X,depth){
      if(!ok)return
      if(nodes>=(options.limit??5000)){ok=false;fail="limit";return}
      nodes++;if(depth>depthMax)depthMax=depth
      let miss=1023;for(let j of neg)miss&=~mask[j];
      let hits=0;for(let a of neg)for(let b of neg)if(a<b&&D[mask[a]&mask[b]]===3)hits++;
      let enough=hits>=(neg.length===4?1:3);
      let canstop=neg.length>=4&&legal(miss)&&enough,dmin=canstop?neg.length:Math.max(4,neg.length+1);
      if(neg.length>=4||forbid.length>120){
        let possible=miss,J=new Set(neg.concat(forbid)),h=forbid.slice();
        for(let j of Q)if(!J.has(j)){
          if(neg.length===4&&(!legal(miss&~mask[j])||hits+neg.filter(x=>D[mask[x]&mask[j]]===3).length<3)){h.push(j);continue}
          possible&=~mask[j];
        }
        forbid=h;
        if(!legal(possible)||Q.length-forbid.length<dmin||dmin>5){cut++;leaves++;return}
      }
      let r=run(A,{s,neg,forbid,X,dmin,ret:true,S:!depth?(options.start??72):neg.length==5?(options.last??200):(options.steps??24),chk:options.chk??6})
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
   return {ok,nodes,leaves,low,depthMax,iters,fail,cut}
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