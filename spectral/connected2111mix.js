'use strict';
// Mixed 2111: [2,1,1] or [1,2,2] on masks [15,23,27].
let mag,mass;
const pop=x=>{let n=0;while(x){x&=x-1;++n;}return n;};
const rng=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const bit=(x,j)=>(x>>j)&1;
const perm=a=>a.length?a.flatMap(i=>perm(a.filter(j=>j!==i)).map(b=>[i,...b])):[[]];
const weights=rng(5,i=>1<<i),pair=rng(32).filter(t=>pop(t)===2),tri=pair.map(p=>31^p),four=weights.map(x=>31^x);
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
function prepareRows(){
 const out=rows();for(let r of out)r.codes=rng(5,i=>starCode(r,i));return out;
}
function pre(h,allRows){
 let need=tri.reduce((b,t,j)=>b|(+(h.ext[t]>0)<<j),0);
 let W=pair.map(p=>{
  let b=4*h.activity[p];
  for(let t of tri)if(sub(t,p))b-=h.T[t];
  return b;
 });
 let capped=pair.reduce((n,p,j)=>n|(+(W[j]===-1)<<j),0);
 let rows=allRows.filter(r=>!(r.s&~need)&&!(r.w&capped)&&all.every(u=>Math.abs(h.val[u]+r.delta[u])<=1)),G=[null,null,null,null,null];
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


const Y=prepareRows();


const nz=[15,23,27],pi5=perm([1,2]).flatMap(v=>perm([4,8,16]).map(p=>v.concat(p)));
const group=pi5.map(p=>all.map(u=>p.reduce((n,w,k)=>n|(bit(u,k)?w:0),0))).filter(p=>p[15]===15);
const canKey=(h,order,domain)=>domain.map(e=>h[order[e]]+3).join('');
const aboveP=pair.map(p=>tri.filter(t=>sub(t,p)));
const aboveT=tri.map(t=>four.filter(q=>sub(q,t)));
function rootgen(callback){
 const stats={qa:0,vis:0,bounded:0,canon:0};
 for(let patt=0;patt<4;patt++){
   const q=new Int8Array(32);for(let j=0;j<3;j++)q[nz[j]]=-mag[j];q[29]=bit(patt,0);q[30]=bit(patt,1);
   let key=canKey(q,all,four);
   if(group.some(p=>canKey(q,p,four)<key))continue;
   const sym=group.filter(p=>canKey(q,p,four)===key);
   const extmin=aboveT.map(g=>g.reduce((n,v)=>n+q[v],0));
   for(let mask=0;mask<1024;mask++){
    const a=new Int8Array(32);for(let j=0;j<10;j++)a[pair[j]]=bit(mask,j);
    let sig=canKey(a,all,pair);if(sym.some(p=>canKey(a,p,pair)<sig))continue;
    const aut=sym.filter(p=>canKey(a,p,pair)===sig);
    stats.qa++;
    const T=new Int8Array(32),F=new Int8Array(32),ext=new Int8Array(32);
    for(let p of all)F[p]=1-len[p]+len[mask&bip[p]]+four.reduce((n,j)=>n+(sub(p,j)?q[j]:0),0);
    const d=tri.map((t,j)=>{
      let out=[];
      for(let v=F[t]-1;v<=F[t]+1;v++){
        let c=2*v-extmin[j];if(c<0||c>8)continue;
        out.push(v);
      }
      return out;
    });
    if(d.some(v=>!v.length))continue;
    const slot=tri.map(t=>t).sort((u,v)=>d[tri.indexOf(u)].length-d[tri.indexOf(v)].length||u-v);
    const checks=slot.map((_,i)=>pair.map((p,j)=>j).filter(j=>Math.max(...aboveP[j].map(t=>slot.indexOf(t)))===i));
    const Bcheck=slot.map((_,i)=>four.filter(b=>Math.max(...slot.map((t,j)=>sub(b,t)?j:-1))===i));
    function go(i){
     stats.vis++;
     if(i===10){
       if(Math.abs(F[31])>1)return;
       stats.bounded++;
       const s=canKey(T,all,tri);if(aut.some(p=>canKey(T,p,tri)<s))return;
       stats.canon++;
       callback({activity:a,T,q,val:F,ext});
       return;
     }
     const t=slot[i],j=tri.indexOf(t);
     for(let v of d[j]){
      T[t]=v;ext[t]=2*v-extmin[j];
      F[t]-=v;F[31]-=v;
      for(let p of aboveT[j])F[p]-=v;
      let ok=Bcheck[i].every(b=>Math.abs(F[b])<=1);
      if(ok)for(let k of checks[i]){
       const P=pair[k],G=aboveP[k];
       const w=4*a[P]-G.reduce((s,r)=>s+T[r],0),sum=G.reduce((s,r)=>s+ext[r],0);
       if(w< -1||w>8||sum>2*(w+1)||G.some(r=>ext[r]>w+1)){ok=false;break;}
      }
      if(ok)go(i+1);
      F[t]+=v;F[31]+=v;
      for(let p of aboveT[j])F[p]+=v;
     }
    }
    go(0);
   }
 }
 return stats;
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
 const N2=sb+6*mass-6*tpos-3*N3;
 const edges=2*lb+core-lb;
 const N1=2*edges-4*5+4*mass-4*tpos-3*N3-2*N2;
 const already=N1+N2+N3+tpos;
 return [1,2].map(k=>({k,E:49+k-core,Q:36+k+mass-already,N1,N2,N3,tpos})).filter(r=>r.E>=0&&r.E<=28&&r.Q>=0&&r.Q<=70&&N1>=0&&N2>=0);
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
const eHit=bits8.map(v=>e8.reduce((n,b,i)=>n|((+(!!(v&b)))<<i),0));
const pCode=perm([1,2,4,8]).map(p=>{
 const m=rng(16,b=>p.reduce((n,k,j)=>n|(bit(b,j)?k:0),0));
 return rng(2048,c=>(c&1)|(m[c>>1&15]<<1)|core4.reduce((n,b,i)=>n|(bit(c,i+5)<<(5+core4.indexOf(m[b]))),0));
});
const pMemo=new Map();
function possible(C,n){
 let best=null;
 for(let t of pCode){
  let arr=C.map(c=>t[c]).sort((a,b)=>a-b);
  const key=arr.join(',')+';'+n;
  if(!best||key<best.key)best={arr,key};
 }
 if(pMemo.has(best.key))return pMemo.get(best.key);
 let yes=local(best.arr,n,true).length!==0;pMemo.set(best.key,yes);return yes;
}

function local(codes,N1,exist=false){
 let key=[N1,...codes].join(',');if(localCache.has(key))return localCache.get(key);
 let W=codes.map(c=>c>>1&15),S=codes.map(c=>c>>5);
 let base=W.map((w,v)=>(codes[v]&1)?2*len[w]-len[S[v]]:-999);
 let deg=base.slice(),G=hits4.map((g,i)=>graphs(W.map((w,v)=>2*bit(w,i)-len[S[v]&g])));
 let q2=[],q1=[],cnt=new Uint8Array(28),seen=new Uint8Array(56);
 let opts=[];
 let masks=0;
 function plus(t,m){
  for(let b=edge3[t];b;b&=b-1)cnt[31-Math.clz32(b&-b)]+=m;
  for(let b=t8[t];b;b&=b-1)deg[31-Math.clz32(b&-b)]+=m;
  seen[t]=+(m===1);if(m===1)q1.push(t);else q1.pop();
 }
 function fill(){
  if(exist&&opts.length)return;
  let open=-1,num=0,def=0,fresh=0,k=-1;
  for(let i=0;i<28;i++)if(cnt[i]===1){num++;open=i;}
  if(num>3*(N1-q1.length))return;
  let M=0;
  for(let j=0;j<28;j++)if(cnt[j]===1)M|=1<<j;
  for(let u=0;u<8;u++){
   let a=pop(M&eHit[u]);
   if(a>2*(5-deg[u])||(!a&&deg[u]>0&&deg[u]<4))return;
  }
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
 let ord=rng(4).sort((a,b)=>G[a].length-G[b].length);
 const next=rng(5,j=>W.map((w,v)=>ord.slice(j).reduce((n,k)=>n+2*bit(w,k)-len[S[v]&hits4[k]],0)));
 function go(j,open,occ){
  if(exist&&opts.length)return;
  if(j===4){fill();return;}
  let k=ord[j];
  for(let g of G[k]){
    let mask=0;for(let t of g)mask|=1<<t;
    if(mask&(occ&~open))continue;
    let M=open^mask,F=occ|mask;
    let ok=true;
    for(let u=0;u<8;u++){
      if(pop(F&eHit[u])+len[W[u]]>5||pop(M&eHit[u])>next[j+1][u]+2*(5-base[u])){ok=false;break;}
    }
    if(!ok)continue;
    for(let t of g)cnt[t]++;
    q2[k]=mask;go(j+1,M,F);
    for(let t of g)cnt[t]--;
    if(exist&&opts.length)return;
  }
 }
 if(N1>=0)go(0,0,0);
 if(!exist)localCache.set(key,opts);return opts;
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
   if(observed>5||observed<0)return;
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


const QtoT=q8.map(q=>t8.map((t,i)=>sub(q,t)?i:-1).filter(i=>i>=0)),QtoE=q8.map(q=>e8.map((t,i)=>sub(q,t)?i:-1).filter(i=>i>=0));
function finish(P,stats){
 const {g,w,c,levels,masks}=P;
 const tcount=[...c].map(v=>len[v]),ecount=[...w].map((u,i)=>2*len[u]-len[g[i]]);
 let chosen=[];
 function verify(l){
   stats.n++;
   if(tcount.some(x=>x%2||x>2))return;
   stats.parity++;
   throw Error('unresolved tail');
 }
 function choose(l){
   const r=l.Q-chosen.length;if(!r)return verify(l);
   if(tcount.reduce((s,t)=>s+(t&1),0)>4*r)return;
   let u=-1;
   for(let t=0;t<56;t++)if(tcount[t]===1){u=t;break;}
   let max=0;
   for(let e=0;e<28;e++)if(ecount[e]>0)max=Math.max(max,4-ecount[e]);
   if(max>r)return;
   for(let q=0;q<70;q++){
    if((u>=0&&!QtoT[q].includes(u))||chosen.includes(q))continue;
    if(QtoT[q].some(t=>tcount[t]>=2)||QtoE[q].some(e=>ecount[e]>=5))continue;
    chosen.push(q);for(let t of QtoT[q])tcount[t]++;for(let e of QtoE[q])ecount[e]++;
    if(choose(l))return true;
    chosen.pop();for(let t of QtoT[q])tcount[t]--;for(let e of QtoE[q])ecount[e]--;
   }
 }
 for(let l of levels){
   if(choose(l))return true;
 }
}
function mult(h,i,allowCodes,cap=2e7,full=true){
 const {v,e,t}=around[i];
 const marked=e.reduce((n,j)=>n+h.activity[pair[j]],0);
 const need=t.map(j=>h.ext[tri[j]]);
 const W=e.map(j=>4*h.activity[pair[j]]-aboveP[j].reduce((s,t)=>s+h.T[t],0));
 const signed=four.reduce((n,D)=>n+((D&v)?h.q[D]:0),0);
 let H=[],iter=0,trials=0;
 let N=need.reduce((t,d)=>t+d,0);
 let cols=[...allowCodes].filter(c=>need.every((d,j)=>d>=bit(c,j+5))&&W.every((d,j)=>d+1>=bit(c,j+1)));
 cols.sort((a,b)=>len[b>>5]-len[a>>5]||b-a);
 let U=cols.length,rem=rng(U+1,()=>0);for(let i=U-1;i>=0;i--)rem[i]=rem[i+1]|cols[i];
 let C=[];
 function dfs(left,start,countA,sumW,needSum){
  if(++iter>cap)throw Error('mult budget');
  if(!left){
   if(needSum||marked+countA<6||W.some(q=>q>0))return;
   let n1=2*(marked+countA)-4-signed-sumW;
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
   if(!full||possible(L,n1))H.push(L);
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



function run(){
 let ledger={rcount:0,posttrim:0,attempts:[0,0,0,0,0],trials:0,iter:0,maxiter:0,records:0,maxrec:0,postarc:0,rowSets:0,coverSteps:0,coverPeak:0,numberCompatible:0,arcCompatible:0,mixedChecks:Array(5).fill(0),largestTail:0};
 const stats={n:0,parity:0};
 ledger.prelim=rootgen(h=>{
  ledger.rcount++;
  let c=pre(h,Y);if(!c.trim())return;ledger.posttrim++;
  let labels=rng(5);
  for(let j=0;j<5;j++){
   let allowed=labels.map(i=>new Set(c.getRows().map(r=>r.codes[i])));
   let k=allowed.map(s=>s.size),best=k.indexOf(Math.min(...k));
   let i=labels.splice(best,1)[0],d=mult(h,i,allowed[best]);
   ledger.attempts[j]++;ledger.iter+=d.iter;ledger.trials+=d.trials;ledger.maxiter=Math.max(ledger.maxiter,d.iter);
   ledger.records+=d.H.length;ledger.maxrec=Math.max(ledger.maxrec,d.H.length);
   c.G[i]=d.H;
   if(!c.trim())return;
  }
  let t=hjoin(h,c);if(!t)return;
  ledger.postarc++;
  const amount=covers(t,z=>{
   const levels=inv(h,z);if(!levels.length)return;
   ledger.numberCompatible++;
   let S=liftall(h,z);if(S.some(row=>!row.length))return;
   ledger.arcCompatible++;
   eachassignment(S,V=>{
    let P=quickrest(h,z,V,levels,ledger.mixedChecks);if(!P)return;
    for(let l of P.levels)ledger.largestTail=Math.max(ledger.largestTail,l.Q);
    finish(P,stats);
   });
  },1e7);
  ledger.rowSets+=amount.total;ledger.coverSteps+=amount.iter;ledger.coverPeak=Math.max(ledger.coverPeak,amount.iter);
 });
 ledger.local=localCache.size;ledger.checks=pMemo.size;
 ledger.tail=stats;
 return ledger;
}
function verify(args){
 let out=[];
 for(let z of args.length?args:[1,2]){
   if(z!==1&&z!==2)throw Error('give number of doubles 1 or 2');
   mag=[3-z,z,z];mass=3+z;
   if(group.length!==4)throw Error('permutations');
   localCache.clear();pMemo.clear();ec.clear();
   out.push({mag,ledger:run()});
 }
 return out;
}
console.log(JSON.stringify(verify(process.argv.slice(2).map(Number))));
