"use strict";
// Exactly three negative quartics in a coordinate derivative.
// Marked Q has magnitude 2, disjoint from both unit negatives R,S.
// Arithmetic: bit masks for sets, 36-bit exact integer sums for edge sets.
// Run: node tri211.js > tri211.json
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
   // Two further negatives may both contain the pair, of combined weight at most 4.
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
   if(v>5||allow===1&&v>0){need|=p;if(pop(need)>8)return 2;}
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
const E3=ET.map(t=>({t,edges:pOf(t)}));
// m[t] is the sum of magnitudes, b[t] the count of negatives through t.
function assignments(n,l){
 let out=[];
 for(let R of EW)for(let S of EW){
  if(R===S||n===l&&R>S)continue;
  const m=new Int8Array(512),b=new Int8Array(512);
  for(let [v,t] of [[R,n],[S,l]])for(let j=v;j;j=(j-1)&v){m[j]+=t;b[j]++;}
  out.push({R,S,n,l,m,b,j:pop(R&S),span:R|S});
 }
 return out;
}
function locate(u,choices,stats,cb){
 let {d,p}=u;
 let req=[];
 for(let e of EP)if(d.inc[e]>5||d.inc[e]&&d.g[e]===1)req.push(e);
 for(let t of ET)if(pop(d.b[t])>2)req.push(t);
 const a=new Int8Array(512);
 loop:for(let v of choices){
  let {R,S,n,l,m,b,span,j}=v;
  let count=stats[j];count[0]++;
  if(!within(d.need,span)||d.positive>38+u.m+n+l)continue;
  if(req.some(t=>!m[t]))continue;
  count[1]++;
  let lower=0,upper=0;
  for(let e of EP){
   let mask=d.g[e],h=d.inc[e]-m[e];
   if(h>5)continue loop;
   if(h>1||!m[e]&&h)mask&=2;
   if(!mask)continue loop;
   a[e]=mask;lower+=+(mask===2);upper+=+(mask>=2);
  }
  if(lower>d.exact+1||upper<d.exact)continue;
  count[2]++;
  // Check the possible T range at each triple independently.
  for(let {t,edges} of E3){
   let lo=0,hi=0,free=true;
   for(let e of edges){
    lo+=+(a[e]===2);hi+=+(a[e]>=2);
    if(!m[e]&&a[e]===1)free=false;
   }
   let z=pop(d.b[t])-m[t];
   let umin=Math.max(Math.ceil(z/2),lo-2-p.high[t]),umax=Math.min(Math.floor((z+6-b[t])/2),hi-2-p.low[t]);
   if(!m[t])umax=Math.min(umax,+free);
   if(umin>umax)continue loop;
  }
  count[3]++;
  if(cb)cb(u,v,a,count);
 }
}

const pres=EP.map(e=>({e,tri:ET.filter(t=>within(e,t)),quad:EW.filter(q=>within(e,q))}));
// Propagate activity and triple intervals to a fixed point or contradiction.
function envelope(u,v,a,stats,cb){
 const {d,p}=u,{m,b}=v;
 let lo=new Int8Array(512),hi=new Int8Array(512);
 for(let e of EP){lo[e]=+(a[e]===2);hi[e]=+(a[e]>=2);}
 for(let t of ET){
   let h=pop(d.b[t])-m[t];
   lo[t]=Math.ceil(h/2);hi[t]=m[t]?Math.floor((h+6-b[t])/2):1;
 }
 let changes=1;
 while(changes){
  changes=0;
  let at=0,au=0;
  for(let e of EP){at+=lo[e];au+=hi[e];}
  if(at>d.exact+1||au<d.exact)return;
  if(at===d.exact+1||au===d.exact)for(let e of EP)if(lo[e]<hi[e]){changes++;lo[e]=hi[e]=+(au===d.exact);}
  for(let {t,edges} of E3){
   let low=0,high=0;
   for(let e of edges){low+=lo[e];high+=hi[e];}
   let l=Math.max(lo[t],low-2-p.high[t]),h=Math.min(hi[t],high-2-p.low[t]);
   for(let e of edges)if(!m[e])h=Math.min(h,hi[e]);
   if(l>h)return;
   if(l!==lo[t]||h!==hi[t]){lo[t]=l;hi[t]=h;changes++;}
   for(let e of edges)if(lo[e]!==hi[e]){
    let y=2+p.low[t]+l-high+hi[e],z=2+p.high[t]+h-low+lo[e];
    if(!m[e])y=Math.max(y,l);
    if(y>1||z<0||y>z)return;
    if(y>0){lo[e]=1;changes++;}
    if(z<1){hi[e]=0;changes++;}
   }
  }
  for(let {e,tri} of pres){
    let l=pop(d.t[e]),h=l;
    for(let t of tri){l+=lo[t];h+=hi[t];}
    if(l>4*hi[e]+1||h<4*lo[e])return;
    if(l>1&&lo[e]===0){lo[e]=1;changes++;}
    if(h<4&&hi[e]===1){hi[e]=0;changes++;}
    if(lo[e]>hi[e])return;
    for(let t of tri){
      let y=4*lo[e]-h+hi[t],z=4*hi[e]+1-l+lo[t];
      if(y>hi[t]||z<lo[t]||y>z)return;
      if(y>lo[t]){lo[t]=y;changes++;}
      if(z<hi[t]){hi[t]=z;changes++;}
    }
  }
 }
 stats[4]++;
 if(cb)cb(u,v,lo,hi,stats);
}


