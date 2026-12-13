"use strict";
// Two unit negatives overlapping in three derivative labels.
// Exactly one exceptional b, all other b ordinary, k_o=1 or 2.
// Core label masks 1,2,4 shared and 8,16 private. Mode = core endpoints
// of exceptional pair, except 25 = exceptional pair 24 with T[25]=2.
const MODES=[0,3,9,24,25,1,8];
let mode=0,coreE=0,outer=-1;
const hi=p=>1+(p===coreE),lo=p=>-(p===coreE);
function pair1(t,deg,mV,h=0,boost=false,cap=2e8) {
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
 if(R<V||deg.some((x,i)=>x!==D[i])||boost&&edges[12]!==4)return;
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
 let A=x;while(A){let u=A&-A;A-=u;let a=bits[u],y=x^u;if(D[a]===maxD(a)||(y>7&&edges[y]===(boost&&y===12?4:2)))return;}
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
const pop=x=>{let n=0;while(x){x&=x-1;++n;}return n;};
const rng=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const bit=(x,j)=>(x>>j)&1;
const perm=a=>a.length?a.flatMap(i=>perm(a.filter(j=>j!==i)).map(b=>[i,...b])):[[]];
const weights=rng(5,i=>1<<i),p3=perm([0,1,2]),pair=rng(32).filter(t=>pop(t)===2),tri=pair.map(p=>31^p),four=weights.map(x=>31^x);
function rootgen(m,n,left,right){
 const by=rng(128,()=>[]);
 for(let h of right.values())by[h.c].push(h);
 const out=[];let joined=0,comb=0;
 for(let x of left.values())for(let y of by[x.c]){
  joined++;
  for(let a=0;a<8;a++)for(let t=-3;t<=2;t++){
    let activity=new Uint8Array(32),T=new Int8Array(32),q=new Int8Array(32),val=new Int8Array(32);
    for(let i=0;i<3;i++){
      let b=1<<i,p=7^b;
      activity[p]=bit(a,i);activity[b|8]=bit(x.a,i);activity[b|16]=bit(y.a,i);
      T[p|8]=x.r[i];T[p|16]=y.r[i];T[b|24]=bit(x.c,1+i)+ +(mode===25&&i===0);
      q[p|24]=bit(x.c,4+i);
    }
    activity[24]=x.c&1;T[7]=t;q[15]=-m;q[23]=-n;
    // compute p(U), and require each triple extension count nonnegative
    let ok=true;
    val[0]=1;for(let b of weights)val[b]=-1;for(let p of pair)val[p]=activity[p];
    for(let t of tri)val[t]=-T[t];for(let w of four)val[w]=q[w];
    for(let b of weights)for(let i=0;i<32;i++)if(b&i)val[i]+=val[i^b];
    if(val.some(k=>k< -1||k>1))continue;
    const ext=new Int8Array(32);
    for(let t of tri){let k=2*T[t];for(let w of four)if(!(t&~w))k-=q[w];if(k<0||k>8){ok=false;break;}ext[t]=k;}
    if(!ok)continue;
    for(let p of pair){
      let k=4*activity[p];
      for(let t of tri)if(!(p&~t))k-=T[t];
      let w=0;for(let t of tri)if(!(p&~t))w+=ext[t];
      if(k+lo(p)>8||k+hi(p)<0||tri.some(t=>!(p&~t)&&ext[t]>k+hi(p))){ok=false;break;}
    }
    if(!ok)continue;
    comb++;
    let sig=(P,swap=0)=>{
      let v=swap?y:x,w=swap?x:y;
      return [x.c&1,...P.flatMap(i=>[bit(x.c,1+i),bit(x.c,4+i),bit(a,i),bit(v.a,i),bit(w.a,i),v.r[i]+3,w.r[i]+3])].join('');
    };
    let s=sig(p3[0]);if(p3.some(p=>{
      if(mode===3&&p[2]!==2||[9,25,1].includes(mode)&&p[0]!==0)return false;
      return sig(p)<s||(![8,9].includes(mode)&&sig(p,1)<s);
    }))continue;
    out.push({m,n,x,y,a,t,activity,T,q,val,ext});
  }
 }
 return {out,joined,comb};
}

function spec(h,k){
 const I=[0,1,2].filter(i=>i!==k),i=1<<I[0],j=1<<I[1],u=1<<k;
 const {m,n,activity:a,T,q}=h;
 const z=[i,j,8,16].map(t=>1-a[u|t]);
 const e=[2*T[7]+m+n,2*T[u|i|8]+m,2*T[u|j|8]+m,2*T[u|i|16]+n,2*T[u|j|16]+n,2*T[u|24]];
 const F=[q[u|i|24],q[u|j|24]];
 const key=[m,n,...z,...e,...F].join('');
 const p=[i,j,8,16].map(t=>u|t);
  return {m,n,z,e,F,key,order:[...I,3,4],p,isSpecial:k===outer};
}
function quick(t){
 const {m,n,z,e,F}=t,ed=[3,5,6,9,10,12];
 const need=[e[0],e[1]-F[0],e[2]-F[1],e[3]-F[0],e[4]-F[1],e[5]-F[0]-F[1]];
 if(need.some(n=>n<0))return false;
 for(let k=0;k<4;k++){
  let d=4*(1-z[k])+(k<2?m+n:k===2?m:n);
  let hw=k<2?F[k]:F[0]+F[1];
  let c=need.reduce((n,v,j)=>n+bit(ed[j],k)*v,0);
  if(c+hw>d+hi(t.p[k]))return false;
  // core links must have enough other vertices carrying all the non-core edges.
  let incidence=ed.reduce((n,p,j)=>n+(bit(p,k)?e[j]:0),0);
  if((incidence&1)!==0)throw Error('parity');
  if(d+lo(t.p[k])-(incidence>>1)>8)return false;
 }
 return true;
}
function roots(m,n){
 let S=[0,1].map(i=>catalogue(i).sides);
 let data=rootgen(m,n,...S);let R=data.out;
 let out=[],specs=new Map();
 for(let h of R){
   h.L=rng(3,i=>spec(h,i));if(!h.L.every(quick))continue;
   for(let t of h.L)specs.set(t.key,t);
   out.push(h);
 }
 return {out,specs,initial:R.length,joined:data.joined,feasible:data.comb,quick:out.length};
}


const len=rng(1024,pop),sub=(S,t)=>!(t&~S),bip=rng(32,S=>pair.reduce((n,p,j)=>n|(sub(S,p)<<j),0)),btri=rng(32,S=>tri.reduce((n,t,j)=>n|(sub(S,t)<<j),0));
const through2=weights.map(i=>pair.reduce((s,p,j)=>s|((!!(i&p))<<j),0)),through3=weights.map(i=>tri.reduce((s,p,j)=>s|((!!(i&p))<<j),0)),tri2=pair.map(p=>tri.reduce((s,t,j)=>s|(sub(t,p)<<j),0));
const all=rng(32);
function rows(){
 let out=[];
 for(let a of all){
  for(let w=bip[a];;w=(w-1)&bip[a]){
   let free=tri.reduce((n,t,j)=>n|(sub(w,bip[t])<<j),0);
   for(let s=free;;s=(s-1)&free){
    let ok=true;
    for(let mask of tri2)if(len[mask&s]>2){ok=false;break;}
    if(ok)for(let k=0;k<5;k++)if(k!==outer&&bit(a,k)){
     let d=len[through2[k]&w],e=len[through3[k]&s];
     if(d===3&&(e===3||e===0)||d===4&&e<3){ok=false;break;}
     if(d===4&&e>=3&&all.some(t=>len[t]===4&&(t>>k&1)&&len[btri[t]&s&through3[k]]===3)){ok=false;break;}
    }
    if(ok){
     const delta=all.map(u=>-1+len[u&a]-len[bip[u]&w]+len[btri[u]&s]);
     if(delta.every(v=>v>=-2&&v<=2)){
      out.push({a,w,s,delta});
     }
    }
    if(!s)break;
   }
   if(!w)break;
  }
 }
 return out;
}


const around=weights.map((v,k)=>({
  v,list:weights.filter(b=>b!==v),
  p:pair.filter(b=>!(b&v)),
  e:weights.filter(b=>b!==v).map(j=>pair.indexOf(j|v)), 
  t:pair.filter(b=>!(b&v)).map(j=>tri.indexOf(j|v))
}));
function starCode(row,i){
 const a=around[i];return bit(row.a,i)|a.e.reduce((n,e,j)=>n|(bit(row.w,e)<<j+1),0)|a.t.reduce((n,t,j)=>n|(bit(row.s,t)<<j+5),0);
}
function xstars(m,single,kind){
 const H=new Map(),rho=(m+1)>>1;
 for(let {deg,V,faces:F} of single.C)for(let p of p3){
   if((kind===1||kind===4)&&p[0]!==2)continue;
   let a=p.reduce((n,j,i)=>n|((+(deg[j]>=5))<<i),0);
   let r=p.map(v=>(F.filter(f=>(f&(7^1<<v))===(7^1<<v)).length>>1)-rho);
   const has=b=>+F.some(f=>(f&b)===b);
   let code=u=> +(u<(1<<V))|p.reduce((s,j,i)=>s|(has(u|1<<j)<<i+1)|(has(u|(7^(1<<j)))<<i+4),0);
   for(let k=3;k<12;k++){
    if((kind===2||kind===4)&&k!==3||kind===3&&k===3)continue;
     let c=code(1<<k),core=[...p,k],key=[c,a,...r].join(',');
    let ext=[];
    for(let u=3;u<12;u++)if(u!==k){
     let v=1<<u;
     const flags=core.reduce((n,i,j)=>n|(has(v|1<<i)<<j+1),+(u<V));let next=0,g=flags;
     for(let i=0;i<4;i++)for(let j=0;j<i;j++,next++)g|=has(v|1<<core[i]|1<<core[j])<<5+next;
     ext.push(g);
    }
    ext.sort((a,b)=>a-b);
    if(!H.has(key))H.set(key,new Map());
    H.get(key).set(ext.join(','),ext);
   }
 }
 for(let [k,h] of H)H.set(k,[...h.values()]);
 return H;
}
function prepareRows(){
 const out=rows();for(let r of out)r.codes=rng(5,i=>starCode(r,i));return out;
}
function pre(h,allRows,Hx,Hy){
 let need=tri.reduce((b,t,j)=>b|(+(h.ext[t]>0)<<j),0);
 let W=pair.map(p=>{
  let b=4*h.activity[p];
  for(let t of tri)if(sub(t,p))b-=h.T[t];
  return b;
 });
 let capped=pair.reduce((n,p,j)=>n|(+(W[j]+hi(p)===0)<<j),0);
 let rows=allRows.filter(r=>!(r.s&~need)&&!(r.w&capped)&&all.every(u=>Math.abs(h.val[u]+r.delta[u])<=1)),G=[null,null,null,Hx.get(h.x.key),Hy.get(h.y.key)];
 const margin=()=>{
   let mustT=1023,mayT=0,mustW=1023,mayW=0;
   for(let r of rows){mustT&=r.s;mayT|=r.s;mustW&=r.w;mayW|=r.w;}
   if((need&~mayT)||tri.some((t,j)=>h.ext[t]<8&&bit(mustT,j)))return false;
   if(W.some((v,j)=>v+lo(pair[j])>0&&!bit(mayW,j)||v+hi(pair[j])<8&&bit(mustW,j)))return false;
   const extraMin=[Math.min(...rows.map(r=>len[r.a])),Math.max(...rows.map(r=>len[r.a]))];
   let A=pair.reduce((n,p)=>n+h.activity[p],0);
   if(A+8*extraMin[0]>51||A+8*extraMin[1]+28<50)return false;
   return true;
 };
 function trim(){
  let old=-1;
  while(rows.length){
   let n=rows.length+G.reduce((n,A)=>n+(A?A.length:0),0);if(n===old)break;old=n;
   for(let i=0;i<5;i++)if(G[i]){
    let s=new Set(rows.map(r=>r.codes[i]));
    G[i]=G[i].filter(h=>h.every(c=>s.has(c)));
    if(!G[i].length)return false;
    let can=new Set(G[i].flat());
    rows=rows.filter(r=>can.has(r.codes[i]));if(!rows.length)return false;
   }
  }
  return rows.length>0&&margin();
 }
 return {G,trim,getRows:()=>rows,W};
}


const catalogs=new Map();
function catalogue(side){
 const kind=mode===25?4:mode===24?2:mode===9&&side===0?1:mode===8&&side===0?3:0;
 if(catalogs.has(kind))return catalogs.get(kind);
 let C=[],maxSteps=0,guardCalls=0,vals=[3,6,7];
 for(let a of vals)for(let b of vals)if(a<=b)
 for(let c of (kind===1?[4,5,8]:vals))if(kind===1||kind===4||b<=c)
 for(let h of (kind===4?[6]:kind>=2?[3,6]:[0]))for(let V=6;V<=12;V++){
   const deg=[a,b,c],r=pair1(1,deg,V,h,kind===4);
   maxSteps=Math.max(maxSteps,r.iter);guardCalls++;for(let faces of r.reps)C.push({V,deg,faces});
 }
 const H=xstars(1,{C},kind),sides=new Map();
 for(let key of H.keys()){
   const [c,a,...r]=key.split(',').map(Number);
   sides.set(key,{c,a,r,key});
 }
 const v={H,sides,maxSteps,guardCalls,n:C.length};catalogs.set(kind,v);return v;
}
let Y;
function pres(m,n){
 let R=roots(m,n),out=[],specs=new Map(),stats=0,totals=[];
 for(let h of R.out){
  let c=pre(h,Y,catalogue(0).H,catalogue(1).H);if(!c.trim())continue;
  let rows=c.getRows();stats++;totals.push(rows.length);
  out.push({h,c});
  for(let t of h.L)specs.set(t.key,t);
 }
 return {out,specs,stats,totals,initial:R.initial,joined:R.joined,feasible:R.feasible,quick:R.quick};
}


function codelocal(i,j,code){
 let p=around[i],w=bit(code,p.list.indexOf(1<<j)+1),pos=0;
 for(let a=0;a<5;a++)if(a!==i&&a!==j)w|=bit(code,p.p.indexOf((1<<j)|(1<<a))+5)<<++pos;
 return w;
}
function stamp(i,J,record){
 const sig=rng(5,j=>i===j?'':record.map(c=>codelocal(i,j,c)).sort((a,b)=>a-b).join('.'));
 const nA=record.reduce((n,c)=>n+(c&1),0);
 return {row:record,sig,nA};
}
function hjoin(h,c){
 const G=c.G,rows=c.getRows();let L=G.map((list,i)=>list.map(e=>stamp(i,h,e)));
 let old=-1;
 while(true){
  let n=L.reduce((t,m)=>t+m.length,0);if(n===old)break;old=n;
  for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(j!==i){
   let S=new Set(L[i].map(a=>a.sig[j]));
   L[j]=L[j].filter(b=>S.has(b.sig[i]));
   if(!L[j].length)return null;
  }
 }
 const sets=L.map(g=>new Set(g.flatMap(h=>h.row)));
 const R=rows.filter(r=>r.codes.every((x,i)=>sets[i].has(x)));
 return {L,R};
}

function covers(t,callback=()=>{},limit=1e6){
 const {R,L}=t;
 const N=R.length;
 let codes=R.map(r=>r.codes),M=5;
 const base=L.map(m=>(1n<<BigInt(m.length))-1n);
 const idx=L.map((m,i)=>new Map([...new Set(m.flatMap(a=>a.row))].map(x=>[x,rng(9,t=>m.reduce((b,a,j)=>b|(BigInt(+(a.row.reduce((s,c)=>s+(c===x),0)>=t))<<BigInt(j)),0n))])));
 const counts=L.map(_=>new Uint8Array(2048));
 let score=R.map(h=>L.reduce((n,m,i)=>n+m.filter(a=>a.row.includes(h.codes[i])).length/m.length,0));
 let order=rng(N).sort((i,j)=>score[i]-score[j]);
 const ends=L.map(_=>new Int16Array(2048));
 for(let i=0;i<M;i++)for(let k=0;k<N;k++)ends[i][R[order[k]].codes[i]]=k;
 const crit=order.map((j,k)=>codes[j].map((c,i)=>ends[i][c]===k));
 let total=0,iter=0,P=[],depth=Array(9).fill(0);
 function dfs(d,start,avail){
   if(++iter>limit)throw Error("covers budget");depth[d]++;
   if(d===8){total++;return callback(P,avail);}
   const now=avail.slice(),next=Array(M);
   for(let k=start;k<N;k++){
     let id=order[k],C=codes[id],ok=true;
     for(let i=0;i<M;i++)if(!(next[i]=now[i]&idx[i].get(C[i])[1+counts[i][C[i]]])){ok=false;break;}
     if(ok){
       for(let i=0;i<M;i++)++counts[i][C[i]];
       P.push(R[id]);
       if(dfs(d+1,k,next))return true;
       P.pop();
       for(let i=0;i<M;i++)--counts[i][C[i]];
     }
     for(let i=0;i<M;i++)if(crit[k][i])if(!(now[i]&=~idx[i].get(C[i])[1+counts[i][C[i]]]))return false;
   }
 }
 dfs(0,0,base);
 return {iter,total,depth};
}
function inv(h,z){
 const lb=pair.reduce((n,p)=>n+h.activity[p],0),core=lb+z.reduce((n,r)=>n+len[r.a],0),tpos=four.reduce((n,t)=>n+(h.q[t]>0),0);
 const N3=z.reduce((n,r)=>n+len[r.s],0);
 const sb=pair.reduce((n,p,j)=>n+tri.reduce((s,t)=>s+(sub(t,p)?h.T[t]:0),0)+z.reduce((s,w)=>s+bit(w.w,j),0),0);
 const N2=sb+6*(h.m+h.n)-6*tpos-3*N3;
 const edges=2*lb+core-lb;
 const N1=2*edges-4*5+4*(h.m+h.n)-4*tpos-3*N3-2*N2;
 const already=N1+N2+N3+tpos;
 return [1,2].map(k=>({k,E:49+k-core,Q:36+k+h.m+h.n-already,N1,N2,N3,tpos})).filter(r=>r.E>=0&&r.E<=28&&r.Q>=0&&r.Q<=70&&N1>=0&&N2>=0);
}


const labels=rng(8),bits8=labels.map(i=>1<<i),e8=rng(256).filter(p=>len[p]===2),t8=rng(256).filter(p=>len[p]===3),q8=rng(256).filter(p=>len[p]===4);
const emap=rng(256,i=>e8.indexOf(i)),tmap=rng(256,i=>t8.indexOf(i));
const ec =new Map();
function graphs(d){
 const key=d.join('');
 if(ec.has(key))return ec.get(key);
 let added=[],out=[];
 function rec(i){
   while(i<8&&!d[i])i++;
   if(i===8){out.push(added.slice());return;}
   let v=1<<i;
   for(let j=i+1;j<8;j++)if(d[j]){
     let w=1<<j;
     d[j]--;added.push(emap[v|w]);
     if(d[i]===1)rec(i+1);
     else if(d[i]===2){
      for(let k=j+1;k<8;k++)if(d[k]){
       d[k]--;added.push(emap[v|1<<k]);rec(i+1);added.pop();d[k]++;
      }
     }else throw Error('bad graph');
     added.pop();d[j]++;
   }
 }
 rec(0);ec.set(key,out);return out;
}
function graphDomains(h,z){
 return pair.map((p,j)=>graphs(z.map(r=>2*bit(r.w,j)-len[r.s&tri2[j]])));
}


function pervertex(h,z){
 const g=graphDomains(h,z);if(g.some(L=>!L.length))return null;
 let N1=around.map(({v,e,t},i)=>{
   let L=z.reduce((n,r)=>n+bit(r.a,i),e.reduce((n,j)=>n+h.activity[pair[j]],0));
   return 2*L-4-four.reduce((n,b)=>n+((b&v)?h.q[b]:0),0)-z.reduce((n,r)=>n+len[r.s&through3[i]],0)-e.reduce((n,j)=>n+g[j][0].length,0);
 });
 return {g,N1}
}

const core4=pair.filter(p=>p<16),hits4=rng(4,i=>core4.reduce((n,p,j)=>n|(bit(p,i)<<j),0));
const edge3=t8.map(t=>e8.reduce((n,e,j)=>n|(sub(t,e)<<j),0));
const edgeto3=e8.map(e=>t8.reduce((n,t,j)=>{if(sub(t,e))n.push(j);return n;},[]));
const localCache=new Map();
function local(codes,N1,exc=false){
 let key=[+exc,N1,...codes].join(',');if(localCache.has(key))return localCache.get(key);
 let W=codes.map(c=>c>>1&15),S=codes.map(c=>c>>5);
 let base=W.map((w,v)=>(codes[v]&1)?2*len[w]-len[S[v]]:-999);
 let deg=base.slice(),G=hits4.map((g,i)=>graphs(W.map((w,v)=>2*bit(w,i)-len[S[v]&g])));
 let q2=[],q1=[],cnt=new Uint8Array(28),seen=new Uint8Array(56);
 let opts=[];
 function plus(t,m){
  for(let b=edge3[t];b;b&=b-1)cnt[31-Math.clz32(b&-b)]+=m;
  for(let b=t8[t];b;b&=b-1)deg[31-Math.clz32(b&-b)]+=m;
  seen[t]=+(m===1);if(m===1)q1.push(t);else q1.pop();
 }
 function fill(){
  let open=-1,num=0,def=0,fresh=0,k=-1,more=0;
  for(let i=0;i<28;i++)if(cnt[i]===1){num++;open=i;}
  if(num>3*(N1-q1.length))return;
  for(let i=0;i<8;i++)if(codes[i]&1){
   if(deg[i]>5+(+exc))return;
   if(deg[i]===6&&++more>+exc)return;
   if(exc&&deg[i]===3)fresh|=1<<i;
   if(deg[i]===0){fresh|=1<<i;k=i;}
   if(deg[i]<4)def+=4-deg[i];
  }
  if(def>3*(N1-q1.length)+(+exc))return;
  if(q1.length===N1){
   if(num||def>+exc||more+def!==+exc)return;
   let D=0;for(let i=0;i<28;i++)if(cnt[i]===2)D|=1<<i;
   opts.push({q2:q2.slice(),q1:q1.slice(),D});return;
  }
  if(open<0&&k<0)return;
  let set=open>=0?edgeto3[open]:rng(56).filter(j=>bit(t8[j],k)&&sub(fresh,t8[j]));
  outer:for(let t of set){
    if(seen[t])continue;
    for(let b=edge3[t];b;b&=b-1)if(cnt[31-Math.clz32(b&-b)]===2)continue outer;
    for(let b=t8[t];b;b&=b-1){const d=deg[31-Math.clz32(b&-b)];if(d>=5+(+exc)||d<0)continue outer;}
    plus(t,1);fill();plus(t,-1);
  }
 }
 function go(j){
  if(j===4){fill();return;}
  for(let g of G[j]){
    if(g.some(t=>cnt[t]>=2))continue;
    let mask=0;for(let t of g){cnt[t]++;mask|=1<<t;}
    q2.push(mask);go(j+1);q2.pop();
    for(let t of g)cnt[t]--;
  }
 }
 if(N1>=0)go(0);
 localCache.set(key,opts);return opts;
}
function lift(codes,N1,exc){
 let idx=labels.slice().sort((a,b)=>codes[a]-codes[b]),base=local(idx.map(i=>codes[i]),N1,exc);
 let P=idx.map(i=>1<<i);
 const map=t=>{let n=0;for(let b=t;b;b&=b-1)n|=P[31-Math.clz32(b&-b)];return n;};
 let E=e8.map(t=>1<<emap[map(t)]);
 const eperm=a=>{let n=0;for(let b=a;b;b&=b-1)n|=E[31-Math.clz32(b&-b)];return n;};
 return base.map(o=>({q2:o.q2.map(eperm),q1:o.q1.map(t=>tmap[map(t8[t])]),D:eperm(o.D)}));
}
function liftall(h,z){
 const pv=pervertex(h,z);if(!pv)return [[]];
 let S=rng(5,k=>lift(z.map(r=>r.codes[k]),pv.N1[k],k===outer));
 let improve=true;
 while(improve&&S.every(L=>L.length)){
  improve=false;
  for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(i!==j){
   let l=around[i].list.indexOf(1<<j),r=around[j].list.indexOf(1<<i);
   let allowed=new Set(S[i].map(o=>o.q2[l]));
   let a=S[j].filter(o=>allowed.has(o.q2[r]));
   if(a.length<S[j].length){improve=true;S[j]=a;}
  }
 }
 return S;
}


function eachassignment(S,callback){
 let order=rng(5).sort((i,j)=>S[i].length-S[j].length),set=[];
 function go(t){
  if(t===5)return callback(set);
  let i=order[t];
  outer:for(let v of S[i]){
    for(let k=0;k<t;k++){
      let j=order[k];if(v.q2[around[i].list.indexOf(1<<j)]!==set[j].q2[around[j].list.indexOf(1<<i)])continue outer;
    }
    set[i]=v;
    if(go(t+1))return true;
  }
 }
 go(0);
}
const inv8=e8.map(e=>labels.filter(k=>bit(e,k)));
function quickrest(h,z,S,levels,stats){
 stats[0]++;
 let c=new Uint8Array(56);
 for(let i=0;i<5;i++)for(let t of S[i].q1)c[t]|=1<<i;
 let odd=0;
 for(let t=0;t<56;t++){
   if(len[c[t]]>2)return;
   odd+=len[c[t]]&1;
 }
 stats[1]++;
 levels=levels.filter(l=>odd<=4*l.Q);
 if(!levels.length)return;
 stats[2]++;
 let g=new Uint16Array(28),w=new Uint8Array(28);
 for(let i=0;i<5;i++){
   for(let b=S[i].D;b;b&=b-1)w[31-Math.clz32(b&-b)]|=1<<i;
   for(let j=0;j<4;j++)if(around[i].list[j]>(1<<i)){
    const k=around[i].e[j];
    for(let b=S[i].q2[j];b;b&=b-1)g[31-Math.clz32(b&-b)]|=1<<k;
   }
 }
 let active=0,possible=0;
 const masks=new Uint8Array(28);
 for(let e=0;e<28;e++){
   const observed=2*len[w[e]]-len[g[e]];
   if(observed>5+(mode===0)||observed<0)return;
   let mask=observed?2:3;
   const [i,j]=inv8[e];
   for(let s=0;s<32;s++){
     let p=h.val[s]+z[i].delta[s]+z[j].delta[s]-len[w[e]&s]+len[g[e]&bip[s]];
     if(p>1||p< -2)return;
     if(p===1)mask&=1;
     if(p===-2)mask&=2;
     if(!mask)return;
   }
   masks[e]=mask;active+=mask===2;possible+=mask!==1;
 }
 stats[3]++;
 levels=levels.filter(l=>active<=l.E&&l.E<=possible);
 if(!levels.length)return;
 stats[4]++;
 return {c,g,w,levels,masks};
}


const par=new Int8Array(8192);
for(let i=0;i<8192;i++)par[i]=pop(i)&1?-1:1;
function direct(f,m,n,positives){
 const support=[15,23,...positives],coef=[-m,-n,...positives.map(()=>1)];
 const k=positives.length-m-n-36;
 if(k!==1&&k!==2)throw Error('singleton coefficient');
 const b=[];let ex=0;
 for(let p=0;p<8192;p++)if(pop(p)===2){
    let d=0;
    for(let i=0;i<support.length;i++)if(!(p&~support[i]))d+=coef[i];
    let a=d>=3?1:0,r=d-4*a;
    if(r!==0&&r!==1){
      if((r!==-1&&r!==2)||++ex>1||(p&31)!==(mode===25?24:mode))return null;
    }
    if(r)b.push([p,r]);
 }
 if(ex!==1)return null;
 let first=0,peak=0;
 for(let u=0;u<8192;u++){
   let val=k-m*par[u&15]-n*par[u&23];
   for(let j=0;j<positives.length;j++)val+=par[u&positives[j]];
   for(let j=0;j<b.length;j++)val-=b[j][1]*par[u&b[j][0]];
   if(val!==16*f[u])throw Error('independent derivative mismatch');
   peak=Math.max(peak,Math.abs(val));
   if(!first&&Math.abs(val)>16)first=u;
 }
 return {first,peak};
}


const QtoT=q8.map(q=>t8.map((t,i)=>sub(q,t)?i:-1).filter(i=>i>=0)),QtoE=q8.map(q=>e8.map((t,i)=>sub(q,t)?i:-1).filter(i=>i>=0));
function finish(h,z,S,P,stats,accept=()=>false){
 const {g,w,c,levels,masks}=P;
 const tcount=[...c].map(v=>len[v]),ecount=[...w].map((u,i)=>2*len[u]-len[g[i]]);
 let chosen=[];
 function verify(l){
   stats.n++;
   if(tcount.some(x=>x%2||x>2))return;stats.parity++;
   if(ecount.some((a,e)=>(a!==0&&a!==4&&a!==5&&(mode!==0||a!==3&&a!==6))||!(masks[e]>>(a>0?1:0)&1)))return;
   if(ecount.filter(a=>a===3||a===6).length!==+(mode===0))return;
   if(ecount.filter(x=>x>0).length!==l.E)return;stats.before++;
   let f=new Int16Array(8192);f[0]=1;
   for(let i=0;i<13;i++)f[1<<i]=-1;
   for(let p of pair)f[p]=h.activity[p];
   for(let t of tri)f[t]=-h.T[t];
   for(let q of four)f[q]=h.q[q];
   for(let i=0;i<8;i++){
    const v=32<<i,r=z[i];
    for(let j=0;j<5;j++)f[v|1<<j]=bit(r.a,j);
    for(let j=0;j<10;j++){f[v|pair[j]]=-bit(r.w,j);f[v|tri[j]]=bit(r.s,j);}
   }
   for(let e=0;e<28;e++){
    const m=e8[e]<<5;f[m]=+(ecount[e]>0);
    for(let i=0;i<5;i++)f[m|1<<i]=-bit(w[e],i);
    for(let j=0;j<10;j++)f[m|pair[j]]=bit(g[e],j);
   }
   for(let t=0;t<56;t++){
    const m=t8[t]<<5;f[m]=-(tcount[t]>>1);
    for(let i=0;i<5;i++)f[m|1<<i]=bit(c[t],i);
   }
   for(let j of chosen)f[q8[j]<<5]=1;
   let positives=[];for(let i=0;i<8192;i++)if(pop(i)===4&&f[i]===1)positives.push(i);
   for(let b=1;b<8192;b*=2)for(let v=0;v<8192;v+=2*b)for(let j=0;j<b;j++)f[v+b+j]+=f[v+j];
   const directCheck=direct(f,h.m,h.n,positives);
   if(!directCheck)return;
   stats.pairs++;
   if(directCheck.first){stats.failed.push({q:positives,...directCheck});return;}
   stats.pAll++;
   return accept(f,l,chosen);
 }
 const used=new Uint8Array(70);
 function choose(start,l){
   const r=l.Q-chosen.length;if(!r)return verify(l);
   let need=0;
   for(let e=0;e<28;e++){
      const w=ecount[e],target=mode===0?3:4;
      if(w||!(masks[e]&1)){
         if(!(masks[e]&2)||w+r<target)return;
         need+=Math.max(0,target-w);
      }
   }
   if(need>6*r)return;
   let pick=-1,open=0;
   for(let t=0;t<56;t++)if(tcount[t]&1){open++;pick=t;}
   if(open>4*r||open===0&&r<5)return;
   for(let q=start;q<70;q++){
     if(used[q]||pick>=0&&!QtoT[q].includes(pick))continue;
     if(QtoT[q].some(t=>tcount[t]>=2)||QtoE[q].some(e=>ecount[e]>=5+(mode===0)))continue;
     used[q]=1;chosen.push(q);for(let t of QtoT[q])tcount[t]++;for(let e of QtoE[q])ecount[e]++;
     if(choose(pick<0?q+1:start,l))return true;
     used[q]=0;chosen.pop();for(let t of QtoT[q])tcount[t]--;for(let e of QtoE[q])ecount[e]--;
   }
 }
 for(let l of levels){
   if(l.Q>70)throw Error('infeasible tail');
   if(choose(0,l))return true;
 }
}


function mult(spec,allowCodes,cap=3e6,full=true){
 const {z,e,F,m,n,p,isSpecial}=spec;
 const marked=4-z.reduce((t,k)=>t+k,0);
 const need=[e[0],e[1]-F[0],e[2]-F[1],e[3]-F[0],e[4]-F[1],e[5]-F[0]-F[1]];
 let W=z.map((v,i)=>4*(1-v)+(i<2?m+n:i===2?m:n)-e.reduce((t,d,j)=>t+d*bit(core4[j],i),0)/2);
 let H=[],iter=0,trials=0;
 if(need.some(d=>d<0)||W.some((d,j)=>d+hi(p[j])<0||d+lo(p[j])>8))return {H,iter,trials};
 let N=need.reduce((t,d)=>t+d,0);
 let cols=[...allowCodes].filter(c=>need.every((d,j)=>d>=bit(c,j+5))&&W.every((d,j)=>d+hi(p[j])>=bit(c,j+1)));
 cols.sort((a,b)=>len[b>>5]-len[a>>5]||b-a);
 let U=cols.length,rem=rng(U+1,()=>0);for(let i=U-1;i>=0;i--)rem[i]=rem[i+1]|cols[i];
 let C=[];
 function dfs(left,start,countA,sumW,needSum){
  if(++iter>cap)throw Error('mult budget');
  if(!left){
   if(needSum||marked+countA<6||W.some((q,j)=>p[j]===coreE?(q!==1&&q!==-2):q>0))return;
   let n1=2*(marked+countA)-4+m+n-F[0]-F[1]-sumW;
   if(n1<0)return;
   const bneed=2*(marked+countA)-12+W.reduce((n,k)=>n+k,0);
   if(bneed< -Number(isSpecial)||bneed>countA+Number(isSpecial))return;

   let minD=0,maxD=0,positiveRoom=0;
   for(let c of C)if(c&1){
    let forced=2*len[(c>>1)&15]-len[c>>5];
    let mn=Math.max(0,4-forced-Number(isSpecial)),mx=Math.min(n1,5-forced+Number(isSpecial));
    if(mn>mx)return;
    minD+=mn;maxD+=mx;positiveRoom+=mx>0;
   }
   if(minD>3*n1||maxD<3*n1||positiveRoom*(positiveRoom-1)*(positiveRoom-2)<6*n1)return;
   const L=C.slice().sort((a,b)=>a-b);trials++;
   if(!full||local(L,n1,isSpecial).length)H.push(L);
   return;
  }
  if(countA+left+marked<6)return;
  if(start>=U||len[cols[start]>>5]*left<needSum)return;
  for(let j=0;j<6;j++)if(need[j]>left||need[j]&&!bit(rem[start],j+5))return;
  for(let j=0;j<4;j++)if(W[j]+lo(p[j])>left||W[j]+lo(p[j])>0&&!bit(rem[start],j+1))return;
  outer:for(let i=start;i<U;i++){
   let c=cols[i];
   if(len[c>>5]*left<needSum)break;
   for(let j=0;j<6;j++)if(bit(c,j+5)>need[j])continue outer;
   for(let j=0;j<4;j++)if(bit(c,j+1)>W[j]+hi(p[j]))continue outer;
   for(let j=0;j<6;j++)need[j]-=bit(c,j+5);
   for(let j=0;j<4;j++)W[j]-=bit(c,j+1);
   C.push(c);dfs(left-1,i,countA+(c&1),sumW+len[(c>>1)&15],needSum-len[c>>5]);C.pop();
   for(let j=0;j<6;j++)need[j]+=bit(c,j+5);
   for(let j=0;j<4;j++)W[j]+=bit(c,j+1);
  }
 }
 dfs(8,0,0,0,N);
 return {iter,trials,H};
}


function solveMulti(m,n,use=true,start=0,end=Infinity){
 const R=pres(m,n),stats={m,n,joined:R.joined,feasible:R.feasible,initial:R.initial,quick:R.quick,nroots:R.out.length,calls:0,steps:0,trials:0,lists:0,peak:0,maxHist:0,remain:0},out=[];
 const queue=R.out.slice(start,end);
 for(let {h,c} of queue){
   if(localCache.size>12000)localCache.clear();
  const order=[0,1,2].sort((a,b)=>h.L[b].z.reduce((s,v)=>s+v,0)-h.L[a].z.reduce((s,v)=>s+v,0));
  let yes=true;
  for(let k of order){
   const allowed=new Set(c.getRows().map(r=>r.codes[k]));
   const d=mult(h.L[k],allowed,1e7,use);
   stats.calls++;stats.maxMult=Math.max(stats.maxMult||0,d.iter);stats.steps+=d.iter;stats.trials+=d.trials;stats.lists+=d.H.length;stats.peak=Math.max(stats.peak,d.trials);stats.maxHist=Math.max(stats.maxHist,d.H.length);
   c.G[k]=d.H;
   if(!c.trim()){yes=false;break;}
  }
  if(!yes)continue;stats.remain++;let y=hjoin(h,c);if(y)out.push({h,...y});
 }
 stats.range=[start,Math.min(end,R.out.length)];stats.ok=out.length;
 return {stats,out};
}

function solve(code,start=0,end=Infinity){
  if(!MODES.includes(code))throw Error('mode');
  mode=code;coreE=mode===25?24:[3,9,24].includes(mode)?mode:0;
  outer=mode===1?0:mode===8?3:-1;
  Y=prepareRows();
  const m=1,n=1;
 // Recreate all local data freshly for each magnitude pair.
 ec.clear();localCache.clear();
 const R=solveMulti(m,n,true,start,end);
 let ledger={mode,...R.stats,rowSets:0,coverSteps:0,coverPeak:0,numberCompatible:0,arcCompatible:0,complete:0,mixedChecks:Array(5).fill(0),largestTail:0};
 const stats={n:0,parity:0,before:0,pairs:0,pAll:0,failed:[]};
 for(let t of R.out){
  const amount=covers(t,z=>{
   const h=t.h,levels=inv(h,z);if(!levels.length)return;
   ledger.numberCompatible++;
   let S=liftall(h,z);if(S.some(row=>!row.length))return;
   ledger.arcCompatible++;
   eachassignment(S,V=>{
    let P=quickrest(h,z,V,levels,ledger.mixedChecks);if(!P)return;
    for(let l of P.levels)ledger.largestTail=Math.max(ledger.largestTail,l.Q);
    finish(h,z,V,P,stats);
   });
  },1e7);
  ledger.rowSets+=amount.total;ledger.coverSteps+=amount.iter;ledger.coverPeak=Math.max(ledger.coverPeak,amount.iter);
 }
 ledger.complete=ledger.mixedChecks[0];
 ledger.single=[0,1].map(i=>{let a=catalogue(i);return [a.guardCalls,a.maxSteps,a.n]});
 const {failed,...rest}=stats;ledger.tail=rest;
 ledger.candidates=failed.length;ledger.unique=new Set(failed.map(a=>a.q.join(','))).size;
 ledger.maxima=[...new Set(failed.map(a=>a.peak))];
 if(ledger.tail.pAll!==0||ledger.candidates!==ledger.tail.pairs)throw Error('unresolved');
 return {ledger,failed};
}
function verify(cases=MODES,start=0,end=Infinity){
 const ledger=[],residual=[];
 for(let mode of cases){
   const {ledger:l,failed}=solve(mode,start,end);
   ledger.push(l);
   for(let a of failed)residual.push([mode,...a.q]);
 }
 return {ledger,residual};
}
// Keep an entire range together. Each record stores the half-open covered range.
function run(cases=MODES){
 let out=[];
 for(let mode of cases){
   let stop=Infinity,step=mode===1||mode===8?30:1000000;
   for(let start=0;start<stop;start+=step){
     let a=solve(mode,start,start+step).ledger;
     if(stop!==Infinity&&stop!==a.nroots)throw Error('unstable domain');
     stop=a.nroots;
     if(a.range[0]!==start||a.range[1]!==Math.min(stop,start+step))throw Error('incomplete range');
     out.push(a);
   }
 }
 return out;
}
console.log(JSON.stringify(run(process.argv.length>2?process.argv.slice(2).map(Number):MODES)));
