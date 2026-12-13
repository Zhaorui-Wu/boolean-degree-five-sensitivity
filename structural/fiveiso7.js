"use strict";
// Exactly four negatives in a coordinate derivative; Q isolated.
// Remaining R,S,U arbitrary.
// Arithmetic: bit masks for sets, 36-bit exact integer sums for edge sets.
// Run: node fouriso.js
function pair1(t,deg,mV,cap=2e8) {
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
function coreclasses(pcat,t) {
 let perm=A=>A.length?A.flatMap(x=>perm(A.filter(y=>y!=x)).map(b=>[x,...b])):[[]];
 const pop=x=>{let n=0;while(x){x&=x-1;++n;}return n};
 const bit=x=>31-Math.clz32(x);
 function sig(f,core){
 let [i,j,k]=core, adj=Array(12).fill(0),nodes=0,es=[];for(let x of f)if(x>>i&1){
   let y=x^(1<<i),z=y&-y;adj[bit(z)]|=y^z;adj[bit(y^z)]|=z;nodes|=y;es.push(y);}
 // ordinary nodes have degree 2. Classify by cycles and core-core paths.
 let out=[],marked=(1<<j)|(1<<k),rest=nodes&~marked;
 for(let a of [j,k]){
 while(adj[a]){let sta=adj[a]&-adj[a];let v=a,b=bit(sta),n=0;
 while(true){adj[v]^=1<<b;adj[b]^=1<<v;++n;if(b===j||b===k){out.push((a===j?'a':'b')+(b===j?'a':'b')+n);break;}
 rest&=~(1<<b);v=b;if(!adj[b])throw Error('bad degree');b=bit(adj[b]);}
 }}
 while(rest){let z=rest&-rest,C=0;while(z){C|=z;let a=z&-z;z=(z^a)|(adj[bit(a)]&~C);}rest&=~C;out.push('c'+pop(C));}
 return out.sort().join('');
 }
 let out=[];
 for(let P of pcat)if(P.t===t)for(let [r,faces] of P.reps.entries()){
   let S={faces,deg:P.d,V:P.V,id:out.length};S.signature=perm([0,1,2]).map(p=>sig(faces,p));out.push(S)
 }
 return out
};
function hist(cc) {
 const pop=x=>{let n=0;while(x){x&=x-1;++n}return n};
 const perm=a=>a.length?a.flatMap(i=>perm(a.filter(j=>j!==i)).map(b=>[i,...b])):[[]];
 let data={},P=perm([0,1,2]), classes=new Map();
 for(let c of cc)for(let [idx,p] of P.entries()){
 let z=p.reduce((n,j,i)=>n|((c.deg[j]===3||c.deg[j]===4||c.deg[j]===5)<<i),0);
 let b=p.reduce((n,j,i)=>n|((c.deg[j]%2)<<i),0);
 let r=p.map(j=>c.faces.filter(f=>(f&(7^(1<<j)))===(7^(1<<j))).length>>1);
 let val=(e,x)=>+c.faces.some(f=>(f&(e|x))===(e|x));
 let row=x=>+(x<(1<<c.V))|p.reduce((n,j,i)=>n|(val(1<<j,x)<<i+1)|(val(7^(1<<j),x)<<i+4),0);
 let ext=Array.from({length:9},(_,l)=>row(1<<(l+3))).sort((a,b)=>a-b);
 let key=z+'_'+r.join('');let sig=p.map((j,i)=>c.signature[P.findIndex(a=>a.join('')===[j,...p.filter(k=>k!==j)].join(''))]);
 let M={z,b,r,key,sig,ext,id:c.id,p};
 let rep=JSON.stringify([key,sig,ext]);if(!classes.has(rep)){classes.set(rep,M);(data[key]??=[]).push(M);M.raw=[];} classes.get(rep).raw.push([c.id,p]);
 }return data;
};
function setup(m){
 let pcat=[],vals=m===3?[4,5,8,9]:[3,6,7];
 for(let a of vals)for(let b of vals)for(let c of vals)if(a<=b&&b<=c)
 for(let V=6;V<=12;V++){let d=[a,b,c],r=pair1(m,d,V);if(r.n)pcat.push({t:m,d,V,...r});}
 let C=coreclasses(pcat,m),D=hist(C);
 return {C,D};
}
const pop=x=>{let n=0;while(x){x&=x-1;++n;}return n;};
const rng=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const bit=(x,j)=>(x>>j)&1;
const perm=a=>a.length?a.flatMap(i=>perm(a.filter(j=>j!==i)).map(b=>[i,...b])):[[]];
const V=rng(4),Q=15,all=rng(16),P=all.filter(x=>pop(x)===2),T=V.map(i=>Q^(1<<i));
const within=(p,s)=>!(p&~s);
const maps=perm(V).map(p=>{
 let tr=x=>p.reduce((s,j,i)=>s|bit(x,i)<<j,0);
 let f=P.map(t=>P.indexOf(tr(t)));
 return {p,tr,f,mov:rng(64,n=>f.reduce((s,j,i)=>s|bit(n,i)<<j,0))};
});
const pairidx=(i,j)=>P.indexOf((1<<i)|(1<<j));
const row=V.map(i=>{
 let v=V.filter(j=>i!==j),e=v.map(j=>pairidx(i,j));
 return {i,v,e,code:({a,w,s})=>v.reduce((t,j,k)=>t|bit(w,e[k])<<(k+1)|bit(s,j)<<(k+4),bit(a,i))};
});
const pm=all.map(u=>P.reduce((s,p,i)=>s|(within(p,u)<<i),0));
const tm=all.map(u=>T.reduce((s,p,i)=>s|(within(p,u)<<i),0));
// Canonical marked-4 restriction and the nine one-label columns.
function roots(m,D){
 let out=[];
 for(let z=0;z<64;z++){
  if(maps.some(p=>p.mov[z]<z))continue;
  const group=maps.filter(p=>p.mov[z]===z);
  for(let mask=0;mask<625;mask++){
   let r=V.map(i=>Math.floor(mask/5**i)%5);
   if(group.some(p=>V.reduce((s,i)=>s+r[i]*5**p.p[i],0)<mask))continue;
   let F=all.map(u=>1-pop(u)+pop(pm[u]&~z)-V.reduce((s,i)=>s+(r[i]-(m===3?2:1))*bit(tm[u],i),0)-(u===Q?m:0));
   if(F.some(t=>Math.abs(t)>1))continue;
   let H=row.map(({v,e})=>D[e.reduce((s,g,i)=>s|bit(z,g)<<i,0)+'_'+v.map(j=>r[j]).join('')]||[]);
   if(H.some(h=>!h.length))continue;
   out.push({m,z,r,F,H});
  }
 }
 return out;
}
function cols4(q){
 let out=[],{r,z,F,m}=q;
 for(let a=0;a<16;a++)for(let w=0;w<64;w++){
   if(P.some((p,k)=>bit(w,k)&&!within(p,a)))continue;
   for(let s=0;s<16;s++){
     if(V.some(i=>bit(s,i)&&((pm[T[i]]&~w)||r[i]*2<=(m&1))))continue;
     if(all.some(u=>Math.abs(F[u]-1+pop(a&u)-pop(w&pm[u])+pop(s&tm[u]))>1))continue;
     out.push({a,w,s,codes:row.map(t=>t.code({a,w,s}))});
   }
 }
 return out;
}
function trim(q){
 let A=cols4(q),H=q.H.slice(),n=-1;
 while(true){
  let nn=A.length+H.reduce((s,x)=>s+x.length,0);if(nn===n)break;n=nn;
  let sig=P.map(()=>null);
  for(let {i,e} of row)e.forEach((g,j)=>{
    let h=new Set(H[i].map(x=>x.sig[j]));sig[g]=sig[g]?new Set([...sig[g]].filter(t=>h.has(t))):h;
  });
  for(let {i,e} of row){
   let have=new Set(A.map(t=>t.codes[i]));
   H[i]=H[i].filter(x=>e.every((g,j)=>sig[g].has(x.sig[j]))&&x.ext.every(k=>have.has(k)));
   if(!H[i].length)return null;
   let can=new Set(H[i].flatMap(x=>x.ext));
   A=A.filter(t=>can.has(t.codes[i]));
  }
 }
 return {A,H};
}
// Select one histogram per marked vertex, then solve their shared multiset.
function tuples(q,R,cb){
 let n=0,H=R.H,sel=[],signature=[],dcount=[];
 let order=V.slice().sort((i,j)=>H[i].length-H[j].length);
 function go(k){
   if(k===4){n++;if(cb)cb(sel);return;}
   let i=order[k],e=row[i].e;
   for(let x of H[i]){
    if(e.some((g,j)=>signature[g]!==undefined&&signature[g]!==x.sig[j]))continue;
    let added=[];e.forEach((g,j)=>{if(signature[g]===undefined){signature[g]=x.sig[j];added.push(g)}});
    sel[i]=x;go(k+1);for(let g of added)signature[g]=undefined;
   }
 }
 go(0);return n;
}
function joinStars(q,R,cb){
 let A=R.A,H=R.H,n=0,count=0,valid=0;let solution=[],keys=new Map(),nums=new Map();
 const lists=V.map(i=>rng(128,k=>A.map((a,j)=>a.codes[i]===k?j:-1).filter(j=>j!==-1)));
 function visit(h){
   const left=V.map(i=>{let t=new Int8Array(128);for(let k of h[i].ext)t[k]++;return t;});
   let any=false;
   let blocked=new Uint8Array(A.length);
   function go(d){
    n++;
    if(d===9){if(cb)cb(h,solution.map(j=>A[j]));any=true;count++;return;}
    let best=null,cap=Infinity;
    for(let i=0;i<4;i++){
     let prev=-1;
     for(let k of h[i].ext)if(k!==prev&&left[i][k]){
      prev=k;
      let L=[];
      for(let j of lists[i][k])if(!blocked[j]){
       let c=A[j].codes;
       if(left[0][c[0]]&&left[1][c[1]]&&left[2][c[2]]&&left[3][c[3]])L.push(j);
      }
      if(!L.length)return;
      if(L.length<cap){best=L;cap=L.length;}
     }
    }
    if(best===null)throw Error('incomplete');
    for(let j of best){
     let c=A[j].codes;
     for(let i=0;i<4;i++)left[i][c[i]]--;
     solution.push(j);go(d+1);solution.pop();
     for(let i=0;i<4;i++)left[i][c[i]]++;
     blocked[j]=1;
    }
    for(let j of best)blocked[j]=0;
   }
   go(0);if(any)valid++;
 }
 let ts=tuples(q,R,visit);
 return {tuples:ts,valid,n,count};
}
const W=rng(512),EP=W.filter(x=>pop(x)===2),ET=W.filter(x=>pop(x)===3),EW=W.filter(x=>pop(x)===4),EID=Object.fromEntries(EP.map((x,i)=>[x,2**i]));
// Restore the complete links in every histogram, including ties of row code.
function canonH(h,C){
 const graphs=new Map();
 for(let [id,p] of h.raw){
  let {faces,V:n}=C[id],ext=rng(n-3,y=>p.reduce((s,j,i)=>{
    const v=8<<y,test=u=>+faces.some(f=>within(v|u,f));
    return s|test(1<<j)<<(i+1)|test(7^(1<<j))<<(i+4);
  },1));
  let map=rng(12);for(let i=0;i<3;i++)map[p[i]]=i+9;
  function go(j,used){
   if(j===ext.length){
    let list=[];
    for(let f of faces)if(pop(f>>3)>=2){let v=0;for(let g=f;g;g&=g-1)v|=1<<map[31-Math.clz32(g&-g)];list.push(v);}
    list.sort((x,y)=>x-y);
    graphs.set(list.join('.'),list);return;
   }
   for(let k=0;k<9;k++)if(!bit(used,k)&&h.ext[k]===ext[j]){
    map[j+3]=k;go(j+1,used|1<<k);
   }
  }
  go(0,0);
 }
 h.variants=[...graphs.values()];
}
function actual(h,i,A){
 const index=rng(9).sort((j,k)=>A[j].codes[i]-A[k].codes[i]);
 const tr=rng(512,x=>{let u=0;for(let j=x;j;j&=j-1)u|=1<<index[31-Math.clz32(j&-j)];return u});
 const g=row[i].v;
 return h.variants.map(L=>{
   let q=[0,0,0,0],t=new Set(),faces=[];
   for(let p of L){
    const E=tr[p&511],a=p>>9;
    if(a){q[g[31-Math.clz32(a)]]+=EID[E];t.add(E);}
    else {faces.push(E);for(let v=E;v;v&=v-1)t.add(E^(v&-v));}
   }
   return {q,t:[...t],faces};
 });
}
function match(q,s,R,cb){
 const [ids,indices]=s,A=indices.map(j=>R.A[j]),h=ids.map((k,i)=>R.H[i][k]);
 let G=h.map((x,i)=>actual(x,i,A));
 let prev=-1;
 while(true){
   let n=G.reduce((s,g)=>s+g.length,0);
   if(n===prev)break;
   prev=n;
   for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j){
    let H=new Set(G[i].map(g=>g.q[j]));
    G[j]=G[j].filter(g=>H.has(g.q[i]));
    if(!G[j].length)return 0;
   }
 }
 let count=0,O=V.slice().sort((i,j)=>G[i].length-G[j].length),sel=[];
 function go(k){
   if(k===4){count++;if(cb)cb(q,A,sel);return;}
   let i=O[k];
   next:for(let g of G[i]){
     for(let t=0;t<k;t++){let j=O[t];if(sel[j].q[i]!==g.q[j])continue next;}
     sel[i]=g;go(k+1);
   }
 }
 go(0);return count;
}
const ee=EP.map(p=>rng(9).filter(j=>bit(p,j)));
const pp=P.map(p=>V.filter(j=>bit(p,j)));
// Local allowable activity bits for an exterior pair.
function pairCache(q,cols){
 const n=cols.length;
 const memo=new Int8Array(n*n*1024);
 cols.forEach((u,i)=>{u.id=i;u.wt=all.map(X=>pop(u.a&X)-pop(u.w&pm[X])+pop(u.s&tm[X]));});
 return (a,c,d,w,v)=>{
   const key=((a.id*n+c.id)*16+d)*64+w;
   if(memo[key])return memo[key]-1;
   let lo=0,hi=0;
   for(let X=1;X<16;X++){
    const D=q.F[X]-1+a.wt[X]+c.wt[X]-pop(X&d)+pop(pm[X]&w);
    if(D<lo)lo=D;
    if(D>hi)hi=D;
   }
// Three further negatives may contain same pair.
   const z=(lo>=0&&hi<=2&&v<=5?1:0)|(lo>=-1&&hi<=1&&v<=9?2:0);
   memo[key]=z+1;
   return z;
 };
}
function pTest(q,A,G,cache){
 const t=new Uint8Array(512),e=new Uint8Array(512),b=new Uint8Array(512);
 let positive=0;
 for(let i of V){
   for(let p of G[i].t)t[p]|=1<<i;
   for(let p of G[i].faces){b[p]|=1<<i;positive++;}
 }
 let k=0;
 for(let y=0;y<9;y++){k+=pop(A[y].a);positive+=pop(A[y].s);}
 for(let i=0;i<6;i++){
  const [u,v]=pp[i],f=G[u].q[v];
  if(!f)continue;
  for(let j=f,l=0;j;j=Math.floor(j/2),l++)if(j%2){e[EP[l]]|=1<<i;positive++;}
 }
 let need=0,active=0,free=0;
 const g=new Int8Array(512),inc=new Int8Array(512);
 for(let i=0;i<36;i++){
   const p=EP[i],[y,z]=ee[i],d=t[p],w=e[p];
   const v=2*pop(d)-pop(w);inc[p]=v;
   let allow=cache(A[y],A[z],d,w,v);
   if(!allow)return 1;
   if(v>5||allow===1&&v>0){need|=p;if(pop(need)>9)return 2;}
   g[p]=allow;
   if(allow===2)active++;else if(allow===3)free++;
 }
 let exact=50-pop(63&~q.z)-k;
 if(active>exact+1||active+free<exact)return 3;
 return {g,t,e,b,inc,need,k,positive,active,free,exact};
}
// Intersect all sixteen translated derivative ranges on each exterior subset.
function pAll(q,A,G,t){
 const D=all.map(X=>new Int16Array(512));
 for(let X=1;X<16;X++){
   const row=D[X];
   row[0]=q.F[X]-1;
   for(let j=0;j<9;j++){let {a,w,s}=A[j];row[1<<j]=pop(a&X)-pop(w&pm[X])+pop(s&tm[X]);}
   for(let p of EP)row[p]=-pop(X&t.t[p])+pop(pm[X]&t.e[p]);
   for(let p of ET)row[p]=pop(X&t.b[p]);
   for(let s=1;s<512;s*=2)for(let j=0;j<512;j+=s+s)for(let y=0;y<s;y++)row[j+s+y]+=row[j+y];
 }
 const low=new Int16Array(512),high=new Int16Array(512),L=[0,0,0];
 for(let u of W){
  let min=0,max=0;for(let X=1;X<16;X++){
   let w=D[X][u];if(w<min)min=w;if(w>max)max=w;
  }
  if(max-min>2)return null;
  low[u]=-1-min;high[u]=1-max;
  L[2-(max-min)]++;
 }
 return {low,high,L};
}
function canonM(q,R,M){
 const actions=maps.filter(p=>p.mov[q.z]===q.z&&V.every(i=>q.r[p.p[i]]===q.r[i]));
 const code=t=>((t.a*64+t.w)*16+t.s);
 const trans=actions.map(p=>R.A.map(({a,w,s})=>code({a:p.tr(a),w:p.mov[w],s:p.tr(s)})));
 const key=(S,T)=>String.fromCharCode(...S.map(k=>T[k]).sort((a,b)=>a-b));
 let out=[],n=0;
 for(let [k,s] of M.entries()){
   const A=s[1],K=key(A,trans[0]);if(trans.some(t=>key(A,t)<K))continue;
   out.push(k);n++;
 }
 return out;
}

