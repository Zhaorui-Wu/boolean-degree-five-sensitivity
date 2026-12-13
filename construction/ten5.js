function verifyTenFive(skip=0,limit=999){
 const shapes=[{"m":10,"T":[7,13,19,25,50,70,98,140,196,280,304,392,608,704,800,896],"s":[0,-1,-1,-1,-1,-1,-1,-1,-1,0],"z":[0,0,0,4,0,0,0,0,0,0,0]}],H=1024,N=2048,M=5120,rows=Array.from({length:N},(_,i)=>i),w=rows.map(i=>i.toString(2).split('1').length-1),id=rows.slice(0,11),bit=rows.map(x=>31-Math.clz32(x&-x))
 function yes(z,m){if(!z)throw Error(m||'failure')}
 function fwt(x){for(let b=1;b<x.length;b*=2)for(let i=0;i<x.length;i+=2*b)for(let j=i;j<i+b;j++){let a=x[j],z=x[j+b];x[j]=a+z;x[j+b]=a-z}return x}
 function root(m,i){
   let {T,s}=shapes.find(x=>x.m==m),v=1<<i,t=T.filter(x=>x&v).map(x=>x-v),d=t.length,F=[],u0=t[0]||0;
   if(d){F.push(u0&-u0,u0-(u0&-u0));while(F.length<d){let a=F.at(-1),b=F.at(-2),j=t.find(x=>(x&a)&&x!=a+b)-a;if(!j||F.includes(j))throw Error('link');F.push(j)}}
   for(let j=1;j<=2048;j*=2)if(j!=v&&!F.includes(j))F.push(j);
   let tr=x=>F.reduce((p,z,k)=>p+(x&z?1<<k:0),0),B=new Int16Array(N),D=new Int16Array(N);
   D[0]=s[i]||0;for(let j=0;j<m;j++)if(j!=i)B[tr(1<<j)]=s[j];
   for(let x of T)if(x&v)D[tr(x)]=1;else B[tr(x)]=1;
   return {m,i,d,idx:F,f:B,g:D,B:fwt(B.slice()),D:fwt(D.slice())}
 }


 const R=root(10,1),key=(b,c,d)=>((b+16)*9+c+16)*9+d+16;
 function tr(x,p){let y=0;while(x){y|=1<<p[bit[x]];x&=x-1}return y}
 function sig(x,p=id){
   let a=[];for(let j=0;j<N;j++)if(x.f[j]){yes(x.f[j]==(w[j]==1?-1:1));a.push(tr(j,p))}
   return a.sort((a,b)=>a-b).join()
 }
 function perm(n,b,m,fn,p=[],u=0){if(!n)return fn(p)
    for(let j=b;j<m;j++)if(!(u>>j&1)){p.push(j);perm(n-1,b,m,fn,p,u|1<<j);p.pop()}
 }
 function atlas(fn){for(let i=0;i<5;i++)for(let d of [-1,1]){
    let p=id.slice(0,5).map(k=>(i+d*k+5)%5)
    perm(6,5,11,z=>fn(p.concat(z)))
 }}
 // All eligible rooted shapes are identified with root one by actual permutations.
 let r0=sig(R),G=[]
 for(let i=0;i<10;i++){
   let x=root(10,i);if(x.d!=5)continue
   let k=0;atlas(p=>{if(p[9]>=9&&p[10]>=9&&sig(x,p)==r0){k++;if(i==1)G.push(p)}})
   yes(k==4)
 }
 // Exact eight-point characters, including every low/high protected value.
 let feasible=Array.from({length:11},()=>new Map)
 for(let g=0;g<256;g++){
    let a=rows.slice(0,8).map(i=>2-4*(g>>i&1));fwt(a);
    for(let k=0;k<=10;k++){
      let ok=true;for(let i=0;i<8;i++){
        let t=k+w[i];if((t<=2||t>=12)&&(g>>i&1)!= +(t==1||t==2||t==14))ok=false
      }
      if(!ok)continue;
      let b=key(a[3],a[5],a[7]),m=feasible[k];if(!m.has(b))m.set(b,[])
      m.get(b).push([a[1],a[2],a[4],a[6],a[0]])
    }
 }

 function verify(L,lists){
    let S=26214400,tot=(S/20)*7*(2-14),gm=[88,18,18,50,-2],rho=[18,18,18,50,-2]
    yes(L.length==M&&L.every(q=>Number.isSafeInteger(q)&&Math.abs(q)<2000000))
    for(let j=0;j<H;j++){
       let best=1e14;for(let a of lists[j]){
         let z=0;for(let k=0;k<5;k++)z+=128*gm[k]*a[k]*a[k]-100*a[k]*L[k*H+j];best=Math.min(best,z)
       }
       tot+=best
    }
    for(let k=0;k<5;k++){
       let z=fwt(L.slice(k*H,(k+1)*H))
       for(let j=0;j<H;j++){
          let deg=w[j]+((w[j]&1)!=+(k>=3))+(k<3?1:k==3?2:0)
          if(deg>5)continue
          yes(deg==1||deg==3||deg==5)
          let off=deg==1?1:deg==3?-1:0,best=1e14
          for(let h=off-4;h<=off+5;h++){
             let cost=(h-off)*(h-off-1)/2
             let v=(k?S:3*S/10)*cost+100*z[j]*h-S/200*rho[k]*h*h-(k==0&&j==0?21*S/10*h:0)
             best=Math.min(best,v)
          }
          tot+=best
       }
    }
    yes(Number.isSafeInteger(tot));return tot-14*S
 }
 // Candidate weights only. No floating arithmetic below is trusted for proof.
 function suggest(lists){
  let eta=.09,al=1.75,reg=1e-6,gm=[.88,.18,.18,.50,-.02],gauge=.7;
  let dict=new Map,A0=new Float64Array(5),A1=new Float64Array(5),A2=new Float64Array(5);
  function dot(x,y){return x[0]*y[0]+x[1]*y[1]+x[2]*y[2]+x[3]*y[3]+x[4]*y[4]}
  function generate(P0){
    if(dict.has(P0))return dict.get(P0);
    let P=P0.map(a=>a.map(v=>v/32))
    let C=P.map(v=>.5*v.reduce((a,x,j)=>a+gm[j]*x*x,0)),Q=P.map((v,j)=>P.map((t,k)=>dot(v,t)+(j==k?reg:0))),r={P,C,Q,cache:new Map};
    dict.set(P0,r);return r
  }
 let rec=0,vis=0,fail=0
 function block(R,mask){
   let W=R.cache.get(mask);if(W)return W
   let {P,C,Q}=R,B=[];for(let i=0;i<P.length;i++)if(mask>>i&1)B.push(i)
   let n=B.length,a=Array.from({length:n+1},(_,j)=>{
      let v=new Float64Array(n+7)
      if(j<n){let t=B[j];for(let k=0;k<n;k++)v[k]=Q[t][B[k]];v[n]=1;v[n+1]=-eta*C[t];for(let k=0;k<5;k++)v[n+2+k]=P[t][k]}
      else{for(let k=0;k<n;k++)v[k]=1;v[n+1]=1}
      return v
   })
   for(let j=0;j<=n;j++){
      let h=a[j][j];for(let k=j+1;k<n+7;k++)a[j][k]/=h
      for(let i=0;i<=n;i++)if(i!=j){let l=a[i][j];for(let k=j+1;k<n+7;k++)a[i][k]-=l*a[j][k]}
   }
   let E=a.map(v=>v.slice(n+1))
   W={B,Y:E.slice(0,n),t:E[n]};R.cache.set(mask,W);return W
 }
 let evalv=(q,v)=>q[0]+q[1]*v[0]+q[2]*v[1]+q[3]*v[2]+q[4]*v[3]+q[5]*v[4]
 function proj(R,mask,z,out){
    let {P,C}=R;
    if(P.length==1){out.set(P[0]);return 1}
    for(let l=0;l<24;l++){
       vis++
       let {B,Y,t}=block(R,mask),mu=evalv(t,z),err=-1e-9,ix=-1
       out.fill(0)
       for(let q=0;q<B.length;q++){
          let v=evalv(Y[q],z),j=B[q];if(v<err){err=v;ix=j}
          let p=P[j];for(let k=0;k<5;k++)out[k]+=v*p[k]
       }
       if(ix!=-1){mask^=1<<ix;continue}
       for(let k=0;k<5;k++)A2[k]=out[k]-z[k]
       for(let i=0;i<P.length;i++)if(!(mask>>i&1)){
          let f=dot(P[i],A2)+eta*C[i]+mu;if(f<err){err=f;ix=i}
       }
       if(ix==-1)return mask
       mask|=1<<ix
    }
    fail++;return mask
 }
 let R=lists.map(generate),B=new Int32Array(H).fill(1),freq=[],cost=0,z=new Float64Array(M),x=z.slice(),y=x.slice(),d=x.slice(),val,t0=Date.now(),stats=[];
 for(let j=0;j<M;j++){
   let l=j>>10,k=w[j%H];k+=((k&1)!=+(l>=3));k+=l<3?1:l==3?2:0
   if(k>5)continue
   let o=k==1?1:k==3?-1:0,b=l?1:1-gauge,r=gm[l]-(l?0:gauge)
   freq.push([j,o,b,r,j==0?3*gauge:0,eta*(b-r),eta*(o*r+r*.5+(j==0?3*gauge:0))])
 }

 for(let it=0;it<800;it++){
    for(let j=0;j<H;j++){
       for(let k=0;k<5;k++)A0[k]=z[k*H+j]
       B[j]=proj(R[j],B[j],A0,A1)
       for(let k=0;k<5;k++)x[k*H+j]=A1[k]
    }
    if([49,74,99,124,149,199,249,299,349,399,499,599,799].includes(it)){
       let L=Array.from(z,(v,k)=>Math.round((v-x[k])*8192/eta))
       let m=verify(L,lists)
       if(m>0||it==799)return [it+1,m]
    }
    for(let j=0;j<M;j++)y[j]=2*x[j]-z[j]
    for(let k=0;k<5;k++)fwt(y.subarray(k*H,(k+1)*H))
    d.fill(0)
    for(let q=0;q<freq.length;q++){
       let [j,o,b,r,a,h,e]=freq[q],v=y[j]/32-o+e,k=Math.floor((v+h)/(1+h))
       d[j]=Math.max(-4,Math.min(5,Math.max(k,Math.min(k+1,v-k*h))))+o
    }
    for(let k=0;k<5;k++)fwt(d.subarray(k*H,(k+1)*H))
    for(let j=0;j<M;j++)z[j]+=al*(d[j]/32-x[j])
 }

 }
  let raw=0,orbits=0,kept=0,seen=new Set,margins=[],steps=[]
 atlas(p=>{
    raw++;if(seen.has(p.join()))return;orbits++
    for(let g of G)for(let h of G){
       let a=g.map(i=>h[p[i]]);seen.add(a.join());seen.add(id.map(j=>a.indexOf(j)).join())
    }
    let lists=[]
    for(let j=0;j<H;j++){
       let a=feasible[w[j]].get(key(R.B[j],R.B[tr(j,p)],R.D[j]))
       if(!a?.length)return
       lists.push(a)
    }
    let k=kept++;if(k<skip||k>=skip+limit)return
    let [s,m]=suggest(lists)
    margins.push(m);steps.push(s)
 })
 yes(raw==7200&&seen.size==raw&&orbits==301&&kept==121)
 yes(margins.every(m=>m>0));if(!skip&&limit>=121)yes(margins.length==121);return {raw,orbits,kept,skip,steps,margins}
}