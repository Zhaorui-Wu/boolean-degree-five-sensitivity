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

function batch(G,opt={}){
 let {E,A,F,X}=G,R={},start=Date.now()
 for(let g of (opt.groups||A.groups)){
    let ct=[0,0,0,0,0],un=[],K=g.join(""),n=0,occ={},low=1e15
    for(let p of A.list(...g)){
       let t=n++;if(opt.mod&&t%opt.mod!=opt.rem)continue
       ct[p.b.h]++
       let a=F.project(p);if(!a){ct[2]++;continue}
       let [step,gap]=X.checker(a,opt);if(gap>0){ct[3]++;if(gap<low)low=gap;occ[step]=(occ[step]||0)+1}
       else {ct[4]++;un.push([t,gap])}
    }
    R[K]={ct,occ,low,un}
 }
 return {R,ms:Date.now()-start}
}

function tripleStar(first=0,last=30,opt={}){
 let E=at3(),A=glue(E),F=make3(E),X=px3(E,F)
 return batch({E,A,F,X},{...opt,groups:A.groups.slice(first,last)})
}
function fastTwoProject(E){
 const {D,H,L,bits}=E;
 const wt=Array.from({length:512},(_,y)=>D[y]);const order=Array.from({length:512},(_,y)=>y).sort((a,b)=>Math.min(wt[a],10-wt[a])-Math.min(wt[b],10-wt[b])||a-b);
 const weight=E.D.subarray?.(0,8)??E.D.slice(0,8);const signs=[1,-1],low=order.map(y=>Math.min(wt[y],10-wt[y])<=2);
 function fwt(x){for(let k=1;k<x.length;k*=2)for(let i=0;i<x.length;i+=2*k)for(let j=i;j<i+k;j++){const a=x[j],b=x[j+k];x[j]=a+b;x[j+k]=a-b;}return x;}
 function pre(r,hub){
   if(r.pre2)return r.pre2;
   const C=new Int8Array(1024),J=new Int8Array(1024),K=new Int8Array(1024),n=1<<r.n,outer=n-1,port=hub?3072:1024;
   let two=0;
   for(let v of bits(outer|port))if(r.ts.filter(t=>t&v).length===5){two++;if(v===1024&&hub)J[0]=-1;else if(v===2048)K[0]=-1;else if(v<1024)C[v]=-1;}
   for(let t of r.ts){if(!(t&port))C[t]=1;else if(hub){if((t&port)===port)throw Error('adjacent hub port');if(t&1024)J[t&outer]=1;else K[t&outer]=1;}}
   return r.pre2={B:fwt(C),Wc:fwt(J),Wd:fwt(K),two,map:new Map()};
 }
 function chunks(r,P){
   const a=pre(r,false),key=P.join(',');let v=a.map.get(key);
   if(v)return v;
   v=new Uint16Array(24);
   for(let k=0;k<P.length;k++){
    const p=31-Math.clz32(P[k]);if(p>=9)continue;
    for(let x=0;x<8;x++)if(x&(1<<(p%3)))v[(p/3|0)*8+x]|=1<<k;
   }
   if(a.map.size>=2048)a.map.clear();a.map.set(key,v);return v;
 }
 function project({b,c,d,P,Q}){
   const {B,Wc,Wd,two:twoB}=pre(b,true),C=pre(c,false),D=pre(d,false),pc=chunks(c,P),pd=chunks(d,Q),
    l=new Int8Array(512),h=new Int8Array(512);let mn=0,mx=0;
   for(let j=0;j<512;j++){
    const y=order[j],u=y&7,v=8+(y>>3&7),w=16+(y>>6),b=B[y],c=C.B[pc[u]|pc[v]|pc[w]],d=D.B[pd[u]|pd[v]|pd[w]],wc=Wc[y],wd=Wd[y],
     ep=Math.abs(c+wc)+Math.abs(d+wd),en=Math.abs(c-wc)+Math.abs(d-wd);
    let a=-16-Math.min(b-ep,-b-en),z=16-Math.max(b+ep,-b+en);
    if(z<a)return;
    if(low[j]){
      for(let i=0;i<8;i++){
       const k=wt[y]>7?13-wt[y]-weight[i]:wt[y]+weight[i];if(k>2)continue;
       const x=signs[i&1],u=signs[i>>1&1],v=signs[i>>2&1],s=x*b+u*(c+x*wc)+v*(d+x*wd);
       a=Math.max(a,(k===0?16:k===1?0:-16)-s);z=Math.min(z,(k===0?16:0)-s);
      }
    }
    if(z<a)return;
    if((z-a)%16)throw Error('residue'); l[y]=a;h[y]=z;
    mn+=z-a===32?0:Math.min(a*a,z*z);mx+=Math.max(a*a,z*z);
   }
   const nQ=b.ts.length+c.ts.length+d.ts.length-b.deg[0]-b.deg[1],
    nT=twoB+C.two+D.two-+(b.deg[0]===5)-+(b.deg[1]===5),
    base=56-nT-nQ,lo=Math.max(1,Math.ceil((mn/512-base-8)/6)),hi=Math.min(2,Math.floor((mx/512-base-6)/6));
   return {A:l,B:h,E:mn/512,F:mx/512,base,lo,hi,tri:{length:nQ},two:{length:nT}};
 }
 return {project,fwt};
}
function fastF(v){for(let a=0;a<512;a+=8)for(let j=a;j<a+1;j++){let x0=v[j+0],x1=v[j+1],x2=v[j+2],x3=v[j+3],x4=v[j+4],x5=v[j+5],x6=v[j+6],x7=v[j+7],y0=x0+x1,y1=x0-x1,y2=x2+x3,y3=x2-x3,y4=x4+x5,y5=x4-x5,y6=x6+x7,y7=x6-x7,z0=y0+y2,z1=y1+y3,z2=y0-y2,z3=y1-y3,z4=y4+y6,z5=y5+y7,z6=y4-y6,z7=y5-y7;v[j+0]=z0+z4;v[j+1]=z1+z5;v[j+2]=z2+z6;v[j+3]=z3+z7;v[j+4]=z0-z4;v[j+5]=z1-z5;v[j+6]=z2-z6;v[j+7]=z3-z7}for(let a=0;a<512;a+=64)for(let j=a;j<a+8;j++){let x0=v[j+0],x1=v[j+8],x2=v[j+16],x3=v[j+24],x4=v[j+32],x5=v[j+40],x6=v[j+48],x7=v[j+56],y0=x0+x1,y1=x0-x1,y2=x2+x3,y3=x2-x3,y4=x4+x5,y5=x4-x5,y6=x6+x7,y7=x6-x7,z0=y0+y2,z1=y1+y3,z2=y0-y2,z3=y1-y3,z4=y4+y6,z5=y5+y7,z6=y4-y6,z7=y5-y7;v[j+0]=z0+z4;v[j+8]=z1+z5;v[j+16]=z2+z6;v[j+24]=z3+z7;v[j+32]=z0-z4;v[j+40]=z1-z5;v[j+48]=z2-z6;v[j+56]=z3-z7}for(let a=0;a<512;a+=512)for(let j=a;j<a+64;j++){let x0=v[j+0],x1=v[j+64],x2=v[j+128],x3=v[j+192],x4=v[j+256],x5=v[j+320],x6=v[j+384],x7=v[j+448],y0=x0+x1,y1=x0-x1,y2=x2+x3,y3=x2-x3,y4=x4+x5,y5=x4-x5,y6=x6+x7,y7=x6-x7,z0=y0+y2,z1=y1+y3,z2=y0-y2,z3=y1-y3,z4=y4+y6,z5=y5+y7,z6=y4-y6,z7=y5-y7;v[j+0]=z0+z4;v[j+64]=z1+z5;v[j+128]=z2+z6;v[j+192]=z3+z7;v[j+256]=z0-z4;v[j+320]=z1-z5;v[j+384]=z2-z6;v[j+448]=z3-z7}return v}
function px3(E,F){
 let {D,H}=E,fwt=fastF,c=new Float64Array(45),q=new Float64Array(210),I=Array.from({length:H},(_,i)=>i),T=I.filter(i=>D[i]==1||D[i]==2),Q=I.filter(i=>D[i]==3||D[i]==4),P=262144,
 X=new Float64Array(H),U=X.slice(),Y=X.slice(),trans=t=>Math.floor((t+256)/512)
 function checker(A,opt={}){
    let {A:l,B:h,base,tri,two}=A,steps=opt.S??60,δ=opt.δ??4,ck=opt.ck??[2,4,8,16,32,60],B=20-two.length,W=36-tri.length,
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
          let z=u*Y[0]-P*H*(base+6*u+2*δ)
          if(B+2*u<0||B+2*u>45||W+u+δ-1<1||W+u+2*δ-1>210)throw Error('counts');if(u<A.lo||u>A.hi)continue
          for(let i=0;i<B+2*u;i++)z+=c[i]
          for(let i=0;i<W+u+δ-1;i++)z+=q[i];z+=q[0]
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
         Y[j]=k<=2?Math.max(-P,Math.min(0,x)):x>=0?Math.min(2*P,x):Math.max(-P,Math.min(0,x+P/4))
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

function atlas2(){
 let E=at3(),F=fastTwoProject(E),X=px3(E,F),{roots,M,act,idx,bits,U,L,D}=E,{embed}=glue(E);
 function one(row){
  const {m,T}=row,G=act(row),A=Array.from({length:m},(_,i)=>i),R=[];
  for(const i of A){
   if(G.some(p=>idx(p[i])<i))continue;
   const order=A.filter(j=>j!==i),P=A.map(j=>1<<(j===i?10:order.indexOf(j))),ts=T.map(t=>bits(t).reduce((u,b)=>u|P[idx(b)],0)),
    E=ts.filter(t=>t&1024).map(t=>t^1024),C=[E[0]&-E[0]];
   while(C.length<E.length){const b=C.at(-1),a=C.at(-2)||0;C.push(E.find(e=>(e&b)&&!(e&a))^b);}
   R.push({i,m,n:m-1,K:(1<<(m-1))-1,ts,F:[E],C:[C],h:0,deg:[E.length],aut:G.filter(p=>idx(p[i])===i).map(p=>order.map(j=>P[idx(p[j])]))});
  }
  return R;
 }
 const oneRoots=M.map(one),groups=[];
 for(let m=6;m<=10;m++)for(let n=6;n<=10;n++)for(let r=6;r<=n;r++){
  if(m+n+r<22||[m,n,r].filter(i=>i===10).length>=2)continue;groups.push([m,n,r]);
 }
 function *list(m,n,r){
  for(const b of roots[m-6].list)if(b.h===0)for(const c of oneRoots[n-6])if(c.deg[0]===b.deg[0]){
   const rr=oneRoots[r-6].filter(d=>d.deg[0]===b.deg[1]);if(!rr.length)continue;
   for(const P of embed(c,[b.C[0]],b.K)){
    const mP=P.reduce((u,v)=>u|v,0),known=b.K|mP;
    for(const d of rr)for(const Q of embed(d,[b.C[1]],known)){
     if(Q.reduce((u,v)=>u|v,mP)!==U)continue;
     yield {b,c,d,P,Q};
    }
   }
  }
 }
 function run(a,z,opt={}){
  const Obj={};for(const g of groups.slice(a,z)){
   const ct=[0,0,0,0,0],un=[],low=[0,0],start=Date.now();let i=-1;
   for(const p of list(...g)){
    i++; if(i<(opt.first??0)||i>=(opt.last??Infinity)||(opt.mod&&i%opt.mod!==opt.rem))continue;
    ct[0]++;if(opt.count)continue;
    const o=F.project(p); if(!o){ct[1]++;continue;}
    if(o.lo>o.hi){ct[4]++;continue;}const [s,v]=X.checker(o,opt);if(v>0){ct[2]++;if(!low[0]||v<low[0])low[0]=v;low[1]=Math.max(low[1],s);}
    else {ct[3]++;un.push([i,v]);}
   }
   Obj[g.join(",")]={ct,low,un,ms:Date.now()-start};
  }
  return Obj;
 }
 return {groups,list,run};
}
;atlas2();