function enumerate(m,cb){
 const {C,D}=setup(m),H=Object.values(D).flat();
 for(let h of H){
  if(h.r.some(x=>x<0||x>4))throw Error("unexpected range");
  canonH(h,C);
 }
 let stats={
   m,linkLeaves:C.length,histogramClasses:H.length,
   labeledLinks:H.reduce((s,h)=>s+h.variants.length,0),
   initialStates:0,trimmedStates:0,shapes:[],survivors:0
 };
 const seen=new Set();
 for(let q of roots(m,D)){
  stats.initialStates++;
  const r=trim(q);if(!r)continue;
  if(seen.has(q.z))throw Error("key collision");
  seen.add(q.z);
  stats.trimmedStates++;
  const M=[];
  const tuples=joinStars(q,r,(h,A)=>M.push([h.map((x,i)=>r.H[i].indexOf(x)),A.map(x=>r.A.indexOf(x))]));
  const ids=canonM(q,r,M), cache=pairCache(q,r.A);
  let report={z:q.z,r:q.r,columns:r.A.length,tuples,afterSym:ids.length,matched:0,passedPairs:0,survivors:0};
  for(let k of ids){
   match(q,M[k],r,(q,A,G)=>{
     report.matched++;
     let d=pTest(q,A,G,cache);if(typeof d==='number')return;
     report.passedPairs++;
     if(!tied(A,d))return;
     let p=pAll(q,A,G,d);if(!p)return;
     report.survivors++;
     if(cb)cb({q,A,d,p,m,z:q.z,cols:r.A});
   });
  }
  stats.shapes.push(report);
 }
 stats.survivors=stats.shapes.reduce((s,r)=>s+r.survivors,0);
 return {stats};
}
// Restore only a sorted order of the exterior labels within equal columns.
function tied(A,t){
 const last=[];
 for(let y=0;y<9;y++){
  const j=A[y].id;
  if(last[j]===undefined&&!A.slice(y+1).some(a=>a.id===j))continue;
  let bits=[];
  for(let x=0;x<9;x++)if(y!==x){
    const p=(1<<x)|(1<<y);bits.push(A[x].id*1024+t.t[p]*64+t.e[p]);
  }
  const code=String.fromCharCode(...bits.sort((x,y)=>x-y));
  if(last[j]!==undefined&&code<last[j])return false;
  last[j]=code;
 }
 return true;
}

