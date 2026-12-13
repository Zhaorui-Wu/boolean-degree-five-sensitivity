"use strict";
// Four negative units in an ordinary 13-variable derivative.
// Connected intersecting-3 pair, full union 11; see four143.md.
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
   let g=(lo>=0&&hi<=2&&v<=4?1:0)|(lo>=-1&&hi<=1&&v<=8?2:0);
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
 if(pop(need)>9)return 1;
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
   if(mask&4){need|=p;if(pop(need)>9)return 3;}
   g[p]=mask;
   if((mask&3)===2)active++;else if((mask&3)===3)free++;
 }
 for(let p of ET)if(pop(b[p])>2){need|=p;if(pop(need)>9)return 4;}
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
 a[512]=3-mw[q.z&56];c[512]--;
 let K=new Uint8Array(1024);for(let e of EP)K[e]=mw[d.t[e]];for(let j=0;j<9;j++)K[512|(1<<j)]=mw[A[j].w&56];return {K,c,a,known:d.positive,base:d.exact,lo:p.low,hi:p.high,need:d.need};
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
   if(u===1||u===2||r<n||r<d||r>K||(!d&&(r===1||r===2)))continue;
   if(h>0&&!d&&!n&&r)continue;
   Z[a]=Math.min(Z[a],r);nmin=Math.min(nmin,n);nmax=Math.max(nmax,n);
 }
 out={z0:Z[0],z1:Z[1],r:Math.min(...Z),nmin,nmax};
 boundMemo.set(key,out);return out;
}
function bounds(m,c,a,lo,hi,known,base,need){
 const U=subs1[m],E=subs2[m],T=subs3[m],K=45-known;
 if(K<3||base>E.length||base< -1)return null;
 need|=512;if(U.length===8)need=m;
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
 if(mw[need]>8||mandatory>18||possibleN<18||forced>base+1||possible<base)return null;
 increment.sort((x,y)=>x-y);
 for(let j=0;j<base-forced;j++)minimum+=increment[j];
 if(minimum>6*K)return null;
 let total=0,required=0,can=0,must=0;
 for(let v of U){
   const L=Math.max(6,a[v]+va[v]),f=2*L-4-c[v];
   let n=Math.max(+(!!(v&need)),Math.ceil(vn[v]/3));
   let h=Math.min(3,Math.floor(vx[v]/3),Math.floor((K-f)/2));
   if(h<n)return null;
   let u=Math.max(f+2*n,Math.ceil(vr[v]/3));
   if((u+c[v])&1)u++;
   if(u>K)return null;
   total+=u;required+=n;can+=h;
   if(n)need|=v;if(!h)must|=v;
 }
 if(total>4*K||required>12||can<12||mw[need]>8)return null;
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
  if(level===2){
    stat.left[known]=(stat.left[known]||0)+1;
    return tail({a,c,m,lo,hi,known,base,need,K:S.K});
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
       if(known+u.q.length>42)continue;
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
       for(let e of u.e)S.K[b[e]]++;
        for(let t of u.q)incW(1,b[t]);
       go(z,low,high,known+u.q.length,base-mw[ac],need,level+1);
       for(let e of u.e)S.K[b[e]]--;
        for(let t of u.q)incW(-1,b[t]);
       for(let j of subs1[ac])a[j]--;
     }
    }
    }
    if(v&nulls||v&B.must)break;
    need|=v;
    if(mw[need]>8)break;
  }
 }
 go(1023,S.lo,S.hi,S.known,S.base,S.need,0);
 return count;
}const wt=Array.from({length:1024},(_,i)=>pop(i));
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
const gs=[table(255)];
function margins(i,{c,a,known,base,lo,hi,need},summary={}){
 const {w,E,U,T,J,ep,ev,tp}=gs[i],K=45-known;
 let odd=0;
 let req=w;
 for(let t of T){odd+=c[t]&1;if(c[t]>2)req|=t;}
 if(K<3||odd>4*K||base>E.length||base< -1)return 1;
 let d=new Uint16Array(w+1),r=new Int8Array(w+1),s=new Int8Array(w+1),A=new Int8Array(w+1),n=new Int8Array(w+1),N=new Int8Array(w+1);
 let nm=0,nM=0,am=0,aM=0,rm=0,rM=0,inc=[];
 for(let j=0;j<E.length;j++){
  const e=E[j],h=c[e];
  let P=0,heavy=false;
  for(let u of ep[j]){let k=c[e|u];if(k&1)P|=u;if(k>2)heavy=true;}
  d[e]=P;
  let o=wt[P]/2;
  if(!Number.isInteger(o))throw Error('odd parity');
  let g0=20,g1=20,H=-1,m=4,M=-1,Mx=-1;
  for(let x=0;x<4;x++)for(let v=0;v<2;v++)if(lo[e]<=v-1&&hi[e]>=v-1)for(let b=0;b<=1;b++){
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
 if(nm>18||nM<18||am>base+1||aM<base)return 3;
 inc.sort((x,y)=>x-y);
 for(let j=0;j<base-am;j++)rm+=inc[j];
 if(rm>6*K||rM<6*(K-1))return 4;
 let tx=0,tz=0,sx=0,sz=0,slots=0;
 for(let j=0;j<U.length;j++){
  let v=U[j],l=a[v],h=a[v],z=0,t=0,wc=0,wd=0;
  for(let e of ev[j]){l+=A[e]===2;h+=A[e]>=2;z+=r[e];t+=s[e];wc+=n[e];wd+=N[e];}
  l=Math.max(l,6);if(l>h)return 5;
  let m=4,M=-1,rz=20,rZ=-1;
  for(let k=Math.max(+!!(req&v),Math.ceil(wc/3));k<=Math.min(3,Math.floor(wd/3));k++){
   for(let L=l;L<=h;L++){
    const q=2*L-4-c[v]+2*k;if(q<k||q>K||3*q<z||3*q>t)continue;
    m=Math.min(m,k);M=Math.max(M,k);rz=Math.min(rz,q);rZ=Math.max(rZ,q);
   }
  }
  if(M<0)return 5;
  if(m)req|=v;if(!M)slots|=v;
  n[v]=m;N[v]=M;tx+=m;tz+=M;sx+=rz;sz+=rZ;
 }
 if(tx>12||tz<12||sx>4*K||sz<4*(K-1))return 6;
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


const ei=new Uint16Array(1024),pairsOut=[],pairs4=[],bl=[],bh=[];
{
 let {E,J,j2}=gs[0];
 E.forEach((e,i)=>{ei[e]=i;pairsOut.push(E.filter(p=>!(p&e)));});
 J.forEach((j,i)=>{
  bl.push(j2[i].reduce((r,e)=>r|(ei[e]<26?1<<ei[e]:0),0));
  bh.push(j2[i].reduce((r,e)=>r|(ei[e]>=26?1<<(ei[e]-26):0),0));
  for(let k=0;k<i;k++)if(wt[J[k]&j]===3)pairs4.push([k,i,J[k]&j,J[k]|j]);
 });
}
function project(i,s,m,stat,cb){
 const {w,E,T,U,J,ev,ep,tp,tc,j2,j3}=gs[i],{lo,hi,known,c,a,base}=s;
 const K=45-known;
 // For each pair, precompute admissible activity bits and minimal unsigned residual size, indexed by prescribed negative-mask parity.
 const tab=new Uint8Array(E.length<<12),bad=new Int8Array(w+1),dirty=[];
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

   const offset=j<<12;
   tab[offset]=test(0,0,false);
   for(let x of pairsOut[j]){
      tab[offset+1024+x]=test(x,1,!f);
      tab[offset+2048+x]=test(x,2,false);
   }
   if(!tab[offset]){bad[e]=1;dirty.push(e);}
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
 function go(k,l,r,ord){
   const C=stat[ord];C[0]++;
   const g=J[k]|J[l]|J[r];
   if(m.req&~g||m.slots&g)return;
   for(let e of dirty)if(!neg[e])return;
   C[1]++;
   for(let v of U)if(neg[v]<m.n[v]||neg[v]>m.N[v])return;
   
   let lower=0,upper=0,budget=0;
   for(let e of E){
     let h=tab[(ei[e]<<12)+(neg[e]<<10)+pairParity[e]];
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
     let t=T[j],l=0,h=0,b=4;for(let e of tp[j]){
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


 let rl=dirty.reduce((r,e)=>r|(ei[e]<26?1<<ei[e]:0),0),rh2=dirty.reduce((r,e)=>r|(ei[e]>=26?1<<(ei[e]-26):0),0);
 const needP=new Uint16Array(J.length),demand=new Uint16Array(J.length),cand=[];
 for(let j=0;j<J.length;j++){
   let z=J[j],need=0,req=0,upper=0,mn=0;
   if(m.slots&z){needP[j]=1023;continue;}
   
   needP[j]=need;
   for(let e of j2[j]){
     const y=tab[(ei[e]<<12)+1024+(z^e)];
     if(!y)req|=e;else upper+=(y&3)>=2;
   }
   demand[j]=req;
   if(req||wt[need]>1)continue;
   for(let t of j3[j])mn+=Math.ceil((c[t]-1)/2);
   if(-4+upper-mn<lo[z])continue;
   cand.push(j);
 }
 for(let [k,l,M,both] of pairs4){
  if(m.slots&both||(demand[k]|demand[l])&~M)continue;
  const req=(m.req&~both)|((needP[k]|needP[l])&~M);
  if(wt[req]>4||wt[req&both]>1)continue;
  let low=rl&~(bl[k]|bl[l]),high=rh2&~(bh[k]|bh[l]);
  let ok=true;for(let v=M;v;v&=v-1)if(!tab[(ei[M^(v&-v)]<<12)+2048+(J[k]^J[l])]){ok=false;break;}
  if(!ok)continue;
  let entered=false;
  for(let r of cand){
    if(low&~bl[r]||high&~bh[r]||req&~J[r]||needP[r]&~both||wt[both&J[r]]>1)continue;
    
    if(!entered){mark(k,1);mark(l,1);entered=true;}
    mark(r,1);go(k,l,r,wt[both|J[r]]);mark(r,-1);
  }
  if(entered){mark(l,-1);mark(k,-1);}
 }
}

function tail({C,E,T,U,J,ev,tp,tc,w,s,neg,k,l,r,low,high},count){
 const {f,j2,j3}=gs[0],{base,K,c,a,lo,hi,known}=s;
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

function post(o,z){
 const W=subs1[o.m],L=new Uint16Array(256),s={known:o.known,base:o.base,need:255};
 for(let x=1;x<256;x++)L[x]=L[x&(x-1)]|W[idx(x)];
 for(let tag of ['lo','hi','a','c','K']){
   let r=s[tag]=new Int8Array(256);
   for(let x=0;x<256;x++)r[x]=o[tag][L[x]];
 }
 let m=margins(0,s);
 if(typeof m==='number')return;
 let C=z.tail;C[6]++;
 project(0,s,m,Array(9).fill(C),w=>envelope(w,t=>tail(t,z.Tcalls)));
}

function packet(i,lo=0,hi=Infinity){
 const {q,r}=prep(1)[i],z=stats0();
 let peak=0;z.Tcalls=[0,0,0];
 const first=scan(q,r,(q,A,G,d,p)=>{
    const s=start(q,A,d,p);
    let cost=peel(s,z,o=>post(o,z));
    peak=Math.max(peak,cost);
 },[lo,hi]);
 if(lo>=first[3]||lo>=hi||lo<0)throw Error('bad interval');
 if(z.calls[0]!==first[7][6])throw Error('lost stars');
 return {index:i,lo,hi:Math.min(hi,first[3]),first,z,peak};
}

function verifyAll(args){
 if(![0,1,3].includes(args.length)||args.some(x=>!Number.isInteger(x)))throw Error('arguments');
 if(prep(1).length!==8)throw Error('unexpected root count');
 return (args.length?[args[0]]:rng(8)).map(i=>packet(i,...args.slice(1)));
}
console.log(JSON.stringify(verifyAll(process.argv.slice(2).map(Number))));
