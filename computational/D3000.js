"use strict";
// pair1 enumerator adapted from dual0.js; used at the three privately incident vertices.
function pair1(t,deg,mV,cap=Infinity) {
const pop=x=>{let n=0;while(x){x&=x-1;++n}return n};
let z=deg.filter(q=>t===3?q<=5:q===3).length,V=mV,L=V-z,F=2*L-(t===3?0:2);
let n5=3*F-4*(V-3)-deg.reduce((x,y)=>x+y);
let n4=V-3-n5;
if(n4<0||n5<0||L<6) return {n:0,valid:0,iter:0,reps:[]};
const nn=1<<V, edges=new Uint8Array(nn), used=new Uint8Array(nn), D=new Int8Array(V), faces=[], E=[], S=[], Elist=[], bits=new Int8Array(nn);
for(let i=0;i<V;i++){bits[1<<i]=i; S.push(new Uint16Array(V)); Elist.push([]);for(let j=0;j<i;j++){let k=(1<<i)|(1<<j);E.push(k); Elist[i].push(k);Elist[j].push(k);}}
const minD=v=>v<3?deg[v]:4, maxD=v=>v<3?deg[v]:5;
let iter=0,n=0,valid=0;const reps=[];
function add(X,v){let A=X;while(A){let u=A&-A;A-=u;let a=bits[u],b=bits[A&-A],y=X^u,c=bits[y&-y],d=bits[y^(y&-y)]; D[a]+=v; edges[y]+=v; S[a][c]^=1<<d;S[a][d]^=1<<c;}used[X]=v>0;if(v>0)faces.push(X);else faces.pop();}
function check(r,X){// all affected stars feasible; detect closed cycles
let A=X;
while(A){let u=A&-A;A-=u;let a=bits[u], y=X^u;if(D[a]>maxD(a))return false;
if(a<3){if(D[a]+r<minD(a))return false;let odd=0;for(let edge of Elist[a])odd+=edges[edge]&1;if(D[a]+(odd>>1)>maxD(a))return false;continue;}
let b0=y&-y,b=b0,old=0,seen=0,chain=0;
while(b){let j=bits[b];seen|=b;++chain;let ns=S[a][j]&~old; old=b;b=ns&-ns;if(b===b0)break;}
if(b===b0){if(D[a]!==chain||chain<4)return false;}
else {
 let odd=0;for(let edge of Elist[a])odd+=edges[edge]&1;
 if(!odd||D[a]+(odd>>1)>5)return false;
}
}
return true;
}
function bounded(){
let a=new Int16Array(nn);a[0]=-1;
for(let v=0;v<V;v++)a[1<<v]=v<3&&(t===3?deg[v]<=5:deg[v]===3)?0:1;
for(let e of E)a[e]=-(edges[e]>>1)+(e<8?(t===3?2:1):0);
for(let f of faces)a[f]=1;
a[7]-=t===3?4:2;
for(let s=1;s<nn;s*=2)for(let b=0;b<nn;b+=s+s)for(let j=0;j<s;j++)a[b+s+j]+=a[b+j];
for(let i=0;i<nn;i++)if(Math.abs(a[i])>2)return false;
return true;
}
function go(R) {
 if(++iter>cap)throw Error('iter limit');
 let r=F-faces.length;
 if(r===0){
 if(R<V||D[0]!==deg[0]||D[1]!==deg[1]||D[2]!==deg[2])return;
 for(let e of E)if(edges[e]&1)return;
 for(let j=3;j<V;j++)if(D[j]<4)return;
 n++;
 if(!bounded())return;
 valid++;reps.push(faces.slice());return;
 }
 let minsum=(V-R)*4, maxsum=0,done4=0, done5=0;
 for(let i=0;i<3;i++){let w=deg[i]-D[i];if(w>r||w<0)return;minsum+=w;}
 let pick=0,score=-1;
 let closed=0,oddtotal=0;
 for(let i=3;i<R;i++){
 let odd=0, edge=0;
 for(let e of Elist[i])if(edges[e]===1){odd++;edge=e;}
 oddtotal+=odd;
 if(!odd){if(D[i]<4)return;closed|=1<<i; if(D[i]===4)done4++;else done5++;continue;}
 minsum+=Math.max(4-D[i],odd>>1);
 if(D[i]*5+odd>score){score=D[i]*5+odd;pick=edge;}
 }
 if(minsum>3*r||done4>n4||done5>n5)return;
 if(!pick){for(let e of [3,5,6])if(edges[e]&1){pick=e;break;}}
 function next(x,K) {
 if(x===7||used[x])return;
 let A=x;while(A){let u=A&-A;A-=u;let a=bits[u],y=x^u;if(D[a]===maxD(a)||(y>7&&edges[y]===2))return;}
 add(x,1);if(check(r-1,x))go(K);add(x,-1);
 }
 if(pick){
 let as=((1<<Math.min(R+1,V))-1)&~(pick|closed);while(as){let t=as&-as;as-=t;next(pick|t,R+(t===(1<<R)));}
 }else if(R<V){
 let u=0;for(let i=0;i<3;i++)if(D[i]<deg[i]){u=1<<i;break;}
 if(u){
 for(let i=0;i<3;i++)if((1<<i)!==u)next(u|(1<<i)|(1<<R),R+1);
 if(R+2<=V)next(u|(3<<R),R+2);
 }else if(R+3<=V)next(7<<R,R+3);
 }
}
if(t!==2)add(7,1);go(3);return {n,valid,iter,reps};
};
function surfaces(n){
 const r=n==12?5:4, target=2*n-4, E=Array.from({length:n},()=>new Int8Array(n)),deg=new Int8Array(n),D=new Int8Array(n),F=[];
 let nodes=0,sols=[];
 function put(a,b,c){E[a][b]++;E[b][a]++;E[b][c]++;E[c][b]++;E[c][a]++;E[a][c]++;deg[a]++;deg[b]++;deg[c]++;F.push([a,b,c]);}
 function rem(a,b,c){E[a][b]--;E[b][a]--;E[b][c]--;E[c][b]--;E[c][a]--;E[a][c]--;deg[a]--;deg[b]--;deg[c]--;F.pop();}
 for(let i=1;i<=r;i++)put(0,i,i%r+1);
 function rec(used){
  nodes++;let low=4*(n-used),high=0,remain=target-F.length,open=0,ma=0,mb=0,avail=null;
  for(let i=0;i<used;i++){
   let vi=0;for(let j=0;j<used;j++)if(E[i][j])vi++;
   if(vi>5||vi==deg[i]&&vi<4)return;
   low+=Math.max(vi,4)-deg[i];high+=+(vi==5);
  }
  if(low>3*remain||high>2*n-12)return;
  for(let i=0;i<used;i++)for(let j=i+1;j<used;j++)if(E[i][j]==1){
   open++;
   if(open>3*remain||deg[i]==5||deg[j]==5)return;
   let cand=[];
   for(let k=0;k<=used&&k<n;k++)if(k!=i&&k!=j&&deg[k]<5&&E[i][k]<2&&E[j][k]<2&&!F.some(f=>f.includes(i)&&f.includes(j)&&f.includes(k)))cand.push(k);
   if(!cand.length)return;
   if(!avail||cand.length<avail.length){avail=cand;ma=i;mb=j;}
  }
  if(!avail){
   if(!remain){if(used==n)sols.push(F.map(f=>f.slice()));return;}
   if(n-used<6)return;put(used,used+1,used+2);rec(used+3);rem(used,used+1,used+2);return;
  }
  for(let c of avail){put(ma,mb,c);rec(used+(c==used));rem(ma,mb,c);}
 }
 rec(r+1);return {n,nodes,sols};
}

