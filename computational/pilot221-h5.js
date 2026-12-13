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
 for(let i=2;i<10;i++){
    let q=R[i],n=0,a=0,b=0;
    for(let j=0;j<10;j++)if(j!=i){
      let u=q&R[j],z=pop[u];
      if(z>=3){n=3;break;}
      if(z==2&&u!=a&&u!=b){if(++n==3)break;if(n==1)a=u;else b=u;}
    }
    if(n<3)return false;
 }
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
const cells=seq(9,()=>new Uint16Array(10));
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

const index=x=>31-Math.clz32(x),pairs=masks.map(y=>by[2].filter(t=>(t&y)==t));
function permits(){
 let ok=new Uint8Array(1024);
 for(let t=0;t<4;t++)for(let a=t;a<4;a++)for(let b=t;b<4;b++)for(let c=t;c<4;c++)if(Math.min(a+b,a+c,b+c)>=3+t&&Math.max(a+b,a+c,b+c)<=4+t&&Math.max(a+b,a+c,b+c)>=3+t&&!(t===2&&a===3&&b===3&&c===3))for(let l=0;l<=c;l++)for(let h=c;h<=3;h++)ok[t*256+a*64+b*16+l*4+h]=1;
 return ok;
}
const ok=permits();
function fill(H,max,stat,emit){
 let R=new Int16Array(10),D=new Int8Array(10),C=new Int16Array(14),h=H.length,active=0;
 for(let i=0;i<h;i++){C[i]=H[i];for(let j=0;j<10;j++)if(H[i]>>j&1)R[j]|=1<<i;}
 for(let j=0;j<10;j++){D[j]=5-pop[R[j]];if(D[j]>0)active|=1<<j;}
 function end(i,mask,L){
    let A=R[i];
    for(let j=0;j<10;j++)if(j!=i&&R[j]==A)return false;
    for(let m=A>>h;m;m&=m-1){
       let j=h+index(m&-m),w=C[j]^(1<<i),x=index(w&-w),y=index(w),a=pop[A&R[x]]-1,b=pop[A&R[y]]-1,M=R[x]&R[y],t=pop[A&M]-1,c=pop[M]-1;
       let l=c+Math.max(0,D[x]+D[y]-L),u=Math.min(3,c+D[x],c+D[y]);
       if(l>u||!ok[(t<<8)|(a<<6)|(b<<4)|(l<<2)|u])return false;
    }
    for(let j=0;j<10;j++)if(j!=i&&!(A&R[j])){
       let B=A|R[j],q=0,p=0;
       for(let k=0;k<10;k++)if(k!=i&&k!=j&&D[k]<=D[j]&&!(R[k]&~B)&&(R[k]&A)){
          if(D[j]){q=1;break;}
          if(R.includes(B^R[k]))p++;else q++;
       }
       if(!q||q+Math.min(2,q)<1+p/2)return false;
    }
    return true;
 }
 function rec(mask,L){
    if(++stat[0]>max)throw Error('stop');
    let u=0;
    found:for(let i=1;i<10;i++)for(let j=0;j<i;j++)
       if(pop[R[i]&R[j]]+Math.min(D[i],D[j])>=4&&++u>=4)break found;
    if(u<4)return;
    if(!mask){stat[3]++;emit(R,C);return;}
    let pick=-1,best=6;
    for(let x=mask;x;x&=x-1){let i=index(x&-x);if(D[i]>L)return;if(D[i]<best){best=D[i];pick=i;}}
    let rem=mask^(1<<pick),opts=pairs[rem];D[pick]=0;
    function add(start,avail,need,left){
       if(!need){
          stat[1]++;
          for(let w=mask^avail;w;w&=w-1)if(!end(index(w&-w),avail,left))return;
          stat[2]++;rec(avail,left);return;
       }
       let z=1<<(14-left),X=R[pick];
       for(let p=start;p<opts.length;p++){
          let v=opts[p];if(v&~avail)continue;
          let a=index(v&-v),b=index(v),Y=R[a],Z=R[b],x=pop[X&Y],y=pop[X&Z],c=pop[Y&Z];
          if(x>=4||y>=4||c>=4)continue;
          if(need==1){
            let t=pop[X&Y&Z],l=c+Math.max(0,D[a]+D[b]-left-1),u=Math.min(3,c+D[a]-1,c+D[b]-1);
            if(l>u||!ok[(t<<8)|(x<<6)|(y<<4)|(l<<2)|u])continue;
          }
          let eq=(avail&~v)&((1<<b)-1),good=true;
          for(let w=eq;w;w&=w-1){let j=index(w&-w);if(R[j]==Z||j<a&&R[j]==Y){good=false;break;}}
          if(!good)continue;
          let m=avail;C[14-left]=v|(1<<pick);
          R[pick]|=z;R[a]|=z;R[b]|=z;
          if(!--D[a])m^=1<<a;if(!--D[b])m^=1<<b;
          add(p,m,need-1,left-1);
          R[pick]^=z;R[a]^=z;R[b]^=z;D[a]++;D[b]++;
       }
    }
    add(0,rem,best,L);D[pick]=best;
 }
 for(let w=1023^active;w;w&=w-1)if(!end(index(w&-w),active,14-h))return;
 rec(active,14-h);
}

