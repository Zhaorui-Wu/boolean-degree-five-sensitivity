"use strict";
// Three negative quartics, each weight 1 or 2, one with three private labels.
// Connected Venn types 0011,0012,0013,1000,1001,1002.
// node privateMix.js [firstMagnitude [index [lo hi]]]
// Relative to private3.js the residual unsigned support includes positives and units, not doubles.
let firstMagnitude=1;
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
const maps=perm(V).filter(p=>p[3]===3).map(p=>{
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
   if(H.slice(0,3).some(h=>!h.length))continue; H[3]=[];
   out.push({m,z,r,F,H});
  }
 }
 return out;
}
function cols4(q){
 let out=[],{r,z,F,m}=q;
 for(let a=0;a<16;a++)for(let w=0;w<64;w++){
   if(P.some((p,k)=>bit(w,k)&&!within(p,a|8)))continue;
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
  for(let {i,e} of row.slice(0,3))e.forEach((g,j)=>{
    let h=new Set(H[i].map(x=>x.sig[j]));sig[g]=sig[g]?new Set([...sig[g]].filter(t=>h.has(t))):h;
  });
  for(let {i,e} of row.slice(0,3)){
   let have=new Set(A.map(t=>t.codes[i]));
   H[i]=H[i].filter(x=>e.every((g,j)=>sig[g].has(x.sig[j]))&&x.ext.every(k=>have.has(k)));
   if(!H[i].length)return null;
   let can=new Set(H[i].flatMap(x=>x.ext));
   A=A.filter(t=>can.has(t.codes[i]));
  }
 }
 return {A,H};
}