function checkSurfaces(){
 let report=[];
 for(let n=6;n<=12;n++){
   let {sols}=surfaces(n);
   report.push(sols.length);
   for(let f of sols)for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!=j){
    let A=new Set(f.filter(t=>t.includes(i)).flat().filter(x=>x!=i));
    let B=new Set(f.filter(t=>t.includes(j)).flat().filter(x=>x!=j));
    let C=[...A].filter(x=>B.has(x)),h=C.length;
    if(A.has(j)){
     if(h!=2&&(h!=4||A.size!=5||B.size!=5))throw Error('adjacent');
    }else{
     if(h==1||(h==0||h>=4)&&A.size!=B.size)throw Error('nonadjacent');
     let e=0;
     for(let a of C)for(let b of C)if(a<b){
       let test=i=>f.some(t=>t.includes(i)&&t.includes(a)&&t.includes(b));
       if(test(i)!=test(j))throw Error('path induced');e+=+test(i);
     }
     if(e<h-1)throw Error('path');
    }
   }
 }
 return report;
}
function oneWing(m){
 let vals=m===3?[4,5,8,9]:[3,6,7],C=[];
 for(let a of vals)for(let b of vals)for(let c of vals)if(a<=b&&b<=c)
 for(let V=6;V<=12;V++){
   let r=pair1(m,[a,b,c],V);for(let faces of r.reps)C.push({faces,V});
 }
 return C;
}
'use strict';
const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i)),bit=i=>1<<i,hi=x=>31-Math.clz32(x),pc=seq(8192,i=>i.toString(2).split('1').length-1),small=seq(3),all=seq(12),P=[3,5,6],perm=a=>a.length?a.flatMap(i=>perm(a.filter(j=>j!=i)).map(p=>[i,...p])):[[]],d3=perm(small),sorted=a=>a.sort((x,y)=>x-y);
function groups(faces,V,p){
 let g={};
 for(let i=3;i<V;i++){
  let v=1<<i,s=faces.filter(x=>x&v),flags=x=>+s.some(t=>(t&x)==x);
  let key=p.reduce((a,j,k)=>a+(flags(1<<j)<<k)+(flags(7^(1<<j))<<(k+3)),s.length<<6);
  (g[key]??=[]).push(i);
 }
 return Object.values(g);
}

function orientedCatalog(C,m){
 let M=new Map(),raw=0;
 for(let {faces,V} of C)for(let p of d3){
   let g=groups(faces,V,p),labels=new Int16Array(12);for(let i=0;i<3;i++)labels[p[i]]=i;
   let best=null,out;
   function go(k,a){
     if(k==g.length){
      let f=sorted(faces.map(x=>{let t=0;for(let j=x;j;j&=j-1)t|=1<<labels[hi(j&-j)];return t;}));
      let code=String.fromCharCode(...f);
      if(best==null||code<best){best=code;out=f;}return;
     }
     for(let h of perm(g[k])){for(let i=0;i<h.length;i++)labels[h[i]]=i+a;go(k+1,a+h.length);}
   }
   go(0,3);if(M.has(best))continue;
   M.set(best,{m,V,faces:out});
 }
 let tab=[...M.values()];return tab;
}


