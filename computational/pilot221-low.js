'use strict';
const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i)),pop=seq(16384,x=>x.toString(2).split('1').length-1),rows=seq(10),cols=seq(14),wt=[2,2,1,1,1,1,1,1,1,1],masks=seq(1<<10),by=seq(11,k=>masks.filter(x=>pop[x]==k));
function partitions(n,max=7){
 if(!n)return [[]];let L=[];for(let i=1;i<=Math.min(n,max);i++)for(let v of partitions(n-i,i))L.push([i,...v]);return L;
}
const shapes=partitions(8);
function widths(k){let s=shapes[k];return cols.map(j=>3+(s[j]||0));}
const iso=['0000','0001','0002','0003'],private3=['0011','0012','0013','1000','1001','1002'],killed=[...iso,...private3,'3000','2111'];
function lowType(R,a,b,c){
 let t=pop[R[a]&R[b]&R[c]]-1,x=pop[R[a]&R[b]]-1-t,y=pop[R[a]&R[c]]-1-t,z=pop[R[b]&R[c]]-1-t;
 if(a>=2)return 'U'+t+[x,y,z].sort().join('');
 if(b>=2)return 'D'+t+Math.min(x,y)+Math.max(x,y)+z;
 return 'M'+t+Math.min(y,z)+Math.max(y,z)+x;
}
function simple(R){
 for(let i=1;i<10;i++)for(let j=0;j<i;j++)if(R[i]==R[j])return false;
 for(let i=1;i<10;i++)for(let j=0;j<i;j++)if(!(R[i]&R[j])){
    let D=R[i]|R[j],c=0;
    for(let k=0;k<10;k++)if(!(R[k]&~D)){
      let l=R.indexOf(R[k]^D);if(l<0)c+=wt[k];else if(k<l)c-=wt[k]*wt[l];
    }
    if(c<0)return false;
 }
 return true;
}
function propagation(R){
 let adj=new Uint16Array(10),weights=wt,f=[],pool=[],need=[];
 function add(D){if(pool.indexOf(D)<0)pool.push(D)}
 for(let i=0;i<10;i++)for(let j=0;j<i;j++)if(!(R[i]&R[j])){add(R[i]|R[j]);adj[i]|=1<<j;adj[j]|=1<<i;}
 function margin(D){
   let U=0;for(let i=0;i<10;i++)if((D&R[i])==R[i])U|=1<<i;
   let free=0,c=0;
   for(let i=0;i<10;i++)if(U>>i&1){
    let q=adj[i]&U;
    if(q){let j=31-Math.clz32(q);if(j>i)c-=weights[i]*weights[j];}
    else {free|=1<<i;c+=weights[i];}
   }
   for(let x of f)if((x&D)==x&&x<(D^x)&&f.includes(D^x))c--;
   return {c,free};
 }
 function banned(x){
   for(let y of f)if(!(x&y)&&margin(x|y).c<=0)return true;
   return false;
 }
 for(;;){
  need.length=0;
  for(let z=0;z<pool.length;z++){
   let D=pool[z],{c,free}=margin(D);
   if(c<0)return null;
   for(let i=0;i<10;i++)if(free>>i&1){
     let x=D^R[i];
     if(f.includes(x)){free-=1<<i;continue;}
     if(banned(x)){c-=weights[i];free-=1<<i;}
   }
   if(c<0)return null;
   for(let i=0;i<10;i++)if((free>>i&1)&&weights[i]>c)need.push(D^R[i]);
  }
  if(!need.length)break;
  for(let x of need)if(!f.includes(x)){
   for(let y of f)if(!(x&y))add(x|y);
   f.push(x);
  }
  if(f.length>116)return null;
 }
 return {R:[...R],f};
}