function imbalance(u,a){
 const Y=u.A.reduce((z,x,j)=>z|(!x.a<<j),0);
 let h=6*pop(Y)-pop(Y)*(pop(Y)-1)/2;
 for(let e of EP)if(!(e&Y)&&a[e]===2)h++;
 return h>u.d.exact+1;
}

// When |F|>=4, F consists of identical zero columns. Enumerate activity
// in E up to sorting the F rows; the negative quartics are placed later.
function graphs(u,cb){
 let {d,p,A}=u,F=A.reduce((v,b,j)=>v|(!b.a<<j),0),B=511^F;
 const U=rng(9,j=>1<<j).filter(e=>within(e,F)),V=rng(9,j=>1<<j).filter(e=>within(e,B));
 const BB=EP.filter(e=>within(e,B)),counts=rng(5,()=>0),a=new Int8Array(512),ps=new Int8Array(512);
 const groups=W.filter(x=>within(x,B)&&pop(x)>=7-U.length);
 for(let e of EP)if(within(e,F)){if(!(d.g[e]&2))return counts;a[e]=1;}
 function test(){
  counts[0]++;
  for(let y of V){
   let degree=pop(A[31-Math.clz32(y)].a);
   for(let e of EP)if(e&y)degree+=a[e];
   if(degree<6)return;
  }
  counts[1]++;
  // At most one negative T is possible in E, and then T=-1 at R∩S.
  for(let e of EP)ps[e]=pop(d.t[e]);
  let need=0;
  for(let {t,edges} of E3){
    let [x,y,z]=edges,h=a[x]+a[y]+a[z]-2;
    if(h-p.low[t]<0)need|=t;
    let w=Math.max(0,h-p.high[t]);
    ps[x]+=w;ps[y]+=w;ps[z]+=w;
  }
  counts[2]++;
  for(let e of EP){
    let extra=ps[e]-(4*a[e]+1);
    if(extra>1)return;
    if(extra>0)need|=e;
  }
  if(pop(need)>3)return;
  counts[3]++;
  if(need&&!E3.some(({t,edges})=>within(need,t)&&!d.b[t]&&edges.reduce((s,e)=>s+a[e],0)-2-p.high[t]<=-1))return;
  counts[4]++;
  if(cb)cb(a,need);
 }
 function row(k,first,total){
  if(k===U.length){if(total>=d.exact&&total<=d.exact+1)test();return;}
  let y=U[k];
  for(let j=first;j<groups.length;j++){
   let X=groups[j];
   let n=total+pop(X),rem=U.length-k-1;
   if(n+rem*(7-U.length)>d.exact+1||n+rem*V.length<d.exact)continue;
   for(let z of V)a[z|y]=+!!(z&X);
   if(V.some(z=>!bit(d.g[z|y],a[z|y])))continue;
   row(k+1,j,n);
  }
 }
 function pick(k,total){
  if(k===BB.length){row(0,0,total);return;}
  const e=BB[k];
  // M_e<=2 always. V_e>3 or K_e>2 forces an active pair even
  // allowing one negative contribution -1 from a triple in E.
  for(let z=+(d.inc[e]>3||pop(d.t[e])>2);z<=1;z++)if(bit(d.g[e],z)){
    a[e]=z;pick(k+1,total+z);
  }
 }
 pick(0,U.length*(U.length-1)/2);return counts;
}

function graphSearch(u,cases,rows){
 return graphs(u,(a,need)=>{
   let g=Int8Array.from(u.d.g,(v,e)=>v?1<<a[e]:0);
   let v={...u,d:{...u.d,g}};
   let lists=need?cases.filter(c=>c.j===3&&within(need,c.R&c.S)):cases;
   locate(v,lists,rows,(u,w,a,k)=>envelope(u,w,a,k));
 });
}
const qtrip=ET.map(t=>({t,quad:EW.filter(q=>within(t,q))}));