const mask11=2047,external=seq(8,i=>i+3),drop=v=>(v&7)|((v&~15)>>1);
function anchored(W){
 let M=new Map();
 for(let u of W)for(let j=3;j<12;j++){
   let p=seq(12);p[3]=j;p[j]=3;
   let faces=u.faces.map(t=>{let b=0;for(let x=t;x;x&=x-1)b|=1<<p[hi(x&-x)];return b;});
   let g={};
   for(let a=4;a<12;a++){
     let sel=faces.filter(t=>t>>a&1);if(!sel.length)continue;
     let z=sel.reduce((z,t)=>z|(1<<(t&15)),(sel.length<<16));
     (g[z]??=[]).push(a);
   }
   let sets=Object.values(g),best=null,f;
   let P=seq(12);
   function rec(k,m){
     if(k==sets.length){
       let lift=sorted(faces.map(t=>{let b=0;for(let x=t;x;x&=x-1)b|=1<<P[hi(x&-x)];return b;}));
       let code=String.fromCharCode(...lift);
       if(best==null||code<best){best=code;f=lift;}return;
     }
     for(let H of perm(sets[k])){H.forEach((x,i)=>P[x]=m+i);rec(k+1,m+H.length);}
   }
   rec(0,4);if(!M.has(best))M.set(best,{faces:f,m:u.m});
 }
 let Z=[...M.values()];
 for(let u of Z)decode(u);
 return Z;
}
function decode(s){
 let {m,V,faces}=s,M=m+(m&1),take=new Int16Array(4096),adj=new Int16Array(11),active=0;
 for(let f of faces){
   for(let t=f;t;t=(t-1)&f)take[t]++;
   if(f&8){let e=drop(f),b=e&-e;adj[hi(b)]|=e^b;adj[hi(e^b)]|=b;active|=e;}
 }
 for(let t=1;t<8;t++)take[t]-=M;
 let D=new Int8Array(2048),H=new Int8Array(2048),a=0;
 for(let x=0;x<4096;x++)if(!(x&8)&&pc[x]<=3){
  let i=drop(x);
  if(pc[x]==0){D[i]=-1;H[i]=take[8]>>2;}
  if(pc[x]==1){D[i]=take[x]>>2;if(D[i])a|=i;H[i]=-take[x|8]/2;}
  if(pc[x]==2){D[i]=-take[x]/2;H[i]=take[x|8];}
  if(pc[x]==3)D[i]=take[x];
 }
 for(let b=1;b<2048;b*=2)for(let p=0;p<2048;p+=b+b)for(let j=0;j<b;j++){D[p+j+b]+=D[p+j];H[p+j+b]+=H[p+j];}
 let AV=seq(11,()=>new Uint16Array(11)),L=new Uint16Array(11),deg=new Uint8Array(11);
 for(let f of faces){let z=drop(f);for(let t=z;t;t&=t-1){let b=t&-t,i=hi(b);L[i]|=z^b;deg[i]++;for(let j=z^b;j;j&=j-1){let e=j&-j;AV[i][hi(e)]|=z^b^e;}}}
 s.L=L;s.deg=deg;s.AV=AV;s.a=a;s.active=active;s.adj=adj;s.take=take;s.D=D;s.H=H;
}