function choices(split,w){
 let a=1<<split,l=split+1;
}
let cache=seq(1024,()=>[]),allrows=1023;
function groups(split,w){
 if(cache[split][w])return cache[split][w];
 let good=[];
 for(let t of by[w]){
  if(!(t&~((t<<1)|split)))good.push(t);
 }
 return cache[split][w]=good;
}
const cells=seq(11,()=>new Uint16Array(10));
function can(H,goal=H.length){
 let h=goal;
 cells[0][0]=1023;
 function rec(l,mask,n){
  if(l==h-1&&n==10){
     // still use generic test
  }
  let x=H[l],w=pop[x],C=cells[l],D=cells[l+1];
  for(let z=mask;z;z&=z-1){
    let j=31-Math.clz32(z&-z),t=H[j];
    if(pop[t]!=w)break;if(j&&(mask>>(j-1)&1)&&H[j-1]==t)continue;
    let m=0,a=0,y=0;
    for(let k=0;k<n;k++){
      let r=C[k],r0=r&t;if(r0){D[m++]=r0;y|=((1<<pop[r0])-1)<<a;}
      if(r^r0)D[m++]=r^r0;
      a+=pop[r];
    }
    if(y<x)return false;
    if(y==x&&l+1<h&&!rec(l+1,mask^(1<<j),m))return false;
  }
  return true;
 }
 return rec(0,(1<<h)-1,1);
}
function headers(w,cb,limit=Infinity){
 let H=[],count=0,seen=0,need=new Uint8Array(10),t=Date.now(),layers=seq(w.length+1,()=>0),check=seq(w.length+1,()=>0),h=w.length;
 function rec(k,split,full){
   layers[k]++;
   if(k==h){count++;cb(H);return;}
   let lo=k&&w[k]==w[k-1]?H[k-1]:0;
   for(let x of groups(split,w[k])){
     if(x<lo||(x&full))continue;
     if(k>=2&&w[k]==w[0]){
       let min=pop[H[0]&H[1]],bad=false;
       for(let j=0;j<k;j++)if(pop[x&H[j]]>min){bad=true;break;}
       if(bad)continue;
     }
     H.push(x);
     check[k+1]++;
     if(!k||can(H)){
       let F=full;
       for(let b=x;b;b&=b-1)if(++need[31-Math.clz32(b&-b)]==5)F|=b&-b;
       rec(k+1,split|(((x<<1)^x)&1023),F);
       for(let b=x;b;b&=b-1)need[31-Math.clz32(b&-b)]--;
     }
     H.pop();if(count>=limit)return;
   }
 }
 rec(0,1,0);
 return {elapsed:Date.now()-t,count,layers,check};
}


const index=x=>31-Math.clz32(x),lr=masks.map(x=>rows.filter(i=>x>>i&1)),space=by[2].map((v,i)=>({v,i,arr:[...lr[v],...lr[1023^v]]}));
const profiles=[];
for(let [t,lambda]of [[1,233],[1,333],[2,333],[2,334],[3,344],[4,444]])for(let a=2;a<=4;a++)for(let b=2;b<=4;b++)for(let c=2;c<=4;c++)
 if(+[a,b,c].sort().join('')===lambda)profiles.push([t,a,b,c]);
const A=rows.flatMap(i=>rows.filter(j=>j<i).map(j=>[i,j]));
function prepare(L,h){
 let R=new Uint16Array(10),D=new Uint8Array(10),P=new Int32Array(100).fill(31),low=[],mark=0;
 for(let j=0;j<L.length;j++)for(let i of lr[L[j]])R[i]|=1<<j;
 for(let i=0;i<10;i++)D[i]=5-pop[R[i]];
 for(let [i,j] of A){
   let max=Math.min(4,pop[R[i]&R[j]]+Math.min(D[i],D[j])),min=Math.max(0,D[i]+D[j]-h)+pop[R[i]&R[j]];
   P[10*i+j]=P[10*j+i]=(2<<max)-(1<<min);
   if(max<min)return null;
 }
 let last=-1;
 for(let u of L){
   if(u===last)continue;last=u;
   let [i,j,k]=lr[u],Z=[];
   let tij=pop[R[i]&R[j]],tik=pop[R[i]&R[k]],tjk=pop[R[j]&R[k]],tt=pop[R[i]&R[j]&R[k]];
   if(tij+tik-tt<pop[R[i]]-1||tij+tjk-tt<pop[R[j]]-1||tik+tjk-tt<pop[R[k]]-1)return null;
   for(let [t,a,b,c] of profiles){
      let q=t-tt,x=a-tij-q,y=b-tik-q,z=c-tjk-q;
      if(q<0||x<0||y<0||z<0)continue;
      let d=D[i]-x-y-q,e=D[j]-x-z-q,f=D[k]-y-z-q;
      if(d<0||e<0||f<0||d+e+f+x+y+z+q>h)continue;
      Z.push([t,a,b,c]);
   }
   if(!Z.length)return null;
   low.push({u,i,j,k,tt,Z});
 }
 let go=true;
 while(go){
  go=false;mark=0;
  for(let g of low){
   let {u,i,j,k,tt,Z}=g,F=0,G=0,H=0;
   let n=0,need=true;
   for(let r of Z){
      let [t,a,b,c]=r;
      if(!(P[10*i+j]>>a&1)||!(P[10*i+k]>>b&1)||!(P[10*j+k]>>c&1))continue;
      Z[n++]=r;F|=1<<a;G|=1<<b;H|=1<<c;
      if(a<4&&b<4&&c<4)need=false;
   }
   if(!n)return null;Z.length=n;g.need=need;
   if(P[10*i+j]!=F||P[10*i+k]!=G||P[10*j+k]!=H)go=true;
   P[10*i+j]=P[10*j+i]=F;P[10*i+k]=P[10*k+i]=G;P[10*j+k]=P[10*k+j]=H;
  }
 }
 let compatible=space.filter(({v})=>!low.some(q=>q.need&&!(q.u&v)));
 if(!compatible.length)return null;
 let E=[];
 for(let [i,j] of A)if(P[10*i+j]&16){
   let need=0;for(let q of low)if((q.u>>i&1)&&(q.u>>j&1))need|=q.u^(1<<i)^(1<<j);
   if(pop[need]<=2)E.push([i,j,need]);
 }
 if(E.length<4)return null;
 let colors=[];
 for(let {v,i,arr} of compatible){
   let e=[];
   for(let [x,y,w] of E)if(!(v>>x&1)&&!(v>>y&1)&&!(w&~v))e.push(10*x+y);
   if(e.length>=4)colors.push({v,i,arr,e});
 }
 if(!colors.length)return null;
 return {L,R,D,P,low,E,colors,h};
}
function lowRoots(k,cb,limit=Infinity){
 let h=shapes[k].length,n=0,colors=0,sum=0,zero=Array(11).fill(0),t=Date.now();
 let z=headers(seq(14-h,()=>3),L=>{
  let r=prepare(L,h);if(!r)return;n++;colors+=r.colors.length;sum+=r.E.length;zero[r.R.filter(x=>!x).length]++;
  if(cb)cb(r,n-1);
 },limit);
 return {k,elapsed:Date.now()-t,count:z.count,n,colors,sum,zero};
}
function capacity(r){
 let C=new Map(),ret=0;
 for(let i=2;i<10;i++)for(let x=r[i];x;x&=x-1){
    let y=r[i]^(x&-x),a=C.get(y)||0;
    C.set(y,a+1);if(a&1)ret++;
 }
 return ret;
}

