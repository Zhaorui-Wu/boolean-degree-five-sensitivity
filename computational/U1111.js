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
 let adj=u.adj;return [pc[u.active&~3],pc[adj[0]],pc[adj[1]],adj[0]&2].join(',');
}
function pairSearch(C,m,options={},cb){
 let W=C,id=W.map(key),tot=0,matched=0,stats={},start=Date.now(),cut=false;
 let {first=0,end=W.length,limit=1e6,filter,right=0}=options;
 for(let i=first;i<Math.min(end,W.length)&&!cut;i++){
   let u=W[i],dorm=0;if(!u.active){let opt=2040&~u.a;if(!opt)continue;dorm=opt&-opt;}
   if(filter&&id[i]!=filter)continue;
   let order=[0,1,2],mask=7|dorm;if(dorm)order.push(hi(dorm));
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
   for(let j=0;j<W.length&&!cut;j++)if(id[j]==id[i]){
    let v=W[j];if(u.rank<v.rank)continue;let dormant=0;if(dorm){let opt=2040&~v.a;if(!opt)continue;dormant=opt&-opt;}tot++;stat[0]++;
    function check(k){
      let b=1<<k,t=1<<perm[k];
      for(let a=0;a<b;a++){
        let z=y[a]|t,ix=a+b;y[ix]=z;
        let d=v.D[z];if(d<L[ix]||d>H[ix])return false;
      }
      return true;
    }
    if(!check(0)||!check(1))continue;
    let impossible=0;
    const O=new Uint16Array(11),V=new Uint16Array(11);O[0]=1;O[1]=2;V[0]=1;V[1]=2;O[2]=4;V[2]=4;
    let badMask=dorm;
    function compatible(k,used){
      badMask=dorm;
      let bad=+!!dorm,um=x[(1<<k)-1];
      for(let z=dorm?4:3;z<k;z++){
       let a=order[z],b=perm[z],du=u.deg[a],dv=v.deg[b];if(b===2||!du||!dv)continue;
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
      let options=(e?v.active:~v.active)&(k===2?2040:2044)&~used;
      if(dorm)options=(o===hi(dorm))?dormant:options&~dormant;
      if(isoff&&!(u.a>>order[k-1]&1)&&k>(dorm?4:3))options&=~((2<<perm[k-1])-1);
      let off=options&~v.a&~4;options&=v.a|4;options|=off&-off;
      for(let w=options;w;w&=w-1){
       let b=w&-w,t=hi(b);if((v.adj[t]&used)!=r)continue;
       perm[k]=t;O[o]=b;V[t]=1<<o;stat[3]++;if(!compatible(k+1,used|b)||!check(k)){stat[4]++;continue;}
       go(k+1,used|b);if(cut)return;
      }
    }
    go(2,3);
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

function prep(){
 let W=orientedCatalog(oneWing(1),1),Z=anchored(W),hist=normal(W,Z);
 return {W,Z,hist};
}
function test(Z,first=0,end=Z.length,limit=Infinity,visit){
 let bins=[0,0,0],fam={},t=Date.now();
 let r=pairSearch(Z,1,{first,end,limit},(i,j,u,v,O,V,bad)=>{
   let c=V[2],core=7|c,outer=2047^core,need=bad;
   if(!c||!(c&2040)||need&core)throw Error('map');
   bins[0]++;
   for(let x=3;x<11;x++){
      let k=hi(O[x]);
      for(let y=0;y<x;y++){
        let pair=(1<<x)|(1<<y);
        if(!(pair&outer))continue;
        let l=hi(O[y]),one=u.AV[x][y],two=v.AV[k][l],edge=!!(u.adj[x]>>y&1);
        if(!one&&!two&&!edge)continue;
        let bad=false;
        if(one&&two){
          let common=false;for(let m=one;m;m&=m-1)if(O[hi(m&-m)]&two){common=true;break;}
          if(common===edge)bad=true;
        }
        let d=u.D[pair],e=v.D[O[x]|O[y]],g=d+e+u.H[pair];
        if(Math.min(d,e,g)<-1||Math.max(d,e,g)>1)bad=true;
        if(bad){need|=pair&outer;if(pc[need]>1)return;}
      }
   }
   bins[1]++;bins[2]+=need?1:7;
   let K=u.faces.length+v.faces.length-2-u.take[8];fam[K]=(fam[K]||0)+(need?1:7);
   if(visit)visit(i,j,u,v,O,V,need,outer);
 });
 return {first,end,bins,fam,tot:r.tot,cut:r.cut,elapsed:Date.now()-t};
}
const rng=seq,pop=x=>pc[x],idx=u=>hi(u&-u),within=(s,u)=>!(s&~u);
const X=1,Y=2,XY=3,JALL=2047,EX=2044,mw=pc,firstMagnitude=1;
const subsets=rng(2048,s=>{let a=[];for(let x=s;x;x=(x-1)&s)a.push(x);return a;});
const subs2=subsets.map(u=>u.filter(i=>mw[i]===2)),subs3=subsets.map(u=>u.filter(i=>mw[i]===3)),subs4=subsets.map(u=>u.filter(i=>mw[i]===4)),subs1=subsets.map(u=>u.filter(i=>mw[i]===1));
const grow=rng(2048,i=>(i&7)|((i&~7)<<1));
const priorPair=new Int8Array(2048);let danger;
function setup(){
 const c=new Int8Array(2048),a=new Int8Array(2048),lo=new Int8Array(2048),up=new Int8Array(2048),map=new Uint16Array(2048);
 const coord=[...subs1[JALL],...subs2[JALL],...subs3[JALL]];
 let base=0,known=0,ready=false;
 function seed(u,v,O){
   base=50-u.H[0];known=u.faces.length+v.faces.length-2-u.take[8];ready=false;
   for(let i of subs1[JALL]){a[i]=(u.take[grow[i]]>>2)+(v.take[grow[O[idx(i)]]]>>2);base-=a[i];}
   for(let i of coord){
      let j=0;for(let m=i;m;m&=m-1)j|=O[idx(m)];
      c[i]=u.take[grow[i]]+v.take[grow[j]]-u.take[grow[i]|8];
      if(pc[i]===2){let d=u.D[i],e=v.D[j],t=d+e+u.H[i];lo[i]=-1-Math.min(0,d,e,t);up[i]=1-Math.max(0,d,e,t);}
   }
 }
 function complete(u,v,O){
   if(ready)return;ready=true;
   for(let i=1;i<2048;i++){
      let j=map[i]=map[i&(i-1)]|O[idx(i)];
      let d=u.D[i],e=v.D[j],t=d+e+u.H[i];lo[i]=-1-Math.min(0,d,e,t);up[i]=1-Math.max(0,d,e,t);
   }
   lo[0]=up[0]=1;for(let i of subs1[JALL])lo[i]=up[i]=0;
 }
 function start(C,f){
    let need=7|C|f;danger=5|C|f;
    for(let e of subs2[JALL])priorPair[e]=+within(e,7)+ +within(e,3|C)+ +within(e,danger);
    for(let x of subsets[danger])if(pc[x]<4)c[x]--;
    return {c,a,lo,hi:up,base,known,need};
 }
 function restore(){for(let x of subsets[danger])if(pc[x]<4)c[x]++;}
 return {seed,start,complete,restore};
}
const lcache=new Map(),statscache=[];
function canon(m,v,a,c){
 let z=m^v,n=mw[z],L=subs1[z],g=L.map(j=>c[v|j]),k=L.map((j,i)=>g[i]*1e5+L.reduce((s,u,w)=>s+(u===j?0:c[v|j|u]*(1<<2*g[w])),0));
 let O=rng(n).sort((i,j)=>k[j]-k[i]||i-j).map(i=>L[i]);
 
 if(a[v]==1){
   let active=O.filter(z=>c[v|z]),dorm=O.filter(z=>!c[v|z]),Q=[];
   let next=active[0],seen=0;
   while(next){Q.push(next);seen|=next;let f=next;next=active.find(z=>!(z&seen)&&c[v|z|f]);}
   if(active.length!=Q.length)throw Error('a1 disconnected');
   O=[...Q,...dorm];
 }
 let M=(1<<n)-1,inv=new Uint16Array(2048),D=new Int8Array(1024),E=new Int8Array(1024);
 const b=new Uint16Array(1024);
 for(let i=0;i<n;i++){b[1<<i]=O[i];inv[O[i]]=1<<i;D[1<<i]=c[v|O[i]];}
 for(let s=1;s<=M;s++)b[s]=b[s&-s]|b[s&(s-1)];
 for(let e of subs2[M])E[e]=c[v|b[e]];
 let key=String.fromCharCode(a[v],c[v],n,...subs1[M].map(j=>D[j]),...subs2[M].map(e=>E[e]));
 let K=lcache.get(key);if(!K){K=makeLC(M,a[v],c[v],D,E);lcache.set(key,K);}
 return {K,b,O,inv,M};
}
function makeLC(M,a0,c0,D,E){
 let J=subs1[M],P=subs2[M],T=subs3[M];
 const use=new Uint8Array(1024),Y=[],ans=[],seen=new Set();
 let iter=0,cl=0,mA=J.reduce((s,j)=>s|(D[j]?j:0),0),open0=P.reduce((n,e)=>n+(E[e]===1),0),maxr=2*(J.length+a0)-4-c0;
 function close(ac){
  cl++;
  let deg=mw[ac]+a0;
  if(deg<6||deg>12||2*deg-4!==c0+Y.length)return;
  const q=Y.slice().sort((x,y)=>x-y),key=String.fromCharCode(...q);if(seen.has(key))return;seen.add(key);
  let x=new Uint16Array(q),e=P.filter(p=>E[p]).map(u=>u);
  ans.push({ac,q:x,e});
 }
 function fill(ac,op,min0){
  iter++;
  let rem=maxr-Y.length,def=0,valid=M;
  if(op>3*rem)return;
  for(let j of J)if(j&ac){
   let d=D[j],n=0;
   for(let u of J)if(j!==u&&E[u|j]===1)n++;
   if(n>2*(5-d)||(!n&&d<4))return;
   def+=Math.max(0,4-d);
   if(!n||d===5)valid^=j;
  }
  if(def>3*rem)return;
  if(!op){
   close(ac);
   let free=M^ac;if(mw[free]<6||rem<8)return;
   for(let t of subs3[free])step(t,t);
   return;
  }
  let p=0,ch=0,count=12;
  for(let e of P)if(E[e]===1){
    let v=e&-e,w=e^v,C=0;
    for(let j of subs1[valid&~e])if((e|j)>=min0&&!use[e|j]&&E[v|j]<2&&E[w|j]<2)C|=j;
    if(!C)return;
    if(mw[C]<count){p=e;ch=C;count=mw[C];if(count===1)break;}
  }
  for(let j of subs1[ch])step(p|j,min0);
  function step(t,first){
   for(let j of subs1[t])D[j]++;
   let d=op;for(let e of subs2[t])d+=E[e]++===1?-1:1;
   use[t]=1;Y.push(t);fill(ac|t,d,first);Y.pop();use[t]=0;
   for(let j of subs1[t])D[j]--;
   for(let e of subs2[t])E[e]--;
  }
 }
 fill(mA,open0,0);
 statscache.push([J.length,a0,c0,iter,cl,ans.length]);
 return ans;
}
function quotient(K,X){
 if(mw[X]<2)return K;
 if(!K.sym)K.sym=new Map();
 if(K.sym.has(X))return K.sym.get(X);
 let ans=[];
 outer:for(let u of K){
  for(let P of subs2[X]){
    let z=1024,h=1024;
    for(let t of u.q)if(mw[t&P]===1&&!u.q.includes(t^P)){
      z=Math.min(z,t);h=Math.min(h,t^P);
    }
    if(h<z)continue outer;
  }
  ans.push(u);
 }
 K.sym.set(X,ans);
 return ans;
}




function initDelta(u,M){
 let D=new Int8Array(M+1);D[0]=-1;
 for(let v of subs1[u.ac])D[v]=1;
 for(let e of u.e)D[e]=-1;
 for(let t of u.q)D[t]=1;
 for(let b=1;b<=M;b*=2)for(let p=0;p<=M;p+=b+b)for(let i=p;i<p+b;i++)D[i+b]+=D[i];
 u.bad=D.some(x=>x< -2||x>2);
 return u.delta=D;
}
function candidates(m,s,v,need,maxsol=Infinity){
 let {a,c,lo,hi:H,known}=s;
 if(!a[v])throw Error('expected active pivot');
 for(let j of subs1[m^v])if(c[v|j]>5)return [];
 for(let e of subs2[m^v])if(c[v|e]>2)return [];
 let {K,b,M}=canon(m,v,a,c),max=41-known;
 let sym=0;for(let w of subs1[M])if(!a[b[w]]&&!(need&b[w]))sym|=w;
 if(pc[sym]>=2)K=quotient(K,sym);
 if(!K.length)return [];
 let tests=[[],[],[],[]],req=0,ban=0,tgt=4*(41-known); for(let t of subs3[m^v])tgt-=c[t]&1;
 for(let w of subs1[M]){
    let x=v|b[w];
    if(c[x]||lo[x]>=0)req|=w;
    if(H[x]<0)ban|=w;
 }
 if(req&ban)return [];
 let l=new Int8Array(M+1),r=new Int8Array(M+1);
 for(let w=0;w<=M;w++){
   let x=b[w],L=lo[x|v]-H[x],J=H[x|v]-lo[x];l[w]=L;r[w]=J;
   if(J-L<4)tests[J-L].push(w);
 }
 let ordered=tests[0].concat(tests[1],tests[2],tests[3]),out=[];
 outer:for(let u of K){
   if(u.q.length>max||u.bad||(u.ac&ban)||(req&~u.ac))continue;
   if(s.anchor&&((pc[u.ac]+a[v])*2048+(b[u.ac]&s.anchor))<s.rkey)continue;
   let f=5*u.q.length;if(f>tgt){if(3*u.q.length>tgt)continue;for(let t of u.q)if(c[b[t]]&1)f-=2;if(f>tgt)continue;}
   let D=u.delta||initDelta(u,M);if(u.bad)continue;
   for(let w of ordered)if(D[w]<l[w]||D[w]>r[w])continue outer;
   out.push(u);if(out.length>=maxsol)break;
 }
 return {out,b,M,v};
}
const freeCache=[];
function catalog(n){
 if(freeCache[n])return freeCache[n];
 const M=(1<<n)-1;
 return freeCache[n]=surfaces(n).sols.map(F=>{
  let q=F.map(t=>t.reduce((s,j)=>s|1<<j,0));
  let e=[...new Set(q.flatMap(t=>subs2[t]))];
  let u={q,e,ac:M};initDelta(u,M);return u;
 });
}
function freeLinks(m,s,need,v){
 let R=m&~need&~v,N=pc[m]-1,M=(1<<N)-1,out=[],set=new Set();
 let O=[...subs1[R],...subs1[need].sort((i,j)=>(s.hi[v|i]-s.lo[v|i])-(s.hi[v|j]-s.lo[v|j]))];
 let b=new Uint16Array(M+1),l=new Int8Array(M+1),h=new Int8Array(M+1),z=new Uint16Array(M+1);
 for(let w=1;w<=M;w++){
   let x=b[w]=b[w&(w-1)]|O[idx(w)];l[w]=s.lo[v|x]-s.hi[x];h[w]=s.hi[v|x]-s.lo[x];
 }
 let tgt=4*(41-s.known);for(let t of subs3[m^v])tgt-=s.c[t]&1;
 if(O.length!=N)throw Error('slots');
 for(let n=6;n<=Math.min(N,(45-s.known)>>1,s.maxL);n++)if(3*(2*n-4)<=tgt)for(let u of catalog(n)){
  if(u.bad)continue;
  let A=(1<<n)-1,I=new Int16Array(1024);
  function rec(i,rem,min0){
    if(i==N){
       let Q=u.q.map(t=>I[t&-t]|I[(t&(t-1))&-(t&(t-1))]|I[1<<hi(t)]).sort((x,y)=>x-y);
       let f=5*Q.length;for(let t of Q)if(s.c[b[t]]&1)f-=2;if(f>tgt)return;
       let key=String.fromCharCode(...Q);if(set.has(key))return;
       set.add(key);
       let delta=new Int8Array(M+1),ac=0;
       for(let j=0;j<=M;j++)delta[j]=u.delta[z[j]];
       for(let j of subs1[A])ac|=I[j];
       out.push({q:Q,ac,delta});return;
    }
    let bit=1<<i,avail=rem|(pc[rem]<N-i?1<<n:0);
    next:for(let a of subs1[avail]){
       if(i<pc[R]&&a<min0)continue;
       let w=a&A;
       for(let k=0;k<bit;k++){
          let y=z[k|bit]=z[k]|w,D=u.delta[y];
          if(D<l[k|bit]||D>h[k|bit])continue next;
       }
       I[w]=bit;rec(i+1,rem^w,a);
    }
  }
  rec(0,A,0);
 }
 return {out,b,M,v,free:need};
}
const arr=()=>new Int8Array(2048),states=rng(12,i=>({c:arr(),a:arr(),lo:arr(),hi:arr(),known:0,base:0}));
const va=arr(),vr=arr(),vn=arr(),lmin=arr(),lmax=arr(),ltgt=arr(),vb=arr(),vh=arr(),odd2=arr();
const bcache=[],inc=new Int8Array(12);

function query(h,d,l,r,K,prior,can){
   if(d>5||h>11||K<0||l>0||r< -1)return null;
   let key=((((((h*6+d)*2+l+1)*2+Math.min(0,r)+1)*12+Math.min(11,K))*3+prior)*8+can);
   if(bcache[key]!==undefined)return bcache[key];
   let z=12,w=12,mask=0,nmin=3,nmax=-1,bmin=3,bmax=-3;
   for(let n=0;n<3;n++)if(can>>n&1)for(let a=0;a<=1;a++)if(l<=a-1&&a-1<=r)for(let b=0;b<=1;b++){
      let u=4*a+b+2*(n+prior),s=u-h;
      if(u===1||u===2||s<d||s>K)continue;
      if(!d&&(s===1||s===2||u<=5&&h>0&&s))continue;
      if(a)w=Math.min(w,s);else z=Math.min(z,s);
      mask|=1<<n;nmin=Math.min(nmin,n);nmax=Math.max(nmax,n);
      bmin=Math.min(bmin,b-2*a);bmax=Math.max(bmax,b-2*a);
   }
   return bcache[key]=mask?{z,w,mask,nmin,nmax,bmin,bmax,min:Math.min(z,w)}:null;
}
function bound(m,s,need){
 let {c,a,lo,hi,known,base}=s,K=41-known,n=pc[m],E=subs2[m],T=subs3[m],U=subs1[m];
 if(K<0||base>E.length||base< -1)return 0;
 let odd=0;
 for(let d=0;d<E.length;d++)odd2[E[d]]=0;
 for(let d=0;d<T.length;d++){
    let t=T[d],h=c[t];if(h>2&&(t&~need))return 0;
    if(h&1){odd++;let i=t&-t,j=(t^i)&-(t^i);odd2[t^i]++;odd2[t^j]++;odd2[i|j]++;}
 }
 if(odd>4*K)return 0;
 inc.fill(0);
 let amin=0,min=0,max=0,nmin=0,nmax=0,req=0,allow=pc[need]==6?need:m;
 for(let d=0;d<n;d++){let i=U[d];va[i]=vr[i]=vn[i]=vh[i]=vb[i]=lmin[i]=lmax[i]=0;ltgt[i]=6*a[i]-12-3*c[i];}
 for(let d=0;d<E.length;d++){
    let e=E[d],prior=priorPair[e];
    let B=query(c[e]+2*prior,odd2[e]>>1,lo[e],hi[e],K,prior,1);
    if(!B)return 0;
    nmin+=B.nmin;nmax+=B.nmax;
    if(B.nmin)need|=e;
    let F=+(B.z>11),P=+(B.w<=11);min+=F;max+=P;req+=B.min;if(!(e&~need))amin+=F;
    if(!F&&P)inc[Math.max(B.w-B.z,0)]++;
    for(let x=e;x;x&=x-1){
      let i=x&-x;
      va[i]+=F;vb[i]+=P;vr[i]+=B.min;vn[i]+=B.nmin;vh[i]+=B.nmax;
      lmin[i]+=B.bmin;lmax[i]+=B.bmax;ltgt[i]+=c[e];
    }
 }
 if(min>base+1||max<base||req>6*K)return 0;
 let surplus=base-min;
 for(let j=0;j<=11&&surplus>0;j++){let x=Math.min(surplus,inc[j]);req+=j*x;surplus-=x;}
 if(req>6*K)return 0;
 let vmin=0,vmax=0,total=0,reqL=0,possL=0;
 for(let d=0;d<n;d++){
   let i=U[d],t=ltgt[i];
   if(t<lmin[i]||t>lmax[i])return 0;
   let L=Math.max(6-a[i],va[i],(1-t)>>1),H=Math.min(vb[i],(n-1-t)>>1);
   if(s.anchor&&!(i&need))L=Math.max(L,s.minL-a[i]);
   if(L>H)return 0;
   reqL+=L;possL+=H;
   let f=2*(L+a[i])-4-c[i],k=0,h=0;let u=Math.max(f,Math.ceil(vr[i]/3));if((u+c[i])&1)u++;
   if(u>K)return 0;
   total+=u;vmin+=k;vmax+=h;
 }
 if(total>4*K||reqL>2*base+2||possL<2*base)return 0;
 let R=pc[m&~need],r=n-5; s.maxL=r?Math.floor((base+1-amin+R*(R-1)/2-6*(R-r))/r):12;
 return need;
}
function peel(m,s,r,u){
 let {b,v,M}=r,d=states[pc[m]-1],ac=b[u.ac];
 d.anchor=r.free||s.anchor||0;d.minL=r.free?pc[ac]:s.minL;d.rkey=r.free?d.minL*2048+(ac&r.free):s.rkey;
 d.known=s.known+u.q.length;d.base=s.base-pc[ac];
 let z=m^v;
 for(let i=z;i;i&=i-1){let j=i&-i;d.a[j]=s.a[j]+!!(ac&j);}
 for(let j=0;j<subs2[M].length;j++){
   let w=subs2[M][j],x=b[w],y=x|v,D=u.delta[w];
   d.lo[x]=Math.max(s.lo[x],s.lo[y]-D);
   d.hi[x]=Math.min(s.hi[x],s.hi[y]-D);
 }
 d.c.set(s.c);
 d.pending={s,r,u};
 for(let j=0;j<u.q.length;j++){
   let t=b[u.q[j]];for(let x=t;x;x=(x-1)&t)d.c[x]++;
 }
 return d;
}
function finish(d){
 if(!d.pending)return;
 let {s,r,u}=d.pending,{b,v,M}=r;d.pending=null;
 for(let w=0;w<=M;w++){
   let x=b[w],y=x|v,D=u.delta[w];
   d.lo[x]=Math.max(s.lo[x],s.lo[y]-D);
   d.hi[x]=Math.min(s.hi[x],s.hi[y]-D);
 }
}
function tails(m,s,need,record){
 let v=m&-m,r=m^v,W=subs4[r],S=[],C=new Int8Array(2048),P=new Int8Array(2048),A=new Int8Array(2048);
 const J=subs1[m],E=subs2[m],T=subs3[m];
 for(let K=0;K<(1<<W.length);K++){
   record.parts++;S.length=0;C.set(s.c);
   for(let j=0;j<W.length;j++)if(K>>j&1){
      S.push(W[j]);for(let i of subsets[W[j]])C[i]++;
   }
   for(let t of subs3[r])if(C[t]&1){
      let F=t|v;S.push(F);for(let i of subsets[F])C[i]++;
   }
   let k=s.known+S.length-39;if(k!=1&&k!=2)continue;
   if(S.includes(danger)||T.some(t=>C[t]&1))continue;
   record.supports++;
   verify(k);
 }
 function verify(k){
   let total=0;P[0]=1;
   for(let j of J){A[j]=s.a[j];P[j]=-1;}
   for(let e of E){
     let q=C[e];if(q!==0&&q!==1&&q!==4&&q!==5)return;
     let a=P[e]=q>>2;
     total+=a;for(let i of subs1[e])A[i]+=a;
   }
   if(total!==s.base+k-1)return;
   for(let j of J)if(C[j]!==2*A[j]-4)return;
   record.margin++;
   for(let t of T)P[t]=-C[t]/2;
   for(let F of subs4[m])P[F]=+S.includes(F)-(F===danger?1:0);
   for(let w of subsets[m])if(pc[w]>4)P[w]=0;
   for(let i of J)for(let x of subsets[m])if(x&i)P[x]+=P[x^i];
   for(let x of subsets[m])if(P[x]<s.lo[x]||P[x]>s.hi[x])return;
   record.leaves++;
   if(record.first.length<3)record.first.push({danger,m,S:S.slice(),k});
 }
}
function sweep(data,first=0,end=data.Z.length,cap=Infinity){
 let p=setup(),t=Date.now(),nodes=0,term=0,empty=0,roots=0,kept=0,hist=rng(6,()=>[0,0,0,0,0]),tail={parts:0,supports:0,margin:0,leaves:0,first:[]},last=0;
 function rec(m,s,need,complete){
    if(++nodes>cap)throw Error('cap');
    let H=hist[11-pc[m]];H[0]++;
    if(s.known>41||!bound(m,s,need))return;
    H[1]++;if(complete){complete();kept++;}else finish(s);
    if(pc[m]===6){term++;tails(m,s,need,tail);return;}
    let R=m^need,pivot=0;
    for(let x of subs1[R])if(s.a[x]&&(!pivot||s.a[x]>s.a[pivot]||s.a[x]==s.a[pivot]&&s.c[x]>s.c[pivot]))pivot=x;
    let v=pivot||(R&-R),r=pivot?candidates(m,s,v,need):freeLinks(m,s,need,v),count=r?.out?.length||0;
    H[2]+=count;if(!pivot){H[3]++;H[4]+=count;}
    if(!count)empty++;
    else for(let u of r.out)rec(m^v,peel(m,s,r,u),need);
 }
 let check;
 try{check=test(data.Z,first,end,Infinity,(i,j,u,v,O,V,need,outer)=>{
    last=i;p.seed(u,v,O);
    let C=V[2],w=need||outer,dormSeen=false;
    for(let f of subs1[w]){
      let df=u.take[grow[f]],ef=v.take[grow[O[idx(f)]]];
      if(df>u.take[8]||ef>u.take[8])continue;
      if(!df&&!ef){if(dormSeen)continue;dormSeen=true;}
      roots++;let q=p.start(C,f);rec(JALL,q,q.need,()=>p.complete(u,v,O));p.restore();
    }
 });}catch(e){if(e.message!=='cap')throw e;check={cut:true};}
 return {first,end,elapsed:Date.now()-t,check,last,roots,kept,nodes,term,empty,hist,tail};
}
function run(first=0,end=1495){
 let data=prep(),surfaces=checkSurfaces();
 if(data.W.length!==199||data.Z.length!==1495||first<0||first>=end||end>1495)throw Error('header');
 let R=sweep(data,first,end,Infinity);
 if(R.check.cut||R.tail.leaves)throw Error('unresolved');
 return {surfaces,...R};
}
if(typeof module!=='undefined'&&module.exports)module.exports=run;
run;