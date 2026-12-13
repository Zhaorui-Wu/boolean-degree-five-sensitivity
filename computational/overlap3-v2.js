"use strict";
// pair1 enumerator adapted from dual0.js; used only at the four unshared wing vertices.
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
 let tab=[...M.values()];for(let s of tab)decode(s);return tab;
}
const mask11=2047,external=seq(9,i=>i+2),drop=v=>(v&3)|((v&~7)>>1);
function decode(s){
 let {m,V,faces}=s,M=m+(m&1),take=new Int16Array(4096),adj=new Int16Array(11),active=0;
 for(let f of faces){
   for(let t=f;t;t=(t-1)&f)take[t]++;
   if(f&4){let e=drop(f),b=e&-e;adj[hi(b)]|=e^b;adj[hi(e^b)]|=b;active|=e;}
 }
 for(let t=1;t<8;t++)take[t]-=M;
 let D=new Int8Array(2048),H=new Int8Array(2048),a=0;
 for(let x=0;x<4096;x++)if(!(x&4)&&pc[x]<=3){
  let i=drop(x);
  if(pc[x]==0){D[i]=-1;H[i]=take[4]>>2;}
  if(pc[x]==1){D[i]=take[x]>>2;if(D[i])a|=i;H[i]=-take[x|4]/2;}
  if(pc[x]==2){D[i]=-take[x]/2;H[i]=take[x|4];}
  if(pc[x]==3)D[i]=take[x];
 }
 for(let b=1;b<2048;b*=2)for(let p=0;p<2048;p+=b+b)for(let j=0;j<b;j++){D[p+j+b]+=D[p+j];H[p+j+b]+=H[p+j];}
 let AV=seq(11,()=>new Uint16Array(11)),L=new Uint16Array(11),deg=new Uint8Array(11);
 for(let f of faces){let z=drop(f);for(let t=z;t;t&=t-1){let b=t&-t,i=hi(b);L[i]|=z^b;deg[i]++;for(let j=z^b;j;j&=j-1){let e=j&-j;AV[i][hi(e)]|=z^b^e;}}}
 s.L=L;s.deg=deg;s.AV=AV;s.a=a;s.active=active;s.adj=adj;s.take=take;s.D=D;s.H=H;
}
function key(s){let a=s.adj;return [pc[s.active&~3],pc[a[0]],pc[a[1]],s.H[0]].join(',');}