const V3=[0,1,2];
function reduce3(q){
 const r=trim(q);if(!r)return null;
 let M=new Map();
 for(let a of r.A){
  let key=(a.a&7)*1024+a.w*16+a.s;
  if(!M.has(key))M.set(key,{...a,a:a.a&7,pMask:0});
  M.get(key).pMask|=1<<bit(a.a,3);
 }
 r.A=[...M.values()];return r;
}
function tuples(q,R,cb){
 let n=0,H=R.H,sel=[],signature=[],dcount=[];
 let order=V3.slice().sort((i,j)=>H[i].length-H[j].length);
 function go(k){
   if(k===3){n++;if(cb)cb(sel);return;}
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
    for(let i=0;i<3;i++){
     let prev=-1;
     for(let k of h[i].ext)if(k!==prev&&left[i][k]){
      prev=k;
      let L=[];
      for(let j of lists[i][k])if(!blocked[j]){
       let c=A[j].codes;
       if(left[0][c[0]]&&left[1][c[1]]&&left[2][c[2]])L.push(j);
      }
      if(!L.length)return;
      if(L.length<cap){best=L;cap=L.length;}
     }
    }
    if(best===null)throw Error('incomplete');
    for(let j of best){
     let c=A[j].codes;
     for(let i=0;i<3;i++)left[i][c[i]]--;
     solution.push(j);go(d+1);solution.pop();
     for(let i=0;i<3;i++)left[i][c[i]]++;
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
   let q=[0,0,0,0],t=new Set(),faces=[];
   for(let p of L){
    const E=tr(p&511),a=p>>9;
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
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){
    let H=new Set(G[i].map(g=>g.q[j]));
    G[j]=G[j].filter(g=>H.has(g.q[i]));
    if(!G[j].length)return 0;
   }
 }
 let count=0,O=V3.slice().sort((i,j)=>G[i].length-G[j].length),sel=[];
 function go(k){
   if(k===3){count++;if(cb)cb(q,A,sel);return;}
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
 let M=[];
 joinStars(q,r,(h,A)=>M.push([h.map((x,i)=>r.H[i].indexOf(x)),A.map(x=>r.A.indexOf(x))]));
 const ids=canonM(q,r,M);
 let matched=0,max=0,any=0;
 for(let k of ids.slice(range[0],range[1])){
  let n=match(q,M[k],r,cb);matched+=n;max=Math.max(max,n);if(n)any++;
 }
 return [q.z,q.r.join(''),M.length,ids.length,any,matched,max];
}
const ee=EP.map(p=>rng(9).filter(j=>bit(p,j))),pp=P.map(p=>V.filter(j=>bit(p,j)));
function init(q,r){
 const cols=r.A,n=cols.length,cache=new Int16Array(n*n*512);
 cols.forEach((u,j)=>{
  u.id=j;
  u.wt=all.map(S=>pop(u.a&S)-pop(u.w&pm[S])+pop(u.s&tm[S]));
  u.vx=2*pop(u.w&56)-pop(u.s&7);
 });
 return function allowed(a,c,d,w){
   let key=((a.id*n+c.id)*8+d)*64+w;
   if(cache[key])return cache[key]-1;
   let lo=0,hi=0,l=0,h=0;
   for(let S=1;S<8;S++){
    let X=S|8;
    let delta=q.F[S]-1+a.wt[S]+c.wt[S]-pop(S&d)+pop(pm[S]&w);
    if(delta<lo)lo=delta;if(delta>hi)hi=delta;
    let delta2=q.F[X]+a.wt[X]+c.wt[X]-pop(S&d)+pop(pm[X]&w);
    if(delta2<l)l=delta2;if(delta2>h)h=delta2;
   }
   const v=2*pop(d)-pop(w&7),b=pop(w&56);
   let g=(lo>=0&&hi<=2&&v<=5?1:0)|(lo>=-1&&hi<=1&&v<=9?2:0);
   if(h-l>2||!g){cache[key]=1;return 0;}
   const xlo=-1-l,xhi=1-h;
   // Can x,y,z fail to be contained in R?
   let free=false;
   if(b<3&&v<=5)for(let i=0;i<=1;i++)if(bit(a.pMask,i))for(let j=0;j<=1;j++)if(bit(c.pMask,j))
    for(let k=0;k<=1;k++)if(bit(g,k)&&(!v||k))for(let t=+!!b;t<=k;t++){
     const p=-2+i+j+k-t;
     if(xlo<=p&&p<=xhi)free=true;
    }
   const code=g|(free?0:4)|((xlo+1)<<3)|((xhi+1)<<5);
   cache[key]=code+1;
   return code;
 };
}
function pairTest(q,A,G,allowed){
 const t=new Uint8Array(512),e=new Uint8Array(512),b=new Uint8Array(512);
 let positive=0;
 for(let i of V3){
   for(let p of G[i].t)t[p]|=1<<i;
   for(let p of G[i].faces){b[p]|=1<<i;positive++;}
 }
 let k=0,need=0,active=0,free=0;
 for(let y=0;y<9;y++){
  let a=A[y];k+=pop(a.a);positive+=pop(a.s);
  if(a.vx>5||a.vx&&a.pMask===1||a.pMask===1&&(a.w&56))need|=1<<y;
  active+=+(a.pMask===2);free+=+(a.pMask===3);
 }
 if(pop(need)>6)return 1;
 for(let i=0;i<6;i++){
  const [u,v]=pp[i],f=G[u].q[v];
  if(!f)continue;
  for(let j=f,l=0;j;j=Math.floor(j/2),l++)if(j%2){e[EP[l]]|=1<<i;positive++;}
 }
 const g=new Uint8Array(512),inc=new Int8Array(512);
 for(let i=0;i<36;i++){
   const p=EP[i],[y,z]=ee[i],d=t[p],w=e[p];
   const v=2*pop(d)-pop(w&7);inc[p]=v;
   let mask=allowed(A[y],A[z],d,w);
   if(!mask)return 2;
   if(mask&4){need|=p;if(pop(need)>6)return 3;}
   g[p]=mask;
   if((mask&3)===2)active++;else if((mask&3)===3)free++;
 }
 for(let p of ET)if(pop(b[p])>2){need|=p;if(pop(need)>6)return 4;}
 let exact=50-pop(63&~q.z)-k;
 if(active>exact+1||active+free<exact)return 5;
 return {g,t,e,b,inc,need,k,positive,active,free,exact};
}
function pAll(q,A,G,t){
 const low=new Int16Array(1024),high=new Int16Array(1024);
 low.fill(-1);high.fill(1);
 const row=new Int16Array(512);
 for(let X=1;X<16;X++)if(X!==8){
   const k=X&8?512:0;
   row.fill(0);
   row[0]=q.F[X]-(k?0:1);
   for(let j=0;j<9;j++)row[1<<j]=A[j].wt[X];
   for(let p of EP)row[p]=-pop(X&t.t[p])+pop(pm[X]&t.e[p]);
   for(let p of ET)row[p]=pop(X&t.b[p]);
   for(let s=1;s<512;s*=2)for(let j=0;j<512;j+=s+s)for(let y=0;y<s;y++)row[j+s+y]+=row[j+y];
   for(let u=0;u<512;u++){
    let w=row[u],z=u|k;
    if(-1-w>low[z])low[z]=-1-w;
    if(1-w<high[z])high[z]=1-w;
    if(high[z]<low[z])return null;
   }
 }
 return {low,high};
}
function tied(A,t){
 const last=[];
 for(let y=0;y<9;y++){
  const j=A[y].id;
  if(last[j]===undefined&&!A.slice(y+1).some(a=>a.id===j))continue;
  let bits=[];
  for(let x=0;x<9;x++)if(y!==x){
    const p=(1<<x)|(1<<y);bits.push(A[x].id*512+t.t[p]*64+t.e[p]);
  }
  const code=String.fromCharCode(...bits.sort((x,y)=>x-y));
  if(last[j]!==undefined&&code<last[j])return false;
  last[j]=code;
 }
 return true;
}
function scan(q,r,cb,range){
 const cache=init(q,r);let stats=rng(8,()=>0);
 const s=emit(q,r,(q,A,G)=>{
  let t=pairTest(q,A,G,cache);
  if(typeof t==='number'){stats[t-1]++;return;}
  stats[5]++;
  if(!tied(A,t))return;
  stats[7]++;
  let p=pAll(q,A,G,t);if(!p)return;
  stats[6]++;
  if(cb)cb(q,A,G,t,p);
 },range);
 return s.concat([stats]);
}


const idx=u=>31-Math.clz32(u&-u);
const mw=rng(1024,pop),subsets=rng(1024,s=>rng(1024).filter(i=>within(i,s)));
const subs2=subsets.map(u=>u.filter(i=>mw[i]===2)),subs3=subsets.map(u=>u.filter(i=>mw[i]===3)),subs4=subsets.map(u=>u.filter(i=>mw[i]===4)),subs1=subsets.map(u=>u.filter(i=>mw[i]===1));
function start(q,A,d,p){
 let c=new Int8Array(1024),a=new Int8Array(1024);
 for(let j=0;j<9;j++){
   const u=1<<j,r=A[j];
   a[u]=mw[r.a];
   c[u]=mw[r.s];c[u|512]=r.vx;
   c[512]+=mw[r.s&7];
 }
 for(let b of EP){
  c[b]=d.inc[b];c[b+512]=mw[d.e[b]&56];
  for(let u of subs1[b])c[u]+=mw[d.e[b]];
  c[512]+=c[b+512];
 }
 for(let t of ET){
  c[t]=mw[d.b[t]];for(let u of subs1[t])c[u]+=c[t];
 }
 a[512]=3-mw[q.z&56];c[512]-=q.m;
 return {c,a,known:d.positive,base:d.exact,lo:p.low,hi:p.high,need:d.need};
}

const lcache=new Map(),statscache=[];
function canon(m,v,a,c){
 let z=m^v,n=mw[z],L=subs1[z],g=L.map(j=>c[v|j]),k=L.map((j,i)=>g[i]*1e5+L.reduce((s,u,w)=>s+(u===j?0:c[v|j|u]*(1<<2*g[w])),0));
 let O=rng(n).sort((i,j)=>k[j]-k[i]||i-j).map(i=>L[i]);
 let M=(1<<n)-1,inv=new Uint16Array(1024),D=new Int8Array(512),E=new Int8Array(512);
 const b=new Uint16Array(512);
 for(let i=0;i<n;i++){b[1<<i]=O[i];inv[O[i]]=1<<i;D[1<<i]=c[v|O[i]];}
 for(let s=1;s<=M;s++)b[s]=b[s&-s]|b[s&(s-1)];
 for(let e of subs2[M])E[e]=c[v|b[e]];
 let key=String.fromCharCode(a[v],c[v],n,...subs1[M].map(j=>D[j]),...subs2[M].map(e=>E[e]));
 let K=lcache.get(key);if(!K){K=makeLC(M,a[v],c[v],D,E);lcache.set(key,K);}
 return {K,b,O,inv,M};
}
function makeLC(M,a0,c0,D,E){
 let J=subs1[M],P=subs2[M],T=subs3[M];
 const use=new Uint8Array(512),Y=[],ans=[],seen=new Set();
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
    let z=512,h=512;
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

const boundMemo=new Map();
function edgeBound(h,d,lo,hi,K){
 const key=((((h*6+d)*3+lo+1)*3+hi+1)*10)+Math.min(9,K);
 let out=boundMemo.get(key);if(out)return out;
 let Z=[10,10],nmin=3,nmax=-1;
 for(let n=0;n<=2;n++)for(let a=0;a<=1;a++)if(lo<=a-1&&a-1<=hi)for(let b=0;b<=1;b++){
   let u=4*a+b+2*n,r=u-h;
   if(u===1||u===2||r<d||r>K||(!d&&(r===1||r===2)))continue;
   if(h>0&&!d&&!n&&r)continue;
   Z[a]=Math.min(Z[a],r);nmin=Math.min(nmin,n);nmax=Math.max(nmax,n);
 }
 out={z0:Z[0],z1:Z[1],r:Math.min(...Z),nmin,nmax};
 boundMemo.set(key,out);return out;
}
function bounds(m,c,a,lo,hi,known,base,need){
 const U=subs1[m],E=subs2[m],T=subs3[m],K=42+firstMagnitude-known;
 if(K<0||base>E.length||base< -1)return null;
 need|=512;
 let odd=0,forced=0,possible=0,minimum=0,mandatory=0,possibleN=0;
 for(let t of T){odd+=c[t]&1;if(c[t]>2)need|=t;}
 if(odd>4*K)return null;
 let va=new Uint8Array(1024),vr=new Uint8Array(1024),vn=new Uint8Array(1024),vx=new Uint8Array(1024);
 let increment=[];
 for(let e of E){
   let n=0;
   for(let j of subs1[m^e])n+=c[e|j]&1;
   if(n&1)throw Error('malformed parity');
   let t=edgeBound(c[e],n>>1,lo[e],hi[e],K);
   if(t.nmax<0)return null;
   if(t.nmin)need|=e;
   mandatory+=t.nmin;possibleN+=t.nmax;
   if(t.z0>9)forced++;
   if(t.z1<=9){possible++;if(t.z0<=9)increment.push(t.z1-t.r);}
   minimum+=t.r;
   for(let j of subs1[e]){
    va[j]+=t.z0>9;vr[j]+=t.r;vn[j]+=t.nmin;vx[j]+=t.nmax;
   }
 }
 if(mw[need]>7||mandatory>12||possibleN<12||forced>base+1||possible<base)return null;
 increment.sort((x,y)=>x-y);
 for(let j=0;j<base-forced;j++)minimum+=increment[j];
 if(minimum>6*K)return null;
 let total=0,required=0,can=0,must=0;
 for(let v of U){
   const L=Math.max(6,a[v]+va[v]),f=2*L-4-c[v];
   let n=Math.max(+(!!(v&need)),Math.ceil(vn[v]/3));
   let h=Math.min(2,Math.floor(vx[v]/3),Math.floor((K-f)/2));
   if(h<n)return null;
   let u=Math.max(f+2*n,Math.ceil(vr[v]/3));
   if((u+c[v])&1)u++;
   if(u>K)return null;
   total+=u;required+=n;can+=h;
   if(n)need|=v;if(!h)must|=v;
 }
 if(total>4*K||required>8||can<8||mw[need]>7)return null;
 return {need,must};
}

function stats0(){
 return {calls:[0,0,0,0],visit:[0,0,0],moves:[0,0,0],closed:[0,0,0],alive:[0,0,0],left:{},tail:Array(8).fill(0)};
}
function peel(S,stat,tail=()=>{},cap=1e8){
 const {a,c}=S;
 const incW=(d,t)=>{for(let u of subs1[t])c[u]+=d;for(let e of subs2[t])c[e]+=d;c[t]+=d};
 let count=0;
 function go(m,lo,hi,known,base,need,level){
  stat.calls[level]++;
  const U=subs1[m],E=subs2[m],T3=subs3[m];
  let B=bounds(m,c,a,lo,hi,known,base,need);
  if(!B)return;
  need=B.need;
  if(level===3){
    stat.left[known]=(stat.left[known]||0)+1;
    return tail({a,c,m,lo,hi,known,base,need});
  }
  let seq=U.filter(v=>!(v&need));
  let nulls=0;
  for(let v of seq)if(!a[v]&&!c[v]&&E.every(e=>!(e&v)||!c[e])&&T3.every(t=>!(t&v)||!c[t])&&subsets[m^v].every(u=>lo[u]===lo[u|v]&&hi[u]===hi[u|v]))nulls|=v;
  seq.sort((v,w)=>a[w]-a[v]||c[w]-c[v]||+(!!(v&nulls))-(!!(w&nulls))||v-w);
  for(let v of seq){
    stat.moves[level]++;
    const z=m^v,J=subs1[z];
    let force=0,forbid=0;
    for(let j of J){
      if(c[v|j]||lo[v|j]>=0)force|=j;
      if(hi[v|j]<0)forbid|=j;
    }
    if(!(force&forbid)){
     const {K:K0,b,M,inv}=canon(m,v,a,c);
     let twin=0;for(let j of subs1[nulls&~v])twin|=inv[j];
     let K=quotient(K0,twin);
     if(K.length){
     const lc=subsets[M];
     const low=new Int8Array(1024),high=new Int8Array(1024);
     let test=rng(4,()=>[]);
     const minD=new Int8Array(M+1),maxD=new Int8Array(M+1);
     for(let w of lc){
       let t=b[w],l=lo[t|v]-hi[t],h=hi[t|v]-lo[t];
       minD[w]=l;maxD[w]=h;if(h-l<4)test[h-l].push(w);
     }
     const check=test[0].concat(...test.slice(1));
     candidate:for(let u of K){
       if(++count>cap)throw Error('peel budget: '+JSON.stringify({m,stat}));stat.visit[level]++;
       if(known+u.q.length>42+firstMagnitude)continue;
       let ac=b[u.ac];
       if((force&~ac)||(forbid&ac))continue;
       stat.closed[level]++;
       let D=u.delta;
       if(!D){
         D=u.delta=new Int8Array(M+1);D[0]=-1;
         for(let x of subs1[u.ac])D[x]=1;for(let e of u.e)D[e]=-1;for(let t of u.q)D[t]=1;
         for(let s=1;s<=M;s*=2)for(let j=0;j<=M;j+=2*s)for(let y=j;y<j+s;y++)D[y+s]+=D[y];
         u.bad=D.some(v=>Math.abs(v)>2);
       }
       if(u.bad)continue;
       for(let w of check)if(D[w]<minD[w]||D[w]>maxD[w])continue candidate;
       for(let w of lc){
         let idx=b[w];
         low[idx]=Math.max(lo[idx],lo[idx|v]-D[w]);
         high[idx]=Math.min(hi[idx],hi[idx|v]-D[w]);
       }
       stat.alive[level]++;
       for(let j of subs1[ac])a[j]++;
       for(let t of u.q)incW(1,b[t]);
       go(z,low,high,known+u.q.length,base-mw[ac],need,level+1);
       for(let t of u.q)incW(-1,b[t]);
       for(let j of subs1[ac])a[j]--;
     }
    }
    }
    if(v&nulls||v&B.must)break;
    need|=v;
    if(mw[need]>7)break;
  }
 }
 go(1023,S.lo,S.hi,S.known,S.base,S.need,0);
 return count;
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
const par6=new Int32Array(32768),wei6=new Uint8Array(32768);
for(let x=1;x<32768;x++){let i=idx(x);par6[x]=par6[x^(1<<i)]^V6[i];wei6[x]=wei6[x&(x-1)]+1;}
const tailCache=new Map();
function tails(B,w){
 let key=B*64+w;if(tailCache.has(key))return tailCache.get(key);
 let list=[];
 for(let z=0;z<32768;z++)if(wei6[z]<=w){
  let y=B^par6[z];if(pop(y)+wei6[z]!==w)continue;
  let D=new Int8Array(128),S=[];
  for(let p=z;p;p&=p-1)S.push(Q6[idx(p)]);
  for(let p=y;p;p&=p-1)S.push(X7|T6[idx(p)]);
  for(let q of S){D[q]=1;for(let t of subs3[q])D[t]++;for(let e of subs2[q])D[e]++;}
  list.push(D);
 }
 if(tailCache.size>=2500)tailCache.clear();tailCache.set(key,list);return list;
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
      if(u===1||u===2||u>9)continue outer;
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

function packet(i,lo=0,hi=Infinity){
 const {q,r}=prep(firstMagnitude)[i],z=stats0();
 let peak=0;
 const first=scan(q,r,(q,A,G,d,p)=>{
    const s=start(q,A,d,p);
    let cost=peel(s,z,o=>verify7(o,z));
    peak=Math.max(peak,cost);
 },[lo,hi]);
 if(lo>first[3]||lo===first[3]&&first[3]>0||lo>=hi||lo<0)throw Error('bad interval');
 if(z.calls[0]!==first[7][6])throw Error('lost stars');
 return {firstMagnitude,index:i,lo,hi:Math.min(hi,first[3]),first,z,peak};
}
function run(args){
 if(![0,1,2,4].includes(args.length)||!args.every(Number.isInteger))throw Error('arguments');
 let out=[];
 for(let mx of args.length?[args[0]]:[1,2]){
   if(mx!==1&&mx!==2)throw Error('magnitude');
   firstMagnitude=mx;
   let n=prep(mx).length;
   if(n!==(mx===1?8:27))throw Error('unexpected number of roots');
   for(let i of args.length>1?[args[1]]:rng(n)){
    if(i<0||i>=n)throw Error('root index');
    out.push(packet(i,...args.slice(2)));
   }
 }
 return out;
}
console.log(JSON.stringify(run(process.argv.slice(2).map(Number))));