function key(u){
 let adj=u.adj;return [pc[u.active&~7],...small.map(j=>pc[adj[j]]),...small.map(j=>adj[j]&7)].join(',');
}
function pairSearch(C,m,options={},cb){
 let W=C,id=W.map(key),tot=0,matched=0,stats={},start=Date.now(),cut=false;
 let {first=0,end=W.length,limit=1e6,filter,right=0}=options;
 for(let i=first;i<Math.min(end,W.length)&&!cut;i++){
   let u=W[i];if(filter&&id[i]!=filter)continue;
   let order=[0,1,2],mask=7;
   while(order.length<11){
    let pick=-1,score=-1;
    for(let k=3;k<11;k++)if(!(mask>>k&1)){
      let val=100*pc[u.adj[k]&mask]+10*(u.active>>k&1)+5*(u.a>>k&1)+pc[u.L[k]&mask];
      if(val>score){score=val;pick=k;}
    }
    order.push(pick);mask|=1<<pick;
   }
   let x=new Uint16Array(2048),y=new Uint16Array(2048),L=new Int8Array(2048),H=new Int8Array(2048);
   for(let k=0;k<11;k++){let b=1<<k;for(let a=0;a<b;a++)x[a+b]=x[a]|1<<order[k];}
   for(let a=0;a<2048;a++){
     let t=x[a],d=u.D[t],h=u.H[t];
     let lo=!a?1:pc[a]==1?0:-1,hi=pc[a]==1||pc[a]==2?0:1;
     let l=Math.max(lo,-1-d),r=Math.min(hi,1-d);
     L[a]=-1-r-Math.min(0,d+h);H[a]=1-l-Math.max(0,d+h);
   }
   let stat=stats[id[i]]??=[0,0,0,0,0],perm=new Uint8Array(11);perm[1]=1;perm[2]=2;
   for(let j=right||i;j<W.length&&!cut;j++)if(id[j]==id[i]){
    let v=W[j],last=-1,ok=true;
    for(let a=0;a<3;a++){
      let bit=1<<a,x=u.take[bit]*10+u.take[bit^7],y=v.take[bit]*10+v.take[bit^7];
      let z=pc[u.adj[a]]*10000+Math.min(x,y)*100+Math.max(x,y);
      if(last>z)ok=false;last=z;
    }
    if(!ok)continue;tot++;stat[0]++;
    function check(k){
      let b=1<<k,t=1<<perm[k];
      for(let a=0;a<b;a++){
        let z=y[a]|t,ix=a+b;y[ix]=z;
        let d=v.D[z];if(d<L[ix]||d>H[ix])return false;
      }
      return true;
    }
    if(!check(0)||!check(1)||!check(2))continue;
    let impossible=0;
    const O=new Uint16Array(11),V=new Uint16Array(11);O[0]=1;O[1]=2;V[0]=1;V[1]=2;O[2]=4;V[2]=4;
    let badMask=0;
    function compatible(k,used){
      badMask=0;
      let bad=0,um=x[(1<<k)-1];
      for(let z=3;z<k;z++){
       let a=order[z],b=perm[z],du=u.deg[a],dv=v.deg[b];if(!du||!dv)continue;
       let U=u.L[a],B=v.L[b],mx=Math.min(pc[U&~um],pc[B&~used]);
       let h=0,r=0;
       for(let y=U&um;y;y&=y-1){let w=y&-y,i=hi(w);if(O[i]&B){r|=w;h++;}}
       let ok=true;
       if(u.adj[a]){if(h>2&&(du!=5||dv!=5||h>4||h+mx<4))ok=false;}
       else{
        if(h+mx<2&&(h||du!=dv))ok=false;
        let edges=0;
        if(ok&&h>=2)outer:for(let y=r;y;y&=y-1){
         let i=hi(y&-y),j=hi(O[i]),aa=u.AV[a][i],bb=v.AV[b][j];
         for(let z=y&(y-1);z;z&=z-1){let w=z&-z;
          if(!!(aa&w)!=!!(bb&O[hi(w)])){ok=false;break outer;}
          if(aa&w)edges++;
         }
        }
        if(h==4&&du!=dv)ok=false;
        if(h>=2&&mx==0&&edges<h-1)ok=false;
       }
       if(!ok){badMask|=1<<a;if(++bad>1)return false;}
      }
      return true;
    }
    function go(k,used){
      stat[1]++;
      if(k==11){
       matched++;stat[2]++;
       if(cb)cb(i,j,u,v,O,V,badMask);
       if(matched>=limit)cut=true;
       return;
      }
      let o=order[k],isoff=!(u.a>>o&1),e=u.adj[o],r=0;
      for(let z=0;z<k;z++)if(e>>order[z]&1)r|=1<<perm[z];
      let options=(e?v.active:~v.active)&2040&~used;
      if(isoff&&!(u.a>>order[k-1]&1)&&k>3)options&=~((2<<perm[k-1])-1);
      let off=options&~v.a;options&=v.a;options|=off&-off;
      for(let w=options;w;w&=w-1){
       let b=w&-w,t=hi(b);if((v.adj[t]&used)!=r)continue;
       perm[k]=t;O[o]=b;V[t]=1<<o;stat[3]++;if(!compatible(k+1,used|b)||!check(k)){stat[4]++;continue;}
       go(k+1,used|b);if(cut)return;
      }
    }
    go(3,7);
   }
 }
 return {tot,matched,stats,elapsed:Date.now()-start,cut};
}




function normal(W,Z){
 let id=new Map(W.map((u,i)=>[String.fromCharCode(...u.faces),i])),hist={};
 for(let z of Z){
   let sel=seq(12).filter(i=>i<3||z.take[1<<i]),V=sel.length,P=new Int16Array(12);
   for(let j=0;j<V;j++)P[sel[j]]=j;
   let f=z.faces.map(x=>{let y=0;for(let t=x;t;t&=t-1)y|=1<<P[hi(t&-t)];return y;});
   z.norm=[];
   for(let g of d3){
    let labels=new Int16Array(12);for(let i=0;i<3;i++)labels[g[i]]=i;
    let G=groups(f,V,g),best=null,out=[];
    function rec(k,r){
      if(k==G.length){
       let v=sorted(f.map(x=>{let y=0;for(let t=x;t;t&=t-1)y|=1<<labels[hi(t&-t)];return y;})),code=String.fromCharCode(...v);
       if(best==null||code<best){best=code;out=[];}
       if(code==best){
         let map=new Int8Array(12).fill(-1);
         for(let j=0;j<V;j++)map[sel[j]]=labels[j];
         out.push(map);
       }
       return;
      }
      for(let p of perm(G[k])){for(let i=0;i<p.length;i++)labels[p[i]]=r+i;rec(k+1,r+p.length);}
    }
    rec(0,3);if(!id.has(best))throw Error('unrepresented single');
    z.norm.push({id:id.get(best),maps:out});
   }
   z.rank=(V-3)*100000+z.faces.length*1000+sorted(small.map(i=>z.take[1<<i])).reduce((s,t)=>s*10+t,0);
   hist[z.norm[0].maps.length]=(hist[z.norm[0].maps.length]||0)+1;
 }
 return hist;
}

