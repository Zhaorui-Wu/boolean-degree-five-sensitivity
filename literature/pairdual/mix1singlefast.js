"use strict";
// Two unit negative quartics sharing x. The exceptional pair meets B, not A.
// Run node mix1single.js or node mix1single.js primaryRootIndex [lo hi].
function pair1(t,deg,mV,h=0,cap=2e8) {
const pop=x=>{let n=0;while(x){x&=x-1;++n}return n};
const B=h?4:3;
let z=deg.filter(q=>q<=4).length,V=mV,L=V-z,F=2*L-2;
// h is the special EXTERIOR face degree, so it must not affect z.
if(h)deg=[...deg,h];
let n5=3*F-4*(V-B)-deg.reduce((x,y)=>x+y);
let n4=V-B-n5;
if(n4<0||n5<0||L<6) return {n:0,valid:0,iter:0,reps:[]};
const nn=1<<V, edges=new Uint8Array(nn), used=new Uint8Array(nn), D=new Int8Array(V), faces=[], E=[], S=[], Elist=[], bits=new Int8Array(nn);
for(let i=0;i<V;i++){bits[1<<i]=i; S.push(new Uint16Array(V)); Elist.push([]);for(let j=0;j<i;j++){let k=(1<<i)|(1<<j);E.push(k); Elist[i].push(k);Elist[j].push(k);}}
const minD=v=>v<B?deg[v]:4, maxD=v=>v<B?deg[v]:5;
let iter=0,n=0,valid=0;const reps=[];
function add(X,v){let A=X;while(A){let u=A&-A;A-=u;let a=bits[u],b=bits[A&-A],y=X^u,c=bits[y&-y],d=bits[y^(y&-y)]; D[a]+=v; edges[y]+=v; S[a][c]^=1<<d;S[a][d]^=1<<c;}used[X]=v>0;if(v>0)faces.push(X);else faces.pop();}
function check(r,X){// all affected stars feasible; detect closed cycles
let A=X;
while(A){let u=A&-A;A-=u;let a=bits[u], y=X^u;if(D[a]>maxD(a))return false;
if(a<B){if(D[a]+r<minD(a))return false;let odd=0;for(let edge of Elist[a])odd+=edges[edge]&1;if(D[a]+(odd>>1)>maxD(a))return false;continue;}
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
for(let v=0;v<V;v++)a[1<<v]=v<3&&deg[v]<=4?0:1;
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
 if(R<V||deg.some((x,i)=>x!==D[i]))return;
 for(let e of E)if(edges[e]&1)return;
 for(let j=B;j<V;j++)if(D[j]<4)return;
 n++;
 if(!bounded())return;
 valid++;reps.push(faces.slice());return;
 }
 let minsum=(V-R)*4, maxsum=0,done4=0, done5=0;
 for(let i=0;i<B;i++){let w=deg[i]-D[i];if(w>r||w<0)return;minsum+=w;}
 let pick=0,score=-1;
 let closed=0,oddtotal=0;
 for(let i=B;i<R;i++){
 let odd=0, edge=0;
 for(let e of Elist[i])if(edges[e]===1){odd++;edge=e;}
 oddtotal+=odd;
 if(!odd){if(D[i]<4)return;closed|=1<<i; if(D[i]===4)done4++;else done5++;continue;}
 minsum+=Math.max(4-D[i],odd>>1);
 if(D[i]*5+odd>score){score=D[i]*5+odd;pick=edge;}
 }
 if(minsum>3*r||done4>n4||done5>n5)return;
 if(!pick){for(let e of E)if(edges[e]&1){pick=e;break;}}
 function next(x,K) {
 if(x===7||used[x])return;
 let A=x;while(A){let u=A&-A;A-=u;let a=bits[u],y=x^u;if(D[a]===maxD(a)||(y>7&&edges[y]===2))return;}
 add(x,1);if(check(r-1,x))go(K);add(x,-1);
 }
 if(pick){
 let as=((1<<Math.min(R+1,V))-1)&~(pick|closed);while(as){let t=as&-as;as-=t;next(pick|t,R+(t===(1<<R)));}
 }else{
 // The h case can still require a face entirely on the four marked vertices.
 let u=0;for(let i=0;i<B;i++)if(D[i]<deg[i]){u=1<<i;break;}
 if(u){
 for(let i=0;i<B;i++)if((1<<i)!==u){
   for(let j=i+1;j<B;j++)if((1<<j)!==u)next(u|(1<<i)|(1<<j),R);
   if(R<V)next(u|(1<<i)|(1<<R),R+1);
 }
 if(R+2<=V)next(u|(3<<R),R+2);
 }else if(R+3<=V)next(7<<R,R+3);
 }
}
if(t!==2)add(7,1);go(B);return {n,valid,iter,reps};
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
   let S={faces,deg:P.d,V:P.V,id:out.length,kind:P.kind};S.signature=perm([0,1,2]).map(p=>sig(faces,p));out.push(S)
 }
 return out
};
function hist(cc) {
 const pop=x=>{let n=0;while(x){x&=x-1;++n}return n};
 const perm=a=>a.length?a.flatMap(i=>perm(a.filter(j=>j!==i)).map(b=>[i,...b])):[[]];
 let data={},P=perm([0,1,2]), classes=new Map();
 for(let c of cc)for(let [idx,p] of P.entries()){
 // For mode 2 the partner is first on the row, abstract slot 2 in the link.
 if(c.kind===2&&p[0]!==2||c.kind===3&&p[2]!==2)continue;
 let z=p.reduce((n,j,i)=>n|((c.deg[j]<=4)<<i),0);
 let b=p.reduce((n,j,i)=>n|((c.deg[j]%2)<<i),0);
 let r=p.map(j=>c.faces.filter(f=>(f&(7^(1<<j)))===(7^(1<<j))).length>>1);
 let val=(e,x)=>+c.faces.some(f=>(f&(e|x))===(e|x));
 let row=x=>+(x<(1<<c.V))|p.reduce((n,j,i)=>n|(val(1<<j,x)<<i+1)|(val(7^(1<<j),x)<<i+4),0);
 let ext=Array.from({length:9},(_,l)=>row(1<<(l+3))).sort((a,b)=>a-b);
 let key=c.kind+'_'+z+'_'+r.join('');let sig=p.map((j,i)=>c.signature[P.findIndex(a=>a.join('')===[j,...p.filter(k=>k!==j)].join(''))]);
 let M={z,b,r,key,sig,ext,id:c.id,p};
 let rep=JSON.stringify([key,sig,ext]);if(!classes.has(rep)){classes.set(rep,M);(data[key]??=[]).push(M);M.raw=[];} classes.get(rep).raw.push([c.id,p]);
 }return data;
};

