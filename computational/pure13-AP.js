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
    let base=56-two.length-tri.length,lo=Math.max(1,Math.ceil((E/H-base-10)/6)),hi=Math.min(2,Math.floor((F/H-base)/6))
    return {A,B,E:E/H,F:F/H,M,tri,two,base,Z,lo,hi}
 }
 function fwt(v){for(let k=1,n=v.length;k<n;k*=2)for(let b=0;b<n;b+=2*k)for(let a=b;a<b+k;a++){let e=v[a],f=v[a+k];v[a]=e+f;v[a+k]=e-f}return v}
 return {project,supports,fwt}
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
    let nq=opt.neg||[],u=opt.pos,fixed=new Set(nq.concat(u)),Q=I.filter(i=>(D[i]==3||D[i]==4)&&!fixed.has(i)),forb=new Set(opt.forbid||[]),A0=Q.filter(i=>!forb.has(i))
    let {A:l,B:h,base,tri,two}=A,η=opt.e??.45,α=opt.al??1.7,steps=opt.S??100,δ=opt.n,
       X=opt.X?opt.X.slice():new Float64Array(H),U=X.slice(),Y=X.slice(),s=opt.s??1,ts=Date.now(),gap=0,V=[],val=0,
       B=20+2*s-two.length,W=34+s-tri.length,goal=base+6*s+2*δ,t=η*8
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
       Y[0]=s;Y[u]=2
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
       if(B<0||B>c.length||W+δ<0||W+δ>q.length)throw Error("counts")
       let z=s*Y[0]+2*Y[u]-L*H*goal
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
return {run,Q};}
function ap(){
 let E=at3(),F=make3(E),L=glue(E),{D,H}=E,G=starTree(E,{fwt}),{Q}=G,cache={};
 let mask=j=>j|((D[j]&1)?512:0),wid=n=>n===4?7:9;
 function row(k,j,s,n,opt={}){
   let g=k.split('').map(Number),P=(cache[k]??=[...L.list(...g)])[j],A=F.project(P);
   if(!A)throw Error("placement");
   let marks=0;
   for(let y=1;y<=512;y*=2){
      let h=E.L.filter(m=>A.tri.some(t=>t&m&&t&y)).length;
      if(h===1||h===2)marks|=y;
   }
   let skipped=0,low=1e15,steps=0,left=[],ok=0;
   for(let u of Q){
     let U=marks|mask(u);
     if(D[U]>wid(n)){skipped++;continue;}
     let forbid=Q.filter(x=>D[U|mask(x)]>wid(n));
     if(forbid.length>Q.length-1-n){skipped++;continue;}
     let z=G.run(A,{s,n,pos:u,forbid,S:32,chk:4,...opt});
     steps+=z.V.at(-1)[0];
     if(z.val>0){ok++;low=Math.min(low,z.val)}else left.push([u,z.val]);
   }
   if(skipped+ok+left.length!==210)throw Error("count");
   return {k,j,s,n,marks,skipped,ok,steps,low,left};
 }
 return {row,E,F,G,L,Q};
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


function pure13App(k,list){
 let {row,E,F,L}=ap(),C=canon3(E),g=k.split('').map(Number),id=0,classes=new Map,q=new Set(list);
 for(let p of L.list(...g)){
    let j=id++;if(!q.has(j))continue;
    let a=F.project(p);if(!a)throw Error('empty projection');
    let c=C(g,a);if(!classes.has(c))classes.set(c,[]);
    classes.get(c).push(j);
 }
 let groups=[...classes.values()];
 if(new Set(groups.flat()).size!==q.size||q.size!==list.length)throw Error('placement coverage');
 let R=[],totals={rows:0,skipped:0,accepted:0,steps:0,low:1e15,left:0};
 for(let a of groups)for(let s of [1,2])for(let n of [3,4]){
    let r=row(k,a[0],s,n);
    R.push(r);totals.rows++;totals.skipped+=r.skipped;totals.accepted+=r.ok;totals.steps+=r.steps;totals.low=Math.min(totals.low,r.low);totals.left+=r.left.length;
 }
 return {k,list,groups,totals,R};
}
pure13App;