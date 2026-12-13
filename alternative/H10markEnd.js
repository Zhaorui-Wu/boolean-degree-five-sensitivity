
function touch(X,W,tips){
 return F(W).filter(t=>{
   let O=X.filter(y=>sub(t,y));
   return O.some(y=>y&tips||O.some(z=>z!==y&&pc(z&y)>=4));
 });
}
function markEnd(r){
 const {N,W,hits:D,k,e,kind}=r;
 if(V.some(v=>mult(v,N)===3&&!(D[0]&v)))return 30;
 let A=N[10],X=N.slice(0,10-k),I=touch(X,W,union(N.slice(10-k,10))^W),need=I.length<=1?6:5;
 let M=V.map(v=>need===5?W&v?3:0:!I.length?W&v?2:A&v?1:0:0);
 let H=F(W),B=k===2?[W]:[],T=[],m=0,sums=[];
 for(let Y of components(X)){
    if(Y.length===1)continue;
    let c=cyc(Y),u=Y.length,h=[],b=[],p=[],d=0;
    if(c&&(cycleCheck(c,r,[],[])||cleanCube(c,N,D)))u--;
    exact(Y,1,z=>{
       if(z.e>u||z.e<d)return;
       if(z.e>d){d=z.e;h=z.P;b=z.B;p=z.maxV;return;}
       h=h.filter(t=>z.P.includes(t));b=b.filter(q=>z.B.includes(q));
       p=p.map((v,i)=>Math.min(v,z.maxV[i]));
    },true);
    m+=d;
    if(!d)continue;
    M=M.map((v,i)=>v+p[i]);
    H.push(...h);B.push(...b.filter(q=>mult(q,N)===2&&!sub(q,A)));
    if(c&&d===Y.length)T.push(c);
 }
 if(m<need)return 31;
 if(m>need)return 0;
 if(M.some((v,i)=>v>4+(D[0]===V[i]?1:0)))return 32;
 H=[...new Set(H)];
 if(N.some((x,i)=>H.filter(t=>sub(t,x)).length>(i===10?8:7))||T.some(c=>H.includes(c.T)))return 33;
 if(kind==='P'&&B.some(q=>sub(q,D[0])))return 34;
 let Y=N.concat(kind==='P'?D:[]),w=Y.map((y,i)=>i<10?-1:i===10?-2:2);
 if(!knownValid(Y,w,N,D,kind,H,B))return 35;
 return 0;
}