const lr=masks.map(x=>rows.filter(i=>x>>i&1)),space=by[2].map((v,i)=>({v,i,arr:[...lr[v],...lr[1023^v]]}));
function colors(R,C,check,visit,autos){
 let forbid=0,hit=[];
 let low=[],must=0;
 for(let i=0;i<10;i++){
   let T=R[i],n=0,a=0,b=0;
   for(let j=0;j<10;j++)if(j!=i){
      let u=T&R[j];if(pop[u]>=3){n=3;break;}if(pop[u]==2&&u!=a&&u!=b){if(++n==3)break;if(n==1)a=u;else b=u;}
   }
   if(n<3)must|=1<<i;
 }
 if(pop[must]>2)return;
 for(let w of C)if(pop[w]==3){
   let [a,b,c]=lr[w],t=pop[R[a]&R[b]&R[c]]-1,x=pop[R[a]&R[b]]-1-t,y=pop[R[a]&R[c]]-1-t,z=pop[R[b]&R[c]]-1-t;
   let type=''+t+[x,y,z].sort().join('');
   if(iso.includes(type)||private3.includes(type))throw Error('invalid');
   if(type=='2111')return;
   let color=['D'+t+Math.min(x,y)+Math.max(x,y)+z,'D'+t+Math.min(x,z)+Math.max(x,z)+y,'D'+t+Math.min(y,z)+Math.max(y,z)+x];
   let F=0;
   for(let i=0;i<3;i++)if(+color[i][1]+ +color[i][2]+ +color[i][3]===2)F|=1<<lr[w][i];
   if(F)throw Error("two-private");if(F||type==='3000'){forbid|=F;hit.push(w&~F);}
   low.push({w,type,color});
 }
 check[0]++;
 outer:for(let {v,i,arr} of space){
   if(must&~v||v&forbid||hit.some(w=>!(v&w)))continue;
   let p0=autos[0][arr[0]]|autos[0][arr[1]],stab=0;
   for(let g of autos){let a=g[arr[0]]|g[arr[1]];if(a<p0)continue outer;if(a==p0)stab++;}
   let mult=autos.length/stab;
   let K=[];
   for(let {w,type,color} of low){
      let g=w&v;
      if(!g){if(type=='3000')continue outer;K.push('U'+type);}
      else if(g&(g-1))K.push('M'+color[lr[w].indexOf(index(w^g))].slice(1));
      else K.push(color[lr[w].indexOf(index(g))]);
   }
   check[1]++;
   let r=arr.map(j=>R[j]);
   if(!simple(r))continue;
   check[2]++;
   let p=propagation(r);if(!p)continue;
   check[3]++;visit(K,r,p.f,mult);
 }
}
function canonical(C){
 let c=new Int8Array(10),partition=[rows],cnt=0,best=null,perms=[];
 function refine(P){
   for(;;){
    let colors=new Float64Array(10);
    for(let g=0;g<P.length;g++)for(let j of P[g])colors[j]=11**g;
    let L=Array.from({length:10},()=>[]);
    for(let w of C){
      let m=0;for(let j of lr[w])m+=colors[j];
      for(let j of lr[w])L[j].push(m);
    }
    let key=L.map(v=>v.sort((a,b)=>a-b).join(',')),Q=[];
    for(let G of P){
      if(G.length<2){Q.push(G);continue;}
      let b={};for(let j of G)(b[key[j]]??=[]).push(j);
      for(let k of Object.keys(b).sort())Q.push(b[k]);
    }
    if(P.length==Q.length)return P;
    P=Q;
   }
 }
 function rec(P){
   P=refine(P);cnt++;
   if(P.length==10){
     let l=new Int16Array(10);
     for(let i=0;i<10;i++)l[P[i][0]]=1<<i;
     let masks=C.map(x=>{let t=0;for(let i of lr[x])t|=l[i];return t;}).sort(),s=String.fromCharCode(...masks);
     if(best==null||s<best){best=s;perms=[];}
     if(best==s)perms.push(l);
     return;
   }
   let g=-1;
   for(let j=0;j<P.length;j++)if(P[j].length>1&&(g<0||P[j].length<P[g].length))g=j;
   for(let a of P[g]){
     let newp=P.slice();newp.splice(g,1,[a],P[g].filter(x=>x!=a));rec(newp);
   }
 }
 rec(partition);return {best,perms,cnt};
}

