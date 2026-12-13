"use strict";
// Double two-private, |G union H|<=7, at least one of G,H unit. Run node Dfull.js [rootIndex ...]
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
const maps=perm(V).filter(p=>p[0]<2&&p[1]<2).map(p=>{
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
   if(H.slice(0,2).some(h=>!h.length))continue; H[2]=[];H[3]=[];
   out.push({m,z,r,F,H});
  }
 }
 return out;
}
function cols4(q){
 let out=[],{r,z,F,m}=q;
 for(let a=0;a<4;a++)for(let w=0;w<32;w++){
   if(P.some((p,k)=>bit(w,k)&&!within(p,a|12)))continue;
   for(let s=0;s<16;s++){
     if(V.some(i=>bit(s,i)&&((pm[T[i]]&31&~w)||r[i]*2<=(m&1))))continue;
     let mask=0;
     for(let B=0;B<4;B++)for(let T=-2;T<=2;T++){
      if(all.some(u=>Math.abs(F[u]-1+pop((a|(B<<2))&u)-pop(w&pm[u])-T*bit(pm[u],5)+pop(s&tm[u]))>1))continue;
      mask|=1<<(B+4*(T+2));
     }
     if(mask)out.push({a,w,s,pMask:mask,codes:row.map(t=>t.code({a,w,s}))});
   }
 }
 return out;
}
function trim(q){
 let A=cols4(q),H=q.H.slice(),n=-1;
 while(true){
  let nn=A.length+H.reduce((s,x)=>s+x.length,0);if(nn===n)break;n=nn;
  let sig=P.map(()=>null);
  for(let {i,e} of row.slice(0,2))e.forEach((g,j)=>{
    let h=new Set(H[i].map(x=>x.sig[j]));sig[g]=sig[g]?new Set([...sig[g]].filter(t=>h.has(t))):h;
  });
  for(let {i,e} of row.slice(0,2)){
   let have=new Set(A.map(t=>t.codes[i]));
   H[i]=H[i].filter(x=>e.every((g,j)=>sig[g].has(x.sig[j]))&&x.ext.every(k=>have.has(k)));
   if(!H[i].length)return null;
   let can=new Set(H[i].flatMap(x=>x.ext));
   A=A.filter(t=>can.has(t.codes[i]));
  }
 }
 return {A,H};
}