const pOf=T=>EP.filter(e=>within(e,T));
function cases(){
 let roots=[],{stats}=enumerate(1,({A,d,p,q})=>{
 let c=new Int8Array(512),a=new Int8Array(512);
 for(let j=0;j<9;j++){
  const u=1<<j;
  a[u]=pop(A[j].a);
  c[u]=pop(A[j].s);
 }
 for(let e of EP){c[e]=d.inc[e];for(let x=e;x;x&=x-1)c[x&-x]+=pop(d.e[e]);}
 for(let t of ET){c[t]=pop(d.b[t]);for(let x=t;x;x&=x-1)c[x&-x]+=c[t];}
 roots.push({faces:positives(A,d),K:d.t.map(pop),c:[...c],a:[...a],known:d.positive,base:d.exact,lo:[...p.low],hi:[...p.high],need:d.need});
 });return {roots,stats};}

const wt=Array.from({length:1024},(_,i)=>pop(i));
function ofn(w,n){
 const l=[];
 for(let x=w;x;x=(x-1)&w)if(wt[x]===n)l.push(x);
 return l.reverse();
}
function table(w){
 const E=ofn(w,2),U=ofn(w,1),T=ofn(w,3),J=ofn(w,4);
 const ev=U.map(u=>E.filter(e=>u&e));
 const ep=E.map(e=>U.filter(u=>!(u&e)));
 const tp=T.map(t=>ofn(t,2));
 const tc=E.map(e=>T.filter(t=>!(e&~t)));
 const j2=J.map(j=>ofn(j,2)),j3=J.map(j=>ofn(j,3));
 const f=Array.from({length:1024},()=>[]);for(let j of J)for(let t=j;t;t=(t-1)&j)f[t].push(j);
 return {w,E,U,T,J,ev,ep,tp,tc,j2,j3,f};
}
const gs=[table(511),table(1023)];
function patterns(){
 const {w,J}=gs[0],adj=(x,y)=>wt[x&y]===3;
 let out=[];
 for(let v of ofn(w,7)){
  let Q=J.map((x,k)=>k).filter(k=>!(J[k]&~v));
  for(let a=0;a<Q.length;a++)for(let b=0;b<a;b++)for(let c=0;c<b;c++)for(let d=0;d<c;d++){
    let A=Q[a],B=Q[b],C=Q[c],D=Q[d],s=J[A],t=J[B],u=J[C],r=J[D];
    if((s|t|u|r)!==v)continue;
    let st=adj(s,t),su=adj(s,u),sr=adj(s,r),tu=adj(t,u),tr=adj(t,r),ur=adj(u,r);
    if(st+su+sr+tu+tr+ur<3||!st&&!su&&!sr||!st&&!tu&&!tr||!su&&!tu&&!ur||!sr&&!tr&&!ur)continue;
    out.push(D,C,B,A);
  }
 }
 return Uint8Array.from(out);
}
const catalog=patterns();
function margins(i,{c,a,known,base,lo,hi,need},summary={}){
 const {w,E,U,T,J,ep,ev,tp}=gs[i],K=47-known;
 let odd=0;
 let req=need|i*512;
 for(let t of T){odd+=c[t]&1;if(c[t]>2)req|=t;}
 if(K<4||odd>4*K||base>E.length||base< -1)return 1;
 let d=new Uint16Array(w+1),r=new Int8Array(w+1),s=new Int8Array(w+1),A=new Int8Array(w+1),n=new Int8Array(w+1),N=new Int8Array(w+1);
 let nm=0,nM=0,am=0,aM=0,rm=0,rM=0,inc=[];
 for(let j=0;j<E.length;j++){
  const e=E[j],h=c[e];
  let P=0,heavy=false;
  for(let u of ep[j]){let k=c[e|u];if(k&1)P|=u;if(k>2)heavy=true;}
  d[e]=P;
  let o=wt[P]/2;
  if(!Number.isInteger(o))throw Error('odd parity');
  let g0=20,g1=20,H=-1,m=5,M=-1,Mx=-1;
  for(let x=0;x<=4;x++)for(let v=0;v<2;v++)if(lo[e]<=v-1&&hi[e]>=v-1)for(let b=0;b<=1;b++){
   let u=v*4+b+2*x,t=u-h;
   if(u===1||u===2||t<x||t<o||t>K||(!o&&(t===1||t===2)))continue;
   if(!x&&(h&&!o&&t||heavy))continue;
   if(v)g1=Math.min(g1,t);else g0=Math.min(g0,t);
   H=Math.max(H,t);m=Math.min(m,x);M=Math.max(M,x);
  }
  if(H<0)return 2;
  if(m)req|=e;
  n[e]=m;N[e]=M;
  nm+=m;nM+=M;
  A[e]=(g0<20?1:0)|(g1<20?2:0);
  if(g0===20)am++;if(g1<20){aM++;if(g0<20)inc.push(Math.max(0,g1-g0));}
  r[e]=Math.min(g0,g1);s[e]=H;
  rm+=r[e];rM+=H;
 }
 if(nm>24||nM<24||am>base+1||aM<base)return 3;
 inc.sort((x,y)=>x-y);
 for(let j=0;j<base-am;j++)rm+=inc[j];
 if(rm>6*K||rM<6*(K-1))return 4;
 let tx=0,tz=0,sx=0,sz=0,slots=0;
 for(let j=0;j<U.length;j++){
  let v=U[j],l=a[v],h=a[v],z=0,t=0,wc=0,wd=0;
  for(let e of ev[j]){l+=A[e]===2;h+=A[e]>=2;z+=r[e];t+=s[e];wc+=n[e];wd+=N[e];}
  l=Math.max(l,6);if(l>h)return 5;
  let m=5,M=-1,rz=20,rZ=-1;
  for(let k=Math.max(+!!(req&v),Math.ceil(wc/3));k<=Math.min(4,Math.floor(wd/3));k++){
   for(let L=l;L<=h;L++){
    const q=2*L-4-c[v]+2*k;if(q<k||q>K||3*q<z||3*q>t)continue;
    m=Math.min(m,k);M=Math.max(M,k);rz=Math.min(rz,q);rZ=Math.max(rZ,q);
   }
  }
  if(M<0)return 5;
  if(m)req|=v;if(!M)slots|=v;
  n[v]=m;N[v]=M;tx+=m;tz+=M;sx+=rz;sz+=rZ;
 }
 if(tx>16||tz<16||sx>4*K||sz<4*(K-1))return 6;
 return {req,slots,n,N,A,d};
}