function records(Z,packed,visit,left){
 let n=packed.length/11,count=0;
 for(let a=0;a<n;a++){
  let at=11*a,i=packed.charCodeAt(at),j=packed.charCodeAt(at+1),bad=packed.charCodeAt(at+2);
  for(let rev=0;rev<(left?2:1);rev++){
   let x=Z[rev?j:i],y=Z[rev?i:j];if(left&&x.rank<y.rank)continue;
   let yp=new Int8Array(12);yp[0]=0;yp[1]=1;yp[2]=2;yp[3]=3;
   for(let u=3;u<11;u++){
     let v=hi(packed.charCodeAt(at+u));if(rev)yp[u+1]=v+1;else yp[v+1]=u+1;
   }
   for(let z=3;z<11;z++)if(!bad||bad>>z&1){
    let H=hi(packed.charCodeAt(at+z)),Y=1+(rev?z:H),X=1+(rev?H:z);
    for(let g=0;g<(left?1:6);g++){
      let norm=x.norm[g],m=norm.maps[0],a=m[3],b=m[X];
      if(norm.maps.length!=1)throw Error('automorphism');
      let label=k=>k==3?12:m[yp[k]]<0?13:m[yp[k]];
      let key=[];
      for(let f of y.faces)if(f>>Y&1){
         let e=f^(1<<Y),p=label(hi(e&-e)),q=label(hi(e));key.push(Math.min(p,q)*16+Math.max(p,q));
      }
      key.sort((a,b)=>a-b);
      let code=String.fromCharCode(norm.id,(left?a:b)+1,(left?b:a)+1,...key);
      visit(code,y.rank,x,y,at,rev,z,g,X,Y);
      count++;
    }
   }
  }
 }
 return count;
}