function setup(m){
 let pcat=[],vals=[3,6,7];
 for(let kind of [0,1,2])for(let a of vals)for(let b of vals)if(a<=b)
 for(let c of kind===2?[4,5,8]:vals)if(kind===2||b<=c)
 for(let h of kind===1?[3,6]:[0])for(let V=6;V<=12;V++){
   let d=[a,b,c],r=pair1(m,d,V,h);
   if(r.n){pcat.push({t:m,d,V,kind,...r});if(kind===2)pcat.push({t:m,d,V,kind:3,...r});}
 }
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
function roots(m,D,mode){
 const group0=maps.filter(f=>!mode||(mode===2?f.p[2]===2:f.p[0]===0));
 let out=[];
 for(let z=0;z<64;z++){
  if(group0.some(p=>p.mov[z]<z))continue;
  const group=group0.filter(p=>p.mov[z]===z);
  for(let mask=0;mask<625;mask++){
   let r=V.map(i=>Math.floor(mask/5**i)%5);
   if(group.some(p=>V.reduce((s,i)=>s+r[i]*5**p.p[i],0)<mask))continue;
   let F=all.map(u=>1-pop(u)+pop(pm[u]&~z)-V.reduce((s,i)=>s+(r[i]-(m===3?2:1))*bit(tm[u],i),0)-(u===Q?m:0));
   if(F.some(t=>Math.abs(t)>1))continue;
   let H=row.map(({v,e,i})=>D[(i===0||mode===2&&i===1?mode:0)+'_'+e.reduce((s,g,i)=>s|bit(z,g)<<i,0)+'_'+v.map(j=>r[j]).join('')]||[]);
   if(H.slice(0,3).some(h=>!h.length))continue; H[3]=[];
   out.push({m,z,r,F,H,mode});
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
 return cacheRoots[m]=[0,1,2,3].map(mode=>roots(m,D,mode).map(q=>({q,r:reduce3(q)})).filter(x=>x.r));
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
   let g=(lo>=0&&hi<=2&&v<=4?1:0)|(lo>=-1&&hi<=1&&v<=8?2:0);
   if(h-l>2||!g){cache[key]=1;return 0;}
   const xlo=-1-l,xhi=1-h;
   // Can x,y,z fail to be contained in R?
   let free=false;
   if(b<3&&v<=6)for(let i=0;i<=1;i++)if(bit(a.pMask,i))for(let j=0;j<=1;j++)if(bit(c.pMask,j))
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
  if(a.vx>6||a.vx&&a.pMask===1||a.pMask===1&&(a.w&56))need|=1<<y;
  active+=+(a.pMask===2);free+=+(a.pMask===3);
 }
 if(pop(need)>3)return 1;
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
   if(mask&4){need|=p;if(pop(need)>3)return 3;}
   g[p]=mask;
   if((mask&3)===2)active++;else if((mask&3)===3)free++;
 }
 for(let p of ET)if(pop(b[p])>2){need|=p;if(pop(need)>3)return 4;}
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

const extraMasks=ET.map(t=>({t,labels:rng(9).filter(j=>bit(t,j))}));
function places(U){
 const {A,d}=U,a=A.map(v=>v.pMask),L=[];
 for(let i=0;i<9;i++)if(A[i].vx||A[i].w&56)a[i]&=2;
 let forbidden=[];
 for(let i=0;i<36;i++){
   const z=EP[i],[x,y]=ee[i],m=d.g[z],v=d.inc[z],b=pop(d.e[z]&56);
   const l=(m>>3&3)-1,h=(m>>5&3)-1;
   let possible=false;
   for(let u=0;u<2;u++)if(bit(a[x],u))for(let w=0;w<2;w++)if(bit(a[y],w))
   for(let k=+!!v;k<2;k++)if(bit(m,k))for(let t=+!!b;t<=Math.min(k,u,w);t++){
      const p=-2+u+w+k-t;
      if(p>=l&&p<=h)possible=true;
   }
   if(!possible)forbidden.push(z);
 }
 for(let B of extraMasks)if(within(d.need,B.t)&&!forbidden.some(z=>!(z&B.t)))L.push(B);
 return {a,L};
}
const code3=(a,w,s)=>a|w<<3|s<<9;
const col3=u=>code3(u.a,u.w,u.s);
const actions=maps.map(f=>({
  order:V3.map(i=>f.p.indexOf(i)),
  trans:rng(8192,c=>code3(f.tr(c&7),f.mov[(c>>3)&63],f.tr(c>>9)))
}));
function opposite(Z){
 const index=[new Int32Array(8192),new Int32Array(8192)];
 if(Z.length>30)throw Error("many opposite roots");
 for(let [i,{r}] of Z.entries())for(let c of r.A)for(let v=0;v<2;v++)if(bit(c.pMask,v))index[v][col3(c)]|=1<<i;
 const allowed=actions.map(({order})=>{
  const code=xs=>xs[0]*9+xs[1]*3+xs[2];
  let mask=0;
  for(let [i,{q}] of Z.entries()){
   let ok=true;
   for(let f of maps)if((q.mode===2?f.p[2]===2:f.p[0]===0)&&f.mov[q.z]===q.z&&V.every(k=>q.r[k]===q.r[f.p[k]])){
    if(code(V3.map(j=>order[f.p[j]]))<code(order)){ok=false;break;}
   }
   if(ok)mask|=1<<i;
  }
  return mask;
 });
 return {Z,index,allowed};
}
function transposeCode(u,B){
 const {A,q,d}=u;
 const x=B.t,J=B.labels;
 return V3.map(i=>{
  let a=0,w=0,s=bit(d.b[x],i)<<3;
  for(let j=0;j<3;j++){
   const p=J[j],f=x^(1<<p);
   a|=bit(A[p].a,i)<<j;
   w|=bit(A[p].w,i+3)<<(3+j);
   w|=bit(d.t[f],i)<<(2-j);
   s|=bit(d.e[f],3+i)<<j;
  }
  return [code3(a,w,s),1-bit(q.z,3+i)];
 });
}
function compatRoot(u,B,Y,h){
 let {q}=h;
 const tr=all.map(t=>V3.reduce((s,i)=>s|(bit(t,i)<<Y[i]),bit(t,3)<<9));
 for(let i=0;i<3;i++){
   let y=Y[i],v=u.A[y],a=1-bit(q.z,3+i);
   if(!bit(v.pMask,a)||v.vx>q.m+4*a+2)return null;
   let p=B.t^(1<<y),g=1-bit(q.z,2-i);
   if(!bit(u.d.g[p],g)||u.d.inc[p]>q.m+4*g+2)return null;
   if(pop(u.d.e[p]&56)>2*q.r[i]-(q.m&1))return null;
 }
 if(pop(u.d.b[B.t])>2*q.r[3]-(q.m&1))return null;
 for(let j=0;j<16;j++){
  let y=tr[j];if(q.F[j]<u.p.low[y]||q.F[j]>u.p.high[y])return null;
 }
 return tr;
}
function options(u,Z,cb){
 const t=places(u),stats=[0,0,0,0];
 for(let B of t.L){
  stats[0]++;
  let C=transposeCode(u,B);
  for(let [id,a] of actions.entries()){
   let m=Z.allowed[id];
   for(let i=0;i<3;i++)m&=Z.index[C[i][1]][a.trans[C[i][0]]];
   if(!m)continue;
   stats[1]++;
   let Y=a.order.map(i=>B.labels[i]);
   for(let k=m;k;k&=k-1){
    stats[2]++;
    let j=31-Math.clz32(k&-k),h=Z.Z[j],tr=compatRoot(u,B,Y,h);
    if(!tr)continue;
    stats[3]++;
    if(cb)cb(u,t,B,Y,j,h,tr,a,C);
   }
  }
 }
 return stats;
}
function fitY(u,t,B,Y,j,h,tr,a,C){
 const {q,r}=h;
 let prev=[];
 for(let i=0;i<3;i++){
   let z=r.A.find(c=>col3(c)===a.trans[C[i][0]]);
   if(!z)throw Error('missing marked column');
   prev.push(z);
 }
 let L=[];
 for(let y=0;y<9;y++)if(!bit(B.t,y)){
   const x=1<<y,o=[];
   let v=t.a[y];
   branch:for(let c of r.A){
     let m=c.pMask&v;if(!m)continue;
     for(let i=0;i<3;i++){
       const p=(1<<Y[i])|x,j0=bit(c.a,i),w=bit(c.w,3+i);
       if(!bit(u.d.g[p],j0)||u.d.inc[p]>4*j0+2||!j0&&u.d.inc[p]!==0)continue branch;
       if(pop(u.d.e[p]&56)>2*w||pop(u.d.b[(B.t^(1<<Y[i]))|x])>2*bit(c.w,2-i))continue branch;
       if(w)m&=2;
     }
     if(!m)continue;
     for(let s=0;s<16;s++){
       let e=tr[s]|x,base=q.F[s]-1+pop(c.a&s)-pop(c.w&pm[s])+pop(c.s&tm[s]);
       if(!(s&8)){if(base<u.p.low[e]||base>u.p.high[e])continue branch;}
       else{
         if(base<u.p.low[e]||base>u.p.high[e])m&=2;
         if(base+1<u.p.low[e]||base+1>u.p.high[e])m&=1;
         if(!m)continue branch;
       }
     }
     o.push(c);
   }
   if(!o.length)return null;L.push(o);
 }
 return {prev,L};
}
function acceptHist(u,t,B,Y,j,h,tr,a,C){
 const fit=fitY(u,t,B,Y,j,h,tr,a,C);if(!fit)return 0;
 let {prev,L}=fit;
 for(let i=0;i<3;i++){
   let marks=prev.map(c=>c.codes[i]);
   let opts=L.map(o=>new Set(o.map(c=>c.codes[i])));
   let ok=false;
   for(let h0 of h.r.H[i]){
     let x=h0.ext.slice(),good=true;
     for(let y of marks){let pos=x.indexOf(y);if(pos<0){good=false;break;}x.splice(pos,1);}
     if(!good)continue;
     let masks=opts.map(o=>x.reduce((s,c,k)=>s|(o.has(c)<<k),0));
     if(masks.some(m=>!m))continue;
     masks.sort((a,b)=>pop(a)-pop(b));
     function go(k,used){
       if(k===6)return true;
       for(let z=masks[k]&~used;z;z&=z-1)if(go(k+1,used|(z&-z)))return true;
       return false;
     }
     if(go(0,0)){ok=true;break;}
   }
   if(!ok)return i+1;
 }
 return 4;
}
function mixedExpected(u,B,Y,j){
 const d=u.d,x=1<<Y[j],E=rng(9).filter(y=>!bit(B.t,y));
 const lift=p=>E.reduce((s,y,i)=>s|bit(p,i+3)<<y,0);
 const pairs=[0,0,0,0],faces=[],t=[];
 for(let p of EP)if(p&7){
  let a=p&7,b=x|lift(p),i=31-Math.clz32(a),h=P.indexOf(a);
  let w=h>=0?bit(u.A[Y[j]].w,h):bit(d.t[b],i);
  if(w)t.push(p);
  for(let k of V)if(j!==k){
   let q=k===3?(h>=0?bit(u.A[Y[j]].s,2-h):bit(d.e[b],3+i)):
     h>=0?bit(d.e[b|1<<Y[k]],h):bit(d.b[b|1<<Y[k]],i);
   if(q)pairs[k]+=EID[p];
  }
 }
 for(let p of ET)if(p&7){
  let a=p&7,b=x|lift(p),i=31-Math.clz32(a),h=P.indexOf(a);
  let q=a===7?bit(u.A[Y[j]].s,3):h>=0?bit(d.e[b],h):bit(d.b[b],i);
  if(q)faces.push(p);
 }
 return {q:pairs,t,faces};
}
const mixedQ=q=>{let n=0;for(let j=q,l=0;j;j=Math.floor(j/2),l++)if(j%2&&(EP[l]&7))n+=EID[EP[l]];return n;};
function mixedMatch(g,target){
 for(let i=0;i<4;i++)if(mixedQ(g.q[i])!==target.q[i])return false;
 for(let k of ['t','faces']){
  let a=target[k],n=0;for(let v of g[k])if(v&7){if(!a.includes(v))return false;n++;}
  if(n!==a.length)return false;
 }
 return true;
}
function liftMixed(u,B,Y,h,fit,i,all=true){
 const target=mixedExpected(u,B,Y,i);
 const {prev,L}=fit;
 const vs=prev.map(c=>c.codes[i]);
 const opts=L.map(o=>new Set(o.map(c=>c.codes[i])));
 const options=[];
 for(let h0 of h.r.H[i]){
   let x=h0.ext.slice(),good=true;
   for(let y of vs){let pos=x.indexOf(y);if(pos<0){good=false;break;}x.splice(pos,1);}
   if(!good)continue;
   let masks=opts.map(o=>x.reduce((s,c,k)=>s|(o.has(c)<<k),0));
   if(masks.some(m=>!m))continue;
   let order=rng(6).sort((a,b)=>pop(masks[a])-pop(masks[b])),cols=vs.slice();
   function go(k,used){
    if(k===6){
     let A=cols.map(c=>({codes:{[i]:c}}));
     for(let g of actual(h0,i,A))if(mixedMatch(g,target)){
      options.push({g,h:h0,cols:cols.slice()});if(!all)return true;
     }
     return false;
    }
    let t=order[k],last=-1;
    for(let v=masks[t]&~used;v;v&=v-1){
     let z=x[31-Math.clz32(v&-v)];if(z===last)continue;
     last=z;cols[t+3]=z;
     if(go(k+1,used|(v&-v)))return true;
    }
    return false;
   }
   if(go(0,0))return options;
 }
 return options;
}
function dualMix(u,t,B,Y,j,h,tr,a,C,cb){
 const fit=fitY(u,t,B,Y,j,h,tr,a,C);if(!fit)return 0;
 const H=[];
 for(let i=0;i<3;i++){
   let v=liftMixed(u,B,Y,h,fit,i);if(!v.length)return i+1;
   H.push(v);
 }
 let ok=false;
 const ord=[0,1,2].sort((i,j)=>H[i].length-H[j].length);
 const [i0,i1,i2]=ord, X=[];
 // Restrict the first two rows by common q graph; index the third by both.
 const idx1=new Map(),idx2=new Map();
 for(let m of H[i1]){
   let k=m.g.q[i0];if(!idx1.has(k))idx1.set(k,[]);
   idx1.get(k).push(m);
 }
 for(let n of H[i2]){
   let k=n.g.q[i0],w=n.g.q[i1];if(!idx2.has(k))idx2.set(k,new Map());
   let R=idx2.get(k);if(!R.has(w))R.set(w,[]);R.get(w).push(n);
 }
 const pair12=fit.L.map(o=>new Map(o.map(c=>[c.codes[i0]*256+c.codes[i1],new Map()])));
 for(let y=0;y<6;y++)for(let c of fit.L[y])pair12[y].get(c.codes[i0]*256+c.codes[i1]).set(c.codes[i2],c);
 const sets=Array.from({length:6},()=>[null]);
 for(let l of H[i0]){
   let B1=idx1.get(l.g.q[i1]),Rm=idx2.get(l.g.q[i2]);if(!B1||!Rm)continue;
   X[i0]=l;
   const fit1=[];
   second:for(let m of B1){
     let B2=Rm.get(m.g.q[i2]);if(!B2)continue;
     for(let y=0;y<6;y++){
       let z=pair12[y].get(l.cols[y+3]*256+m.cols[y+3]);if(!z)continue second;fit1[y]=z;
     }
     X[i1]=m;
     third:for(let n of B2){
       for(let y=0;y<6;y++){
          let c=fit1[y].get(n.cols[y+3]);if(!c)continue third;
          sets[y][0]=c;
       }
       X[i2]=n;
       ok=true;
       if(cb)cb(u,B,Y,h,fit,X,sets,tr);else return 5;
     }
   }
 }
 return ok?5:4;
}
const bits=y=>{let t=[];for(;y;y&=y-1)t.push(y&-y);return t;};
function unionTracker(u,B,Y,h,fit,X,sets){
 const q=new Map();q.set(7+64,-u.q.m);q.set(56+64,-h.q.m);
 function process(V,A,G,E){
  const tr=p=>V.reduce((s,y,i)=>s|(bit(p,i)?y:0),0),trans=p=>E.reduce((s,y,i)=>s|(bit(p,i)?y:0),0);
  for(let j=0;j<9;j++)for(let i=0;i<4;i++)if(bit(A[j].s,i))q.set(E[j]|tr(T[i]),1);
  for(let i=0;i<3;i++){
   for(let j=i+1;j<4;j++)for(let f=G[i].q[j],k=0;f;f=Math.floor(f/2),k++)if(f%2)q.set(V[i]|V[j]|trans(EP[k]),1);
   for(let p of G[i].faces)q.set(V[i]|trans(p),1);
  }
 }
 let ymap=rng(9),e=0;
 for(let i=0;i<9;i++)if(bit(B.t,i))ymap[i]=8<<Y.indexOf(i);else ymap[i]=128<<e++;
 process([1,2,4,64],u.A,u.G,ymap);
 let a=fit.prev.concat(sets.map(S=>S[0]));
 if(sets.some(S=>S.length!==1))throw Error("duplicate reverse projection");
 process([8,16,32,64],a,X.map(y=>y.g),[1,2,4,128,256,512,1024,2048,4096]);
 return q;
}
const bits7=rng(128),pairs7=bits7.filter(p=>pop(p)===2),trip7=bits7.filter(p=>pop(p)===3),
 chosen=rng(64,p=>p<<1).filter(p=>pop(p)===4),basis=trip7.filter(t=>!(t&1));
const parity=(()=>{
 const m=chosen.map(p=>basis.reduce((s,t,i)=>s|(within(t,p)<<i),0));
 const rows=rng(16,()=>[]),mp=new Uint32Array(32768);
 for(let x=0;x<32768;x++){
  if(x)mp[x]=mp[x^(x&-x)]^m[31-Math.clz32(x&-x)];
  rows[pop(x)].push(x);
 }
 return {rows,mp};
})();
function closure(Q,stats,cb){
 stats[0]++;
 let k=0,a=0,g=0,h=0;
 const d=new Int16Array(8192),e=new Int16Array(8192),w=new Int16Array(8192);
 for(let [t,v] of Q){
  if(v===1)k++;else a-=v;
  for(let p=t;p;p=(p-1)&t){
   if(pop(p)===3)d[p]+=v;
   if(pop(p)===2)e[p]+=v;
  }
 }
 let left=37+a-k;if(left+1<0)return;
 stats[1]++;
 for(let p=1;p<8192;p++)if(p&63){
  if(d[p]&1)return;
  if(e[p]!==0&&e[p]!==1&&e[p]!==4&&e[p]!==5){
      if(![-1,2,3,6].includes(e[p])||++h>1)return;
    }
    if(e[p]>=3)g++;
 }
 if(h!==1)return;
 stats[2]++;
 if(trip7.some(t=>d[t<<6]>2)||pairs7.some(p=>e[p<<6]>5))return;
 stats[3]++;
 const mask=basis.reduce((s,t,i)=>s|((d[t<<6]&1)<<i),0);
 let any=false,complete=false;
 const last=128;
 for(let r=0;r<=Math.min(15,left+1);r++)for(let x of parity.rows[r]){
  let s=mask^parity.mp[x],v=r+pop(s);
  if(v!==left&&v!==left+1)continue;
  if(!any){any=true;stats[4]++;}
  const list=[];
  for(let y=x;y;y&=y-1)list.push(chosen[31-Math.clz32(y&-y)]);
  for(let y=s;y;y&=y-1)list.push(1|basis[31-Math.clz32(y&-y)]);
  const deg=new Uint8Array(128),inc=new Uint8Array(128);
  for(let v of list)for(let p=v;p;p=(p-1)&v){
   if(pop(p)===3)deg[p]++;
   if(pop(p)===2)inc[p]++;
  }
  if(trip7.some(t=>{let n=d[t<<6]+deg[t];return n!==0&&n!==2;}))continue;
  if(!complete){stats[5]++;complete=true;}
  let g0=g,ok=true;
  for(let p of pairs7){
   let n=e[p<<6]+inc[p];if(n===4||n===5)g0++;else if(n!==0){ok=false;break;}
  }
  if(!ok||g0!==50+v-left)continue;
  stats[6]++;
  const P=new Int16Array(8192);P[0]=1;
  for(let i=0;i<13;i++)P[1<<i]=-1;
  for(let [t,v] of Q)P[t]=v;
  for(let t of list)P[t<<6]=1;
  for(let p=1;p<8192;p++){
   if(pop(p)===2)P[p]=+((e[p]+(p&63?0:inc[p>>6]))>=3);
   if(pop(p)===3)P[p]=-(d[p]+(p&63?0:deg[p>>6]))/2;
  }
  for(let b=1;b<8192;b*=2)for(let i=0;i<8192;i+=2*b)for(let j=0;j<b;j++)P[i+j+b]+=P[i+j];
  if(P.some(c=>c>1||c< -1))continue;
  stats[7]++;
  if(cb)cb(Q,list,P);
 }
}
function markedTable(h0,codes){
 h0.marked??=new Map();
 let key=codes[0]+codes[1]*128+codes[2]*16384;
 if(h0.marked.has(key))return h0.marked.get(key);
 let labels=[],used=0,res=new Set();
 h0.marked.set(key,res);
 for(let c of codes){
  let y=h0.ext.findIndex((z,i)=>z===c&&!bit(used,i));
  if(y<0)return res;
  used|=1<<y;labels.push(1<<y);
 }
 for(let L of h0.variants){
   let w=+L.includes(used);
   for(let i=0;i<3;i++){
    let pair=used^labels[2-i],b=0;
    for(let f of L)if((f&pair)===pair)b|=1|((f>>9)<<1);
    w|=b<<(4*i+1);
   }
   res.add(w);
 }
 return res;
}
function fromPrimary(u,Y,i){
 const v=u.A[Y[i]],p=1<<Y[i];
 let word=bit(v.s,3);
 for(let a=0;a<3;a++){
  let t=bit(v.w,a);
  for(let [j,k] of row[i].v.entries()){
    const w=k===3?bit(v.s,2-a):bit(u.d.e[p|1<<Y[k]],a);
    t|=w<<(j+1);
  }
  word|=t<<(4*a+1);
 }
 return word;
}
function markFit(u,Y,h,a,C){
 if(!h.r.byCode)h.r.byCode=new Map(h.r.A.map(c=>[col3(c),c]));
 let prev=C.map(([z])=>h.r.byCode.get(a.trans[z]));
 for(let i=0;i<3;i++){
  let codes=prev.map(c=>c.codes[i]),word=fromPrimary(u,Y,i);
  if(!h.r.H[i].some(h0=>markedTable(h0,codes).has(word)))return false;
 }
 return true;
}

function check(m,n,j0,range,Z,T){
 const {q,r}=Z[j0];
 let opt=rng(4,()=>0),mark=0,hist=0,lift=rng(6,()=>0),final=rng(8,()=>0),known={};
 const first=scan(q,r,(q,A,G,d,p)=>{
  const U={q,A,G,d,p};
  for(let t0 of T){let s=options(U,t0,(u,t,B,Y,j,h,tr,a,C)=>{
   if(!markFit(u,Y,h,a,C))return;mark++;
   let v=acceptHist(u,t,B,Y,j,h,tr,a,C);
   if(v!==4)return;
   hist++;
   let w=dualMix(u,t,B,Y,j,h,tr,a,C,(...args)=>{
    const Q=unionTracker(...args);
    known[Q.size-2]=(known[Q.size-2]||0)+1;
    closure(Q,final);
   });
   lift[w]++;
  });
  for(let i=0;i<4;i++)opt[i]+=s[i];}
 },range);
 if(final[7])throw Error('derivative survived: '+JSON.stringify([m,n,j0,range]));
 return {m,n,j:j0,range,first,opt,mark,hist,lift,known,final};
}


function run(args=[]){
 let m=1,n=1,roots=prep(m),Z=roots[0],O=roots.slice(1).flat(),T=[];
 for(let j=0;j<O.length;j+=30)T.push(opposite(O.slice(j,j+30)));
 let ledger=[];
 for(let j=0;j<Z.length;j++){
   if(args.length&&args[0]!==j)continue;
   ledger.push(check(m,n,j,args.length===3?args.slice(1):undefined,Z,T));
 }
 if(!ledger.length)throw Error('invalid root');
 return {roots:roots.map(v=>v.length),ledger};
}
console.log(JSON.stringify(run(process.argv.slice(2).map(Number)),null,2));