const Evars=[...EP,...ET,...EW];
const submap=W.map(y=>[EP.filter(x=>within(x,y)),ET.filter(x=>within(x,y)),EW.filter(x=>within(x,y))]);
function program(u,stats){
 const {A,d,p}=u,eq=[],watch=rng(512,()=>[]);
 function add(lhs,rhs,...parts){
   const x=[],c=[];
   for(let [weight,list]of parts)for(let t of list){
    x.push(t);c.push(weight);watch[t].push(eq.length);
   }
   eq.push({lhs,rhs,x,c});
 }
 add(d.exact,d.exact+1,[1,EP]);
 let signed=37+u.m-d.positive;
 add(signed,signed+1,[1,EW]);
 add(signed-d.exact,signed-d.exact,[1,EW],[-1,EP]);
 for(let y=0;y<9;y++){
  let v=1<<y,mixed=pop(A[y].s);
  for(let e of EP)if(e&v)mixed+=pop(d.e[e]);
  for(let t of ET)if(t&v)mixed+=pop(d.b[t]);
  let rhs=2*pop(A[y].a)-4-mixed;
  add(rhs,rhs,[1,EW.filter(q=>q&v)],[-2,EP.filter(e=>e&v)]);
 }
 for(let {t,quad} of qtrip){
  let rhs=pop(d.b[t]);add(rhs,rhs,[2,[t]],[-1,quad]);
 }
 for(let {e,tri,quad} of pres){
  let k=pop(d.t[e]),j=d.inc[e];
  add(-k,1-k,[1,tri],[-4,[e]]);
  add(-j,1-j,[1,quad],[-4,[e]]);
 }
 for(let t of W)if(pop(t)>=3){
  let [ps,ts,qs]=submap[t],n=pop(t)-1;
  add(n+p.low[t],n+p.high[t],[1,ps],[-1,ts],[1,qs]);
 }
 const marked=new Uint8Array(eq.length);
 let order=Evars.slice();
 function search(lo,hi,first){
  stats[5]++;
  let run=first?watch[first].slice():rng(eq.length);
  marked.fill(0);
  for(let v of run)marked[v]=1;
  for(let pos=0;pos<run.length;pos++){
    let i=run[pos],{lhs,rhs,x,c}=eq[i],mn=0,mx=0;
    marked[i]=0;
    for(let j=0;j<x.length;j++){
      let z=x[j],k=c[j];
      if(k>0){mn+=k*lo[z];mx+=k*hi[z];}else{mn+=k*hi[z];mx+=k*lo[z];}
    }
    if(mn>rhs||mx<lhs)return false;
    if(mn>=lhs&&mx<=rhs)continue;
    for(let j=0;j<x.length;j++){
      let z=x[j],k=c[j],v=lo[z],w=hi[z];
      if(v===w)continue;
      let a=k>0?w+Math.ceil((lhs-mx)/k):w+Math.ceil((rhs-mn)/k);
      let b=k>0?v+Math.floor((rhs-mn)/k):v+Math.floor((lhs-mx)/k);
      if(a>w||b<v||a>b)return false;
      if(a<=v&&b>=w)continue;
      if(a>v)lo[z]=a;
      if(b<w)hi[z]=b;
      for(let h of watch[z])if(!marked[h]){marked[h]=1;run.push(h);}
    }
  }
  stats[6]++;
  let z=order.find(t=>hi[t]>lo[t]);
  if(z===undefined){
    stats[7]++;return true;
  }
  for(let a=lo[z];a<=hi[z];a++){
    let l=lo.slice(),r=hi.slice();l[z]=r[z]=a;
    if(search(l,r,z))return true;
  }
  return false;
 }
 return function check(v,lo,hi){
   for(let q of EW){if(v.m[q])lo[q]=hi[q]=-v.m[q];else{lo[q]=0;hi[q]=1;}}
   return search(lo,hi,0);
 };
}

function verify(){
 const cases=assignments(1,1),normal=rng(4,()=>rng(8,()=>0)),passedLower=rng(4,()=>0);
 const exceptions=[];
 const {stats}=enumerate(2,u=>{
   if(u.A.filter(c=>c.a===0).length>=4){
     const results=rng(4,()=>rng(5,()=>0)),degrees=graphSearch(u,cases,results);
     exceptions.push({z:u.z,columns:u.A.map(v=>v.a),degrees,results});
     if(results.some(x=>x[4]))throw Error("unresolved graph projection");
   }else{
     const map=[];
     locate(u,cases,normal,(u,v,a,k)=>{
      if(!imbalance(u,a)){
        passedLower[v.j]++;envelope(u,v,a,k,(u,v,lo,hi,k)=>{
          const f=map[v.j]??=program(u,k);
          if(f(v,lo,hi))throw Error('unresolved ordinary derivative');
        });
       }
     });
   }
 });
 if(normal.some(x=>x[7]))throw Error("unresolved exterior projection");
 return {stats,normal,passedLower,exceptions};
}
console.log(JSON.stringify(verify(),null,2));