function envelope({C,E,T,U,J,ev,tp,tc,w,s,neg,k,l,r,low,high},cb){
 const {lo,hi,base,K}=s;
 let changes=1;
 while(changes){
  changes=0;
  let at=0,au=0;
  for(let e of E){at+=low[e];au+=high[e];}
  if(at>base+1||au<base)return;
  if(at===base+1||au===base)for(let e of E)if(low[e]<high[e]){changes++;low[e]=high[e]=+(au===base);}
  for(let j=0;j<T.length;j++){
    const t=T[j];let L=0,H=0;
    for(let e of tp[j]){L+=low[e];H+=high[e];}
    let mn=Math.max(low[t],L-2-hi[t]),mx=Math.min(high[t],H-2-lo[t]);
    for(let e of tp[j])if(!neg[e])mx=Math.min(mx,high[e]);
    if(mn>mx)return;
    if(mn!==low[t]||mx!==high[t]){low[t]=mn;high[t]=mx;changes++;}
    for(let e of tp[j])if(low[e]<high[e]){
      let u=2+lo[t]+mn-H+high[e],v=2+hi[t]+mx-L+low[e];
      if(!neg[e])u=Math.max(u,mn);
      if(u>1||v<0||u>v)return;
      if(u>0){low[e]=1;changes++;}
      if(v<1){high[e]=0;changes++;}
    }
  }
  for(let j=0;j<E.length;j++){
    let e=E[j],L=K[e],H=L;
    for(let t of tc[j]){L+=low[t];H+=high[t];}
    if(L>4*high[e]+1||H<4*low[e])return;
    if(L>1&&low[e]===0){low[e]=1;changes++;}
    if(H<4&&high[e]===1){high[e]=0;changes++;}
    if(low[e]>high[e])return;
    for(let t of tc[j]){
      let a=4*low[e]-H+high[t],b=4*high[e]+1-L+low[t];
      if(a>high[t]||b<low[t]||a>b)return;
      if(a>low[t]){low[t]=a;changes++;}
      if(b<high[t]){high[t]=b;changes++;}
    }
  }
 }
 C[5]++;
 if(cb)cb({C,E,T,U,J,ev,tp,tc,w,s,neg,k,l,r,low,high});
}

