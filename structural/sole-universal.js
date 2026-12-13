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
    let [t,q,s,u,v]=J.map(ids=>ids.map(i=>G[i]).sort((x,y)=>x-y)),best=1e15
    function price(L,n,m=0){
       if(n<0||m<0||n+m>L.length)throw Error('count')
       let a=0;for(let i=0;i<n;i++)a+=L[i];for(let i=0;i<m;i++)a-=L[L.length-1-i];return a
    }
let costs=broad877.table(s,u,v);
    for(let a=1;a<=2;a++)for(let n=4;n<=δ;n++){if(opt.s&&opt.s!==a||opt.neg&&opt.neg!==n)continue;
       if(20+2*a-two.length<0||36+a-tri.length+n<0)continue;
       let z=truth-N*C*(base+6*a+2*n)+a*G[0]+price(t,0,20+2*a-two.length)+price(q,36+a-tri.length+n,n)+costs[a][n];
       if(!Number.isSafeInteger(z))throw Error('unsafe');best=Math.min(best,z);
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
   let p=V(h,m,c,{S:72,chk:24});
   if(p>0)return [1,p];
   let q=V(h,m,c,{S:160,chk:80});return [2,Math.max(p,q)];
 }
}

// The split is required only on (7,7,9,6,"7eb9").
function lastSole(){
 let f=tail13(7,7),R=[];
 for(let s=1;s<=2;s++)for(let n=4;n<=5;n++){
   let hard=s===1&&n===5;
   let q=f(9,6,"7eb9",{s,neg:n,g:hard?.8:.5,v:hard?.4:.5,e:.3,al:1.85,S:160,stop:1e15});
   if(!(q>0))throw Error("unresolved last branch "+[s,n]);
   R.push(q);
 }
 return R;
}