const iperms=seq(8,n=>perm(seq(n)));const seed=seq(1024,x=>hi(x&-x));
function view(W,Z,P,at,rev,z,g,isLeft){
 let i=P.charCodeAt(at),j=P.charCodeAt(at+1),x=Z[rev?j:i],y=Z[rev?i:j],yp=new Int8Array(12);
 yp[0]=0;yp[1]=1;yp[2]=2;yp[3]=3;
 for(let u=3;u<11;u++){
   let v=hi(P.charCodeAt(at+u));if(rev)yp[u+1]=v+1;else yp[v+1]=u+1;
 }
 let H=hi(P.charCodeAt(at+z)),Y=1+(rev?z:H),X=1+(rev?H:z),norm=x.norm[g],m=norm.maps[0],a=m[3],b=m[X],V=W[norm.id].V;
 let active=V-+(a>=0)-+(b>=0),ia=active,p=new Int16Array(10),q=new Int16Array(10),yprev=new Int16Array(12);
 yprev[3]=1024;yprev[Y]=2048;
 for(let u=0;u<12;u++)if(u!=3&&u!=Y){
   let l=m[yp[u]],k=l<0?ia++:l-+(a>=0&&a<l)-+(b>=0&&b<l);
   p[k]=drop(1<<yp[u]);q[k]=drop(1<<u);yprev[u]=1<<k;
 }
 if(ia!=10||q.includes(0)||p.includes(0))throw Error('bad map');
 let zbit=1<<Y,edges=[];
 for(let f of y.faces)if(f&zbit){
   let e=f^zbit;edges.push(yprev[hi(e&-e)]|yprev[hi(e)]);
 }
 return {x,y,p,q,xz:drop(1<<X),yz:drop(zbit),active,edges};
}
function leftTable(l,A){
 let {x,y,p,q,xz,yz}=l,{u,v,ll,hh,lf,hf,low,high}=A;
 for(let i=0;i<1024;i++){
   if(i){let j=i&(i-1),k=seed[i];u[i]=u[j]|p[k];v[i]=v[j]|q[k];}
   let a=u[i],b=v[i],d=x.D[a],e=y.D[b],t=d+e+x.H[a];
   ll[i]=Math.max(!i?1:pc[i]==1?0:-1,-1-d,-1-e,-1-t);
   hh[i]=Math.min(pc[i]==1||pc[i]==2?0:1,1-d,1-e,1-t);
   if(ll[i]>hh[i])return false;
   a|=xz;b|=yz;d=x.D[a];e=y.D[b];t=d+e+x.H[a];
   lf[i]=Math.max(!i?0:-1,-1-d,-1-e,-1-t);
   hf[i]=Math.min(pc[i]<=1?0:1,1-d,1-e,1-t);
   if(lf[i]>hf[i])return false;
   low[i]=lf[i]-hh[i];high[i]=hf[i]-ll[i];
 }
 return true;
}
function join(W,Z,P,Q,cb,first=0,end=Infinity){
 let T=new Map(),stats=[0,0,0,0,0,0,0,0,0],idx=0;
 let n=records(Z,Q,(key,rank,x,y,at,rev,z,g)=>{
   if(!T.has(key))T.set(key,[]);
   T.get(key).push(((((at*2+rev)*11)+z)*6)+g);
 },false);
 let A={u:new Int16Array(1024),v:new Int16Array(1024),ll:new Int8Array(1024),hh:new Int8Array(1024),lf:new Int8Array(1024),hf:new Int8Array(1024),low:new Int8Array(1024),high:new Int8Array(1024)};
 let exists=new Int8Array(2048),flat=new Int16Array(1024),q=new Int16Array(10),to=new Int16Array(11),{low,high}=A;
 let left=records(Z,P,(key,rank,x,y,at,rev,z,g)=>{
   if(idx++<first||idx>end)return;
   let R=T.get(key);if(!R)return;stats[0]++;
   let l=view(W,Z,P,at,rev,z,g,true);
   if(!leftTable(l,A))return;
   stats[1]++;
   let h=l.active;
   for(let e of l.edges)exists[e]=1;
   for(let k=0;k<=h;k++)to[k]=1<<k;to[10]=1024;
   for(let code of R){
     stats[2]++;
     let g=code%6,k=(code-g)/6,t=k%11,w=(k-t)/11,dir=w&1;
     let r=view(W,Z,Q,w>>1,dir,t,g,false);
     if(r.active!=h||r.edges.length!=l.edges.length)throw Error('key mismatch');
     stats[3]++;
     for(let j=0;j<h;j++)q[j]=r.q[j];
     const D=r.y.D;
     let b=1<<h,valid=true;
     for(let i=1;i<b;i++){
       let a=flat[i&(i-1)]|q[seed[i]],d=D[a];flat[i]=a;
       if(d<low[i]||d>high[i]){valid=false;break;}
     }
     if(!valid)continue;
     stats[4]++;
     trial:for(let perm of iperms[10-h]){
       stats[5]++;
       for(let j=h;j<10;j++){
        let p=h+perm[j-h];to[p]=1<<j;q[j]=r.q[p];
       }
       for(let e of r.edges)if(!exists[to[hi(e&-e)]|to[hi(e)]])continue trial;
       stats[6]++;
       for(let i=b;i<1024;i++){
         let a=flat[i&(i-1)]|q[seed[i]],d=D[a];flat[i]=a;
         if(d<low[i]||d>high[i])continue trial;
       }
       stats[7]++;
       if(cb&&cb(A,l,r,q,flat,at,code,perm))stats[8]++;
     }
   }
   for(let e of l.edges)exists[e]=0;
 },true);
 return {n,left,stats};
}
const pair9=seq(1024).filter(i=>pc[i]==2),triple9=seq(1024).filter(i=>pc[i]==3);
function liftStar(owner,u,map,partner,slot,third,seen){
 let labels=new Int32Array(12);labels[3]=partner;labels[hi(slot)+1]=third;for(let i=0;i<10;i++){let v=hi(map[i]);labels[v<3?v:v+1]=1<<i;}
 if(labels.includes(0))throw Error('lift missing');
 for(let f of u.faces)if(f!=7){
   let w=owner;for(let r=f;r;r&=r-1)w|=labels[hi(r&-r)];
   seen.add(w);
 }
}
function lift(A,l,r,q){
 let seen=new Set(),cnt=new Int8Array(1024),wing=new Int8Array(10),act=50;
 liftStar(1024,l.x,l.p,2048,l.xz,4096,seen);liftStar(2048,l.y,l.q,1024,l.yz,4096,seen);liftStar(4096,r.y,q,1024,r.yz,2048,seen);
 if(seen.size!=l.x.faces.length+l.y.faces.length+r.y.faces.length-2-pc[l.x.active]-r.edges.length-l.x.take[l.xz<<1]+l.x.take[(l.xz<<1)|8])throw Error('union mismatch');
 for(let f of seen){let s=f&1023;for(let t=s;t;t=(t-1)&s)cnt[t]++;}
 for(let t=1;t<=7;t++)cnt[t]-=4;
 for(let i=0;i<10;i++){wing[i]=+(!!(l.x.a&l.p[i]))+ +(!!(l.y.a&l.q[i]))+ +(!!(r.y.a&q[i]));act-=wing[i];}
 act-=+(!!l.x.active)+ +(!!r.edges.length)+ +(!!(l.x.a&l.xz));
 return {cnt,wing,act,seen,K:seen.size};
}
function filters(A,l,r,q,flat){
 let L=lift(A,l,r,q),{cnt,act,K}=L,marg=42-K;
 if(marg<0)return 1;
 let low=new Int8Array(1024),up=new Int8Array(1024),D=r.y.D;
 for(let i=0;i<1024;i++){
    let d=D[flat[i]];low[i]=Math.max(A.ll[i],A.lf[i]-d);up[i]=Math.min(A.hh[i],A.hf[i]-d);
 }
 let req=0,flex=0;
 for(let x of pair9){
    let c=cnt[x],off=low[x]<=-1&&c<=+(x<=6)&&c+marg>=0,on=up[x]>=0&&c<=5&&c+marg>=4;
    if(!off&&!on)return 2;
    if(!off)req++;else if(on)flex++;
    low[x]=off?-1:0;up[x]=on?0:-1;
 }
 if(req>act+1||req+flex<act)return 3;
 let odd=0;
 for(let t of triple9){
   let w=cnt[t];if(w>2)return 4;odd+=w&1;
   let mn=-3,mx=-2+(t==7?2:-+(w>0));
   for(let x of qPairs[t]){mn+=1+low[x];mx+=1+up[x];}
   if(mn>up[t]||mx<low[t])return 5;
 }
 if(odd>4*marg)return 6;
 return {...L,low,up};
}
const quart9=seq(1024).filter(i=>pc[i]==4),subsets=seq(1024,i=>{let a=[];for(let y=i;y;y=(y-1)&i)a.push(y);return a;}),qSub=seq(1024,i=>subsets[i].filter(y=>y!=i)),qFac=seq(1024,i=>subsets[i].filter(y=>pc[y]==3)),qPairs=seq(1024,i=>subsets[i].filter(y=>pc[y]==2)),qVerts=seq(1024,i=>subsets[i].filter(y=>pc[y]==1)),coFac=seq(1024,i=>quart9.filter(y=>(y&i)==i));
function residualSolve(res,H,counts,cap=1e6,verifyFull){
 let {cnt,low,up,act,K,m,n}=res,path=[],set=new Uint8Array(1024),odd=new Int16Array(1024),goal=0,tick=0,pass=[],cut=false;
 let hmin=new Int8Array(1024),hmax=new Int8Array(1024),hstar=new Int8Array(1024);
 function verify(){
  counts[3]++;verifyFull(path);
  let y=new Int16Array(1024);y[0]=1;
  for(let x=1;x<1024;x++)if(pc[x]==1)y[x]=-1;
  for(let x of pair9)y[x]=+(cnt[x]>=4);
  for(let x of triple9)y[x]=-cnt[x]/2;
  for(let x of path)y[x]=1;
  for(let t=1;t<1024;t*=2)for(let i=0;i<1024;i+=t+t)for(let j=i;j<i+t;j++)y[j+t]+=y[j];
  for(let x=0;x<1024;x++)if(y[x]<low[x]||y[x]>up[x])return;
  counts[4]++;pass.push(path.slice());
 }
 function allowed(q){
  if(set[q])return false;
  for(let p of qPairs[q])if(cnt[p]>=hmax[p])return false;
  for(let t of qFac[q])if(cnt[t]==2)return false;
  for(let v of qVerts[q])if(cnt[v]>=hmax[v])return false;
  return true;
 }
 function simple(depth){
  let total=0,limit=6*depth,need=0,flex=0;
  for(let v=1;v<1024;v*=2){hmin[v]=H[hi(v)];hmax[v]=H[hi(v)];}
  for(let x of pair9){
    let w=cnt[x],floor=w+(odd[x]>>1);
    let off=low[x]==-1&&floor<=+(x<=6)&&w+depth>=0;
    let on=up[x]==0&&floor<=5&&w+depth>=4;
    if(!off&&!on)return false;
    if(!off)need++;else if(on)flex++;
    hmin[x]=off?Math.max(0,floor):Math.max(4,floor);hmax[x]=on?5:+(x<=6);
    total+=hmin[x]-w;
    let a=x&-x,b=x^a;
    if(!off){hmin[a]++;hmin[b]++;}if(on){hmax[a]++;hmax[b]++;}
  }
  if(total>limit||need>goal||need+flex<goal)return false;
  total=0;
  for(let v=1;v<1024;v*=2){
   let l=Math.max(8,2*hmin[v]-4,cnt[v]+Math.ceil(odd[v]/3)),u=2*hmax[v]-4;hmax[v]=u;
   if(l&1)l++;if(l>u||l>cnt[v]+depth)return false;
   total+=l-cnt[v];
  }
  return total<=4*depth;
 }
 function rec(depth,open){
   if(++tick>cap){cut=true;return;}
   counts[0]++;
   if(open>4*depth||(open&1)||!open&&depth>0&&depth<5)return;
   if(!simple(depth))return;
   counts[1]++;
   if(!depth){verify();return;}
   let list=null;
   if(open){
    for(let t of triple9)if(cnt[t]&1){
      let opts=[];
      for(let q of coFac[t])if(allowed(q))opts.push(q);
      if(!opts.length)return;
      if(!list||opts.length<list.length)list=opts;
    }
   }else{
     for(let p of pair9)if(cnt[p]<hmin[p]){
       let opts=coFac[p].filter(allowed);if(!opts.length)return;if(!list||opts.length<list.length)list=opts;
     }
     if(!list)list=quart9.filter(allowed);
   }
   counts[2]++;
   for(let q of list){
    let o=open;set[q]=1;path.push(q);
    for(let t of qFac[q]){
      let d=cnt[t]&1? -1:1;o+=d;
      for(let x of qSub[t])odd[x]+=d;
    }
    for(let x of qSub[q])cnt[x]++;
    rec(depth-1,o);
    for(let x of qSub[q])cnt[x]--;
    for(let t of qFac[q]){let d=cnt[t]&1?1:-1;for(let x of qSub[t])odd[x]+=d;}
    path.pop();set[q]=0;
    if(cut)return;
    if(!open)set[q]=2;
   }
   if(!open)for(let q of list)set[q]=0;
 }
 let open=0;for(let t of triple9)if(cnt[t]&1){open++;for(let x of qSub[t])odd[x]++;}
 for(let k=1;k<=2;k++){
   let z=40+k-K;goal=act+k-1;
   if(z>=0)rec(z,open);
   if(cut)break;
 }
 return {pass,tick,cut};
}

