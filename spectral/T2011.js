function preparePath(code){
 "use strict";
 if(!['111','211','121','212','221','222'].includes(code))throw Error('bad weights');
 const [mA,mG,mB]=code.split('').map(Number);
'use strict';
// End weights mA,mB and middle mG on an ordered three-quartet path.
// Independent six-label core projection; pair1 adapted from the companion disjoint case.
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

const rng=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const pop=x=>{let v=0;while(x){x&=x-1;v++;}return v;};
const len=rng(1<<16,pop),bit=(x,j)=>x>>j&1,sub=(x,m)=>!(m&~x);
const perms=a=>a.length?a.flatMap(i=>perms(a.filter(j=>j!==i)).map(p=>[i,...p])):[[]];
const p3=perms([0,1,2]),pair5=rng(32).filter(x=>len[x]===2),tri5=rng(32).filter(x=>len[x]===3),pkeys=rng(32).filter(x=>len[x]>0&&len[x]<=3),same=pkeys.filter(s=>s&4);
const textkey=(v,K)=>String.fromCharCode(...K.map(s=>v[s]+4));
function wing(m,single){
 const H=new Map();
 let tests=0;
 for(let {faces:F,deg,V} of single.C){
  const inc=new Uint8Array(4096);
  for(let f of F)for(let s=f;s;s=(s-1)&f)inc[s]++;
  for(let p of p3)for(let x=3;x<12;x++)for(let y=3;y<12;y++)if(x!==y){
   tests++;
   let Q=p.concat([x,y]);
   const map=[0];for(let j=0;j<5;j++)for(let i=0;i<1<<j;i++)map[i|1<<j]=map[i]|1<<Q[j];
   const d=new Int8Array(32);
   for(let j=0;j<5;j++)d[1<<j]=j<3?+(deg[Q[j]]>=6):+(Q[j]<V);
   for(let s of pair5)d[s]=(inc[map[s]]>>1)-(s<8?(m+1)>>1:0);
   for(let s of tri5)d[s]=s===7?-m:inc[map[s]];
   let key=textkey(d,pkeys);
   if(!H.has(key))H.set(key,{id:H.size,d,key,mate:textkey(d,same),hist:new Map()});
   let C=[];
   for(let z=3;z<12;z++)if(z!==x&&z!==y){
    let code=+(z<V),u=1<<z;
    for(let i=0;i<5;i++)if(inc[u|1<<Q[i]])code|=1<<i+1;
    for(let j=0;j<10;j++)if(inc[u|map[pair5[j]]])code|=1<<j+6;
    C.push(code);
   }
   C.sort((a,b)=>a-b);
   H.get(key).hist.set(C.join('.'),C);
  }
 }
 const all=[...H.values()],groups=new Map();let nrows=0;
 for(let a of all){
  a.hist=[...a.hist.values()];nrows+=a.hist.length;
  if(!groups.has(a.mate))groups.set(a.mate,[]);
  groups.get(a.mate).push(a);
 }
 return {all,groups,nrows,tests};
}

const nodes=rng(6),base=rng(64),Epair=base.filter(s=>len[s]===2),Etri=base.filter(s=>len[s]===3),Equad=base.filter(s=>len[s]===4);
const allmask=Epair.concat(Etri,Equad);
const ord=nodes.map(i=>i===5?[0,1,3,2,4]:nodes.filter(j=>j!==i));
const local2=ord.map((order,i)=>rng(32,b=>order.reduce((m,j,k)=>m|(bit(b,k)<<j),1<<i)));
const glob2=ord.map((order,i)=>base.map(s=>order.reduce((m,j,k)=>m|(bit(s,j)<<k),0)));
const wingCache=new Map();
function mkWing(m){
 if(wingCache.has(m))return wingCache.get(m);
 let C=[],vals=m===3?[4,5,8,9]:[3,6,7],maxSteps=0,guardCalls=0;
 for(let a of vals)for(let b of vals)for(let c of vals)if(a<=b&&b<=c)
 for(let V=6;V<=12;V++){
  const deg=[a,b,c],r=pair1(m,deg,V);
  maxSteps=Math.max(maxSteps,r.iter);guardCalls++;
  for(let faces of r.reps)C.push({V,deg,faces});
 }
 const g=wing(m,{C});
 g.receipt={m,maxSteps,guardCalls,reps:C.length,tests:g.tests,histograms:g.nrows};
 wingCache.set(m,g);return g;
}

const Rpair=Epair.map(p=>Etri.filter(t=>sub(t,p))),Rtri=Etri.map(t=>Equad.filter(q=>sub(q,t)));
const sym3=[0,1,2,3].map(sw=>base.map(m=>nodes.reduce((s,j)=>s|(bit(m,j)<< (j^bit(sw,+(j>=2)))),0)));

function cyclic(d){ 
 let F=new Int8Array(d);F[0]=1;
 for(let i=0;i<6;i++)F[1<<i]=-1;
 for(let t of Etri)F[t]=-F[t];
 for(let k=1;k<64;k*=2)for(let i=0;i<64;i++)if(i&k)F[i]+=F[i^k];
 return F;
}

function pairOK(W,C){
 if(W<0||W>7)return false;
 let r=0,M=0;
 for(let x of C){if(x<0)return false;r+=x;M=Math.max(M,x);}
 if((r&1)||r>2*W||M>W)return false;
 for(let k=Math.max(0,r-W);k<=Math.min(r>>1,r-M);k++){
   let s=r-2*k,f=W-r+k;
   if(s>0||!f||f>=3)return true;
 }
 return false;
}
const innerT=Etri.filter(t=>t<16),innerE=Epair.filter(e=>e<16),innerU=rng(16),innerD=allmask.filter(d=>d<16);
const joint=allmask.filter(d=>(d&48)===48),outer=allmask.filter(d=>d>=16);
const coreY=(()=>{
 let q=new Int8Array(64),out=[];
 q[15]=-mG;
 for(let a=0;a<64;a++){
   let f=-3-mG+len[a];
   for(let [j,e] of innerE.entries())q[e]=bit(a,j);
   function go(j,y){
     if(j===4){if(y>=-1&&y<=1)out.push({D:q.slice(),F:cyclic(q).slice(0,16)});return;}
     let t=innerT[j],b=-2+innerE.reduce((n,e)=>n+(sub(t,e)?q[e]:0),0);
     for(let r=Math.max(b-1,-((mG+(t===7?mA:t===11?mB:0))>>1));r<=b+1;r++){q[t]=r;go(j+1,y-r);}
   }
   go(0,f);
 }
 return out;
})();
function roots2011(cb){
 const W=mkWing(mA),V=mkWing(mB),M=new Map(),q=new Int8Array(64),lo=new Int8Array(16),hi=new Int8Array(16),log={wing:[W.receipt,V.receipt],profiles:[W.all.length,V.all.length],inner:coreY.length,joined:0,ordered:0,compatible:0,translated:0,core:0,margins:0};
 function key(i,w){return String.fromCharCode(...joint.map(s=>w.d[glob2[i][s]]+4));}
 for(let v of V.all){let k=key(5,v);if(!M.has(k))M.set(k,[]);M.get(k).push(v);}
 const compare=(set,Q,p)=>{for(let d of set)if(Q[p[d]]!==Q[d])return Q[p[d]]-Q[d];return 0;};
 outerloop:for(let u of W.all){
  const map=M.get(key(4,u));if(!map)continue;
  for(let s of pkeys)q[local2[4][s]]=u.d[s];
  pairloop:for(let v of map){
    log.joined++;
    for(let s of pkeys)q[local2[5][s]]=v.d[s];
    let sym=[];
    for(let i=1;i<(mA===mB?4:2);i++){
      let d=compare(outer,q,sym3[i]);if(d<0)continue pairloop;
      if(!d)sym.push(sym3[i]);
    }
    log.ordered++;
    for(let s of innerD)q[s]=0;
    let r=cyclic(q);
    for(let s=0;s<16;s++){
      let u0=r[s],u1=r[s|16],v1=r[s|32],w1=r[s|48];
      lo[s]=-1+u0-Math.min(u0,u1,v1,w1);
      hi[s]=1+u0-Math.max(u0,u1,v1,w1);
      if(lo[s]>hi[s])continue pairloop;
    }
    log.compatible++;
    candidate:for(let d of coreY){
      for(let s=3;s<16;s++){let t=d.F[s];if(t<lo[s]||t>hi[s])continue candidate;}
      log.translated++;
      for(let p of sym)if(compare(innerD,d.D,p)<0)continue candidate;
      log.core++;
      for(let s of innerD)q[s]=d.D[s];
      let C=Rtri.map((G,j)=>2*q[Etri[j]]-G.reduce((n,e)=>n+q[e],0));
      if(C.some(x=>x<0||x>7))continue;
      let K=Rpair.map((G,j)=>4*q[Epair[j]]-G.reduce((n,t)=>n+q[t],0));
      for(let [j,e] of Epair.entries()){
        let count=Rpair[j].map(t=>C[Etri.indexOf(t)]);
        if(!(pairOK(K[j],count)||pairOK(K[j]+1,count)))continue candidate;
      }
      log.margins++;
      if(cb)cb({m:mA,n:mB,D:q.slice(),F:cyclic(q),C,K,four:[null,null,null,null,u,v]});
    }
  }
 }
 return log;
}
const starW=nodes.map(i=>ord[i].map(j=>Epair.indexOf(1<<j|1<<i)));
const starS=nodes.map(i=>pair5.map(p=>Etri.indexOf(local2[i][p])));
const knownW=starW.map(W=>W.reduce((n,j)=>n|1<<j,0)),knownS=starS.map(S=>S.reduce((n,j)=>n|1<<j,0));
const wSet=base.map(U=>Epair.reduce((n,p,j)=>n|(sub(U,p)<<j),0)),sSet=base.map(U=>Etri.reduce((n,p,j)=>n|(sub(U,p)<<j),0));
const incS=Epair.map(p=>Etri.reduce((n,t,j)=>n|(sub(t,p)<<j),0));
const codeRow=(r,i)=>bit(r.a,i)|starW[i].reduce((n,j,k)=>n|bit(r.w,j)<<k+1,0)|starS[i].reduce((n,j,k)=>n|bit(r.s,j)<<k+6,0);
const parse=(c,i)=>({c,a:(c&1)<<i,w:starW[i].reduce((n,j,k)=>n|bit(c,k+1)<<j,0),s:starS[i].reduce((n,j,k)=>n|bit(c,k+6)<<j,0)});
const projloc=nodes.map(i=>nodes.map(j=>i===j?null:{
 w:ord[i].indexOf(j)+1,
 s:nodes.filter(k=>k!==i&&k!==j).map(k=>pair5.indexOf(glob2[i][1<<j|1<<k])+6)
}));
function stamp(i,H){
 let sig=nodes.map(j=>{
  if(j===i)return '';
  let {w,s}=projloc[i][j]; 
  return String.fromCharCode(...H.map(c=>s.reduce((n,k,b)=>n|bit(c,k)<<b+1,bit(c,w))).sort((a,b)=>a-b));
 });
 return {sig,H};
}

function staged(i,h){
 if(!h.sig)h.sig=new Map();
 if(!h.sig.has(i))h.sig.set(i,h.hist.map(H=>stamp(i,H)));
 return h.sig.get(i);
}
function support(G,rows=null){
 let old=-1;
 while(true){
  let n=G.reduce((s,g)=>s+(g?g.length:0),0)+(rows?rows.length:0);if(n===old)break;old=n;
  for(let i=0;i<6;i++)if(G[i]){
   if(rows){
    let have=new Set(rows.map(r=>r.codes[i]));
    G[i]=G[i].filter(h=>h.H.every(c=>have.has(c)));
    if(!G[i].length)return null;
    let wanted=new Set(G[i].flatMap(h=>h.H));rows=rows.filter(r=>wanted.has(r.codes[i]));
    if(!rows.length)return null;
   }
   for(let j=0;j<6;j++)if(G[j]&&i!==j){
    const S=new Set(G[i].map(h=>h.sig[j]));
    G[j]=G[j].filter(h=>S.has(h.sig[i]));
    if(!G[j].length)return null;
   }
  }
 }
 return {G,rows};
}
function colvalid(a,w,s){
 if(w&~wSet[a])return false;
 for(let i=0;i<6;i++)if(bit(a,i)){
  let W=knownW[i]&w,d=len[W],S=knownS[i]&s,e=pop(S);
  if((d===3&&(e===3||!e))||(d===4&&(e<3||e>4))||(d===5&&e!==5))return false;
  if(e>=3)for(let t of Etri)if(!bit(t,i)&&pop(S&sSet[t|1<<i])===3)return false;
 }
 for(let b=s;b;b&=b-1)if(wSet[Etri[31-Math.clz32(b&-b)]]&~w)return false;
 for(let mask of incS)if(pop(mask&s)>2)return false;
 return true;
}

const innerRows=(()=>{
 let V=[];
 for(let a=0;a<16;a++){
  let b=wSet[a];
  for(let w=b;;w=(w-1)&b){
    let t=innerT.reduce((n,u)=>n+((!(wSet[u]&~w))<<Etri.indexOf(u)),0);
    for(let s=t;;s=(s-1)&t){
       if(colvalid(a,w,s))V.push({a,w,s});
       if(!s)break;
    }
    if(!w)break;
  }
 }
 return V;
})();
const rowcache=new Map();
function startRows(c,d){
 const key=c*65536+d;
 if(rowcache.has(key))return rowcache.get(key);
 const p=parse(c,4),q=parse(d,5);
 if((p.w^q.w)&knownW[4]&knownW[5]||(p.s^q.s)&knownS[4]&knownS[5])return [];
 let out=[];
 for(let h of innerRows){
   let a=h.a|p.a|q.a,w=h.w|p.w|q.w,s=h.s|p.s|q.s;
   if(!colvalid(a,w,s))continue;
   let delta=new Int8Array(64),ok=true;
   for(let U=0;U<64;U++){
      let z=-1+len[U&a]-len[wSet[U]&w]+pop(sSet[U]&s);
      if(z>2||z< -2){ok=false;break;}
      delta[U]=z;
   }
   if(ok){
      let y={a,w,s,delta};y.codes=nodes.map(i=>codeRow(y,i));out.push(y);
   }
 }
 rowcache.set(key,out);return out;
}
const wMemo=new Map();
function available(h){
 let u=h.four[4],v=h.four[5],uid=u.id+','+v.id;
 let cache=wMemo.get(uid);if(cache===undefined){
    let s=support(h.four.map((a,i)=>a?staged(i,a):null));if(!s){wMemo.set(uid,null);return null;}
    let L=s.G.map(g=>g?[...new Set(g.flatMap(t=>t.H))]:[]),rows=[];
    for(let c of L[4])for(let d of L[5]){
      let r=startRows(c,d);if(r.length)rows.push(r);
    }
    cache={G:s.G,rows};if(wMemo.size>1500)wMemo.clear();wMemo.set(uid,cache);
 }
 if(!cache)return null;
 let forbidden=h.C.reduce((m,k,j)=>m|((k===0)<<j),0),forced=h.C.reduce((m,k,j)=>m|((k===7)<<j),0);
 let off=0,on=0;
 for(let j=0;j<15;j++){
   let c=Rpair[j].map(t=>h.C[Etri.indexOf(t)]),w=h.K[j];
   let lo=pairOK(w,c)?w:w+1,hi=pairOK(w+1,c)?w+1:w;
   if(!hi)off|=1<<j;
   if(lo===7)on|=1<<j;
 }
 let rows=[];
 for(let bunch of cache.rows){
   outer:for(let r of bunch){
     if(r.w&off||on&~r.w||r.s&forbidden||forced&~r.s)continue;
     for(let i=0;i<64;i++)if(Math.abs(r.delta[i]+h.F[i])>1)continue outer;
     rows.push(r);
   }
 }
 if(!rows.length)return null;
 const t=support(cache.G.slice(),rows);if(!t)return null;
 const urows=t.rows;
 if(h.C.some((v,j)=>v>0&&!urows.some(r=>bit(r.s,j))||v<7&&urows.every(r=>bit(r.s,j))))return null;
 if(h.K.some((v,j)=>v>0&&!urows.some(r=>bit(r.w,j))||v+1<7&&urows.every(r=>bit(r.w,j))))return null;
 return t;
}
const labels=rng(7),bits8=labels.map(i=>1<<i),e8=rng(128).filter(p=>len[p]===2),t8=rng(128).filter(p=>len[p]===3),q8=rng(128).filter(p=>len[p]===4);
const emap=rng(128,i=>e8.indexOf(i)),tmap=rng(128,i=>t8.indexOf(i));
const ec =new Map();
function graphs(d){
 const key=d.join('');
 if(ec.has(key))return ec.get(key);
 let added=[],out=[];
 function rec(i){
   while(i<7&&!d[i])i++;
   if(i===7){out.push(added.slice());return;}
   let v=1<<i;
   for(let j=i+1;j<7;j++)if(d[j]){
     let w=1<<j;
     d[j]--;added.push(emap[v|w]);
     if(d[i]===1)rec(i+1);
     else if(d[i]===2){
      for(let k=j+1;k<7;k++)if(d[k]){
       d[k]--;added.push(emap[v|1<<k]);rec(i+1);added.pop();d[k]++;
      }
     }else throw Error('bad graph');
     added.pop();d[j]++;
   }
 }
 rec(0);ec.set(key,out);return out;
}

const core4=pair5,hits4=rng(5,i=>core4.reduce((n,p,j)=>n|(bit(p,i)<<j),0));
const edge3=t8.map(t=>e8.reduce((n,e,j)=>n|(sub(t,e)<<j),0));
const edgeto3=e8.map(e=>t8.reduce((n,t,j)=>{if(sub(t,e))n.push(j);return n;},[]));
const localCache=new Map(),canCache=new Map(),eHit=bits8.map(v=>e8.reduce((n,b,i)=>n|((+(!!(v&b)))<<i),0));
function local(codes,N1,once=false){
 let key=[N1,...codes].join(',');if(localCache.has(key))return localCache.get(key);
 let W=codes.map(c=>c>>1&31),S=codes.map(c=>c>>6);
 let base=W.map((w,v)=>(codes[v]&1)?2*len[w]-len[S[v]]:-999);
 let deg=base.slice(),G=hits4.map((g,i)=>graphs(W.map((w,v)=>2*bit(w,i)-len[S[v]&g])));
 let q2=[],q1=[],cnt=new Uint8Array(21),seen=new Uint8Array(35);
 let opts=[];
 function plus(t,m){
  for(let b=edge3[t];b;b&=b-1)cnt[31-Math.clz32(b&-b)]+=m;
  for(let b=t8[t];b;b&=b-1)deg[31-Math.clz32(b&-b)]+=m;
  seen[t]=+(m===1);if(m===1)q1.push(t);else q1.pop();
 }
 function fill(){
  if(once&&opts.length)return;
  let open=-1,num=0,def=0,fresh=0,k=-1;
  for(let i=0;i<21;i++)if(cnt[i]===1){num++;open=i;}
  if(num>3*(N1-q1.length))return;
  let M=0;
  for(let j=0;j<21;j++)if(cnt[j]===1)M|=1<<j;
  for(let i=0;i<7;i++){
    let a=pop(M&eHit[i]);
    if(a>2*(5-deg[i])||(!a&&deg[i]>0&&deg[i]<4))return;
  }
  for(let i=0;i<7;i++)if(codes[i]&1){
   if(deg[i]>5)return;
   if(deg[i]===0){fresh|=1<<i;k=i;}
   if(deg[i]<4)def+=4-deg[i];
  }
  if(def>3*(N1-q1.length))return;
  if(q1.length===N1){
   if(num||def)return;
   let D=0;for(let i=0;i<21;i++)if(cnt[i]===2)D|=1<<i;
   opts.push({q2:q2.slice(),q1:q1.slice(),D});return;
  }
  if(open<0&&k<0)return;
  let set=open>=0?edgeto3[open]:rng(35).filter(j=>bit(t8[j],k)&&sub(fresh,t8[j]));
  outer:for(let t of set){
    if(seen[t])continue;
    for(let b=edge3[t];b;b&=b-1)if(cnt[31-Math.clz32(b&-b)]===2)continue outer;
    for(let b=t8[t];b;b&=b-1){const d=deg[31-Math.clz32(b&-b)];if(d===5||d<0)continue outer;}
    plus(t,1);fill();plus(t,-1);
  }
 }

 let ord=rng(5).sort((a,b)=>G[a].length-G[b].length);
 const next=rng(6,j=>W.map((w,v)=>ord.slice(j).reduce((n,k)=>n+2*bit(w,k)-len[S[v]&hits4[k]],0)));
 function go(j,open,occ){
  if(once&&opts.length)return;
  if(j===5){fill();return;}
  let k=ord[j];
  for(let g of G[k]){
    let mask=0;for(let t of g)mask|=1<<t;
    if(mask&(occ&~open))continue;
    let M=open^mask,F=occ|mask;
    let ok=true;
    for(let u=0;u<7;u++){
      if(pop(F&eHit[u])+len[W[u]]>5||pop(M&eHit[u])>next[j+1][u]+2*(5-base[u])){ok=false;break;}
    }
    if(!ok)continue;
    for(let t of g)cnt[t]++;
    q2[k]=mask;go(j+1,M,F);
    for(let t of g)cnt[t]--;
    if(once&&opts.length)return;
  }
 }
 if(N1>=0)go(0,0,0);
 if(!once){if(localCache.size>3000)localCache.clear();localCache.set(key,opts);}
 return opts;
}
function possible(C,n){
 let key=String.fromCharCode(n,...C);
 if(canCache.has(key))return canCache.get(key);
 let b=local(C,n,true).length!==0;
 if(canCache.size>100000)canCache.clear();canCache.set(key,b);
 return b;
}
function mult(h,i,allowCodes,cap=1e7){
 const marked=starW[i].reduce((n,j)=>n+h.D[Epair[j]],0);
 const need=starS[i].map(j=>h.C[j]),W=starW[i].map(j=>h.K[j]);
 const signed=Equad.reduce((n,b)=>n+(bit(b,i)?h.D[b]:0),0);
 let H=[],iter=0,trials=0;
 let N=need.reduce((n,d)=>n+d,0);
 let cols=[...allowCodes].filter(c=>need.every((d,j)=>d>=bit(c,j+6))&&W.every((d,j)=>d+1>=bit(c,j+1)));
 cols.sort((a,b)=>len[b>>6]-len[a>>6]||b-a);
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
    let forced=2*len[(c>>1)&31]-len[c>>6];
    let mn=Math.max(0,4-forced),mx=Math.min(n1,5-forced);
    if(mn>mx)return;
    minD+=mn;maxD+=mx;positiveRoom+=mx>0;
   }
   if(minD>3*n1||maxD<3*n1||positiveRoom*(positiveRoom-1)*(positiveRoom-2)<6*n1)return;
   const L=C.slice().sort((a,b)=>a-b);trials++;
   if(possible(L,n1))H.push(L);
   return;
  }
  if(countA+left+marked<6)return;
  if(start>=U||len[cols[start]>>6]*left<needSum)return;
  for(let j=0;j<10;j++)if(need[j]>left||need[j]&&!bit(rem[start],j+6))return;
  for(let j=0;j<5;j++)if(W[j]>left||W[j]>0&&!bit(rem[start],j+1))return;
  outer:for(let i=start;i<U;i++){
   let c=cols[i];
   if(len[c>>6]*left<needSum)break;
   for(let j=0;j<10;j++)if(bit(c,j+6)>need[j])continue outer;
   for(let j=0;j<5;j++)if(bit(c,j+1)>W[j]+1)continue outer;
   for(let j=0;j<10;j++)need[j]-=bit(c,j+6);
   for(let j=0;j<5;j++)W[j]-=bit(c,j+1);
   C.push(c);dfs(left-1,i,countA+(c&1),sumW+len[(c>>1)&31],needSum-len[c>>6]);C.pop();
   for(let j=0;j<10;j++)need[j]+=bit(c,j+6);
   for(let j=0;j<5;j++)W[j]+=bit(c,j+1);
  }
 }
 dfs(7,0,0,0,N);
 return {iter,trials,H};
}