const mcache=[];
function opts(h,split,r){
 let u=mcache[(h*1024+split)*6+r];
 if(u)return u;
 return mcache[(h*1024+split)*6+r]=groups(split,r).filter(t=>t<(1<<h));
}
function orderRows(s){
 let {L,R,P,low}=s,used=0,order=[],pre=[],test=[],pair=[],seen={};
 for(let j=0;j<10;j++){
    let v=-1,b=-1e9;
    for(let i of lr[1023^used]){
       let a=pop[R[i]]*15;
       for(let u of lr[used])if(R[i]&R[u])a+=300-30*pop[P[i*10+u]];
       for(let g of low)if((g.u&~used)===(1<<i))a+=1000;
       if(a>b){b=a;v=i;}
    }
    pre[v]=seen[R[v]]??-1;seen[R[v]]=v;
    pair[v]=lr[used];
    test[v]=low.filter(g=>(g.u&~used)===(1<<v));
    order.push(v);used|=1<<v;
 }
 return {order,pre,test,pair};
}
function solve(s,high,target,limit=Infinity,visit=null){
 let {L,R,D,P,low,colors,E,h}=s,{order,pre,test,pair}=orderRows(s);
 let r=14-h,deg=Int8Array.from(high),all=(1<<h)-1,start=1;for(let i=1;i<h;i++)if(deg[i]!==deg[i-1])start|=1<<i;
 let score=target,exist=new Uint8Array(100);for(let [i,j] of E)exist[i*10+j]=exist[j*10+i]=1;
 let count=new Int8Array(100),invalidL=new Int32Array(100),invalidH=new Int32Array(100);
 for(let [i,j] of A){
    let e=i*10+j;
    for(let q of low)if((q.u>>i&1)&&(q.u>>j&1)){
       for(let {v,i:z} of colors)if(!(q.u&v)){
          if(z<32)invalidL[e]|=1<<z;else invalidH[e]|=1<<(z-32);
       }
    }
    invalidL[10*j+i]=invalidL[e];invalidH[10*j+i]=invalidH[e];
 }
 let work=Array.from({length:11},()=>[]);work[0]=colors;
 function rec(t,split,full,must,placed){
    if(++score.nodes>limit)throw Error('limit');
    score.level[t]++;
    if(t===10){
       score.fills++;
       for(let {arr,i:id} of work[t]){
         let U=arr.map(j=>R[j]);
         if(capacity(U)<4)continue;
         score.caps++;
         if(!simple(U))continue;score.d10++;
         let p=propagation(U);if(!p)continue;
         score.final++;
         let K=[];
         for(let x=0;x<r;x++){
           let j=arr.filter(i=>R[i]>>x&1).map(i=>arr.indexOf(i));
           let tag=lowType(U,...j);
           if(tag==='U2011'||tag==='U1112'||tag==='U3000')throw Error('leak');
           K.push(tag);
         }
         if(visit)visit(U,K,p.f);
       }
       return;
    }
    let i=order[t],v=1<<i,o=R[i],d=D[i],q=pre[i]<0?0:R[pre[i]]>>r;
    let next=work[t+1],now=work[t];
    opt:for(let u of opts(h,split,d)){
       if(u<q||u&full||must&~u)continue;
       let y=o|(u<<r),mask0=0,mask1=0;
       for(let j of pair[i]){
           let a=pop[y&R[j]],p=10*i+j;
           if(!(P[p]>>a&1))continue opt;
           count[p]=count[10*j+i]=a;
           if(a===4){mask0|=invalidL[p];mask1|=invalidH[p];}
       }
       R[i]=y;
       for(let g of test[i]){
          let x=pop[R[g.i]&R[g.j]&R[g.k]],a=count[10*g.i+g.j],b=count[10*g.i+g.k],c=count[10*g.j+g.k];
          let ok=false;
          for(let z of g.Z)if(z[0]===x&&z[1]===a&&z[2]===b&&z[3]===c){ok=true;break;}
          if(!ok)continue opt;
       }
       let assigned=placed|v,nfull=full,nmust=0;
       for(let k=0;k<h;k++){
          let x=deg[k]-(u>>k&1);
          if(!x)nfull|=1<<k;else if(x===9-t)nmust|=1<<k;
       }
       let free=all^nfull;
       for(let j of pair[i])if(!(y&R[j])){
          let w=y|R[j],ok=false;
          for(let k=0;k<10;k++)if(k!==i&&k!==j&&!(R[k]&~w)&&((assigned>>k&1)||D[k]<=pop[free&(w>>r)])){ok=true;break;}
          if(!ok)continue opt;
       }
       for(let [x,j] of E){
          let e=10*x+j,a=assigned>>x&1,b=assigned>>j&1;
          if(a&&b)exist[e]=+(count[e]===4);
          else if(a||b){let l=a?x:j,p=a?j:x;exist[e]=+(pop[R[l]&R[p]]+Math.min(D[p],pop[(R[l]>>r)&free])>=4);}
          else exist[e]=1;
       }
       next.length=0;
       for(let c of now){
          let z=c.i;if(z<32?mask0>>z&1:mask1>>(z-32)&1)continue;
          let m=0;
          for(let e of c.e)if(exist[e]&&++m>=4)break;
          if(m>=4)next.push(c);
       }
       if(!next.length)continue;
       for(let j of lr[u])deg[j]--;
       rec(t+1,split|(((u<<1)^u)&all),nfull,nmust,assigned);
       for(let j of lr[u])deg[j]++;
    }
    R[i]=o;
 }
 rec(0,start,0,0,0);
}
function allRoots(k){
 let A=[],info=lowRoots(k,r=>{r.L=r.L.slice();A.push(r)});return {A,info};
}

