"use strict";
// Five ordinary negative units, an isolated pair sharing three derivative labels.
// pair1 adapted from the companion disjoint-link code. No external inputs.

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
      T[p|8]=x.r[i];T[p|16]=y.r[i];T[b|24]=bit(x.c,1+i);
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
      if(k>8||k+1<0||tri.some(t=>!(p&~t)&&ext[t]>k+1)){ok=false;break;}
    }
    if(!ok)continue;
    comb++;
    let sig=(P,swap=0)=>{
      let v=swap?y:x,w=swap?x:y;
      return [x.c&1,...P.flatMap(i=>[bit(x.c,1+i),bit(x.c,4+i),bit(a,i),bit(v.a,i),bit(w.a,i),v.r[i]+3,w.r[i]+3])].join('');
    };
    let s=sig(p3[0]);if(p3.some(p=>sig(p)<s||(m===n&&sig(p,1)<s)))continue;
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
 return {m,n,z,e,F,key,order:[...I,3,4]};
}
function quick(t){
 const {m,n,z,e,F}=t,ed=[3,5,6,9,10,12];
 const need=[e[0],e[1]-F[0],e[2]-F[1],e[3]-F[0],e[4]-F[1],e[5]-F[0]-F[1]];
 if(need.some(n=>n<0))return false;
 for(let k=0;k<4;k++){
  let d=4*(1-z[k])+(k<2?m+n:k===2?m:n);
  let hw=k<2?F[k]:F[0]+F[1];
  let c=need.reduce((n,v,j)=>n+bit(ed[j],k)*v,0);
  if(c+hw>d+1)return false;
  // core links must have enough other vertices carrying all the non-core edges.
  let incidence=ed.reduce((n,p,j)=>n+(bit(p,k)?e[j]:0),0);
  if((incidence&1)!==0)throw Error('parity');
  if(d-(incidence>>1)>8)return false;
 }
 return true;
}
function roots(m,n){
 let S=[m,n].map(i=>catalogue(i).sides);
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
    if(ok)for(let k=0;k<5;k++)if(bit(a,k)){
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
function xstars(m,single){
 const H=new Map(),rho=(m+1)>>1;
 for(let {deg,V,faces:F} of single.C)for(let p of p3){
   let a=p.reduce((n,j,i)=>n|((+(deg[j]>=6))<<i),0);
   let r=p.map(v=>(F.filter(f=>(f&(7^1<<v))===(7^1<<v)).length>>1)-rho);
   const has=b=>+F.some(f=>(f&b)===b);
   let code=u=> +(u<(1<<V))|p.reduce((s,j,i)=>s|(has(u|1<<j)<<i+1)|(has(u|(7^(1<<j)))<<i+4),0);
   for(let k=3;k<12;k++){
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
 let capped=pair.reduce((n,p,j)=>n|(+(W[j]===-1)<<j),0);
 let rows=allRows.filter(r=>!(r.s&~need)&&!(r.w&capped)&&all.every(u=>Math.abs(h.val[u]+r.delta[u])<=1)),G=[null,null,null,Hx.get(h.x.key),Hy.get(h.y.key)];
 const margin=()=>{
   let mustT=1023,mayT=0,mustW=1023,mayW=0;
   for(let r of rows){mustT&=r.s;mayT|=r.s;mustW&=r.w;mayW|=r.w;}
   if((need&~mayT)||tri.some((t,j)=>h.ext[t]<8&&bit(mustT,j)))return false;
   if(W.some((v,j)=>v>0&&!bit(mayW,j)||v+1<8&&bit(mustW,j)))return false;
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
function catalogue(m){
 if(catalogs.has(m))return catalogs.get(m);
 let C=[],maxSteps=0,guardCalls=0,vals=m===3?[4,5,8,9]:[3,6,7];
 for(let a of vals)for(let b of vals)for(let c of vals)if(a<=b&&b<=c)
 for(let V=6;V<=12;V++){
  const deg=[a,b,c],r=pair1(m,deg,V);
  maxSteps=Math.max(maxSteps,r.iter);guardCalls++;for(let faces of r.reps)C.push({V,deg,faces});
 }
 const H=xstars(m,{C}),sides=new Map();
 for(let key of H.keys()){
  const [c,a,...r]=key.split(',').map(Number);
  sides.set(key,{c,a,r,key});
 }
 const v={H,sides,maxSteps,guardCalls,n:C.length};catalogs.set(m,v);return v;
}
const Y=prepareRows();

function pres(m,n){
 let R=roots(m,n),out=[],specs=new Map(),stats=0,totals=[];
 for(let h of R.out){
  let c=pre(h,Y,catalogue(m).H,catalogue(n).H);if(!c.trim())continue;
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
 return [1,2].map(k=>({k,E:49+k-core,Q:42+k+h.m+h.n-already,N1,N2,N3,tpos})).filter(r=>r.E>=0&&r.E<=28&&r.Q>=3&&r.Q<=70&&N1>=0&&N2>=0);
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
 const g=graphDomains(h,z);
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
function local(codes,N1){
 let key=[N1,...codes].join(',');if(localCache.has(key))return localCache.get(key);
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
  let open=-1,num=0,def=0,fresh=0,k=-1;
  for(let i=0;i<28;i++)if(cnt[i]===1){num++;open=i;}
  if(num>3*(N1-q1.length))return;
  for(let i=0;i<8;i++)if(codes[i]&1){
   if(deg[i]>5)return;
   if(deg[i]===0){fresh|=1<<i;k=i;}
   if(deg[i]<4)def+=4-deg[i];
  }
  if(def>3*(N1-q1.length))return;
  if(q1.length===N1){
   if(num||def)return;
   let D=0;for(let i=0;i<28;i++)if(cnt[i]===2)D|=1<<i;
   opts.push({q2:q2.slice(),q1:q1.slice(),D});return;
  }
  if(open<0&&k<0)return;
  let set=open>=0?edgeto3[open]:rng(56).filter(j=>bit(t8[j],k)&&sub(fresh,t8[j]));
  outer:for(let t of set){
    if(seen[t])continue;
    for(let b=edge3[t];b;b&=b-1)if(cnt[31-Math.clz32(b&-b)]===2)continue outer;
    for(let b=t8[t];b;b&=b-1){const d=deg[31-Math.clz32(b&-b)];if(d===5||d<0)continue outer;}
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
function lift(codes,N1){
 let idx=labels.slice().sort((a,b)=>codes[a]-codes[b]),base=local(idx.map(i=>codes[i]),N1);
 let P=idx.map(i=>1<<i);
 const map=t=>{let n=0;for(let b=t;b;b&=b-1)n|=P[31-Math.clz32(b&-b)];return n;};
 let E=e8.map(t=>1<<emap[map(t)]);
 const eperm=a=>{let n=0;for(let b=a;b;b&=b-1)n|=E[31-Math.clz32(b&-b)];return n;};
 return base.map(o=>({q2:o.q2.map(eperm),q1:o.q1.map(t=>tmap[map(t8[t])]),D:eperm(o.D)}));
}
function liftall(h,z){
 const {N1}=pervertex(h,z);
 let S=rng(5,k=>lift(z.map(r=>r.codes[k]),N1[k]));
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
function mult(spec,allowCodes,cap=3e6,full=true){
 const {z,e,F,m,n}=spec;
 const marked=4-z.reduce((t,k)=>t+k,0);
 const need=[e[0],e[1]-F[0],e[2]-F[1],e[3]-F[0],e[4]-F[1],e[5]-F[0]-F[1]];
 let W=z.map((v,i)=>4*(1-v)+(i<2?m+n:i===2?m:n)-e.reduce((t,d,j)=>t+d*bit(core4[j],i),0)/2);
 let H=[],iter=0,trials=0;
 if(need.some(d=>d<0)||W.some(d=>d< -1||d>8))return {H,iter,trials};
 let N=need.reduce((t,d)=>t+d,0);
 let cols=[...allowCodes].filter(c=>need.every((d,j)=>d>=bit(c,j+5))&&W.every((d,j)=>d+1>=bit(c,j+1)));
 cols.sort((a,b)=>len[b>>5]-len[a>>5]||b-a);
 let U=cols.length,rem=rng(U+1,()=>0);for(let i=U-1;i>=0;i--)rem[i]=rem[i+1]|cols[i];
 let C=[];
 function dfs(left,start,countA,sumW,needSum){
  if(++iter>cap)throw Error('mult budget');
  if(!left){
   if(needSum||marked+countA<6||W.some(q=>q>0))return;
   let n1=2*(marked+countA)-4+m+n-F[0]-F[1]-sumW;
   if(n1<0)return;
   const bneed=2*(marked+countA)-12+W.reduce((n,k)=>n+k,0);
   if(bneed<0||bneed>countA)return;

   let minD=0,maxD=0,positiveRoom=0;
   for(let c of C)if(c&1){
    let forced=2*len[(c>>1)&15]-len[c>>5];
    let mn=Math.max(0,4-forced),mx=Math.min(n1,5-forced);
    if(mn>mx)return;
    minD+=mn;maxD+=mx;positiveRoom+=mx>0;
   }
   if(minD>3*n1||maxD<3*n1||positiveRoom*(positiveRoom-1)*(positiveRoom-2)<6*n1)return;
   const L=C.slice().sort((a,b)=>a-b);trials++;
   if(!full||local(L,n1).length)H.push(L);
   return;
  }
  if(countA+left+marked<6)return;
  if(start>=U||len[cols[start]>>5]*left<needSum)return;
  for(let j=0;j<6;j++)if(need[j]>left||need[j]&&!bit(rem[start],j+5))return;
  for(let j=0;j<4;j++)if(W[j]>left||W[j]>0&&!bit(rem[start],j+1))return;
  outer:for(let i=start;i<U;i++){
   let c=cols[i];
   if(len[c>>5]*left<needSum)break;
   for(let j=0;j<6;j++)if(bit(c,j+5)>need[j])continue outer;
   for(let j=0;j<4;j++)if(bit(c,j+1)>W[j]+1)continue outer;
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


function solveMulti(m,n,use=true){
 const R=pres(m,n),stats={m,n,joined:R.joined,feasible:R.feasible,initial:R.initial,quick:R.quick,nroots:R.out.length,calls:0,steps:0,trials:0,lists:0,peak:0,maxHist:0,remain:0},out=[];
 const queue=R.out;
 for(let {h,c} of queue){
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
 stats.cache=localCache.size;stats.ok=out.length;
 return {stats,out};
}

function quickrest(h,z,S,levels,stats){
 stats[0]++;
 let c=new Uint8Array(56);
 for(let i=0;i<5;i++)for(let t of S[i].q1)c[t]|=1<<i;
 let odd=0;
 for(let t=0;t<56;t++){
   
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
   if(observed>8||observed<0)return;
   let mask=observed>4?2:3;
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
const gs=[table(255)];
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

function projectO(h,z,P,C,Tcalls){
 const {w,E,T,U,J,ev,tp,tc,j2,j3}=gs[0],lo=new Int8Array(256),hi=new Int8Array(256),K=new Int8Array(256),c=new Int8Array(256);
 lo.fill(-1);hi.fill(1);
 for(let i=0;i<28;i++){K[E[i]]=len[P.w[i]];c[E[i]]=2*K[E[i]]-len[P.g[i]];}
 for(let i=0;i<56;i++)c[T[i]]=len[P.c[i]];
 let row=new Int16Array(256);
 for(let t=1;t<32;t++){
   row.fill(0);
   row[0]=h.val[t]-1;
   for(let j=0;j<8;j++)row[1<<j]=z[j].delta[t]+1;
   for(let j=0;j<28;j++)row[E[j]]=len[P.g[j]&bip[t]]-len[P.w[j]&t];
   for(let j=0;j<56;j++)row[T[j]]=len[P.c[j]&t];
   for(let a=1;a<256;a*=2)for(let j=0;j<256;j+=2*a)for(let k=0;k<a;k++)row[j+k+a]+=row[j+k];
   for(let j=0;j<256;j++){
    lo[j]=Math.max(lo[j],-1-row[j]);hi[j]=Math.min(hi[j],1-row[j]);
    if(lo[j]>hi[j])return;
   }
 }
 C[0]++;
 let b=P.levels[0],base=b.E-b.k+1,known=b.N1+b.N2+b.N3+b.tpos-1;
 if(b.Q!==43+b.k-known)throw Error('quota');
 let s={lo,hi,K,c,known,base};
 let low=new Int8Array(256),high=new Int8Array(256),neg=new Int8Array(256);
 function fill(k,g,r){
   C[1]++;
   neg.fill(0);
   for(let q of [J[k],J[g],J[r]])for(let p=q;p;p=(p-1)&q)neg[p]++;
   for(let j=0;j<E.length;j++){
     let e=E[j],a=P.masks[j],h=c[e]-neg[e];
     if(h>5)return;
     if(h>1||!neg[e]&&h)a&=2;
     if(!a)return;
     low[e]=+(a===2);high[e]=+(a>=2);
   }
   C[2]++;
   for(let t of T){
    let h=c[t]-neg[t];
    low[t]=Math.ceil(h/2);high[t]=Math.floor((h+5-neg[t])/2);
    if(low[t]>high[t])return;
   }
   C[3]++;
   envelope({C,E,T,U,J,ev,tp,tc,w,s,neg,k,l:-1,r,low,high},W=>tail(W,Tcalls));
 }
 for(let k=0;k<70;k++)for(let g=k+1;g<70;g++)for(let r=g+1;r<70;r++)fill(k,g,r);
}

function probe(){
 ec.clear();localCache.clear();let R=solveMulti(1,1,true);
 let L={...R.stats,z:0,v:0,w:0,f:0,g:0},histo={},par={};let top=0,C=Array(6).fill(0),Tcalls=[0,0,0],stats=[0,0,0,0,0];
 for(let t of R.out)covers(t,z=>{
   L.z++;
   const h=t.h,levels=inv(h,z);if(!levels.length)return;
   L.v++;
   let S=liftall(h,z);if(S.some(x=>!x.length))return;
   L.w++;eachassignment(S,V=>{
     L.f++;let c=new Uint8Array(56);
     for(let i=0;i<5;i++)for(let u of V[i].q1)c[u]++;
     let odd=c.reduce((z,t)=>z+(t&1),0);if(levels.every(l=>4*l.Q<odd))return;
     let P=quickrest(h,z,V,levels,stats);if(!P)return;L.g++;projectO(h,z,P,C,Tcalls);
     for(let l of P.levels)if(4*l.Q>=odd){let key=l.Q;histo[key]=(histo[key]||0)+1;top=Math.max(top,key);}
   });
 },1e7);
 return {L,histo,top,stats,C,Tcalls};
}
console.log(JSON.stringify(probe()));