function project(i,s,m,stat,cb){
 const {w,E,T,U,J,ev,ep,tp,tc,j2,j3}=gs[i],{lo,hi,known,c,a,base}=s;
 const K=47-known;
 // For each pair, precompute admissible activity bits and minimal unsigned residual size, indexed by prescribed negative-mask parity.
 const tab=new Uint8Array((w+1)<<13),bad=new Int8Array(w+1),dirty=[];
 for(let j=0;j<E.length;j++){
   const e=E[j],h=c[e],f=m.d[e];
   let B=0;for(let u of ep[j])if(c[e|u]>2)B=1;
   const test=(x,n,blocked)=>{
    const o=wt[x^f]/2;let best=20,M=0;
    for(let v=0;v<2;v++)if(lo[e]<=v-1&&hi[e]>=v-1)for(let b=0;b<=1;b++){
     let sum=4*v+b+2*n,rem=sum-h-n;
     if(sum===1||sum===2||rem<o||rem+n>K||(!o&&(rem===1||rem===2))||blocked&&rem===1)continue;
     if(!n&&(B||h&&!o&&rem))continue;
     M|=1<<v;best=Math.min(best,rem+n);
    }
    return M?(M|(best<<2)):0;
   };
   for(let x=w^e;;x=(x-1)&(w^e)){
    let j0=wt[x];
    if(j0%2===0)for(let n=j0/2;n<=4;n++){
      tab[(e<<13)+(n<<10)+x]=test(x,n,n===1&&x===(x^f));
    }
    if(!x)break;
   }
   if(!tab[e<<13]){bad[e]=1;dirty.push(e);}
 }
 dirty.sort((e,f)=>m.n[f]-m.n[e]);
 const neg=new Uint8Array(w+1),pairParity=new Uint16Array(w+1);
 const al=new Uint8Array(w+1),rh=new Int8Array(w+1);
 const active=new Int8Array(w+1),rval=new Int8Array(w+1);
 const tplow=new Int8Array(w+1),tphigh=new Int8Array(w+1);
 const mark=(j,z)=>{
   const x=J[j];for(let v=x;v;v=(v-1)&x)neg[v]+=z;
   for(let e of j2[j])pairParity[e]^=x^e;
 };
 function go(k,l,r,y,ord){
   const C=stat[ord];C[0]++;
   const g=J[k]|J[l]|J[r]|J[y];
   if(m.req&~g||m.slots&g)return;
   for(let e of dirty)if(!neg[e])return;
   C[1]++;
   for(let v of U)if(neg[v]<m.n[v]||neg[v]>m.N[v])return;
   for(let v of U)if(neg[v]===1){let b=(J[k]&v)?J[k]:(J[l]&v)?J[l]:(J[r]&v)?J[r]:J[y];if(!s.prof[v][b])return;}
   let lower=0,upper=0,budget=0;
   for(let e of E){
     let h=tab[(e<<13)+(neg[e]<<10)+pairParity[e]];
     if(!h)return;
     let t=h&3;
     lower+=+(t===2);upper+=+(t>=2);al[e]=t;
     budget+=h>>2;rh[e]=h>>2;
   }
   if(lower>base+1||upper<base||budget>6*K)return;
   C[2]++;
   let mass=0;
   for(let j=0;j<U.length;j++){
     let v=U[j],n=a[v],nmax=a[v],b=0;
     for(let e of ev[j]){n+=al[e]===2;nmax+=al[e]>=2;b+=rh[e];}
     n=Math.max(n,6);let r=2*n-4-c[v]+2*neg[v];
     if(3*r<b)r+=2*Math.ceil((b-3*r)/6);
     if(r>K||r>2*nmax-4-c[v]+2*neg[v])return;
     mass+=r;
   }
   if(mass>4*K)return;
   C[3]++;
   for(let j=0;j<T.length;j++){
     let t=T[j],l=0,h=0,b=10;for(let e of tp[j]){
       l+=al[e]===2;h+=al[e]>=2;
       if(!neg[e])b=Math.min(b,+(al[e]>=2));
     }
     let x=c[t]-neg[t],mn=Math.max(Math.ceil(x/2),l-2-hi[t]),mx=Math.min(Math.floor((x+U.length-3-neg[t])/2),h-2-lo[t],b);
     if(mn>mx)return;
     tplow[t]=mn;tphigh[t]=mx;
   }
   C[4]++;
   for(let e of E){tplow[e]=+(al[e]===2);tphigh[e]=+(al[e]>=2);}
   if(cb)cb({C,E,T,U,J,ev,tp,tc,w,s,neg,k,l,r,low:tplow,high:tphigh});
 }

 const bl=J.map((j,i)=>j2[i].reduce((r,e)=>r|(E.indexOf(e)<26?1<<E.indexOf(e):0),0));
 const bh=J.map((j,i)=>j2[i].reduce((r,e)=>r|(E.indexOf(e)>=26?1<<(E.indexOf(e)-26):0),0));
 let rl=dirty.reduce((r,e)=>r|(E.indexOf(e)<26?1<<E.indexOf(e):0),0),rh2=dirty.reduce((r,e)=>r|(E.indexOf(e)>=26?1<<(E.indexOf(e)-26):0),0);
 for(let at=0;at<catalog.length;at+=4){
   let k=catalog[at],l=catalog[at+1],r=catalog[at+2],y=catalog[at+3],g=J[k]|J[l]|J[r]|J[y];
   if((rl&~(bl[k]|bl[l]|bl[r]|bl[y]))||(rh2&~(bh[k]|bh[l]|bh[r]|bh[y]))||m.slots&g||m.req&~g)continue;
   mark(k,1);mark(l,1);mark(r,1);mark(y,1);
   go(k,l,r,y,7);
   mark(k,-1);mark(l,-1);mark(r,-1);mark(y,-1);
 }
}

