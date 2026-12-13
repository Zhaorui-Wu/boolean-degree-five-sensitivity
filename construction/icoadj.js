function verifyIcoAdj(lambda){
 const shapes=[{"m":6,"T":[7,13,19,25,38,44,50,56],"s":[0,0,0,0,0,0]},{"m":7,"T":[7,13,19,25,38,50,76,88,100,112],"s":[0,0,-1,0,-1,0,0]},{"m":8,"T":[7,13,19,25,38,50,76,100,152,176,200,224],"s":[0,0,-1,-1,-1,-1,0,0]},{"m":9,"T":[7,13,19,25,50,70,98,140,196,280,304,352,392,448],"s":[0,-1,-1,-1,-1,0,-1,0,-1]},{"m":10,"T":[7,13,19,25,50,70,98,140,196,280,304,392,608,704,800,896],"s":[0,-1,-1,-1,-1,-1,-1,-1,-1,0]},{"m":12,"T":[7,13,25,35,49,98,134,194,268,388,536,776,1072,1120,1552,2240,2432,2816,3136,3584],"s":[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]}],certs=[{"m":7,"i":2,"p":[0,1,2,3,4,5,6,7,8,9,10],"n":10},{"m":7,"i":2,"p":[0,1,2,3,4,10,5,6,7,8,9],"n":2},{"m":8,"i":2,"p":[0,1,2,3,4,6,10,5,7,8,9],"n":4},{"m":8,"i":2,"p":[0,1,2,3,4,8,5,6,7,9,10],"n":8},{"m":8,"i":2,"p":[0,1,2,3,4,8,6,5,7,9,10],"n":8},{"m":8,"i":2,"p":[0,1,2,3,4,8,10,5,6,7,9],"n":8},{"m":8,"i":2,"p":[0,1,2,3,4,10,6,5,7,8,9],"n":4},{"m":9,"i":1,"p":[0,1,2,3,4,8,6,5,7,9,10],"n":12},{"m":9,"i":1,"p":[0,1,2,3,4,8,6,10,5,7,9],"n":12}],H=1024,N=2048;
 function yes(b,m){if(!b)throw Error(m||"assertion")}
 const rows=Array.from({length:N},(_,i)=>i),w=rows.map(i=>i.toString(2).split('1').length-1),
 id=rows.slice(0,11),bit=rows.map(x=>31-Math.clz32(x&-x));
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

 const R=root(12,0),G=[],key=(b,c,d)=>((b+16)*9+c+16)*9+d+16;
 function tr(x,p){let y=0;while(x){y|=1<<p[bit[x]];x&=x-1}return y}
 function sig(x,p=id){
   let a=[];for(let j=0;j<N;j++)if(x.f[j]){yes(x.f[j]==(w[j]==1?-1:1));a.push(tr(j,p))}
   return a.sort((a,b)=>a-b).join()
 }
 function perm(r,fn,p=[],u=0){if(!r)return fn(p)
    for(let j=5;j<11;j++)if(!(u>>j&1)){p.push(j);perm(r-1,fn,p,u|1<<j);p.pop()}
 }
 // Normalize every rooted icosahedron with either link orientation and any cyclic starting point.
 let r0=sig(R),count=0
 for(let i=0;i<12;i++){
   let x=root(12,i);yes(x.d==5)
   for(let j=0;j<5;j++)for(let d of [-1,1]){
     let p=id.slice(0,5).map(k=>(d*k+j+5)%5),found=null;
     perm(6,z=>{if(found)return;let q=p.concat(z);if(sig(x,q)==r0)found=q});
     yes(found,'ico automorphism');if(!i)G.push(found);count++
   }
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
 function literal(L,p,j){return feasible[w[j]].get(key(L.B[j],R.B[tr(j,p)],L.D[j]))}
 const tagged=new Map,coverage=certs.map(()=>0),gaps=[];
 yes(lambda.length==certs.length)
 for(let [l,{m,i,p}] of certs.entries()){
    let L=root(m,i);yes(L.d==5&&p.slice().sort((a,b)=>a-b).join()==id.join()&&p.slice(0,5).join()=='0,1,2,3,4');
    for(let g of G){let k=sig(L,p.map(z=>g[z]));yes(!tagged.has(k)||tagged.get(k)==l);tagged.set(k,l)}
    // Primal-dual bound multiplied by S=10*32*16384.
    let S=5242880,lam=lambda[l],c0=88-4*(m+12)+5+1,
       total=(S/20)*7*(2-c0);
    yes(lam.length==5*H&&lam.every(k=>Number.isSafeInteger(k)&&Math.abs(k)<2000000),'weights')
    for(let j=0;j<H;j++){
       let v=literal(L,p,j);yes(v?.length,'empty cube');
       let best=1e14;for(let a of v){
         let z=1792*a[0]*a[0];for(let k=0;k<5;k++)z-=10*a[k]*lam[k*H+j];best=Math.min(best,z)
       }
       total+=best
    }
    for(let k=0;k<5;k++){
       let z=fwt(lam.slice(k*H,(k+1)*H))
       for(let j=0;j<H;j++){
          let deg=w[j]+((w[j]&1)!=+(k>=3))+(k<3?1:k==3?2:0)
          if(deg>5)continue;
          yes(deg==1||deg==3||deg==5)
          let off=deg==1?1:deg==3?-1:0,
             lo=off-4,hi=off+5;
          let best=1e14
          for(let h=lo;h<=hi;h++){
             let cost=(h-off)*(h-off-1)/2
             let v=(k?S:3*S/10)*cost+10*z[j]*h-(k==0&&j==0?21*S/10*h:0)
             best=Math.min(best,v)
          }
          total+=best
       }
    }
    yes(Number.isSafeInteger(total));gaps.push(total-14*S)
 }
 let raw=[]
 for(let {m} of shapes){
   let n=0,valid=0;
   for(let i=0;i<m;i++){
      let L=root(m,i);if(L.d!=5)continue;
      for(let j=0;j<N;j++)yes(L.g[j]==R.g[j],'common link')
      perm(m-6,z=>{
          n++;let p=id.slice(0,5).concat(z);for(let j=5;j<11;j++)if(!p.includes(j))p.push(j)
          let key=sig(L,p);if(tagged.has(key)){valid++;coverage[tagged.get(key)]++;return}
          // Find any empty cube in these coordinates; untested survivors are fatal.
          for(let j=0;j<H;j++)if(!literal(L,p,j))return
          throw Error('missing placement '+JSON.stringify({m,i,p}))
      })
   }
   raw.push([m,n,valid])
 }
 yes(certs.every(({n},i)=>coverage[i]==n));yes(gaps.every(z=>z>0),'dual failure')
 return {count,raw,coverage,gaps}
}