function pairSearch(C,m,options={},cb){
 let W=orientedCatalog(C,m),id=W.map(key),tot=0,matched=0,stats={},start=Date.now(),cut=false;
 let {first=0,end=W.length,limit=1e6,filter}=options;
 for(let i=first;i<Math.min(end,W.length)&&!cut;i++){
   let u=W[i];if(filter&&id[i]!=filter)continue;
   let order=[0,1],mask=3;
   while(order.length<11){
    let pick=-1,score=-1;
    for(let k=2;k<11;k++)if(!(mask>>k&1)){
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
   let stat=stats[id[i]]??=[0,0,0,0,0],perm=new Uint8Array(11);perm[1]=1;
   for(let j=i;j<W.length&&!cut;j++)if(id[j]==id[i]){
    let v=W[j];tot++;stat[0]++;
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
    const O=new Uint16Array(11),V=new Uint16Array(11);O[0]=1;O[1]=2;V[0]=1;V[1]=2;
    let badMask=0;
    function compatible(k,used){
      badMask=0;
      let bad=0,um=x[(1<<k)-1];
      for(let z=2;z<k;z++){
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
       if(!ok){badMask|=1<<a;if(++bad>2)return false;}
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
      let options=(e?v.active:~v.active)&2044&~used;
      if(isoff&&!(u.a>>order[k-1]&1)&&k>2)options&=~((2<<perm[k-1])-1);
      let off=options&~v.a;options&=v.a;options|=off&-off;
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


function collect(C,m,options={}){
 let arrays=[],record=[],t0=Date.now(),hist=[0,0,0],counts=[0,0,0,0,0],budget={};
 let search=pairSearch(C,m,options,(i,j,u,v,O,V,bad)=>{
   hist[0]++;
   let need=bad;
   for(let x=2;x<11;x++){
    let k=hi(O[x]);
    for(let y=0;y<x;y++){
      let b=1<<y,d=O[y],l=hi(d),one=u.AV[x][y],two=v.AV[k][l],edge=!!(u.adj[x]&b),pair=(1<<x)|b;
      if(!one&&!two&&!edge)continue;
      let impossible=false;
      if(one&&two){
       let inter=false;for(let t=one;t;t&=t-1)if(O[hi(t&-t)]&two){inter=true;break;}
       if(inter==edge)impossible=true;
      }
      let a=u.D[pair],c=v.D[O[x]|d],e=a+c+u.H[pair];
      if(Math.min(a,c,e)< -1||Math.max(a,c,e)>1)impossible=true;
      if(impossible){need|=pair&~3;if(pc[need]>2)return;}
    }
   }
   hist[1]++;counts[pc[need]]++;
   let code=String.fromCharCode(i,j,need,...external.map(x=>hi(O[x])));
   record.push(code);
   let M=m+(m&1),F=u.faces.length+v.faces.length-2*(m&1)-(4*u.H[0]+(u.faces.filter(t=>t&4).length&1)+m);
   budget[F]=(budget[F]||0)+1;
 });
 return {search,hist,counts,budget,elapsed:Date.now()-t0,packed:record.join('')};
}

function restore(pack,offset,W){
 let u=W[pack.charCodeAt(offset)],v=W[pack.charCodeAt(offset+1)],mask=pack.charCodeAt(offset+2),O=seq(11,i=>i<2?i:pack.charCodeAt(offset+1+i)),V=[];
 for(let i=0;i<11;i++)V[O[i]]=i;
 return {u,v,mask,O,V};
}

const cross=seq(64).filter(i=>(i&12)&&(i&48)), cross2=cross.filter(i=>pc[i]==2),cross3=cross.filter(i=>pc[i]==3),cross4=cross.filter(i=>pc[i]==4);
const IX=seq(64,i=>([null,null,cross2,cross3,cross4][pc[i]]??[]).indexOf(i));
const pairsO=seq(128).filter(i=>pc[i]==2),io=seq(128,i=>pairsO.indexOf(i));
function positiveFaces(u,v,V){
 let f=[];
 for(let x of u.faces)if(x!=7)f.push(4|(x&3)|(x&4)<<1|(x&~7)<<1);
 for(let x of v.faces)if(!(x&4)){
   let y=8;for(let t=drop(x);t;t&=t-1){let b=V[hi(t&-t)];y|=b<2?1<<b:4<<b;}f.push(y);
 }
 return f;
}
function place(A,e,f,keep=false){
 let {u,v,O,P}=A,flags=(u.a>>e&1)+2*(v.a>>O[e]&1)+4*(u.a>>f&1)+8*(v.a>>O[f]&1);
 let B=Array(7).fill(0),D=keep?new Int16Array(21):null,C=0,t=0;
 let F=1<<(f+2),E=1<<(e+2),Y=F|E,lo=F-1,mid=(E-1)^((F<<1)-1),up=8191^((E<<1)-1);
 for(let X of P)if(X&Y){
   t++;
   let K=(X&15)+(X&E?16:0)+(X&F?32:0);
   let ex=((X&lo&~15)>>4)|((X&mid)>>5)|((X&up)>>6);
   if(!ex)C|=1<<IX[K];
   else if(!(ex&(ex-1)))B[hi(ex)]|=16<<IX[K];
   else{let b=ex&-ex,x=1<<IX[K];B[hi(b)]|=x;B[hi(ex^b)]|=x;if(keep)D[io[ex]]|=x;}
 }
 return {flags,C,B,D,t,pcnt:P.length};
}
function eachPlacement(C,m,pack,visit,max=Infinity){
 let W=orientedCatalog(C,m),count=0;
 for(let i=0;i<pack.length;i+=12){
  let A=restore(pack,i,W);A.P=positiveFaces(A.u,A.v,A.V);
  for(let e=2;e<11;e++)for(let f=2;f<e;f++)if(!(A.mask&~((1<<e)|(1<<f)))){
   let info=place(A,e,f);
   visit(info,(i/12)*128+11*e+f,A,e,f);
   if(++count>=max)return W;
  }
 }
 return W;
}
function codeTable(P,p){
 let ans=new Uint16Array(1<<P.length),bits=P.map(x=>1<<IX[p.reduce((r,j,i)=>r|((x>>i&1)<<j),0)]);
 for(let i=1;i<ans.length;i++)ans[i]=ans[i&(i-1)]|bits[hi(i&-i)];
 return ans;
}
const actions=seq(8,i=>{
 let p=[i&1,1-(i&1),4+(i>>1&1),5-(i>>1&1),2+(i>>2&1),3-(i>>2&1)];
 let t2=codeTable(cross2,p),t3=codeTable(cross3,p),t4=codeTable(cross4,p),vertex=new Uint16Array(65536);
 for(let j=0;j<65536;j++)vertex[j]=t2[j&15]+16*t3[j>>4];return {p,t2,t4,vertex};
});
function transKey({flags,C,B},g){
 let t=g?B.map(s=>g.vertex[s]):B.slice();t.sort((a,b)=>a-b);
 return String.fromCharCode(g?g.t2[flags]:flags,g?g.t4[C]:C,...t);
}

const sw2=seq(2,q=>q?[0,2,1,3]:[0,1,2,3]);
function baseValues(A,e,f){
 let {u,v,O}=A,I=0,lo=new Int8Array(16),up=new Int8Array(16),d=new Int8Array(16);
 for(let s=0;s<16;s++){
   let x=s&3,y=x;
   if(s&4){x|=1<<e;y|=1<<O[e];}
   if(s&8){x|=1<<f;y|=1<<O[f];}
   let a=u.D[x],b=v.D[y],c=a+b+u.H[x];
   lo[s]=-1-Math.min(0,a,b,c);up[s]=1-Math.max(0,a,b,c);
   if(s<4){d[s+4]=a;d[s+8]=b;d[s+12]=c;}
 }
 return {lo,up,d};
}
function coreBound(A,B,g){
 let h=sw2[g&1],k=sw2[g>>1&1],l=-1,u=0;
 for(let s=0;s<4;s++)for(let q=0;q<4;q++){
   let i=s+4*q,d=B.d[h[s]+4*k[q]];
   if(s<3){let p=+(s==0)+d;if(p<A.lo[i]||p>A.up[i])return -1;}
   else{l=Math.max(l,A.lo[i]-d);u=Math.min(u,A.up[i]-d);if(l>u)return -1;}
 }
 return (l==-1?1:0)+(u==0?2:0);
}
function encodeA(C,m,pack,max=Infinity){
 let keys=new Map(),len=0;
 let W=eachPlacement(C,m,pack,(info,idx,A,e,f)=>{
   let k=transKey(info),v=keys.get(k);
   if(!v)keys.set(k,v=[]);
   v.push({idx,P:info.pcnt});len++;
 },max);return {keys,len,W};
}
function decodeA(pack,W,x){
 let a=x.idx>>7,b=x.idx&127,e=Math.floor(b/11),f=b%11;
 let A=restore(pack,12*a,W);A.P=positiveFaces(A.u,A.v,A.V);
 return {A,e,f};
}

const pair9=seq(512).filter(x=>pc[x]==2),triple9=seq(512).filter(x=>pc[x]==3),idx9=seq(512,x=>pc[x]==1?hi(x):pc[x]==2?9+pair9.indexOf(x):pc[x]==3?45+triple9.indexOf(x):0),pid=seq(9,i=>seq(9,j=>idx9[(1<<i)|(1<<j)])),tid=seq(9,i=>seq(9,j=>seq(9,k=>idx9[(1<<i)|(1<<j)|(1<<k)]))),oid=seq(9,i=>seq(9,j=>io[(1<<(i-2))|(1<<(j-2))]));
function part(A,e,f,skip){
 let {u,v,P,O}=A,info=place(A,e,f,true),chart=baseValues(A,e,f);
 let F=1<<(f+2),E=1<<(e+2),Y=F|E,lo=F-1,mid=(E-1)^((F<<1)-1),up=8191^((E<<1)-1);
 let cnt=new Uint8Array(129),act=new Uint8Array(9),d=new Uint8Array(9),ply=new Uint8Array(9),odd=0;
 let vertices=seq(11).filter(x=>x!=e&&x!=f);
 for(let x of P)if(!skip||!(x&Y)){
   let w=(x&3)|((x&lo&~15)>>2)|((x&mid)>>3)|((x&up)>>4);
   for(let t=w;t;t=(t-1)&w)cnt[idx9[t]]++;
 }
 for(let k=0;k<9;k++){
   let y=vertices[k],z=O[y];let i=y<2?y:y+1,j=z<2?z:z+1;
   act[k]=(u.a>>y&1)+(v.a>>z&1);d[k]=(u.take[1<<i]&1)+(v.take[1<<j]&1);
   ply[k]=y;
 }
 for(let k=45;k<129;k++)odd+=cnt[k]&1;
 let activity=pc[u.a]+pc[v.a]+u.H[0]-(skip?pc[info.flags]:0);
 return {cnt,act,ply,activity,odd,S:info.B,edges:info.D,u,v,O,e,f,...chart};
}
function assign(A,B,g,m,n,flag,K,stats,cb){
 const L=A.cnt,R=B.cnt,M=38+m+n-K;
 let ab=L[9]+R[9]-m-n;
 if(ab>1)flag&=2;if(ab>5||ab+M<0)return;
 if(ab+M<4)flag&=1;if(!flag||Math.abs(A.odd-B.odd)>4*M)return;
 stats[0]++;
 let map=[g&1,1-(g&1),0,0,0,0,0,0,0],perm=actions[g],bY=perm.vertex,ea=A.edges,eb=B.edges,ta=perm.t2;
 let opts=new Int16Array(9),order=[2,3,4,5,6,7,8];
 let act=50-A.activity-B.activity;
 for(let i=0;i<9;i++){
   let can=0;
   for(let j=i<2?map[i]:2;j<(i<2?map[i]+1:9);j++){
      if(i>=2&&A.S[i-2]!=bY[B.S[j-2]])continue;
      let w=L[i]+R[j]-(i<2?m+n:0),h=A.act[i]+B.act[j];
      if(w>20||w+M<8||w>2*(h+8)-4)continue;
      if(i>=2){
       let x=L[pid[0][i]]+R[pid[map[0]][j]],y=L[pid[1][i]]+R[pid[map[1]][j]],z=L[tid[0][1][i]]+R[tid[0][1][j]];
       if(x>5||y>5||z>2||x==5&&z==1||y==5&&z==1)continue;
      }
      can|=1<<j;
   }
   if(!can)return;opts[i]=can;
 }
 stats[1]++;
 order.sort((i,j)=>pc[opts[i]]-pc[opts[j]]||A.S[j-2]-A.S[i-2]);
 function go(k,used,odd,def,edges){
   if(k==7){stats[4]++;if(cb)cb(A,B,m,n,flag,K,map,act,g);return;}
   let i=order[k];
   next:for(let avail=opts[i]&~used;avail;avail&=avail-1){
     let j=hi(avail&-avail);map[i]=j;
     let o=odd,w=def,h=edges;
     for(let a=-2;a<k;a++){
       let x=a<0?a+2:order[a],y=map[x];
       if(x>=2&&ea[oid[i][x]]!=ta[eb[oid[j][y]]])continue next;
       let t=L[pid[i][x]]+R[pid[j][y]];
       if(t>5)continue next;
       if(t){h++;w+=Math.max(0,4-t);}
       for(let b=-2;b<a;b++){
         let z=b<0?b+2:order[b],r=map[z],q=L[tid[i][x][z]]+R[tid[j][y][r]];
         if(q>2)continue next;
         if(q==1){
           if(t==5||L[pid[i][z]]+R[pid[j][r]]==5||(x>=2&&L[pid[x][z]]+R[pid[y][r]]==5))continue next;
           o++;
         }
       }
     }
     if(o>4*M||w>6*M||h>act+1)continue;
     if(k==0)stats[2]++;if(k==4)stats[3]++;
     go(k+1,used|(1<<j),o,w,h);
   }
 }
 go(0,3,0,0,0);
}
function paired(C,m,pack,C2,n,pack2,max=Infinity,cb){
 let t=Date.now(),{keys,len,W}=encodeA(C,m,pack),s=Date.now()-t,E=0,raw=0,ok=0,passed=0,stats=[0,0,0,0,0];
 eachPlacement(C2,n,pack2,(info,idx,BB,eb,fb)=>{
   let B;
   for(let g=0;g<8;g++){
    let k=transKey(info,actions[g]),v=keys.get(k);
    if(!v)continue;E++;raw+=v.length;
    for(let x of v){
     let K=x.P+info.pcnt-info.t;if(K>38+m+n)continue;
     ok++;
     if(!x.A){let {A,e,f}=decodeA(pack,W,x);x.A=part(A,e,f,false);}
     B??=part(BB,eb,fb,true);
     let flag=coreBound(x.A,B,g);if(flag<0)continue;
     passed++;assign(x.A,B,g,m,n,flag,K,stats,cb);
    }
   }
 },max);
 return {index:s,elapsed:Date.now()-t,A:len,distinct:keys.size,E,raw,ok,passed,stats};
}
paired; 
const smallX=seq(512).sort((a,b)=>pc[a]-pc[b]);
function residualFilter(A,B,m,n,flag,K,map,act,g){
 let a0=new Uint16Array(512),a1=new Uint16Array(512),b0=new Uint16Array(512),b1=new Uint16Array(512),phi=new Uint16Array(512),low=new Int8Array(512),up=new Int8Array(512),cnt=new Int8Array(512);
 for(let i=0;i<9;i++){
    let a=A.ply[i],b=B.ply[map[i]],s=1<<i;
    a0[s]=1<<a;a1[s]=1<<A.O[a];b0[s]=1<<b;b1[s]=1<<B.O[b];phi[s]=1<<map[i];
 }
 let q=sw2[g>>1&1],X=[0,1<<A.e,1<<A.f,(1<<A.e)|(1<<A.f)],Y=[0,1<<A.O[A.e],1<<A.O[A.f],(1<<A.O[A.e])|(1<<A.O[A.f])];
 let req=0,flex=0,marg=38+m+n-K;
 for(let j=1;j<512;j++){
  let i=smallX[j],b=i&-i,x=i-b; 
  if(x){a0[i]=a0[x]|a0[b];a1[i]=a1[x]|a1[b];b0[i]=b0[x]|b0[b];b1[i]=b1[x]|b1[b];phi[i]=phi[x]|phi[b];}
  let d=B.u.D[b0[i]],e=B.v.D[b1[i]],h=d+e+B.u.H[b0[i]],L=-1,H=1;
  for(let k=0;k<4;k++){
   let t=a0[i]|X[k],w=a1[i]|Y[k],a=A.u.D[t],z=A.v.D[w],c=a+z+A.u.H[t],r=q[k],s=r==0?0:r==1?d:r==2?e:h;
   L=Math.max(L,-1-s-Math.min(0,a,z,c));H=Math.min(H,1-s-Math.max(0,a,z,c));
   if(L>H)return 1;
  }
  let size=pc[i],f=0;
  if(size<=3){
   f=cnt[i]=A.cnt[idx9[i]]+B.cnt[idx9[phi[i]]]-(i<=3?m+n:0);
  }
  if(size==1){if(L>0||H<0)return 2;}
  if(size==2){
   let inactive=L<=-1&&(i==3?flag&1:f==0),active=L<=0&&H>=0&&f+marg>=4&&(i!=3||flag&2);
   if(!inactive&&!active)return 3;
   if(!inactive)req++;else if(active)flex++;
   L=inactive?-1:0;H=active?0:-1;
  }
  if(size==3){
   let mn=-3,mx=-2-+(f>0);
   for(let t=i;t;t&=t-1){let y=i^(t&-t);mn+=1+low[y];mx+=1+up[y];}
   if(L>mx||H<mn)return 4;
  }
  low[i]=L;up[i]=H;
  if(j==45&&(req>act+1||req+flex<act))return 5;
 }
 return {cnt,low,up,act,phi,K,m,n,flag};
}

const quart9=seq(512).filter(i=>pc[i]==4),subsets=seq(512,i=>{let a=[];for(let y=i;y;y=(y-1)&i)a.push(y);return a;}),qSub=seq(512,i=>subsets[i].filter(y=>y!=i)),qFac=seq(512,i=>subsets[i].filter(y=>pc[y]==3)),qPairs=seq(512,i=>subsets[i].filter(y=>pc[y]==2)),qVerts=seq(512,i=>subsets[i].filter(y=>pc[y]==1)),coFac=seq(512,i=>quart9.filter(y=>(y&i)==i));
function residualSolve(res,H,counts,cap=1e6,verifyFull){
 let {cnt,low,up,act,K,m,n}=res,path=[],set=new Uint8Array(512),odd=new Int16Array(512),goal=0,tick=0,pass=[],cut=false;
 let hmin=new Int8Array(512),hmax=new Int8Array(512),hstar=new Int8Array(512);
 function verify(){
  counts[3]++;verifyFull(path);
  let y=new Int16Array(512);y[0]=1;
  for(let x=1;x<512;x++)if(pc[x]==1)y[x]=-1;
  for(let x of pair9)y[x]=+(cnt[x]>=4);
  for(let x of triple9)y[x]=-cnt[x]/2;
  for(let x of path)y[x]=1;
  for(let t=1;t<512;t*=2)for(let i=0;i<512;i+=t+t)for(let j=i;j<i+t;j++)y[j+t]+=y[j];
  for(let x=0;x<512;x++)if(y[x]<low[x]||y[x]>up[x])return;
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
  for(let v=1;v<512;v*=2){hmin[v]=H[hi(v)];hmax[v]=H[hi(v)];}
  for(let x of pair9){
    let w=cnt[x],floor=w+(odd[x]>>1);
    let off=low[x]==-1&&floor<=+(x==3)&&w+depth>=0;
    let on=up[x]==0&&floor<=5&&w+depth>=4;
    if(!off&&!on)return false;
    if(!off)need++;else if(on)flex++;
    hmin[x]=off?Math.max(0,floor):Math.max(4,floor);hmax[x]=on?5:+(x==3);
    total+=hmin[x]-w;
    let a=x&-x,b=x^a;
    if(!off){hmin[a]++;hmin[b]++;}if(on){hmax[a]++;hmax[b]++;}
  }
  if(total>limit||need>goal||need+flex<goal)return false;
  total=0;
  for(let v=1;v<512;v*=2){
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
    for(let t of triple9)if(cnt[t]==1){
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
      let d=cnt[t]? -1:1;o+=d;
      for(let x of qSub[t])odd[x]+=d;
    }
    for(let x of qSub[q])cnt[x]++;
    rec(depth-1,o);
    for(let x of qSub[q])cnt[x]--;
    for(let t of qFac[q]){let d=cnt[t]?1:-1;for(let x of qSub[t])odd[x]+=d;}
    path.pop();set[q]=0;
    if(cut)return;
    if(!open)set[q]=2;
   }
   if(!open)for(let q of list)set[q]=0;
 }
 let open=0;for(let t of triple9)if(cnt[t]==1){open++;for(let x of qSub[t])odd[x]++;}
 for(let k=1;k<=2;k++){
   let z=36+k+m+n-K;goal=act+k-1;
   if(z>=0)rec(z,open);
   if(cut)break;
 }
 return {pass,tick,cut};
}
function solve(C,m,pack,C2,n,pack2,max=Infinity,cap=1e6){
 let terminalRecords=[],hist=Array(8).fill(0),byKnown={},counts=[0,0,0,0,0],exceptions=[],mx=0;
 let r=paired(C,m,pack,C2,n,pack2,max,(A,B,m,n,flag,K,map,act,g)=>{
  let q=residualFilter(A,B,m,n,flag,K,map,act,g);if(typeof q=='number')hist[q]++;else{
    hist[0]++;byKnown[K]=(byKnown[K]||0)+1;
    let s=residualSolve(q,seq(9,i=>A.act[i]+B.act[map[i]]),counts,cap,path=>terminalRecords.push(terminal(A,B,map,g,m,n,path)));
    if(s.cut||s.pass.length)exceptions.push([hist[0],K,s.tick,s.cut,s.pass.length]);
    mx=Math.max(mx,s.tick);
  }
 });
 return {r,hist,byKnown,counts,exceptions,mx,terminalRecords};
}

function terminal(A,B,map,g,m,n,path){
 // Y occupies bits 0,...,8. The two exclusive pairs are bits 9,10 and 11,12.
 let q=new Int16Array(8192),crossing=[new Set(),new Set()];
 function lift(t,right){
  let z=right?actions[g].p:[0,1,2,3,4,5];
  let tab=seq(13),inv=seq(9);if(right)for(let i=0;i<9;i++)inv[map[i]]=i;
  for(let i=0;i<9;i++){
   let a=t.ply[i];tab[a<2?a:a+2]=inv[i];
  }
  tab[2]=7+z[2];tab[3]=7+z[3];tab[t.e+2]=7+z[4];tab[t.f+2]=7+z[5];
  if(new Set(tab).size!=13)throw Error('lift');
  for(let f of positiveFaces(t.u,t.v,t.O.reduce((a,x,i)=>(a[x]=i,a),[]))){
   let mask=0;for(let b=f;b;b&=b-1)mask|=1<<tab[hi(b&-b)];
   q[mask]=1;
   if((mask&1536)&&(mask&6144))crossing[+right].add(mask);
  }
 }
 lift(A,false);lift(B,true);
 if(crossing[0].size!=crossing[1].size||[...crossing[0]].some(x=>!crossing[1].has(x)))throw Error('cross');
 for(let f of path){if(q[f])throw Error('duplicate');q[f]=1;}
 q[1539]=-m;q[6147]=-n;
 let inc=new Int16Array(8192),d=[],terms=[];
 for(let f=1;f<8192;f++)if(q[f]){
   if(pc[f]!=4)throw Error('weight');
   if(q[f]>0)terms.push(f);
   for(let x=f;x;x=(x-1)&f)inc[x]+=q[f];
 }
 let k=terms.length-36-m-n;if(k!=1&&k!=2)throw Error('k');
 for(let p=1;p<8192;p++)if(pc[p]==2){
   if(![0,1,4,5].includes(inc[p]))throw Error('pair');
   if(inc[p]&1)d.push(p);
 }
 if(d.length!=20+2*k)throw Error('d');
 let witness=-1,value=0;
 for(let x=0;x<8192;x++){
  let s=k;
  for(let p of d)s-=1-2*(pc[p&x]&1);
  for(let t of terms)s+=1-2*(pc[t&x]&1);
  s-=m*(1-2*(pc[1539&x]&1))+n*(1-2*(pc[6147&x]&1));
  if(s!=0&&s!=16&&s!=-16){witness=x;value=s;break;}
 }
 if(witness<0)throw Error('unresolved derivative');
 return {k,witness,value,terms};
}

function prepare(m){
 let C=oneWing(m),W=collect(C,m,{limit:Infinity});
 if(W.search.cut)throw Error('pair cap');
 let stats={wingLeaves:C.length,wingClasses:orientedCatalog(C,m).length,compared:W.search.tot,aligned:W.search.matched,required:W.counts.slice(0,3),packed:W.packed.length/12};
 return {C,m,pack:W.packed,stats};
}
function run(m=1,n=1){
 let surfaces=checkSurfaces(),A=prepare(m),B=m==n?A:prepare(n);
 let R=solve(A.C,m,A.pack,B.C,n,B.pack,Infinity,Infinity);
 if(R.exceptions.length)throw Error('residual cases');
 delete R.r.index;delete R.r.elapsed;
 return {m,n,surfaces,left:A.stats,right:B.stats,...R};
}
if(typeof module!=='undefined'&&module.exports)module.exports=run;
run;