function trial(ignored,mx,callback,first=0,last=Infinity){
 let iroot=0;
 const log={first,last,visited:0,available:0,preRows:0,peakRows:0,calls:[0,0,0,0],mstep:0,mmax:0,mvalid:0,maxValid:0,pass:[0,0,0,0],rows:0,postPeak:0};
 const report=roots2011(h=>{
    let index=iroot++;
    if(index<first||index>=last)return;log.visited++;
    let t=available(h);if(!t)return;
    log.available++;log.preRows+=t.rows.length;log.peakRows=Math.max(log.peakRows,t.rows.length);
    let iv=[0,1,2,3];
    for(let j=0;j<4;j++){
      let S=iv.map(i=>new Set(t.rows.map(r=>r.codes[i])));
      let a=S.map(u=>u.size),p=a.indexOf(Math.min(...a)),i=iv.splice(p,1)[0];
      let d=mult(h,i,S[p]);
      log.calls[j]++;log.mstep+=d.iter;log.mmax=Math.max(log.mmax,d.iter);log.mvalid+=d.H.length;log.maxValid=Math.max(log.maxValid,d.H.length);
      if(!d.H.length)return;
      t.G[i]=d.H.map(H=>stamp(i,H));t=support(t.G,t.rows);if(!t)return;
      log.pass[j]++;
    }
    log.rows+=t.rows.length;log.postPeak=Math.max(log.postPeak,t.rows.length);
    if(callback)callback(h,t);
 });
 return {...report,...log};
}
function covers(t,callback=()=>{},limit=1e6){
 const {rows:R,G:L}=t;
 const N=R.length;
 let codes=R.map(r=>r.codes),M=6;
 const base=L.map(m=>(1n<<BigInt(m.length))-1n);
 const idx=L.map((m,i)=>new Map([...new Set(m.flatMap(a=>a.H))].map(x=>[x,rng(8,t=>m.reduce((b,a,j)=>b|(BigInt(+(a.H.reduce((s,c)=>s+(c===x),0)>=t))<<BigInt(j)),0n))])));
 const counts=L.map(_=>new Uint8Array(65536));
 let score=R.map(h=>L.reduce((n,m,i)=>n+m.filter(a=>a.H.includes(h.codes[i])).length/m.length,0));
 let order=rng(N).sort((i,j)=>score[i]-score[j]);
 const ends=L.map(_=>new Int16Array(65536));
 for(let i=0;i<M;i++)for(let k=0;k<N;k++)ends[i][R[order[k]].codes[i]]=k;
 const crit=order.map((j,k)=>codes[j].map((c,i)=>ends[i][c]===k));
 let total=0,iter=0,P=[],depth=Array(9).fill(0);
 function dfs(d,start,avail){
   if(++iter>limit)throw Error("covers budget");depth[d]++;
   if(d===7){total++;return callback(P,avail);}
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

function levels(h,z){
 const A=Epair.reduce((n,p)=>n+h.D[p],0)+z.reduce((n,r)=>n+len[r.a],0);
 const N4=Equad.reduce((n,q)=>n+(h.D[q]>0),0),N3=z.reduce((n,r)=>n+pop(r.s),0);
 const N1i=nodes.map(i=>{
  const L=starW[i].reduce((n,j)=>n+h.D[Epair[j]],0)+z.reduce((n,r)=>n+bit(r.a,i),0);
  const signed=Equad.reduce((n,b)=>n+(bit(b,i)?h.D[b]:0),0);
  return 2*L-4-signed-z.reduce((n,r)=>n+len[r.w&knownW[i]],0);
 });
 const N1=N1i.reduce((n,t)=>n+t,0),N2=z.reduce((n,r)=>n+len[r.w],0)-3*N3/2;
 if(N1i.some(n=>n<0)||!Number.isInteger(N2)||N2<0)throw Error('malformed counts');
 const options=[1,2].map(k=>({k,Q:36+k+mA+mG+mB-N4-N3-N2-N1,E:49+k-A})).filter(l=>l.Q>=0&&l.Q<=35&&l.E>=0&&l.E<=21);
 return {N1i,options};
}
function lift(codes,N1){
 let idx=labels.slice().sort((a,b)=>codes[a]-codes[b]),base=local(idx.map(i=>codes[i]),N1);
 let P=idx.map(i=>1<<i);
 const map=t=>{let n=0;for(let b=t;b;b&=b-1)n|=P[31-Math.clz32(b&-b)];return n;};
 let E=e8.map(t=>1<<emap[map(t)]);
 const eperm=a=>{let n=0;for(let b=a;b;b&=b-1)n|=E[31-Math.clz32(b&-b)];return n;};
 return base.map(o=>({q2:o.q2.map(eperm),q1:o.q1.map(t=>tmap[map(t8[t])]),D:eperm(o.D)}));
}
function liftall(h,z,N1){
 let S=rng(6,k=>lift(z.map(r=>r.codes[k]),N1[k]));
 let improve=true;
 while(improve&&S.every(L=>L.length)){
  improve=false;
  for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(i!==j){
   let l=ord[i].indexOf(j),r=ord[j].indexOf(i);
   let allowed=new Set(S[i].map(o=>o.q2[l]));
   let a=S[j].filter(o=>allowed.has(o.q2[r]));
   if(a.length<S[j].length){improve=true;S[j]=a;}
  }
 }
 return S;
}


function eachassignment(S,callback){
 let order=rng(6).sort((i,j)=>S[i].length-S[j].length),set=[];
 function go(t){
  if(t===6)return callback(set);
  let i=order[t];
  outer:for(let v of S[i]){
    for(let k=0;k<t;k++){
      let j=order[k];if(v.q2[ord[i].indexOf(j)]!==set[j].q2[ord[j].indexOf(i)])continue outer;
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
 let c=new Uint8Array(35);
 for(let i=0;i<6;i++)for(let t of S[i].q1)c[t]|=1<<i;
 let odd=0;
 for(let t=0;t<35;t++){
   if(len[c[t]]>2)return;
   odd+=len[c[t]]&1;
 }
 stats[1]++;
 levels=levels.filter(l=>odd<=4*l.Q);
 if(!levels.length)return;
 stats[2]++;
 let g=new Uint16Array(21),w=new Uint8Array(21);
 for(let i=0;i<6;i++){
   for(let b=S[i].D;b;b&=b-1)w[31-Math.clz32(b&-b)]|=1<<i;
   for(let j=0;j<5;j++)if(ord[i][j]>i){
    const k=starW[i][j];
    for(let b=S[i].q2[j];b;b&=b-1)g[31-Math.clz32(b&-b)]|=1<<k;
   }
 }
 let active=0,possible=0;
 const masks=new Uint8Array(21);
 for(let e=0;e<21;e++){
   const observed=2*len[w[e]]-len[g[e]];
   if(observed>5||observed<0)return;
   let mask=observed?2:3;
   const [i,j]=inv8[e];
   for(let s=0;s<64;s++){
     let p=h.F[s]+z[i].delta[s]+z[j].delta[s]-len[w[e]&s]+len[g[e]&wSet[s]];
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




function finish7(h,z,J,P,V){
 const T=t8.filter(t=>t<64),Q=q8.filter(d=>d<64),H=T.reduce((s,t,j)=>s|((len[P.c[tmap[t]]]&1)<<j),0);
 const F=Q.map(d=>T.reduce((s,t,j)=>s|(sub(d,t)<<j),0));
 const L=Array(32768);L[0]=H;
 const status=[0,0,0,0,0,0,0];V.push(status);
 const cnt=new Uint8Array(128),B=new Int16Array(8192);
 outer:for(let x=0;x<32768;x++){
    let y=x?L[x]=(L[x&(x-1)]^F[31-Math.clz32(x&-x)]):H;
    let w=len[x]+pop(y),opt=P.levels.find(l=>l.Q===w);
    if(!opt)continue;
    status[0]++;cnt.fill(0);
    for(let f=x;f;f&=f-1)cnt[Q[31-Math.clz32(f&-f)]]=1;
    for(let f=y;f;f&=f-1)cnt[64|T[31-Math.clz32(f&-f)]]=1;
    for(let d of q8)if(cnt[d])for(let t=(d-1)&d;t;t=(t-1)&d)cnt[t]++;
    let total=0,match=true;
    for(let j=0;j<21;j++){
       let n=cnt[e8[j]]+2*len[P.w[j]]-len[P.g[j]];
       if(n!==0&&n!==4&&n!==5)continue outer;
       let a=n>>2;
       if(!bit(P.masks[j],a))match=false;
       total+=a;
    }
    status[1]++;
    if(total!==opt.E)continue;status[2]++;
    if(!match)continue;status[3]++;
    for(let j=0;j<35;j++){
       let n=cnt[t8[j]]+len[P.c[j]];
       if(n!==0&&n!==2)continue outer;
    }
    status[4]++;
    B.fill(0);B[0]=1;
    for(let i=0;i<13;i++)B[1<<i]=-1;
    for(let t of allmask)B[t]=len[t]===3?-h.D[t]:h.D[t];
    for(let [v,r] of z.entries()){
      let b=1<<(6+v);
      for(let i=0;i<6;i++)B[b|(1<<i)]=bit(r.a,i);
      for(let [j,e] of Epair.entries())B[b|e]=-bit(r.w,j);
      for(let [j,t] of Etri.entries())B[b|t]=bit(r.s,j);
    }
    for(let [j,e] of e8.entries()){
       let b=e<<6;
       B[b]=(cnt[e]+2*len[P.w[j]]-len[P.g[j]])>>2;
       for(let i=0;i<6;i++)B[b|(1<<i)]=-bit(P.w[j],i);
       for(let [k,p] of Epair.entries())B[b|p]=bit(P.g[j],k);
    }
    for(let [j,t] of t8.entries()){
       let b=t<<6;B[b]=-(cnt[t]+len[P.c[j]])/2;
       for(let i=0;i<6;i++)B[b|(1<<i)]=bit(P.c[j],i);
    }
    for(let d of q8)B[d<<6]=cnt[d];
    status[5]++;
    for(let i=1;i<8192;i*=2)for(let s=0;s<8192;s+=2*i)for(let r=s;r<s+i;r++)B[r+i]+=B[r];
    for(let x of B)if(x>1||x< -1)continue outer;
    status[6]++;throw Error('bounded survivor');
 }
}

function candidate(first=0,last=Infinity){
 let finishes=[];
 let rowSets=0,numberCompatible=0,arcCompatible=0,maxSteps=0,steps=0,stats=Array(5).fill(0),peeks=[];
 const log=trial(0,0,(h,t)=>{
  let c=covers(t,z=>{
   let {N1i,options}=levels(h,z);if(!options.length)return;
   numberCompatible++;
   const G=liftall(h,z,N1i);if(G.some(a=>!a.length))return;
   arcCompatible++;
   eachassignment(G,V=>{
    const P=quickrest(h,z,V,options,stats);if(!P)return;
    peeks.push(P.levels.map(l=>l.Q));finish7(h,z,V,P,finishes);
   });
  },2e6);
  steps+=c.iter;maxSteps=Math.max(maxSteps,c.iter);rowSets+=c.total;
 },first,last);
 return {...log,rowSets,steps,maxSteps,numberCompatible,arcCompatible,stats,all:peeks.length,peeks:peeks.slice(0,5),finishes};
}


function verify(first=0,last=Infinity) {
 if(!Number.isInteger(first)||(!Number.isInteger(last)&&last!==Infinity)||first<0||first>=last)throw Error('bounds');
 let g=candidate(first,last);
 g.last=Math.min(last,g.margins);
 if(g.last<=first||g.visited!==g.last-first||g.finishes.some(r=>r[6])||g.finishes.length!==g.all)throw Error('incomplete or survivor');
 return g;
}

 return {roots2011, verify};
}
const args=process.argv.slice(2),role=args[0]||"211";
console.log(JSON.stringify({code:role,...preparePath(role).verify(...args.slice(1).map(Number))}));