function monitor(W,Z,P,Q,first=0,end=Infinity,cap=1e5,run=true){
 let t=Date.now();
 let dist={},rej=[0,0,0,0,0,0,0],counts=[0,0,0,0,0],ex=0,largest=0,term=[];
 let check=join(W,Z,P,Q,(A,l,r,q,flat)=>{
   let z=filters(A,l,r,q,flat);
   if(typeof z=='number'){rej[z]++;return false;}
   rej[0]++;let K=z.K;dist[K]=(dist[K]||0)+1;
   if(run){
     let x=residualSolve(z,z.wing,counts,cap,path=>{if(term.length<3)term.push({path:[...path],seen:[...z.seen]});});
     if(x.cut)ex++;largest=Math.max(largest,x.tick);
   }
   return true;
 },first,end);
 return {elapsed:Date.now()-t,check,dist,rej,counts,ex,largest,term};
}
function collect(Z,M=0,first=0,limit=Infinity){
 let t=Date.now(),bad=0,packed='',raw={},orient={};
 let {tot,matched,stats,cut}=pairSearch(Z,1,{first,end:M||Z.length,right:M,limit},(i,j,u,v,O,V,b)=>{
   bad+=+!!b;packed+=String.fromCharCode(i,j,b,...O.subarray(3));
   let n=pc[u.active];raw[n]=(raw[n]||0)+1;
   for(let x of external)if(!b||b>>x&1){
     let a=u.take[1<<x+1],c=v.take[O[x]<<1];
     if(n<Math.max(a,c))continue;
     let k=[n,Math.min(a,c),Math.max(a,c)].join('');
     orient[k]=(orient[k]||0)+1;
   }
 });
 return {packed,report:{elapsed:Date.now()-t,tot,matched,bad,cut,raw,orient,stats:Object.values(stats).reduce((a,b)=>a.map((x,i)=>x+b[i]),[0,0,0,0,0])}};
}