function run(lo=0,hi=10000,cached=cases()){
 let {roots,stats}=cached,cat=catalogA(4),Tcalls=[0,0,0];
 let hist=Array(7).fill(0),C=Array.from({length:11},()=>Array(7).fill(0));
 for(let j=lo;j<Math.min(roots.length,hi);j++){
  let S=roots[j],m=margins(0,S);
  hist[typeof m==='number'?m:0]++;
  if(typeof m==='number')continue;
  S.prof=cat.match(S.faces);for(let v=1;v<512;v<<=1)if(!S.prof[v][0])m.req|=v;
  project(0,S,m,C,w=>envelope(w,t=>tail(t,Tcalls)));
  delete S.prof;
 }
 return {stats,lo,hi:Math.min(roots.length,hi),hist,C,Tcalls};
}

function tail({C,E,T,U,J,ev,tp,tc,w,s,neg,k,l,r,low,high},count){
 const {f,j2,j3}=gs[w===511?0:1],{base,K,c,a,lo,hi,known}=s;
 const L=low.slice(),H=high.slice();
 for(let j of J){L[j]=neg[j]?-1:0;H[j]=neg[j]?-1:1;}
 let calls=0;
 function dfs(L,H){
  if(++calls>50000)throw Error('tail cap');
  count[0]++;
  let changes=1;
  function sum(X,Y,mins,maxs){
   let z=0,Z=0;
   for(let x of X){z+=L[x];Z+=H[x];}
   if(Y)for(let y of Y){z-=H[y];Z-=L[y];}
   if(z>maxs||Z<mins)return false;
   for(let x of X)if(L[x]<H[x]){
    let l=mins-Z+H[x],h=maxs-z+L[x];
    if(l>h||l>H[x]||h<L[x])return false;
    if(l>L[x]){L[x]=l;changes=1;}
    if(h<H[x]){H[x]=h;changes=1;}
   }
   if(Y)for(let y of Y)if(L[y]<H[y]){
    let l=z+H[y]-maxs,h=Z+L[y]-mins;
    if(l>h||l>H[y]||h<L[y])return false;
    if(l>L[y]){L[y]=l;changes=1;}
    if(h<H[y]){H[y]=h;changes=1;}
   }
   return true;
  }
  function rt(X,v,scale,m,M){
   let z=0,Z=0;for(let x of X){z+=L[x];Z+=H[x];}
   let l=Math.ceil((z-M)/scale),h=Math.floor((Z-m)/scale);
   if(l>h||l>H[v]||h<L[v])return false;
   if(l>L[v]){L[v]=l;changes=1;}
   if(h<H[v]){H[v]=h;changes=1;}
   for(let x of X)if(L[x]<H[x]){
    let l=m+scale*L[v]-Z+H[x],h=M+scale*H[v]-z+L[x];
    if(l>h||l>H[x]||h<L[x])return false;
    if(l>L[x]){L[x]=l;changes=1;}
    if(h<H[x]){H[x]=h;changes=1;}
   }
   return true;
  }
  while(changes){
   changes=0;
   if(!sum(E,null,base,base+1)||!sum(J,null,38-known,39-known)||!sum(J,E,38-known-base,38-known-base))return;
   for(let j=0;j<T.length;j++){
    let t=T[j];if(!rt(f[t],t,2,-c[t],-c[t]))return;
    if(!sum(tp[j],[t],2+lo[t],2+hi[t]))return;
    for(let e of tp[j])if(!neg[e]){
     if(L[t]>H[e])return;
     if(L[t]>L[e]){L[e]=L[t];changes=1;}
     if(H[e]<H[t]){H[t]=H[e];changes=1;}
    }
   }
   for(let j=0;j<E.length;j++){
    let e=E[j];if(!rt(tc[j],e,4,-K[e],1-K[e])||!rt(f[e],e,4,-c[e],1-c[e]))return;
    if(!neg[e])for(let Q of f[e]){
     if(L[Q]>H[e])return;
     if(L[Q]>L[e]){L[e]=L[Q];changes=1;}
     if(H[e]<H[Q]){H[Q]=H[e];changes=1;}
    }
   }
   for(let j=0;j<J.length;j++){
    let X=J[j],z=L[X],Z=H[X];
    for(let e of j2[j]){z+=L[e];Z+=H[e];}
    for(let t of j3[j]){z-=H[t];Z-=L[t];}
    if(z>3+hi[X]||Z<3+lo[X])return;
    if(z<=3+lo[X]||Z>=3+hi[X]){
     if(!sum(j2[j].concat(X),j3[j],3+lo[X],3+hi[X]))return;
    }
   }
  }
  let B=0,best=100;
  for(let e of E)if(H[e]>L[e]){
    let k=0;for(let q of f[e])if(L[q]<H[q])k++;
    if(k<best){B=e;best=k;}
  }
  if(!B)for(let t of T){
   let y=0,k=0;
   for(let q of f[t])if(L[q]<H[q]){k++;y=q;}
   if(k&&k<best){best=k;B=y;}
  }
  if(!B){count[2]++;throw Error('complete projection:'+JSON.stringify([k,l,r,[...L]]));}
  count[1]++;
  let h=H.slice();h[B]=0;dfs(L.slice(),h);
  L[B]=1;dfs(L,H);
 }
 dfs(L,H);
}
function triang(m){
 const I=Array.from({length:m},(_,i)=>i),r=12-m,d=r?4:5,T=[],D=new Int8Array(m),M=Array.from({length:m},()=>new Int8Array(m)),G=Array.from({length:m},()=>[]),done=[],stats=new Int32Array(m+1),cnt=new Int32Array(m+1);
 let seen=new Set(),raw=0;
 function add(i,j,k,s){
   if(s==1)T.push((1<<i)|(1<<j)|(1<<k));else T.pop();
   for(let [a,b,c] of [[i,j,k],[j,k,i],[k,i,j]]){
      D[a]+=s;M[a][b]+=s;M[a][c]+=s;if(s==1)G[a].push([b,c]);else G[a].pop()
   }
 }
 function canon(){
    let keys=[],E=Array.from({length:m*m},()=>[]);for(let a of I)for(let [b,c] of G[a]){E[a*m+b].push(c);E[a*m+c].push(b)}
    for(let a of I)for(let [b,c] of G[a])for(let s=0;s<2;s++){
      let V=[a,b,c];if(s)V=[a,c,b];let F=V.slice(),R=[F],z=0,done=new Set([(1<<a)|(1<<b)|(1<<c)]);
      while(z<R.length){let [x,y,t]=R[z++];for(let [i,j,k] of [[x,y,t],[y,t,x],[t,x,y]]){
        let p=E[i*m+j],h=p[0]==k?p[1]:p[0];
        let t=(1<<i)|(1<<j)|(1<<h);if(!V.includes(h))V.push(h);if(!done.has(t)){R.push([i,j,h]);done.add(t)}
      }}
      if(V.length!=m)throw Error('conn');
      keys.push(T.map(t=>V.reduce((p,v,j)=>p|((t>>v&1)<<j),0)).sort((a,b)=>a-b).join(','))
    }
    return keys.sort()[0]
 }
 function go(v,n,z){
    stats[v]++;if(z>r||v-z>m-r)return;
    if(v==m){if(n!=m||z!=r||T.length!=2*m-4)throw Error("leaf");raw++;let k=canon();if(!seen.has(k)){seen.add(k);done.push(T.slice().sort((a,b)=>a-b))}return}
    if(v>=n)return;
    let h=G[v],a=h[0][0],b=h[0][1],fixed=h.length,adj=Array.from({length:m},()=>[]);
    for(let [i,j] of h){adj[i].push(j);adj[j].push(i)}
    let newE=[],used=(1<<v)|(1<<a)|(1<<b),L=[a,b],known=1;
    function step(k){
       let p=L.at(-1),q=L.at(-2),A=adj[p];
       if(A.length==2&&!A.includes(q))return;
       let req=A.filter(j=>j!=q);
       if(req.length>1)return;
       let B=req.length?req:I.slice(0,Math.min(m,k+1));
       for(let j of B){
          let close=j==a,old=adj[p].includes(j);
          if(close?(L.length<4||L.length>5):((used>>j&1)||L.length>=5))continue;
          if(!old&&(j<v||p<v||M[p][j]>=2||D[p]>=5||D[j]>=5))continue;
          if(old)known++;else newE.push([p,j]);
          if(close){
            if(known==fixed){
               for(let [i,j]of newE)add(v,i,j,1);
               if(D[v]==L.length&&D.every(t=>t<=5)&&M.every(A=>A.every(x=>x<=2)))go(v+1,k,z+(L.length==4));
               for(let h=newE.length-1;h>=0;h--)add(v,...newE[h],-1)
            }
          }else{L.push(j);used|=1<<j;step(Math.max(j+1,k));used^=1<<j;L.pop()}
          if(old)known--;else newE.pop()
       }
    }
    step(n)
 }
 for(let j=1;j<=d;j++)add(0,j,j%d+1,1);
 go(1,d+1,+(d==4));
 return {m,r,stats:Array.from(stats),raw,done}
}

