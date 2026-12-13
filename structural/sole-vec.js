function ux13(E,F,H0){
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
    let [t,q,s,u,v]=J.map(ids=>ids.map(i=>G[i]).sort((x,y)=>x-y)),best=Array(5).fill(1e15)
    function price(L,n,m=0){
       if(n<0||m<0||n+m>L.length)throw Error('count')
       let a=0;for(let i=0;i<n;i++)a+=L[i];for(let i=0;i<m;i++)a-=L[L.length-1-i];return a
    }
function costs(s,u,v,a,n){
   let N=13-n,A=3-a,B=84-2*a,Y=68-a+N;
   let ord=s.reduce((m,j)=>m+j,0),sp=ord+price(s,A),tp=price(u,0,B),vp=price(v,Y,N);
   let sz=ord-s[s.length-1]+price(s,A+1),st=A>1?ord+s[0]+price(s,A-1):1e15;
   let tz=price(u,0,B-1)-u[u.length-1],tr=u[0]+price(u,0,B+1);
   let p2=v[0]+price(v,Y-1,N);
   return [sp+tp+price(v,Y+1,N+1),Math.min(sz,st)+tp+vp,sp+Math.min(tz,tr)+vp,sp+tp+p2,sp+tp+price(v,Y,N-1)-v[v.length-1]];
 }
    for(let a=1;a<=2;a++)for(let n=4;n<=δ;n++){
       if(20+2*a-two.length<0||36+a-tri.length+n<0)continue;let z=truth-N*C*(base+6*a+2*n)+a*G[0]+price(t,0,20+2*a-two.length)+price(q,36+a-tri.length+n,n);let pay=costs(s,u,v,a,n)
       for(let k=0;k<5;k++){if(!Number.isSafeInteger(z+pay[k]))throw Error('unsafe');best[k]=Math.min(best[k],z+pay[k]);}
    }
    return best
 }
 function solve(A,opt={}){
    let o={ret:true,...opt},r=H0.run(A,o),gap=exact(A,r.X,r.U,o)
    return gap
 }
 return {exact,solve}
}
function fastFull(v){for(let a=0;a<v.length;a+=8)for(let j=a;j<a+1;j++){let x0=v[j+0],x1=v[j+1],x2=v[j+2],x3=v[j+3],x4=v[j+4],x5=v[j+5],x6=v[j+6],x7=v[j+7],y0=x0+x1,y1=x0-x1,y2=x2+x3,y3=x2-x3,y4=x4+x5,y5=x4-x5,y6=x6+x7,y7=x6-x7,z0=y0+y2,z1=y1+y3,z2=y0-y2,z3=y1-y3,z4=y4+y6,z5=y5+y7,z6=y4-y6,z7=y5-y7;v[j+0]=z0+z4;v[j+1]=z1+z5;v[j+2]=z2+z6;v[j+3]=z3+z7;v[j+4]=z0-z4;v[j+5]=z1-z5;v[j+6]=z2-z6;v[j+7]=z3-z7}for(let a=0;a<v.length;a+=64)for(let j=a;j<a+8;j++){let x0=v[j+0],x1=v[j+8],x2=v[j+16],x3=v[j+24],x4=v[j+32],x5=v[j+40],x6=v[j+48],x7=v[j+56],y0=x0+x1,y1=x0-x1,y2=x2+x3,y3=x2-x3,y4=x4+x5,y5=x4-x5,y6=x6+x7,y7=x6-x7,z0=y0+y2,z1=y1+y3,z2=y0-y2,z3=y1-y3,z4=y4+y6,z5=y5+y7,z6=y4-y6,z7=y5-y7;v[j+0]=z0+z4;v[j+8]=z1+z5;v[j+16]=z2+z6;v[j+24]=z3+z7;v[j+32]=z0-z4;v[j+40]=z1-z5;v[j+48]=z2-z6;v[j+56]=z3-z7}for(let a=0;a<v.length;a+=512)for(let j=a;j<a+64;j++){let x0=v[j+0],x1=v[j+64],x2=v[j+128],x3=v[j+192],x4=v[j+256],x5=v[j+320],x6=v[j+384],x7=v[j+448],y0=x0+x1,y1=x0-x1,y2=x2+x3,y3=x2-x3,y4=x4+x5,y5=x4-x5,y6=x6+x7,y7=x6-x7,z0=y0+y2,z1=y1+y3,z2=y0-y2,z3=y1-y3,z4=y4+y6,z5=y5+y7,z6=y4-y6,z7=y5-y7;v[j+0]=z0+z4;v[j+64]=z1+z5;v[j+128]=z2+z6;v[j+192]=z3+z7;v[j+256]=z0-z4;v[j+320]=z1-z5;v[j+384]=z2-z6;v[j+448]=z3-z7}if(v.length===4096){for(let j=0;j<512;j++){let x0=v[j+0],x1=v[j+512],x2=v[j+1024],x3=v[j+1536],x4=v[j+2048],x5=v[j+2560],x6=v[j+3072],x7=v[j+3584],y0=x0+x1,y1=x0-x1,y2=x2+x3,y3=x2-x3,y4=x4+x5,y5=x4-x5,y6=x6+x7,y7=x6-x7,z0=y0+y2,z1=y1+y3,z2=y0-y2,z3=y1-y3,z4=y4+y6,z5=y5+y7,z6=y4-y6,z7=y5-y7;v[j+0]=z0+z4;v[j+512]=z1+z5;v[j+1024]=z2+z6;v[j+1536]=z3+z7;v[j+2048]=z0-z4;v[j+2560]=z1-z5;v[j+3072]=z2-z6;v[j+3584]=z3-z7}}return v}

function tail13(i,j){
 let b=block(i,j),H0=run3(E0,{fwt:fastFull}),ux=ux13(E0,F0,H0);
 function launch(h,m,key,opt={}){
   let d=b.L[h],M=projS(d,m),J=b.decode(key),P=Array(m).fill(0);
   for(let z=0;z<10;z++)if(J[z])P[ix(J[z])]=1<<z;
   let {F,P:p}=M.raw(P),R=F0.project(p),q=M.run(J);
   if(!R||R.A.some((x,k)=>x!==q.A[k]||R.B[k]!==q.B[k])||R.base!==q.base)throw Error("image");
   let x=ux.solve(R,opt);
   return x;
 }
 return launch
}
function vecall(i,j){
 let V=tail13(i,j);
 return (h,m,c)=>{
   let p=V(h,m,c,{S:72,chk:24}),b=p.every(x=>x>0)?1:2;
   if(b===2){let q=V(h,m,c,{S:160,chk:80});for(let u=0;u<5;u++)p[u]=Math.max(p[u],q[u]);}
   return [b,...p];
 }
}