function capacity(r){
 let C=new Map(),ret=0;
 for(let i=2;i<10;i++)for(let x=r[i];x;x&=x-1){
    let y=r[i]^(x&-x),a=C.get(y)||0;
    C.set(y,a+1);if(a&1)ret++;
 }
 return ret;
}
function cover(k,first=0,end=Infinity){
 let t0=Date.now(),n=0;
 let w=widths(k).filter(x=>x>3);if(w.length!=5||!Number.isInteger(first)||first<0||first>=end)throw Error('h or range');
 let cases={},stat=[0,0,0,0],chk=[0,0,0,0],seen=new Set(),steps=['U1111','D3000','M3000','U2011','U1112','U0122'],counts=Array(7).fill(0),mass=Array(7).fill(0),hist={},extra={},ex={};
 let head=headers(w,H=>{
   if(n++<first||n>end)return;
   fill(H,Infinity,stat,(R,C)=>{
     let v=canonical(C);if(seen.has(v.best))return;seen.add(v.best);
     let mult=1;for(let j of new Set(C)){let u=0;for(let x of C)if(x==j)mult*=++u;}
     colors(R,C,chk,(K,r,f,count)=>{
       let m=87178291200*count/(mult*v.perms.length);
       if(!Number.isInteger(m)||m<1)throw Error('orbit weight');
       let c=capacity(r);if(c<4)return;
       let t=0,q=0;counts[0]++;mass[0]+=m;
       for(let j=0;j<steps.length;j++){
          if(K.includes(steps[j]))q|=1<<j;
          if(!q){counts[j+1]++;mass[j+1]+=m;}
       }
       hist[q]=(hist[q]||0)+1;
       if(!q){let sk=[...new Set(K)].sort().join(',');let o=cases[sk]??={num:0,mass:0,r,f,K};o.num++;o.mass+=m;}
       if(!(q&24)){
         for(let a of new Set(K))extra[a]=(extra[a]||0)+1;
         if(!ex[q])ex[q]={K,r,f,m};
       }
     },v.perms);
   });
 });
 return {k,w,first,end:Math.min(end,n),elapsed:Date.now()-t0,headers:head.count,stat,canonicals:seen.size,chk,steps,counts,mass,hist,extra,ex,cases};
}
function run(k=10,start=0,end=Infinity){return cover(k,start,end);}
if(typeof module!=='undefined'&&module.exports)module.exports=run;
run;