function verifySpheres(){
  let out=[];
  function check(m,T){
    let I=Array.from({length:1<<m},(_,i)=>i),w=I.map(i=>i.toString(2).split('1').length-1);
    let Y=I.filter(i=>w[i]==1),P=I.filter(i=>w[i]==2),E=P.filter(p=>T.some(t=>(p&t)==p));
    if(T.length!=2*m-4||new Set(T).size!=T.length||T.some(t=>w[t]!=3))throw Error('faces');
    if(E.some(p=>T.filter(t=>(p&t)==p).length!=2))throw Error('edges');
    let s=Y.map(y=>4-T.filter(t=>t&y).length);
    if(s.some(a=>a!=-1&&a!=0))throw Error('degrees');
    let D=I.map(i=>1-w[i]+E.filter(p=>(p&i)==p).length-T.filter(t=>(t&i)==t).length);
    if(D.some((d,i)=>Math.abs(d)>2||D[I.length-1-i]!=-d))throw Error('range');
    let z=Array(m+1).fill(0);for(let i of I)if(D[i]==-2)z[w[i]]++;
    return {m,T,s,z}
  }
  for(let m=6;m<=12;m++){
    let R=triang(m);
    if(R.raw!=[1,2,4,2,1,0,1][m-6]||R.done.length!=+(m!=11))throw Error('counts');
    for(let T of R.done)out.push(check(m,T))
  }
  let R=[7,13,25,49,35,22,44,26,52,42];
  out.push(check(12,R.concat(R.map(t=>t<<6))));return out
}
function catalogA(r){
 const slots=(1<<r)-1,mask=4095^slots,map=new Map();
 const vals=new Int32Array(4096),D=new Int8Array(4096),idx=new Int8Array(4096);
 function keyset(faces){
  let box=0,edges=[];for(let p=1<<r;p<4096;p<<=1)vals[p]=D[p]=0;
  for(let f of faces){
   const x=f&slots,y=f&~slots;if(!x)continue;
   if(!y){box|=1<<x;continue;}
   for(let z=y;z;z&=z-1)D[z&-z]|=x;
   if(!(y&(y-1)))vals[y]|=1<<x;
   else edges.push([y&-y,y&(y-1),x]);
  }
  let z=[box];for(let u=1<<r;u<4096;u<<=1){
   vals[u]=vals[u]+(D[u]<<13);z.push(vals[u]);
  }
  let a=z.slice(1);a.sort((x,y)=>x-y);
  let ed=[];
  for(let [i,j,x]of edges){
    let u=a.indexOf(vals[i]),v=a.indexOf(vals[j]);
    ed.push(x*100+Math.max(u,v)*10+Math.min(u,v));
  }
  ed.sort((x,y)=>x-y);
  // Values may exceed 65535; use rank and activity plus the low mask words.
  for(let u=1<<r;u<4096;u<<=1)idx[u]=a.indexOf(vals[u]);
  let key=String.fromCharCode(box,...a,...a.map(v=>v>>16),...ed);
  return {idx,key};
 }
 const {C}=setup(1),free=new Set(); C.push(...verifySpheres().map(o=>({faces:o.T,ordinary:true})));
 for(let c of C){
  let pi=Array(12);
  function list(j,avail){
    if(j===r){
     let m=r;
     for(let i=0;i<12;i++)if(avail&(1<<i))pi[i]=1<<(m++);
     let q=c.faces.map(f=>{
      let u=0;for(let x=f;x;x&=x-1)u|=pi[31-Math.clz32(x&-x)];return u;
     });
     let {idx,key}=keyset(q),R=map.get(key);if(c.ordinary){free.add(key);return;}if(!R)map.set(key,R=new Set());
     R.add((1<<(3*idx[1<<r]))+(1<<(3*idx[2<<r]))+(1<<(3*idx[4<<r])));
     return;
    }
    for(let v=avail&(c.ordinary?4095:4088);v;v&=v-1){
     pi[31-Math.clz32(v&-v)]=1<<j;
     list(j+1,avail^(v&-v));
    }
  }
  list(0,4095);
 }
 function match(faces,xshift){
  let out=[],masks=new Uint8Array(512);
  for(let i=0;i<9;i++){
   let z=1<<(4+i),rows=[];
   for(let q of faces)if(q&z){let u=q^z;rows.push((u&(z-1))|((u&~(z-1))>>1));}
   let {idx,key}=keyset(rows),R=map.get(key),M=new Uint8Array(1024),n=0;
   if(R)for(let y=mask;y;y=(y-1)&mask)if(pop(y)===3){
    let k=0;for(let j=y;j;j&=j-1)k+=1<<(3*idx[j&-j]);
    if(R.has(k)){
     let w=(y&(z-1))|((y&~(z-1))<<1),slot=(w>>4)|((w&8)<<6);
     M[slot|(1<<i)]=1;++n;
    }
   }
   out[1<<i]=M;M[0]=free.has(key)?1:0;if(!n)masks[1<<i]=1;
  }
  return out;
 }
 return {match,map};
}
function positives(A,d){
 let S=[];
 for(let j=0;j<9;j++)for(let i=0;i<4;i++)if(A[j].s>>i&1)S.push((15^(1<<i))|(16<<j));
 for(let x of EP)for(let j=0;j<6;j++)if(d.e[x]>>j&1)S.push((x<<4)|P[j]);
 for(let x of ET)for(let i=0;i<4;i++)if(d.b[x]>>i&1)S.push((x<<4)|(1<<i));
 return S;
}

console.log(JSON.stringify(run()));
