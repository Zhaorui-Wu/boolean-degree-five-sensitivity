function verifyTenFour(){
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


 const R=root(10,0),key=(b,c,d)=>((b+16)*9+c+16)*9+d+16;
 function tr(x,p){let y=0;while(x){y|=1<<p[bit[x]];x&=x-1}return y}
 function sig(x,p=id){
   let a=[];for(let j=0;j<N;j++)if(x.f[j]){yes(x.f[j]==(w[j]==1?-1:1));a.push(tr(j,p))}
   return a.sort((a,b)=>a-b).join()
 }
 function perm(n,b,m,fn,p=[],u=0){if(!n)return fn(p)
    for(let j=b;j<m;j++)if(!(u>>j&1)){p.push(j);perm(n-1,b,m,fn,p,u|1<<j);p.pop()}
 }
 function atlas(fn){for(let i=0;i<4;i++)for(let d of [-1,1]){
    let p=id.slice(0,4).map(k=>(i+d*k+4)%4)
    perm(7,4,11,z=>fn(p.concat(z)))
 }}
 // Both eligible rooted shapes are identified with root zero by actual permutations.
 let r0=sig(R),G=[]
 for(let i=0;i<10;i++){
   let x=root(10,i);if(x.d!=4)continue
   let k=0;atlas(p=>{if(p[9]>=9&&p[10]>=9&&sig(x,p)==r0){k++;if(i==0)G.push(p)}})
   yes(k==16)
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
    let S=5242880,tot=(S/20)*7*(2-12)
    yes(L.length==M&&L.every(q=>Number.isSafeInteger(q)&&Math.abs(q)<4000000))
    for(let j=0;j<H;j++){
       let best=1e14;for(let a of lists[j]){
         let z=1792*a[0]*a[0];for(let k=0;k<5;k++)z-=10*a[k]*L[k*H+j];best=Math.min(best,z)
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
             let v=(k?S:3*S/10)*cost+10*z[j]*h-(k==0&&j==0?21*S/10*h:0)
             best=Math.min(best,v)
          }
          tot+=best
       }
    }
    yes(Number.isSafeInteger(tot));return tot-14*S
 }
 // Candidate weights only. No floating arithmetic below is trusted for proof.
 function suggest(lists){
    let T=new Int8Array(10*H);
    for(let j=0;j<H;j++){
      let B=new Map
      for(let [X,Y,Z,G,A] of lists[j]){
         let v=[A+Y+Z+G,A-Y+Z-G,A+Y-Z-G,A-Y-Z+G].map(a=>a/16)
         if(!B.has(X))B.set(X,v);else{let a=B.get(X);for(let k=0;k<4;k++)if(a[k]!=v[k])a[k]=2}
      }
      let d=Array.from(B.keys()).sort((a,b)=>a-b),o=10*j;T[o]=d.length;T[o+1]=d[0]
      for(let k=0;k<Math.min(d.length,2);k++)T.set(B.get(d[k]),o+2+4*k)
    }
    const g=.7,u=1-g,e=.09,al=1.7,steps=260;
    let z=new Float64Array(M),x=z.slice(),y=z.slice(),r=new Float64Array(4),J=new Float64Array(4),G=new Int8Array(4),gap
    let kind=new Int8Array(M),off=new Int8Array(M),lf=new Int8Array(M),rt=lf.slice(),slope=z.slice(),adj=z.slice()
    for(let j=0;j<M;j++){
      let t=j>>10,k=w[j%H];k+=((k&1)!=+(t>=3));k+=t<3?1:t==3?2:0
      if(k>5)continue;kind[j]=1;let b=k==1?1:k==3?-1:0;
      off[j]=b;lf[j]=b-2;rt[j]=b+3;slope[j]=e*(j<H?u:1);adj[j]=j==0?e*3*g:0
    }
    for(let it=0;it<steps;it++){
       for(let i=0;i<H;i++){
         let b=z[i+H],c=z[i+2*H],d=z[i+3*H],t=z[i+4*H]
         r[0]=2*(t+b+c+d);r[1]=2*(t-b+c-d);r[2]=2*(t+b-c-d);r[3]=2*(t-b-c+d)
         let o=10*i,n=T[o],l=T[o+1]/32,xx=z[i],sgn=1
         if(n==1){
           x[i]=l
           for(let j=0;j<4;j++){let a=T[o+2+j];r[j]=a==2?Math.max(-1,Math.min(1,r[j])):a}
         }else{
            if(n==3){sgn=xx<0?-1:1;xx=Math.abs(xx);l=0}
            let vv=8*(xx-l-e*g*(l+.25)),dd=4
            for(let j=0;j<4;j++){
              let a=n==3?2:T[o+2+j],b=n==3?0:T[o+6+j];
              if(a==2){G[j]=1;J[j]=1-Math.abs(r[j])}
              else if(b==2){G[j]=-1;J[j]=Math.abs(r[j])}
              else {G[j]=0;if(a){vv+=1-r[j]*a;dd++}else if(b){vv+=r[j]*b;dd++}}
            }
            let p=.5
            for(let rep=0;rep<6;rep++){
              let sum=vv,cnt=dd;for(let j=0;j<4;j++)if((p-J[j])*G[j]>0){sum+=J[j];cnt++}
              let v=Math.max(0,Math.min(1,sum/cnt));if(v==p)break;p=v
            }
            x[i]=sgn*(l+p*.5)
            for(let j=0;j<4;j++){
               let a=n==3?2:T[o+2+j],b=n==3?0:T[o+6+j]
               if(a==2)r[j]=Math.max(p-1,Math.min(1-p,r[j]))
               else if(b==2)r[j]=Math.max(-p,Math.min(p,r[j]))
               else r[j]=a*(1-p)+b*p
            }
         }
         x[i+H]=(r[0]-r[1]+r[2]-r[3])/8
         x[i+2*H]=(r[0]+r[1]-r[2]-r[3])/8
         x[i+3*H]=(r[0]-r[1]-r[2]+r[3])/8
         x[i+4*H]=(r[0]+r[1]+r[2]+r[3])/8
       }
       if(it==49||it==79||it==119||it==179||it==steps-1){
          let L=Array.from(z,(v,k)=>Math.round((v-x[k])*16384/e)),margin=verify(L,lists)
          if(margin>0||it==steps-1)return [it+1,margin]
       }
       for(let j=0;j<M;j++)y[j]=2*x[j]-z[j]
       for(let c=0;c<5;c++)fwt(y.subarray(c*H,(c+1)*H))
       for(let j=0;j<M;j++){
           if(!kind[j]){y[j]=0;continue}
           let f=y[j]/32,h=slope[j],v=f-off[j]+adj[j],k=Math.floor((v+h)/(1+h)),r0=v-h*k;
           y[j]=Math.max(lf[j],Math.min(rt[j],Math.max(k,Math.min(k+1,r0))+off[j]))
       }
       for(let c=0;c<5;c++)fwt(y.subarray(c*H,(c+1)*H));gap=0
       for(let j=0;j<M;j++){let a=y[j]/32-x[j];z[j]+=al*a;gap+=a*a}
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
    kept++
    let [s,m]=suggest(lists)
    margins.push(m);steps.push(s)
 })
 yes(raw==40320&&seen.size==raw&&orbits==141&&kept==42)
 yes(margins.length==42&&margins.every(m=>m>0));return {raw,orbits,kept,steps,margins}
}