function scan(data,k,lo=0,hi=Infinity){
 let high=widths(k).filter(x=>x>3),A=data.A;
 if(!Number.isInteger(lo)||lo<0||hi<=lo||lo>=A.length||high.length!==A[0].h)throw Error('bad interval');
 hi=Math.min(hi,A.length);if(!Number.isInteger(hi))throw Error('end');
 let t=Date.now(),score={nodes:0,level:Array(11).fill(0),fills:0,caps:0,d10:0,final:0};
 let patterns={},samples=[],largest=0,at=-1;
 for(let j=lo;j<hi;j++){
    let cur=score.nodes;
    solve(A[j],high,score,Infinity,(r,K,f)=>{
       let sig=[...new Set(K)].sort().join(',');
       patterns[sig]=(patterns[sig]||0)+1;
       if(samples.length<10)samples.push({j,r,K,f});
    });
    if(score.nodes-cur>largest){largest=score.nodes-cur;at=j;}
 }
 return {k,high,lo,hi,elapsed:Date.now()-t,score,largest,at,patterns,samples};
}
function run(k=0,step=25,first=0,end=Infinity){
 if(![0,1,2,5].includes(k)||!Number.isInteger(step)||step<1)throw Error('usage');
 let data=allRoots(k),rows=[];
 for(let a=first;a<Math.min(end,data.A.length);a+=step)rows.push(scan(data,k,a,Math.min(a+step,end)));
 return {info:data.info,rows};
}
if(typeof module!=='undefined'&&module.exports)module.exports=run;
run;