function sets(){
 let W=orientedCatalog(oneWing(1),1),V=orientedCatalog(oneWing(2),2),Z=anchored(W),Y=anchored(V);
 let M=Z.length,hist=normal(W,Z);
 if(Y.some(t=>t.m!==2)||Z.some(t=>t.m!==1))throw Error('mixed catalogs');
 return {W,Z:Z.concat(Y),M,info:[W.length,V.length,M,Y.length,hist]};
}
const f8=[1,1,2,6,24,120,720,5040,40320];
function encode(p){
 let out=[];
 for(let x=0;x<p.length;x+=11){
    let i=p.charCodeAt(x),j=p.charCodeAt(x+1),bad=p.charCodeAt(x+2),a=bad?hi(bad)-2:0,rank=0,used=2040;
    if(i>=1495||j>=3952||a<0||a>8||bad&&(bad!==1<<hi(bad)))throw Error('ordinal');
    for(let k=3;k<11;k++){
       let u=p.charCodeAt(x+k);if(!(u&used)||pc[u]!==1)throw Error('perm');
       rank+=pc[used&(u-1)]*f8[10-k];used^=u;
    }
    let v=((i*3952+j)*9+a)*40320+rank;
    for(let w=0;w<4;w++){out.push(String.fromCharCode(v%2048+128));v=Math.floor(v/2048);}
    if(v)throw Error('pack');
 }
 return out.join('');
}
function decodePack(p){
 let out=[];
 for(let x=0;x<p.length;x+=4){
   let v=0;for(let j=3;j>=0;j--)v=v*2048+p.charCodeAt(x+j)-128;
   let rank=v%40320;v=(v-rank)/40320;
   let a=v%9;v=(v-a)/9;
   let j=v%3952,i=(v-j)/3952,O=[],used=2040;
   for(let k=3;k<11;k++){
      let n=Math.floor(rank/f8[10-k]);rank-=n*f8[10-k];let r=used;
      while(n--)r&=r-1;
      O.push(r&-r);used^=r&-r;
   }
   if(used||rank)throw Error('decode');
   out.push(String.fromCharCode(i,j,a?1<<(a+2):0,...O));
 }
 return out.join('');
}
function fnv(p){let h=2166136261;for(let i=0;i<p.length;i++)h=Math.imul(h^p.charCodeAt(i),16777619)>>>0;return h.toString(16).padStart(8,'0');}
function run(){
 let {W,Z,M,info}=sets();
 let l=collect(Z.slice(0,M)),r=collect(Z,M);
 if(l.report.cut||r.report.cut||l.packed.length!==11*l.report.matched||r.packed.length!==11*r.report.matched)throw Error('packing');
 let z=monitor(W,Z,l.packed,r.packed,0,Infinity,Infinity,true);
 if(z.ex||z.counts[3]||z.counts[4]||z.term.length)throw Error('unresolved');
 delete l.report.elapsed;delete r.report.elapsed;delete z.elapsed;
 return {surfaces:checkSurfaces(),info,left:l.report,right:r.report,...z};
}
if(typeof module!=='undefined'&&module.exports)module.exports=run;
run;