const V3=[0,1];
function reduce3(q){return trim(q);}
function tuples(q,R,cb){
 let n=0,H=R.H,sel=[],signature=[],dcount=[];
 let order=V3.slice().sort((i,j)=>H[i].length-H[j].length);
 function go(k){
   if(k===2){n++;if(cb)cb(sel);return;}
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
 const lists=V3.map(i=>rng(128,k=>A.map((a,j)=>a.codes[i]===k?j:-1).filter(j=>j!==-1)));
 function visit(h){
   const left=V3.map(i=>{let t=new Int8Array(128);for(let k of h[i].ext)t[k]++;return t;});
   let any=false;
   let blocked=new Uint8Array(A.length);
   function go(d){
    n++;
    if(d===9){if(cb)cb(h,solution.map(j=>A[j]));any=true;count++;return;}
    let best=null,cap=Infinity;
    for(let i=0;i<2;i++){
     let prev=-1;
     for(let k of h[i].ext)if(k!==prev&&left[i][k]){
      prev=k;
      let L=[];
      for(let j of lists[i][k])if(!blocked[j]){
       let c=A[j].codes;
       if(left[0][c[0]]&&left[1][c[1]])L.push(j);
      }
      if(!L.length)return;
      if(L.length<cap){best=L;cap=L.length;}
     }
    }
    if(best===null)throw Error('incomplete');
    for(let j of best){
     let c=A[j].codes;
     for(let i=0;i<2;i++)left[i][c[i]]--;
     solution.push(j);go(d+1);solution.pop();
     for(let i=0;i<2;i++)left[i][c[i]]++;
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
 const tr=(x=>{let u=0;for(let j=x;j;j&=j-1)u|=1<<index[31-Math.clz32(j&-j)];return u});
 const g=row[i].v;
 return h.variants.map(L=>{
   let q=[0,0,0,0],t=new Set(),faces=[],feat=new Int32Array(9);
   for(let p of L){
    const E=tr(p&511),a=p>>9;
    for(let x=E;x;x&=x-1){
      let b=x&-x,u=E^b,z=u&-u,j=A[31-Math.clz32(z)].id,k=a?64+a:A[31-Math.clz32(u^z)].id;
      let h=1+Math.min(j,k)*128+Math.max(j,k);feat[31-Math.clz32(b)]+=h*h;
    }
    if(a){q[g[31-Math.clz32(a)]]+=EID[E];t.add(E);}
    else {faces.push(E);for(let v=E;v;v&=v-1)t.add(E^(v&-v));}
   }
   return {q,t:[...t],faces,feat};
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
   for(let i=0;i<2;i++)for(let j=0;j<2;j++)if(i!==j){
    let H=new Set(G[i].map(g=>g.q[j]));
    G[j]=G[j].filter(g=>H.has(g.q[i]));
    if(!G[j].length)return 0;
   }
 }
 let count=0,O=V3.slice().sort((i,j)=>G[i].length-G[j].length),sel=[];
 function go(k){
   if(k===2){count++;if(cb)cb(q,A,sel);return;}
   let i=O[k];
   next:for(let g of G[i]){
     for(let t=0;t<k;t++){let j=O[t];if(sel[j].q[i]!==g.q[j])continue next;}
     sel[i]=g;go(k+1);
   }
 }
 go(0);return count;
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


const cacheRoots={};
function prep(m){
 if(cacheRoots[m])return cacheRoots[m];
 const {C,D}=setup(m);
 for(let h of Object.values(D).flat())canonH(h,C);
 return cacheRoots[m]=roots(m,D).map(q=>({q,r:reduce3(q)})).filter(x=>x.r);
}
function emit(q,r,cb,range=[0,Infinity]){
 r.A.forEach((a,i)=>a.id=i);let M=[];
 joinStars(q,r,(h,A)=>M.push([h.map((x,i)=>r.H[i].indexOf(x)),A.map(x=>r.A.indexOf(x))]));
 const ids=canonM(q,r,M);
 let matched=0,max=0,any=0;
 for(let k of ids.slice(range[0],range[1])){
  let n=match(q,M[k],r,cb);matched+=n;max=Math.max(max,n);if(n)any++;
 }
 return [q.z,q.r.join(''),M.length,ids.length,any,matched,max];
}

function tied(A,G){
 let K=[];
 for(let i=0;i<9;i++){
   let j=A[i].id,h=K[j],x=G[0].feat,y=G[1].feat;
   if(h!==undefined&&(x[h]>x[i]||(x[h]===x[i]&&y[h]>y[i])))return false;
   K[j]=i;
 }
 return true;
}

const idx=u=>31-Math.clz32(u&-u);
const X=512,Y=1024,XY=X|Y,JALL=2047;
const mw=rng(2048,pop),subsets=rng(2048,s=>rng(2048).filter(i=>within(i,s)));
const subs2=subsets.map(u=>u.filter(i=>mw[i]===2)),subs3=subsets.map(u=>u.filter(i=>mw[i]===3)),subs4=subsets.map(u=>u.filter(i=>mw[i]===4)),subs1=subsets.map(u=>u.filter(i=>mw[i]===1));
function seed(q,A,G){
 const f=new Int8Array(2048),g=new Int8Array(2048),h=new Int8Array(2048);
 f[0]=g[0]=-1;h[0]=1-bit(q.z,0);
 f[X]=1-bit(q.z,1);g[X]=1-bit(q.z,2);
 f[Y]=1-bit(q.z,3);g[Y]=1-bit(q.z,4);
 f[XY]=1-q.r[1];g[XY]=1-q.r[0];
 h[X]=1-q.r[3];h[Y]=1-q.r[2];h[XY]=-q.m;
 for(let k=0;k<9;k++){
   let j=1<<k,z=A[k];
   f[j]=bit(z.a,0);g[j]=bit(z.a,1);h[j]=-bit(z.w,0);
   f[X|j]=-bit(z.w,1);g[X|j]=-bit(z.w,2);
   f[Y|j]=-bit(z.w,3);g[Y|j]=-bit(z.w,4);
   f[XY|j]=bit(z.s,1);g[XY|j]=bit(z.s,0);
   h[X|j]=bit(z.s,3);h[Y|j]=bit(z.s,2);
 }
 const put=(q,t,v)=>{for(let b=q,l=0;b;b=Math.floor(b/2),l++)if(b%2)t[EP[l]|v]=1;};
 for(let i=0;i<2;i++){
   let r=i?g:f;
   for(let e of G[i].t)r[e]=-1;
   for(let t of G[i].faces)r[t]=1;
   put(G[i].q[2],r,X);put(G[i].q[3],r,Y);
 }
 put(G[0].q[1],h,0);
 let c=new Int8Array(2048),a=new Int8Array(2048),known=0,base=50-h[0],ph=[];
 for(let e of subs2[JALL])if(h[e]>0)ph.push(e|6144);
 for(let t of subs3[JALL]){if(f[t]>0)ph.push(t|2048);if(g[t]>0)ph.push(t|4096);}
 for(let v of subs1[JALL]){a[v]=f[v]+g[v];base-=a[v];}
 for(let e of subs2[JALL]){
   let b=h[e];
   c[e]=b;known+=b>0;for(let v of subs1[e])c[v]+=b;
 }
 for(let t of subs3[JALL]){
   let b=f[t]+g[t];if(!b)continue;
   c[t]=b;known+=b;for(let v of subs1[t])c[v]+=b;for(let e of subs2[t])c[e]+=b;
 }
 if(known>42+q.m)return 1;
 for(let e of subs2[JALL])if((c[e]+h[e])!==-2*(f[e]+g[e]))throw Error('known triple mismatch');

 for(let s=1;s<2048;s*=2)for(let t=0;t<2048;t+=2*s)for(let u=t;u<t+s;u++){
    f[u+s]+=f[u];g[u+s]+=g[u];h[u+s]+=h[u];
 }
 const lo=new Int8Array(2048),hi=new Int8Array(2048);
 for(let s=0;s<2048;s++){
   let w=f[s]+g[s]+h[s],l=-1-Math.min(0,f[s],g[s],w),r=1-Math.max(0,f[s],g[s],w);
   if(l>r)return 2;
   lo[s]=l;hi[s]=r;
 }
 let v=-bit(q.z,5);
 if(lo[XY]>v||hi[XY]<v)return 3;
 lo[XY]=hi[XY]=v;
 return {c,a,known,base,lo,hi,need:XY,ph};
}

const lcache=new Map(),statscache=[];
function canon(m,v,a,c){
 let z=m^v,n=mw[z],L=subs1[z],g=L.map(j=>c[v|j]),k=L.map((j,i)=>g[i]*1e5+L.reduce((s,u,w)=>s+(u===j?0:c[v|j|u]*(1<<2*g[w])),0));
 let O=rng(n).sort((i,j)=>k[j]-k[i]||i-j).map(i=>L[i]);
 let M=(1<<n)-1,inv=new Uint16Array(2048),D=new Int8Array(1024),E=new Int8Array(1024);
 const b=new Uint16Array(1024);
 for(let i=0;i<n;i++){b[1<<i]=O[i];inv[O[i]]=1<<i;D[1<<i]=c[v|O[i]];}
 for(let s=1;s<=M;s++)b[s]=b[s&-s]|b[s&(s-1)];
 for(let e of subs2[M])E[e]=c[v|b[e]];
 let key=String.fromCharCode(a[v],c[v],n,...subs1[M].map(j=>D[j]),...subs2[M].map(e=>E[e]));
 let K=lcache.get(key);if(!K){K=makeLC(M,a[v],c[v],D,E);if(lcache.size>32)lcache.clear();lcache.set(key,K);}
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
 
 return ans;
}
const Bscratch=rng(2048,()=>null),auxiliary=rng(9,()=>new Int16Array(2048));
const bcache=new Map();
function edgeGeo(h,d,l,r,K,prior){
 const key=(((((h*6+d)*3+l+1)*3+r+1)*12)+Math.min(11,K))*2+prior;
 if(bcache.has(key))return bcache.get(key);
 let rows=[];
 for(let n=0;n<=2;n++)for(let a=0;a<=1;a++)if(l<=a-1&&a-1<=r)for(let b=0;b<=1;b++){
  let u=4*a+b+2*(n+prior),s=u-h;
  if(u===1||u===2||s<0||s<d||s>K)continue;
  if(!d&&(s===1||s===2||u<=5&&h>0&&s))continue;
  rows.push({a,b,n,u,s});
 }
 let data=rng(8,M=>{
   let v=rows.filter(o=>bit(M,o.n));
   if(!v.length)return null;
   let z0=12,z1=12,nmin=3,nmax=-1,lmin=3,lmax=-3,mask=0;
   for(let o of v){
    mask|=1<<o.n;
    if(o.a)z1=Math.min(z1,o.s);else z0=Math.min(z0,o.s);
    nmin=Math.min(nmin,o.n);nmax=Math.max(nmax,o.n);
    lmin=Math.min(lmin,o.b-2*o.a);lmax=Math.max(lmax,o.b-2*o.a);
   }
   return {z0,z1,r:Math.min(z0,z1),nmin,nmax,lmin,lmax,mask};
 });
 bcache.set(key,data);return data;
}
function bounds(m,c,a,lo,hi,known,base,Z){
 const U=subs1[m],E=subs2[m],T=subs3[m],K=42+firstMagnitude-known;
 if(K<0||base>E.length||base< -1||mw[Z]>7||!within(Z,m))return null;
 let odd=0;
 for(let t of T){odd+=c[t]&1;if(c[t]>2)Z|=t;}
 if(mw[Z]>7||odd>4*K)return null;
 let B=Bscratch;
 for(let e of E){
   let n=0;
   for(let j of subs1[m^e])n+=c[e|j]&1;
   if(n&1)throw Error('malformed parity');
   let prior=+(e===XY),t=edgeGeo(c[e]+2*prior,n>>1,lo[e],hi[e],K,prior);
   if(!t[7])return null;if(!t[1]&&mw[Z|=e]>7)return null;
   B[e]=t;
 }
 let forced=0,possible=0,minimum=0,mandatory=0,possibleN=0,need=0,must=0;
 let [va,vr,vn,vx,lmin,lmax,ltarget,emin,emax]=auxiliary;
 for(let v of U){va[v]=vr[v]=vn[v]=vx[v]=lmin[v]=lmax[v]=0;ltarget[v]=6*a[v]-12-3*c[v];}
 let increment=[];
 for(let e of E){
   const M=mw[Z|e]>7?1:7;
   let t=B[e][M];if(!t)return null;
   if(t.nmin)need|=e;
   mandatory+=t.nmin;possibleN+=t.nmax;
   if(t.z0>11)forced++;
   if(t.z1<=11){possible++;if(t.z0<=11)increment.push(t.z1-t.r);}
   minimum+=t.r;emin[e]=+(t.z0>11);emax[e]=+(t.z1<=11);
   for(let j of subs1[e]){
    va[j]+=t.z0>11;vr[j]+=t.r;vn[j]+=t.nmin;vx[j]+=t.nmax;
    lmin[j]+=t.lmin;lmax[j]+=t.lmax;ltarget[j]+=c[e];
   }
 }
 if(mw[need]>7||mandatory>12||possibleN<12||forced>base+1||possible<base)return null;
 increment.sort((x,y)=>x-y);
 for(let j=0;j<base-forced;j++)minimum+=increment[j];
 if(minimum>6*K)return null;
 let total=0,required=0,can=0;
 for(let v of U){
   if(ltarget[v]<lmin[v]||ltarget[v]>lmax[v])return null;
   const L=Math.max(6,a[v]+va[v]),f=2*L-4-c[v];
   let n=Math.max(+(!!(v&need)),Math.ceil(vn[v]/3));
   let h=Math.min(2,Math.floor(vx[v]/3),Math.floor((K-f)/2));
   if(h<n)return null;
   let u=Math.max(f+2*n,Math.ceil(vr[v]/3));
   if((u+c[v])&1)u++;
   if(u>K)return null;
   total+=u;required+=n;can+=h;
   if(n&&mw[Z|=v]>7)return null;
 }
 if(total>4*K||required>8||can<8)return null;
 if(hi[0]<1)return null;lo[0]=hi[0]=1;for(let v of U){if(hi[v]<0||lo[v]>0)return null;lo[v]=hi[v]=0;}
 for(let e of E){lo[e]=Math.max(lo[e],emin[e]-1);hi[e]=Math.min(hi[e],emax[e]-1);if(lo[e]>hi[e])return null;}

 for(let t of T){
    let A=0,bmin=0;for(let e of subs2[t]){A+=emax[e];bmin+=emin[e];}
    let bitmask=0;
    for(let n=0;n<=2;n++){
     let low=Math.max(bmin-2-hi[t],Math.ceil((c[t]-2*n)/2)),high=Math.min(A-2-lo[t],2);
     if(low<=high)bitmask|=1<<n;
    }
    if(!bitmask)return null;if(!(bitmask&1)&&mw[Z|=t]>7)return null;
    if(mw[Z|t]>7){
       lo[t]=Math.max(lo[t],bmin-3);
       hi[t]=Math.min(hi[t],A-2-(c[t]>0));
       if(lo[t]>hi[t])return null;
    }
 }
 return {need:Z,Z};
}

const KEY=(()=>{let X=[];for(let e of subs2[511]){
 let A=new Float64Array(2048);for(let [j,p] of subs2[JALL^e].entries())A[p]=2**j;
 X[e]=A;
}return X;})();
function ordinaryD(s,v){
 const {c,a,lo,hi,known}=s;
 if(!a[v])return null;
 if(subs1[JALL^v].some(j=>c[v|j]>5)||subs2[JALL^v].some(t=>c[v|t]>2))return [];
 const {K,b,M}=canon(JALL,v,a,c);
 const inv=new Uint16Array(2048);
 for(let t=0;t<=M;t++)inv[b[t]]=t;
 if(!K.length)return [];
 let force=0,forbid=0;
 for(let j of subs1[JALL^v]){
    if(c[v|j]||lo[v|j]>=0)force|=j;
    if(hi[v|j]<0)forbid|=j;
 }
 if(force&forbid)return [];
 let test=rng(4,()=>[]);
 const minD=new Int8Array(M+1),maxD=new Int8Array(M+1);
 for(let w=0;w<=M;w++){
    let t=b[w],l=lo[t|v]-hi[t],r=hi[t|v]-lo[t];
    minD[w]=l;maxD[w]=r;if(r-l<4)test[r-l].push(w);
 }
 const check=test[0].concat(...test.slice(1)),out=[];
 const free=4*(44-known)-subs3[JALL^v].reduce((n,t)=>n+(c[t]&1),0);
 const odd0=new Uint8Array(1024);for(let t of subs3[M])odd0[t]=c[b[t]]&1;
 candidate:for(let u of K){
    if(known+u.q.length>44)continue;
    let debt=5*u.q.length;
    for(let t of u.q)debt-=2*odd0[t];if(debt>free)continue;
    let ac=b[u.ac];
    if((force&~ac)||(forbid&ac))continue;
    let D=u.delta;
    if(!D){
      D=u.delta=new Int8Array(M+1);D[0]=-1;
      for(let x of subs1[u.ac])D[x]=1;for(let e of u.e)D[e]=-1;for(let t of u.q)D[t]=1;
      for(let s=1;s<=M;s*=2)for(let j=0;j<=M;j+=2*s)for(let y=j;y<j+s;y++)D[y+s]+=D[y];
      u.bad=D.some(v=>Math.abs(v)>2);
    }
    if(u.bad)continue;
    for(let w of check)if(D[w]<minD[w]||D[w]>maxD[w])continue candidate;
    let pos=Array.from(u.q,t=>b[t]);
    let W=new Float64Array(9);
    for(let t of u.q){
       let e=b[t];
       for(let j of subs1[e&511])W[idx(j)]+=KEY[v|j][e^j];
    }
    out.push({u,b,W,inv,ac,pos});
 }
 return out;
}
function pruneD(s,B){
 const C=Array(9).fill(null);let unable=0;
 for(let i of rng(9).sort((i,j)=>s.a[1<<j]-s.a[1<<i])){
   C[i]=bit(B.need,i)?[]:ordinaryD(s,1<<i);
   if(C[i]!==null&&!C[i].length){unable+=1;if(unable>5)return {profiles:[],rem:0};}
 }
 let lookup,n=0,profiles=[];
 while(n++<5){
    let possible=0,total=0;
    for(let i=0;i<9;i++)if(C[i]===null||C[i].length){possible|=1<<i;total+=C[i]?.length??1;}
    profiles.push([mw[possible],total]);
    if(mw[possible]<4)return {profiles,rem:0};
    lookup=C.map(g=>g===null?null:rng(9,j=>new Set(g.map(u=>u.W[j]))));
    let changed=0;
    for(let i=0;i<9;i++)if(C[i]){
     let before=C[i].length;
     C[i]=C[i].filter(u=>{
       let mask=1<<i;for(let j=0;j<9;j++)if(i!==j&&(lookup[j]===null||lookup[j][i].has(u.W[j])))mask|=1<<j;
       if(mw[mask]<4)return false;
       let Z=B.Z|(511^mask);
       if(mw[Z]>7)return false;u.Z=Z;
       u.mask=mask;return true;
     });changed+=before-C[i].length;
    }
    if(!changed)break;
 }
 return {profiles,rem:C.reduce((s,g)=>s+(g?.length??1),0),C};
}
const R7=127,X7=64,B7=63;
const E7=subs2[R7],T7=subs3[R7],Q7=subs4[R7],T6=subs3[B7],Q6=subs4[B7];
const et7=E7.map(e=>Q7.filter(q=>within(e,q))),eq7=Q7.map(q=>E7.reduce((s,e,i)=>s|(within(e,q)<<i),0));
const xor7=new Map();
for(let i=0;i<35;i++)for(let j=i+1;j<35;j++){
 const g=eq7[i]^eq7[j];if(xor7.has(g))throw Error('pair signature');
 xor7.set(g,[Q7[i],Q7[j]]);
}
const V6=Q6.map(q=>T6.reduce((s,t,i)=>s|(within(t,q)<<i),0));
let DIST=null;
function prepareDistances(){
 if(DIST)return;
 const N=1<<20;
 DIST=rng(16,()=>new Uint8Array(N));
 let A=DIST[15];for(let u=1;u<N;u++)A[u]=A[u&(u-1)]+1;
 for(let i=14;i>=0;i--){
   let p=DIST[i],r=DIST[i+1],v=V6[i];
   for(let u=0;u<N;u++)p[u]=Math.min(r[u],1+r[u^v]);
 }
}
const tailCache=new Map();
function tails(B,w){
 const key=B*64+w;if(tailCache.has(key))return tailCache.get(key);
 prepareDistances();
 if(DIST[0][B]>w)return [];
 const list=[];
 function gen(i,y,r,z){
   if(DIST[i][y]>r)return;
   if(i===15){
     if(DIST[i][y]!==r)return;
     let D=new Int8Array(128),S=[];
     for(let p=z;p;p&=p-1)S.push(Q6[idx(p)]);
     for(let p=y;p;p&=p-1)S.push(X7|T6[idx(p)]);
     for(let q of S){D[q]=1;for(let t of subs3[q])D[t]++;for(let e of subs2[q])D[e]++;}
     list.push(D);return;
   }
   gen(i+1,y,r,z);if(r)gen(i+1,y^V6[i],r-1,z|(1<<i));
 }
 gen(0,B,w,0);
 if(tailCache.size>=4)tailCache.clear();tailCache.set(key,list);return list;
}
function verify7(o,stat){
 let {a,c,m,lo,hi,known,base,need}=o;
 const L=subs1[m],b=subsets[127].map(u=>L.reduce((n,j,i)=>n|(bit(u,i)?j:0),0));
 let B=T6.reduce((n,t,i)=>n|((c[b[t]]&1)<<i),0);
 let r=new Int8Array(128);
 for(let e of E7)r[e]=c[b[e]];for(let t of T7)r[t]=c[b[t]];
 const test=stat.tail;
 test[0]++;
 let f=new Int16Array(128);
 for(let k of [1,2]){let w=40+firstMagnitude+k-known;if(w<0||w>35)continue;
  const A=tails(B,w);test[1]+=A.length;
  outer:for(let D of A){
    let key=0;
    for(let i=0;i<21;i++){
      let e=E7[i],u=r[e]+D[e];
      if(u<0||u>9||b[e]!==XY&&(u===1||u===2))continue outer;
      key|=((u>>1)&1)<<i;
    }
    test[2]++;
    let q=xor7.get(key);if(!q)continue;test[3]++;
    let [g,h]=q;
    if(!within(need,b[g|h]))continue;test[4]++;
    let nAct=0;
    for(let e of E7){
      let d=r[e]+D[e]-2*(within(e,g)+within(e,h)),v=d>>2;
      if(v<0||v>1||lo[b[e]]>v-1||hi[b[e]]<v-1)continue outer;
      f[e]=v;nAct+=v;
    }
    if(nAct!==base+k-1)continue;test[5]++;
    for(let t of T7){
      let d=r[t]+D[t]-2*(within(t,g)+within(t,h));
      if(d&1)continue outer;f[t]=-d/2;
    }
    test[6]++;
    f[0]=1;for(let j of subs1[127])f[j]=-1;
    for(let Q of Q7)f[Q]=D[Q]-(Q===g||Q===h?2:0);
    for(let j of subsets[127])if(mw[j]>4)f[j]=0;
    for(let u=1;u<128;u*=2)for(let s=0;s<128;s+=u+u)for(let i=s;i<s+u;i++)f[i+u]+=f[i];
    if(subsets[127].some(j=>f[j]<lo[b[j]]||f[j]>hi[b[j]]))continue;
    test[7]++;throw Error('unresolved '+JSON.stringify({firstMagnitude,m,k,g,h,mG:2-D[g],mH:2-D[h],s:Q7.filter(s=>D[s])}));
  }
 }
}



function ordinary0(V){
 const n=1<<V,F=2*V-4;
 let D=new Int8Array(n),E=new Int8Array(n),used=new Int8Array(n),f=[],out=[],vis=0;
 function go(R){
  vis++;
  let req=(V-R)*4,p=0,best=0,closed=0,n4=0,n5=0;
  for(let i=1;i<1<<R;i*=2){
   let odd=0,open=0;
   for(let j=1;j<1<<R;j*=2)if(i!==j&&E[i|j]===1){odd++;open=i|j;}
   if(odd){
    if(D[i]+odd/2>5)return;
    req+=Math.max(4-D[i],odd/2);
    if(D[i]*8+odd>best){best=D[i]*8+odd;p=open;}
   }else{
    if(D[i]<4)return;
    closed|=i;
    if(D[i]===4)n4++;else n5++;
   }
  }
  if(req>3*(F-f.length)||n4>12-V||n5>2*V-12)return;
  if(f.length===F){
    if(R===V&&!p)out.push(f.slice());
    return;
  }
  if(!p){
    if(R+3<=V)add(7<<R,R+3);
    return;
  }
  let rest=((1<<Math.min(R+1,V))-1)&~(p|closed);
  while(rest){
    let j=rest&-rest;rest^=j;
    add(p|j,R+(j===(1<<R)));
  }
 }
 function add(t,R){
  if(used[t])return;
  for(let u=t;u;u&=u-1){let i=u&-u;if(D[i]===5||E[t^i]===2)return;}
  for(let u=t;u;u&=u-1){let i=u&-u;D[i]++;E[t^i]++;}
  used[t]=1;f.push(t);go(R);f.pop();used[t]=0;
  for(let u=t;u;u&=u-1){let i=u&-u;D[i]--;E[t^i]--;}
 }
 go(0);
 return {V,vis,out};
}

function orient0(V,f,g){
 const n=1<<V;
 const links=h=>{
  let L=new Uint16Array(n);
  for(let t of h)for(let w=t;w;w&=w-1){let i=w&-w;L[t^i]|=i;}
  return L;
 };
 const F=links(f),G=links(g);
 let out=[];
 for(let t of g)for(let a=t;a;a&=a-1)for(let b=t^(a&-a);b;b&=b-1){
    let x=a&-a,y=b&-b,z=t^x^y,l=[1,2,4],p=new Uint16Array(n);
    p[1]=x;p[2]=y;p[4]=z;
    let seen=7,images=t,ok=true;
    if(ok&&l.length!==V){
      let change=true;while(change&&ok){
       change=false;
       for(let b of f){
        let m=b&~seen;if(!m||(m&(m-1)))continue;
        let e=b^m,u=e&-e,v=e^u,old=F[e]^m;
        if(!(old&seen))continue;
        let w=G[p[u]|p[v]]^p[old];
        if(!w||(w&(w-1))||(w&images)){ok=false;break;}
        p[m]=w;l.push(m);seen|=m;images|=w;change=true;
       }
      }
    }
    if(!ok)continue;
    if(l.length!==V)throw Error('not connected');
    for(let b of f){
     let v=0;for(let w=b;w;w&=w-1)v|=p[w&-w];
     if(!g.includes(v)){ok=false;break;}
    }
    if(ok)out.push(p);
 }
 return out;
}
function nullBase0(){
 const out=[];
 for(let V=6;V<=10;V++){
  const raw=ordinary0(V);
  let reps=[];
  for(let f of raw.out)if(!reps.some(g=>orient0(V,f,g).length))reps.push(f);
  for(let f of reps){
    let L=(1<<V)-1,aut=orient0(V,f,f),delta=new Int8Array(L+1),e=[];
    delta[0]=-1;
    for(let j=1;j<=L;j*=2)delta[j]=1;
    for(let t of f){
      delta[t]=1;
      for(let w=t;w;w&=w-1){let x=t^(w&-w);if(delta[x]===0)e.push(x);delta[x]=-1;}
    }
    for(let j=1;j<=L;j*=2)for(let b=0;b<=L;b+=2*j)for(let k=b;k<b+j;k++)delta[k+j]+=delta[k];
    if(!delta.some(v=>Math.abs(v)>2))out.push({V,L,f,e,aut,delta});
  }
 }
 return out;
}
const catNull0=nullBase0();
function nullLinks0(M,X,force,forbid,minD,maxD,maxNew,cb){
 const wt=v=>{let n=0;while(v){v&=v-1;n++;}return n;};
 if((X&~M)||(force&forbid))return;
 const low=new Int8Array(M+1),high=new Int8Array(M+1);
 const map=new Uint16Array(M+1),back=new Uint16Array(M+1),points=new Uint16Array(M+1);
 const D=new Int8Array(M+1);
 for(let C of catNull0){
   const {V,L,f,e,aut,delta}=C;
   if(V>wt(M)||f.length>maxNew||wt(force)>V||wt(M&~forbid)<V)continue;
   for(let ac=0;ac<=M;ac++){
      if(wt(ac)!==V||force&~ac||forbid&ac)continue;
      let Y=X&ac;
      let first=true;
      for(let z=X&~ac;z;z&=z-1)if(Y&(M^((z&-z)-1)))first=false;
      if(!first)continue;
      low.fill(-2);high.fill(2);
      let good=true;
      for(let s=0;s<=M;s++){
        let u=s&ac;
        if(low[u]<minD[s])low[u]=minD[s];
        if(high[u]>maxD[s])high[u]=maxD[s];
        if(low[u]>high[u]){good=false;break;}
      }
      if(!good||low[0]>-1||high[0]<-1)continue;
      let order=[];
      for(let s=ac&~Y;s;s&=s-1)order.push(s&-s);
      points[0]=0;
      function recur(t,rem,group){
        if(t===order.length){
          let y=Y;
          for(let s=rem;s;s&=s-1){let k=s&-s,j=y&-y;y^=j;back[k]=j;map[j]=k;}
          for(let s=1;s<=M;s++){
            map[s]=map[s&-s]|map[s&(s-1)];
            if(s&~ac)continue;
            let d=delta[map[s]];if(d<low[s]||d>high[s])return;
          }
          for(let s=0;s<=M;s++)D[s]=delta[map[s&ac]];
          for(let s=1;s<=L;s++)back[s]=back[s&-s]|back[s&(s-1)];
          cb({ac,q:f.map(s=>back[s]),e:e.map(s=>back[s]),delta:D});
          return;
        }
        const j=order[t],count=1<<t;
        let untried=rem;
        outer:while(untried){
          let k=untried&-untried;
          for(let p of group)untried&=~p[k];
          back[k]=j;
          for(let a=0;a<count;a++){
            const s=points[a],u=j|s,v=k|map[s],d=delta[v];
            if(d<low[u]||d>high[u])continue outer;
            points[count+a]=u;map[u]=v;
          }
          recur(t+1,rem^k,group.length===1?group:group.filter(p=>p[k]===k));
        }
      }
      recur(0,L,aut);
   }
 }
}


function nullSelect(m,s,v,lo,hi,known,twins,cb){
 const {c,a}=s,r=m^v,M=(1<<mw[r])-1;
 if(subs1[r].some(j=>c[v|j]>5)||subs2[r].some(e=>c[v|e]>2))return;
 let K=null,b;
 if(a[v]){let d=canon(m,v,a,c);K=d.K;b=d.b;if(!K.length)return;}
 else {let L=subs1[r];b=subsets[M].map(u=>L.reduce((m,j,i)=>m|(bit(u,i)?j:0),0));}
 let force=0,forbid=0,X=0;
 for(let j of subs1[M]){
    let e=b[j]|v;
    if(c[e]||lo[e]>=0)force|=j;
    if(hi[e]<0)forbid|=j;
    if(b[j]&twins)X|=j;
 }
 if(force&forbid)return;
 const inv=new Uint16Array(2048),minD=new Int8Array(M+1),maxD=new Int8Array(M+1);
 let test=rng(4,()=>[]);
 for(let w=0;w<=M;w++){
    let t=b[w],l=lo[t|v]-hi[t],r=hi[t|v]-lo[t];
    minD[w]=l;maxD[w]=r;inv[t]=w;if(r-l<4)test[r-l].push(w);
 }
 function run(u){cb({u,ac:b[u.ac],pos:Array.from(u.q,t=>b[t]),inv,Z:XY});}
 if(!K){
   let max=44-known;
   if(twins&&mw[twins]>=3){
     let L=10;
     while(L>=6&&24*L-64+Math.max(0,8*L-60)>6*(43-known))L--;
     max=Math.min(max,2*L-4);
   }
   return nullLinks0(M,X,force,forbid,minD,maxD,max,run);
 }
 const check=test[0].concat(...test.slice(1));
 candidate:for(let u of K){
    if(known+u.q.length>44||(force&~u.ac)||(forbid&u.ac))continue;
    let D=u.delta;
    if(!D){
      D=u.delta=new Int8Array(M+1);D[0]=-1;
      for(let x of subs1[u.ac])D[x]=1;for(let e of u.e)D[e]=-1;for(let t of u.q)D[t]=1;
      for(let s=1;s<=M;s*=2)for(let j=0;j<=M;j+=2*s)for(let y=j;y<j+s;y++)D[y+s]+=D[y];
      u.bad=D.some(v=>Math.abs(v)>2);
    }
    if(u.bad)continue;
    for(let w of check)if(D[w]<minD[w]||D[w]>maxD[w])continue candidate;
    run(u);
 }
}


const singleMap=new Map(),forest=[];
function sigSingle(a,d,K){
 const vec=[];for(let v of K)if(v)vec.push(v);
 return a+"."+d+":"+vec.sort((a,b)=>a-b).join(".");
}
const markedSingle=(i,j,k)=>[i,j,k].sort((a,b)=>a-b).join(".");
function prepareSingle(){
 if(singleMap.size)return;
 let wt=rng(4096,pop);
 for(let m of [1]){
  let {C}=setup(m);
  for(let {faces,V} of C){
   const L=(1<<V)-1,ord=L^7,F=faces.filter(t=>t!==7),K=new Int32Array(V),count=new Uint8Array(4096),open=[];
   
   let delta=new Int8Array(L+1),id=forest.length;
   for(let t of F)for(let s=t;s;s=(s-1)&t)delta[s]++;
   for(let s=7;s;s=(s-1)&7)delta[s]-=m;
   delta[0]=-1;
   for(let i=1;i<=L;i++){
     if(wt[i]===1)delta[i]>>=2;
     if(wt[i]===2)delta[i]=-delta[i]/2;
   }
   for(let x=1;x<=L;x*=2)for(let s=0;s<=L;s++)if(s&x)delta[s]+=delta[s^x];
   forest.push({F,L,delta,m});
   for(let U=ord;U;U=(U-1)&ord){
    let a=wt[U];if(a>5)continue;
    K.fill(0);let d=0;
    for(let t of F)if(t&U){
      d++;let r=t&~U;
      for(let u=r;u;u&=u-1)K[idx(u)]+=1<<24;
      if(wt[r]===2&&count[r]++===0)open.push(r);
    }
    for(let p of open){
      let h=1<<(4*count[p]-4);count[p]=0;
      K[idx(p)]+=h;K[idx(p^(p&-p))]+=h;
    }
    open.length=0;
    let key=sigSingle(a,d,K),L=singleMap.get(key);
    if(!L)singleMap.set(key,L=new Map());
    let tri=markedSingle(K[0],K[1],K[2]),list=L.get(tri);
    if(!list)L.set(tri,list=[]);
    list.push((id<<12)|U);
   }
  }
 }
}
const roleCache=new Map();
function rolePairs(m,Z){
 let k=2048*m+Z,r=roleCache.get(k);if(r)return r;
 r=[];
 for(let p of subsets[m^Z]){
   let R=Z|p;if(mw[R]<5||mw[R]>7)continue;
   for(let g of subs4[R])for(let h of subs4[R])if(g<h&&(g|h)===R)r.push(g,h);
 }
 if(roleCache.size>16)roleCache.clear();roleCache.set(k,r);return r;
}
function geoSingle(m,c,a,lo,hi,P,Z,ph){
 if(mw[Z]>7||!within(Z,m)||P>43)return false;
 prepareSingle();
 const cand=rolePairs(m,Z),U=subs1[m],E=subs2[m],allow=[],bad=[],keys=[];
 let must=0;
 for(let e of E){
   let k=0;for(let j of subs1[m^e])k+=c[e|j]&1;
   let pri=+(e===XY),d=edgeGeo(c[e]+2*pri,k>>1,lo[e],hi[e],44-P,pri)[7];
   if(!d)return false;allow[e]=d.mask;
   if(!(d.mask&1)){must|=e;bad.push(e);}
 }
 if(mw[must|Z]>7)return false;
 for(let v of subs1[m&511])if(a[v]){
   let K=[],vec=[];
   for(let i of subs1[m^v]){
     let x=c[v|i]<<24;
     for(let j of subs1[m^v^i]){
       let n=c[v|i|j];if(n)x+=1<<(4*n-4);
     }
     K[i]=x;vec.push(x);
   }
   let L=singleMap.get(sigSingle(a[v],c[v],vec));
   keys[v]={K,L,F:ph.filter(p=>p&v).map(p=>p^v)};
 }
 const tests=[];
 function unitBudget(g,h){
   let hiA=0,loT=0;
   for(let e of subs2[g]){if(hi[e]>=0)hiA++;}
   for(let t of subs3[g])loT+=Math.floor(c[t]/2)-within(t,h);
   if(hiA-loT<4+lo[g])return false;
   for(let v of subs1[(g&~h)&511])if(P+9-c[v]>43)return false;
   return true;
 }
 outer:for(let k=0;k<cand.length;k+=2){
   let g=cand[k],h=cand[k+1];
   if(!within(must,g|h))continue;
   for(let e of bad)if(!within(e,g)&&!within(e,h))continue outer;
   for(let e of subs2[g])if(!bit(allow[e],1+within(e,h)))continue outer;
   for(let e of subs2[h])if(!bit(allow[e],1+within(e,g)))continue outer;
   let side=+unitBudget(g,h)+2*unitBudget(h,g);if(!side)continue;
   for(let v of subs1[(g^h)&511])if(a[v]){
     let q=(v&g)?g:h;
     if(!((q===g?1:2)&side))continue;
     if(tests[q]===undefined)tests[q]=0;
     if(tests[q]&v){side&=q===g?2:1;if(!side)continue outer;continue;}
     if(tests[q]&(v<<11))continue;
     let {K,L,F}=keys[v],S=subs1[q^v];
     let list=L&&L.get(markedSingle(K[S[0]],K[S[1]],K[S[2]]));
     if(list&&mw[m]>=9)list=filterOnce(list,F,8191^m,q^v);
     if(!list||(mw[m]>=9&&!exactSingle(list,m,c,a,lo,hi,P,v,K,S,F))){
       tests[q]|=v;side&=q===g?2:1;if(!side)continue outer;continue;
     }
     tests[q]|=v<<11;
   }
   return true;
 }
 return false;
}

function touchKey(F,U,T){
 let H=new Int32Array(13),seen=0;
 for(let f of F)if(f&U){
   seen|=f;
   for(let q=f;q;q&=q-1){
     let j=q&-q,r=f^j,d=pop(r&U)*3+pop(r&T);
     H[idx(j)]+=1<<(3*d);
   }
 }
 let h=[];
 for(let z=seen;z;z&=z-1){
   let x=z&-z;
   h.push(H[idx(x)]+(x&U?1<<26:x&T?1<<25:0));
 }
 return h.sort((a,b)=>a-b).join(".");
}
function filterOnce(list,F,U,T){
 if(!list.proj){
   let M=list.proj=new Map();
   for(let token of list){
     let k=touchKey(forest[token>>12].F,token&4095,7),arr=M.get(k);
     if(!arr)M.set(k,arr=[]);arr.push(token);
   }
 }
 return list.proj.get(touchKey(F,U,T));
}
function exactSingle(list,m,c,a,lo,hi,P,v,K,S,prior){
 let OLD=0;for(let t of prior)OLD|=t&~m;
 if(pop(OLD)!==a[v]||prior.length!==c[v])throw Error('prior incidence');
 let old=[];for(let z=OLD;z;z&=z-1)old.push(z&-z);
 let A=[...S,...subs1[m^v].filter(i=>!S.includes(i)&&(K[i]||a[i]||(i&XY)))],nf=A.length;
 for(let i of subs1[m^v])if(!A.includes(i))A.push(i);
 let nn=1<<A.length;
 const low=new Int8Array(nn),high=new Int8Array(nn),at=new Uint16Array(nn),place=new Uint16Array(A.length);
 for(let i=1;i<nn;i++){
   let t=at[i]=at[i&(i-1)]|A[idx(i)];
   low[i]=lo[t|v]-hi[t];high[i]=hi[t|v]-lo[t];
 }
 if(nf<A.length){
  let shift=1<<nf,Q=(nn>>nf)-1;
  for(let i=0;i<shift;i++)for(let k=0;k<=A.length-nf;k++){
    let l=3,h=-3;
    for(let s=0;s<=Q;s++)if(mw[s]===k){let p=i|(s<<nf);l=Math.min(l,low[p]);h=Math.max(h,high[p]);}
    for(let s=0;s<=Q;s++)if(mw[s]===k){let p=i|(s<<nf);low[p]=l;high[p]=h;}
  }
 }
 let code=new Int32Array(12),E=new Uint8Array(4096),used=[];
 for(let token of list){
    const U=token&4095,{L,F,delta}=forest[token>>12],M=L^U;
    if(pop(M)>mw[m]-1||F.length-c[v]+P>43)continue;
    code.fill(0);for(let p of used)E[p]=0;used.length=0;
    for(let t of F)if(t&U){
      let r=t&~U;
      for(let j=r;j;j&=j-1)code[idx(j)]+=1<<24;
      if(pop(r)===2&&E[r]++===0)used.push(r);
    }
    for(let p of used){
      let h=1<<(4*E[p]-4);code[idx(p)]+=h;code[idx(p&(p-1))]+=h;
    }
    at[0]=0;
    if(assign(0,M))return true;
    function assign(d,R){
      if(d===A.length){
        let map=[];
        for(let j=0;j<d;j++)map[A[j]]=place[j];
        function checkOld(h,M){
          if(h===old.length){
             for(let f of prior){
               let t=0;for(let s=f;s;s&=s-1)t|=map[s&-s];
               if(!F.includes(t))return false;
             }
             return true;
          }
          for(let n=M;n;n&=n-1){map[old[h]]=n&-n;if(checkOld(h+1,M^(n&-n)))return true;}
          return false;
        }
        return checkOld(0,U);
      }
      let x=A[d],B=1<<d,avail=d<3?R&7:R&~7;
      if(d>=nf)return step(R&-R);
      for(let h=avail;h;h&=h-1)if(step(h&-h))return true;
      return d>=3&&pop(R)<mw[m]-1-d&&step(0);
      function step(f){
         if((f?code[idx(f)]:0)!==K[x])return false;
         for(let j=0;j<d;j++){
           let h=f&&place[j]?E[f|place[j]]:0;if(h!==c[v|x|A[j]])return false;
         }
         for(let i=0;i<B;i++){
           let p=i|B,y=at[p]=at[i]|f,dv=delta[y];
           if(dv<low[p]||dv>high[p])return false;
         }
         place[d]=f;return assign(d+1,R^f);
      }
    }
 }
 return false;
}
function stage(){
 return {calls:rng(5,()=>0),dyn:rng(4,()=>0),tested:rng(4,()=>0),range:rng(4,()=>0),tail:rng(8,()=>0),peak:0};
}
function extend(s,B,C,stat,cap=1e9){
 const c=s.c,a=s.a,ph=s.ph;
 let vMask=0,nMask=0,vis=[],chosen=[],ctr=0;
 for(let i=0;i<9;i++)if(C[i]===null)nMask|=1<<i;else if(C[i].length)vMask|=1<<i;
 const low=rng(5,()=>new Int8Array(2048)),high=rng(5,()=>new Int8Array(2048));
 const seen=new Uint8Array(2048),lookup=C.map(()=>[]);
 function group(i,j){
    if(!lookup[i][j]){
      let L=new Map();
      for(let v of C[i]){let k=v.W[j];if(!L.has(k))L.set(k,[]);L.get(k).push(v);}
      lookup[i][j]=L;
    }
    return lookup[i][j];
 }
 function go(m,Z,known,base,lo,hi,d,floor=0){
   if(mw[Z]>7||!within(Z,m))return;
   stat.calls[d]++;
   if(d===4)return verify7({a,c,m,lo,hi,known,base,need:XY},stat);
   
   let V=0,Q=[];
   for(let v of subs1[m&vMask]){
     let i=idx(v),L=C[i];
     for(let j of vis){
       let A=group(i,j).get(chosen[j].W[i]);
       if(!A){L=[];break;}
       if(A.length<L.length)L=A;
     }
     if(!L.length){Z|=v;if(mw[Z]>7)return;continue;}
     V|=v;Q.push({v,L});
   }
   Q.sort((x,y)=>x.L.length-y.L.length);
   for(let {v,L} of Q){
     let U=Z&v?0:Z,i=idx(v);
     if(U)outer:for(let u of L){
       for(let j of vis)if(u.W[j]!==chosen[j].W[i])continue outer;
       if(mw[U|u.Z]>7||!within(u.Z,m))continue;
       vis.push(i);chosen[i]=u;
       step(v,u,U|u.Z);vis.pop();
     }
     Z|=v;if(mw[Z]>7)return;
   }
   
   if((m&nMask)&&!geoSingle(m,c,a,lo,hi,known,Z,ph))return;
   for(let v of subs1[m&nMask].slice().sort((u,v)=>a[v]-a[u]||c[v]-c[u]||u-v)){
     let U=Z&v?0:Z;
     if(U){
       stat.dyn[d]++;
       nullSelect(m,s,v,lo,hi,known,d===0?nMask^v:0,u=>step(v,u,U));
       if(d===0)return;
     }
     Z|=v;if(mw[Z]>7)return;
   }
   if(mw[Z]<=7)throw Error('missing ordinary label');
   function step(v,u,Z){
     let next=floor;
     if(nMask&v){
       let L=a[v]+mw[u.ac];
       if(L<floor)return;
       if(d===0&&mw[nMask]>=4){
         if(a[v]||c[v])throw Error('non-null');
         next=L;let ok=false;
         for(let T of subs3[nMask^v]){
            let r=mw[T&u.ac],b=-4*r,m=0;
            for(let t of u.pos){let j=mw[t&T];b+=j;if(j===0||j===3)m++;}
            if(24*L-40-8*r+Math.max(0,8*L-54-2*b)+2*m<=6*(43-known)){ok=true;break;}
         }
         if(!ok)return;
       }
     }
     stat.tested[d]++;if(++ctr>cap)throw Error('step guard');
     let M=m^v,newQ=[],count=known;
     for(let t of u.pos)if(!(t&~M)){
       if(++count>44)return;
       newQ.push(t);
       if(c[t]>=2&&mw[Z|=t]>7)return;
       for(let e of subs2[t]){
         if(e===XY&&lo[XY]===-1&&c[e]>=5)return;
         if(e!==XY&&c[e]>=5&&mw[Z|=e]>7)return;
       }
     }
     
     let odd=0;for(let t of subs3[M])odd+=c[t]&1;
     for(let t of newQ)odd+=1-2*(c[t]&1);
     if(odd>4*(44-count))return;
     let left=base-mw[u.ac&M];
     if(left< -1||left>subs2[M].length)return;
     let L=low[d],H=high[d],D=u.u.delta;
     for(let t of subsets[M]){
       let w=D[u.inv[t]],l=Math.max(lo[t],lo[t|v]-w),h=Math.min(hi[t],hi[t|v]-w);
       if(l>h)return;
       L[t]=l;H[t]=h;
     }
     stat.range[d]++;
     for(let t of newQ){ph.push(v|t);c[t]++;for(let e of subs2[t])c[e]++;for(let y of subs1[t])c[y]++;}
     for(let y of subs1[u.ac&M])a[y]++;
     let ok=true;
     for(let t of newQ)for(let e of subs2[t]){
       let z=c[e];
       if(z>9||z>5&&L[e]===-1&&H[e]===-1)ok=false;
       if(z>5)Z|=e;
     }
     if(ok&&mw[Z]<=7){
       if(d===3||(nMask&&(M&nMask))){
         let b=bounds(M,c,a,L,H,count,left,Z);Z=b?b.Z:0;
       }
       if(Z)go(M,Z,count,left,L,H,d+1,next);
     }
     for(let y of subs1[u.ac&M])a[y]--;
     for(let t of newQ){ph.pop();c[t]--;for(let e of subs2[t])c[e]--;for(let y of subs1[t])c[y]--;}
   }
 }
 go(JALL,B.Z|(511^(vMask|nMask)),s.known,s.base,s.lo,s.hi,0);
 stat.peak=Math.max(stat.peak,ctr);
}

const firstMagnitude=2;
function run(i,lower=0,upper=Infinity){
 let {q,r}=prep(2)[i],tie=0,n=0,bad=[0,0,0,0],arc=0,stat=stage();
 let head=emit(q,r,(q,A,G)=>{
  if(!tied(A,G))return;let k=tie++;if(k<lower||k>=upper)return;
  let s=seed(q,A,G);if(typeof s==='number'){bad[s]++;return;}
  let B=bounds(JALL,s.c,s.a,s.lo,s.hi,s.known,s.base,XY);if(!B)return;
  n++;
  let T=pruneD(s,B);if(!T.rem)return;
  arc++;
  try{extend(s,B,T.C,stat);}catch(e){throw Error('root '+i+', tie '+k+': '+e);}
 });
 return {i,head,tie,bad,n,arc,...stat};
}
function main(argv){
 let R=prep(2);
 if(argv[0]==='range')return [run(Number(argv[1]),Number(argv[2]),Number(argv[3]))];
 const ids=argv.length?argv.map(Number):rng(R.length);
 return ids.map(i=>run(i));
}



console.log(JSON.stringify(main(process.argv.slice(2))));
