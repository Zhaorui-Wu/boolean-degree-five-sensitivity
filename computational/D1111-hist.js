function mixed(code="112"){
 if(!["111","112","221","222"].includes(code))throw Error("invalid endpoint weights");
 const [mA,mB,mG]=code.split("").map(Number),mH=0;
 const overlap=2,A=7,B=11;
 // Q=39, R=75, G=29. Role 112 is D1111.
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
 let tests=0,h6total=0;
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
   if(!H.has(key))H.set(key,{id:H.size,d,key,mate:textkey(d,same),hist:new Map(),H6:new Map()});
   let C=[],R=[];
   for(let z=3;z<12;z++)if(z!==x&&z!==y){
    let code=+(z<V),u=1<<z;
    for(let i=0;i<5;i++)if(inc[u|1<<Q[i]])code|=1<<i+1;
    for(let j=0;j<10;j++)if(inc[u|map[pair5[j]]])code|=1<<j+6;
    C.push(code);R.push(u);
   }
   for(let i=0;i<7;i++){
     let U=R[i],L=[];
     for(let j=0;j<7;j++)if(i!==j){
       let D=C[j],V=R[j],W=(D&63)|((D>>6)<<7);
       if(inc[U|V])W|=64;
       for(let a=0;a<5;a++)if(inc[U|V|(1<<Q[a])])W|=1<<17+a;
       L.push(W);
     }
     L.sort((a,b)=>a-b);let h=H.get(key).H6;
     if(!h.has(C[i]))h.set(C[i],new Map());
     h.get(C[i]).set(L.join(','),L);
   }
   C.sort((a,b)=>a-b);
   H.get(key).hist.set(C.join('.'),C);
  }
 }
 const all=[...H.values()],groups=new Map();let nrows=0;
 for(let a of all){
  for(let [j,x] of a.H6){a.H6.set(j,[...x.values()]);h6total+=x.size;}
  a.hist=[...a.hist.values()];nrows+=a.hist.length;
  if(!groups.has(a.mate))groups.set(a.mate,[]);
  groups.get(a.mate).push(a);
 }
 return {all,groups,nrows,tests,h6total};
}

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
 g.receipt={m,maxSteps,guardCalls,reps:C.length,tests:g.tests,histograms:g.nrows,extended:g.h6total};
 wingCache.set(m,g);return g;
}


const all=rng(32),weights=[1,2,4,8,16],pair=pair5,tri=tri5,four=weights.map(i=>31^i),bip=all.map(S=>pair.reduce((n,p,j)=>n|(sub(S,p)<<j),0));
const swap=[null,[1,8,16,2,4],[1,2,8,4,16],weights][overlap],mapping=p=>all.map(b=>p.reduce((s,i,j)=>s|(bit(b,j)?i:0),0)),swapMap=mapping(swap);
const group0=perms(weights).map(mapping).filter(p=>p[29]===29).filter(p=>p[A]===A&&p[B]===B||mA===mB&&p[A]===B&&p[B]===A);
const covered=x=>+sub(A,x)+sub(B,x),extra=x=>(mA-1)*sub(A,x)+(mB-1)*sub(B,x);
const mass=t=>mA*(t===A)+mB*(t===B);

const qclasses=[{a:1,group:group0,free:four.filter((d,i)=>i!==1),orbit:1}];
const canKey=(h,order,domain)=>domain.map(e=>h[order[e]]+3).join('');
const aboveP=pair.map(p=>tri.filter(t=>sub(t,p)));
const aboveT=tri.map(t=>four.filter(q=>sub(q,t)));
function rootgen(callback){
 const stats={qa:0,vis:0,bounded:0,canon:0,geo:[]};
 for(let {a:i1,group,free,orbit} of qclasses){
   let geo={omitted:[i1],orbit,aut:group.length,first:stats.canon};
   stats.geo.push(geo);
   for(let patt=0;patt<16;patt++){
    const q=new Int8Array(32);q[four[i1]]=-mG;
    for(let j=0;j<4;j++)q[free[j]]=bit(patt,j);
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
        let c=2*v-extmin[j];if(c< -mass(t)||c>8-covered(t)-mass(t))continue;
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
       callback({activity:a,T,q,val:F,ext,iso:aut.filter(p=>canKey(T,p,tri)===s)});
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
       let mx=w+1;if(mx< -extra(P)||w>8+covered(P)||sum>2*mx||G.some(r=>ext[r]>mx+covered(P)-2*covered(r))){ok=false;break;}
      }
      if(ok)go(i+1);
      F[t]+=v;F[31]+=v;
      for(let p of aboveT[j])F[p]+=v;
     }
    }
    go(0);
   }
 }
   geo.last=stats.canon;
 }
 return stats;
}

function pairOK(W,C){
 if(W<0||W>6)return false;
 let r=0,M=0;
 for(let x of C){if(x<0)return false;r+=x;M=Math.max(M,x);}
 if((r&1)||r>2*W||M>W)return false;
 for(let k=Math.max(0,r-W);k<=Math.min(r>>1,r-M);k++){
   let s=r-2*k,f=W-r+k;
   if(s>0||!f||f>=3)return true;
 }
 return false;
}

const translate=(code,m)=>bit(code,0)|weights.reduce((s,w,j)=>s|(bit(code,1+weights.indexOf(m[w]))<<j+1),0)|pair.reduce((s,e,j)=>s|(bit(code,6+pair.indexOf(m[e]))<<j+6),0);
const J32=all.map(s=>weights.reduce((n,v)=>n+(v&s?1:0),0));
const mutual=code=>{
 let a=code&1,w=code>>1&31,q=code>>6;
 return all.map(m=>a-len[w&m]+len[q&bip[m]]);
};
const muDelta=new Map();
function prepArms(isRight){
 const W=mkWing(isRight?mB:mA),M=isRight?swapMap:all;
 const profiles=W.all.map(d=>{
   let G=M.map(s=>d.d[s]);
   let a=weights.reduce((s,t)=>s|(t*G[t]),0);
   let delta=all.map(s=>-1+len[s&a]-pair.reduce((v,e)=>v+(sub(s,e)?G[e]:0),0)+tri.reduce((v,t)=>v+(sub(s,t)?G[t]:0),0));
   const mu=[...new Set(d.hist.flat())].map(c=>translate(c,M));
   for(let c of mu)if(!muDelta.has(c))muDelta.set(c,mutual(c));
   let cc=pair.map((e,j)=>2*G[e]-aboveP[j].reduce((s,t)=>s+G[t],0));
   let mask=tri.reduce((s,t,j)=>s|((G[t]>0)<<j),0);
   return {id:d.id,G,a,delta,mu,cc,mask};
 });
 return profiles;
}
function enumerate(cb,start=0,stop=Infinity){
 const left=prepArms(0),right=prepArms(1);
 let log={endpoints:[left.length,right.length],total:[left,right].map(v=>v.reduce((s,a)=>s+a.mu.length,0)),mu:muDelta.size,okL:0,okR:0,joined:0,candidate:0,translated:0,pairOK:0,ordered:0};
const symmetry=(()=>{
   const names=[left,right].map(v=>new Map(v.map(r=>[textkey(r.G,pkeys),r.id])));
   const transforms=new Map();
   function table(P){
      if(transforms.has(P))return transforms.get(P);
      const moves=[];
      for(let exchange of [0,1]){
        if(exchange&&mA!==mB)continue;
        if(P[A]!== (exchange?B:A)||P[B]!== (exchange?A:B))continue;
        if(!exchange&&P.every((x,i)=>x===i))continue;
        const id=(w,i)=>names[i].get(textkey(P.map(z=>w.G[z]),pkeys));
        const L=(exchange?right:left).map(v=>id(v,0)),R=(exchange?left:right).map(v=>id(v,1));
        if(L.some(t=>t===undefined)||R.some(t=>t===undefined))throw Error("catalog permutation");
        moves.push({exchange,L,R,P});
      }
      transforms.set(P,moves);return moves;
   }
   return h=>h.iso.flatMap(table);
 })();

 let z=0;
 const root=rootgen(h=>{
   if(++z>stop||z<=start)return;
   const moves=symmetry(h);
   let lmask=0,rmask=0,lreq=0,rreq=0,minusL=0,minusR=0;
   for(let j=0;j<10;j++){
     let t=tri[j],c=h.ext[t];
     // Positive completion at left except when designated right is negative, and vice versa.
     if(c+mB*(t===B)>0)lmask|=1<<j;
     if(c+mA*(t===A)>0)rmask|=1<<j;
     if(c>6+(t===B?-mB:1))lreq|=1<<j;
     if(c>6+(t===A?-mA:1))rreq|=1<<j;
   }
   const x=h.val,K=pair.map((e,j)=>4*h.activity[e]-aboveP[j].reduce((n,t)=>n+h.T[t],0));
   const Fmax=pair.map((e,j)=>K[j]+1-aboveP[j].reduce((s,t)=>s+h.ext[t],0)/2);
   const pre=r=>pair.every((e,j)=>r.G[e]<=K[j]+1+extra(e)&&r.cc[j]<=Fmax[j]);
   let U=[],V=new Map();
   for(let q of right){
      if(q.mask&~rmask||rreq&~q.mask)continue;
      if(!pre(q))continue;
      if(q.delta.some((t,j)=>Math.abs(t+x[j])>1))continue;
      log.okR++;
      for(let c of q.mu){if(!V.has(c))V.set(c,[]);V.get(c).push(q);}
   }
   if(!V.size)return;
   let C=new Int8Array(32);
   for(let p of left){
      if(p.mask&~lmask||lreq&~p.mask)continue;
      if(!pre(p))continue;
      if(p.delta.some((t,j)=>Math.abs(t+x[j])>1))continue;
      log.okL++;
      for(let c of p.mu){
        let M=V.get(c);if(!M)continue;
        let delta=muDelta.get(c);
        outer:for(let q of M){
          log.joined++;
          for(let t of tri){
             let d=C[t]=h.ext[t]-p.G[t]-q.G[t];
             if(d<0||d>6)continue outer;
          }
          log.candidate++;
          for(let j=0;j<32;j++)if(Math.abs(x[j]+p.delta[j]+q.delta[j]+delta[j])>1)continue outer;
          log.translated++;
          for(let j=0;j<10;j++){
            let e=pair[j],w=K[j]-p.G[e]-q.G[e],d=bit(c,6+j);
            let a=aboveP[j].map(t=>C[t]);a.push(p.cc[j]-d,q.cc[j]-d);
            if(!pairOK(w,a)&&!pairOK(w+1,a))continue outer;
          }
          log.pairOK++;
          for(let {exchange,L,R,P} of moves){
             let i=L[exchange?q.id:p.id];
             if(i<p.id)continue outer;
             if(i===p.id){
               let j=R[exchange?p.id:q.id];
               if(j<q.id||j===q.id&&translate(c,P)<c)continue outer;
             }
          }
          log.ordered++;
          if(cb)cb(h,p,q,c,z);
        }
      }
   }
 });
 return {root,...log};
}
const nodes=rng(7),base=rng(128);
const Epair=base.filter(x=>len[x]===2),Etri=base.filter(x=>len[x]===3),Equad=base.filter(x=>len[x]===4),allmask=Epair.concat(Etri,Equad);
const sixpairs=rng(64).filter(x=>len[x]===2),sixth=rng(6);
const ord=nodes.map(i=>nodes.filter(j=>j!==i)),local2=ord.map(o=>rng(64,t=>o.reduce((m,i,r)=>m|(bit(t,r)<<i),0)));
const starW=nodes.map(i=>ord[i].map(j=>Epair.indexOf(1<<j|1<<i)));
const starS=nodes.map(i=>sixpairs.map(p=>Etri.indexOf(local2[i][p]|1<<i)));
const knownW=starW.map(W=>W.reduce((n,j)=>n|1<<j,0));
const wSet=base.map(U=>Epair.reduce((n,p,j)=>n|(sub(U,p)<<j),0));
const sLo=base.map(U=>Etri.reduce((n,p,j)=>n|((j<20&&sub(U,p))<<j),0)),sHi=base.map(U=>Etri.reduce((n,p,j)=>n|((j>=20&&sub(U,p))<<(j-20)),0));
const pick=(r,j)=>j<20?bit(r.s,j):bit(r.z,j-20);
const codeRow=(r,i)=>bit(r.a,i)|starW[i].reduce((n,j,k)=>n|bit(r.w,j)<<k+1,0)|starS[i].reduce((n,j,k)=>n|pick(r,j)<<k+7,0);
const projloc=nodes.map(i=>nodes.map(j=>i===j?null:{
 w:ord[i].indexOf(j)+1,
 s:nodes.filter(k=>k!==i&&k!==j).map(k=>sixpairs.indexOf(1<<ord[i].indexOf(j)|1<<ord[i].indexOf(k))+7)
}));
const swapR=swap.map(r=>weights.indexOf(r)).concat(5);
const flipCode=c=>sixth.reduce((n,j)=>n|bit(c,swapR[j]+1)<<j+1,c&1)|sixpairs.reduce((n,e,j)=>n|bit(c,sixpairs.indexOf(sixth.reduce((u,r)=>u|bit(e,r)<<swapR[r],0))+7)<<j+7,0);
const M7=Etri.map(t=>Equad.filter(q=>sub(q,t))),N7=Epair.map(e=>Etri.filter(t=>sub(t,e)));
function stamp(i,H){
 let sig=nodes.map(j=>{
  if(j===i)return '';
  let {w,s}=projloc[i][j];
  return String.fromCharCode(...H.map(c=>s.reduce((n,k,b)=>n|bit(c,k)<<b+1,bit(c,w))).sort((a,b)=>a-b));
 });
 return {sig,H};
}
const data6=[new Map(),new Map()];
function side(i,id,c){
 let map=data6[i-5],key=id*65536+c;
 if(map.has(key))return map.get(key);
 let q=mkWing(i===5?mA:mB).all[id],C=q.H6.get(i===5?c:translate(c,swapMap));
 if(!C)throw Error('absent lift');
 let out=C.map(H=>stamp(i,i===5?H:H.map(flipCode).sort((a,b)=>a-b)));
 map.set(key,out);return out;
}
function core7(h,p,q,c){
 let D=new Int8Array(128),F=new Int8Array(128);
 for(let i of all){
   let a=h.val[i];
   F[i]=a;F[i|32]=a+p.delta[i];F[i|64]=a+q.delta[i];F[i|96]=a+p.delta[i]+q.delta[i]+muDelta.get(c)[i];
 }
 for(let j of allmask){
   let x=j&31;
   if(j<32)D[j]=len[j]===2?h.activity[j]:len[j]===3?h.T[j]:h.q[j];
   else if(j<64)D[j]=p.G[x];else if(j<96)D[j]=q.G[x];
   else D[j]=bit(c,!x?0:len[x]===1?weights.indexOf(x)+1:pair.indexOf(x)+6);
 }
 let C=Etri.map((t,i)=>2*D[t]-M7[i].reduce((n,f)=>n+D[f],0));
 if(C.some(v=>v<0||v>6))return;
 let L=new Int8Array(128);for(let j=0;j<35;j++)L[Etri[j]]=C[j];
 let K=Epair.map((e,j)=>4*D[e]-N7[j].reduce((n,t)=>n+D[t],0));
 let mask=K.map((w,j)=>{let v=N7[j].map(t=>L[t]);return +pairOK(w,v)+2*pairOK(w+1,v);});
 if(mask.includes(0))return;
 let G=[null,null,null,null,null,side(5,p.id,c),side(6,q.id,c)];
 let left=new Set(G[5].map(g=>g.sig[6])),right=new Set(G[6].map(g=>g.sig[5]));
 G[5]=G[5].filter(g=>right.has(g.sig[6]));if(!G[5].length)return;
 G[6]=G[6].filter(g=>left.has(g.sig[5]));if(!G[6].length)return;
 const A=new Int8Array(D);A[0]=1;
 for(let j=0;j<7;j++)A[1<<j]=-1;for(let t of Etri)A[t]=-A[t];
 for(let v=1;v<128;v<<=1)for(let j=0;j<128;j++)if(j&v)A[j]+=A[j^v];
 if(A.some((a,j)=>a!==F[j]))throw Error('7-label reconstruction');
 return {mass:mA+mB+mG+mH,G,D,F,C,K,mask};
}
function support(G,rows=null){
 let old=-1;
 while(true){
  let n=G.reduce((s,g)=>s+(g?g.length:0),0)+(rows?rows.length:0);if(n===old)break;old=n;
  for(let i=0;i<7;i++)if(G[i]){
   if(rows){
    let have=new Set(rows.map(r=>r.codes[i]));
    G[i]=G[i].filter(h=>h.H.every(c=>have.has(c)));
    if(!G[i].length)return null;
    let wanted=new Set(G[i].flatMap(h=>h.H));rows=rows.filter(r=>wanted.has(r.codes[i]));
    if(!rows.length)return null;
   }
   for(let j=0;j<7;j++)if(G[j]&&i!==j){
    const S=new Set(G[i].map(h=>h.sig[j]));
    G[j]=G[j].filter(h=>S.has(h.sig[i]));
    if(!G[j].length)return null;
   }
  }
 }
 return {G,rows};
}

const hits4=sixth.map(i=>sixpairs.reduce((n,p,j)=>n|(bit(p,i)<<j),0));
const validCache=new Uint8Array(1<<22);
function codeok(c){
 if(validCache[c])return validCache[c]===2;
 validCache[c]=1;
 let w=(c>>1)&63,s=c>>7,d=len[w],e=len[s];
 if((!bit(c,0)&&(w||s))||d>5||e>d)return false;
 if((d===3&&(e===3||!e))||(d===4&&e<3)||(d===5&&e!==5))return false;
 for(let i=0;i<6;i++)if(len[s&hits4[i]]>2*bit(w,i))return false;
 if(e>=3)for(let t of triLoc)if(len[t&s]===3)return false;
 validCache[c]=2;return true;
}
const triLoc=rng(64).filter(n=>len[n]===3).map(n=>sixpairs.reduce((s,p,i)=>s|(sub(n,p)<<i),0));
const innerRows=(()=>{
 let V=[];
 for(let a=0;a<32;a++)for(let w=wSet[a];;w=(w-1)&wSet[a]){
   let t=tri.reduce((n,u,i)=>n|((!(wSet[u]&~w))<<i),0);
   for(let s=t;;s=(s-1)&t){
     let r={a,w,s,z:0};
     let codes=nodes.slice(0,5).map(i=>codeRow(r,i));
     if(codes.every(codeok)){
       let delta=all.map(u=>-1+len[a&u]-len[w&wSet[u]]+len[s&sLo[u]]);
       if(delta.every(x=>Math.abs(x)<=2))V.push({a,w,s,delta,codes});
     }
     if(!s)break;
   }
   if(!w)break;
 }
 return V;
})();
const armData=new Map();
function arm(c){
 if(armData.has(c))return armData.get(c);
 let a=c&1,w=c>>1&31,s=c>>7&1023,r=c>>17,b=bit(c,6);
 let d=all.map(t=>a-len[t&w]+len[wSet[t]&s]),z=all.map(t=>-b+len[t&r]);
 let forcedW=0;for(let i=0;i<10;i++)if(bit(s,i))forcedW|=1<<i;
 let X=[],Y=[];
 for(let i=0;i<5;i++){
   let q=0,g=0;
   for(let j=0;j<5;j++)if(i!==j){let h=pair.indexOf((1<<i)|(1<<j));q|=bit(s,h)<<g;g++;}
   X[i]=bit(w,i)<<5 |q<<13 |bit(r,i)<<21;
   Y[i]=bit(w,i)<<6 |q<<17;
 }
 let v={c,a,w,s,r,b,d,z,forcedW,share:r*2+b,X,Y};armData.set(c,v);return v;
}
const bitRows=innerRows.map((_,i)=>1n<<BigInt(i)),allRows=(1n<<BigInt(innerRows.length))-1n;
const rowByBit=new Map(bitRows.map((b,i)=>[b,innerRows[i]]));
const rowMask=p=>innerRows.reduce((s,r,i)=>p(r)?s|bitRows[i]:s,0n);
const byValue=all.map(j=>rng(7,u=>rowMask(r=>Math.abs(r.delta[j]+u-3)<=1)));
const byW=rng(10,i=>rowMask(r=>bit(r.w,i))),byS=rng(10,i=>rowMask(r=>bit(r.s,i))),byA=rng(5,i=>rowMask(r=>bit(r.a,i)));
function armMask(x){
 let v=allRows;
 for(let j=0;j<5;j++)if(bit(x.w,j))v&=byA[j];
 for(let j=0;j<10;j++)if(bit(x.s,j))v&=byW[j];
 return v;
}
function available(h){
 let G=h.G;
 let off=0,on=0;
 for(let j=0;j<21;j++){
   let w=h.K[j],t=h.mask[j],l=t&1?w:w+1,r=t&2?w+1:w;
   if(!r)off|=1<<j;
   if(l===6)on|=1<<j;
 }
 let forbid=0,force=0,F1=0,R1=0;
 for(let j=0;j<35;j++){
   if(j<20){if(!h.C[j])forbid|=1<<j;if(h.C[j]===6)force|=1<<j;}
   else {if(!h.C[j])F1|=1<<j-20;if(h.C[j]===6)R1|=1<<j-20;}
 }
 let base=allRows;
 for(let j=0;j<32;j++)base&=byValue[j][3+h.F[j]];
 for(let j=0;j<10;j++){
   if(bit(off,j))base&=~byW[j];if(bit(on,j))base&=byW[j];
   if(bit(forbid,j))base&=~byS[j];if(bit(force,j))base&=byS[j];
 }
 if(!base)return;
 function prep(i){
   const ans=[];
   outer:for(let c of new Set(G[i].flatMap(v=>v.H))){
     let p=arm(c);
     if(p.mask===undefined)p.mask=armMask(p);
     let m=base&p.mask;if(!m)continue;
     for(let j=0;j<32;j++){
       const k=3+h.F[(1<<i)|j]+p.d[j];
       if(k<0||k>6||!(m&=byValue[j][k]))continue outer;
     }
     ans.push([p,m]);
   }
   return ans;
 }
 let L=prep(5);if(!L.length)return;
 let R=prep(6),rows=[];
 for(let [p,lp] of L)cross:for(let [q,rp] of R){
   if(p.share!==q.share)continue;
   let wm=p.w<<10|q.w<<15|p.b<<20,sm=p.s<<10,z=q.s|p.r<<10;
   if(wm&off||on&(~1023)&~wm||sm&forbid||force&(~1023)&~sm||z&F1||R1&~z)continue;
   let m=lp&rp;if(!m)continue;
   for(let j=0;j<32;j++){
     let k=3+h.F[96|j]+p.d[j]+q.d[j]+p.z[j];
     if(k<0||k>6||!(m&=byValue[j][k]))continue cross;
   }
   let plus0=p.X[0]|q.Y[0],plus1=p.X[1]|q.Y[1],plus2=p.X[2]|q.Y[2],plus3=p.X[3]|q.Y[3],plus4=p.X[4]|q.Y[4];
   while(m){
     const u=m&-m;m^=u;
     const v=rowByBit.get(u);
     let d=v.codes,A=d[0]|plus0,B=d[1]|plus1,C=d[2]|plus2,D=d[3]|plus3,F=d[4]|plus4;
     if(!codeok(A)||!codeok(B)||!codeok(C)||!codeok(D)||!codeok(F))continue;
     let r={a:v.a|(p.a<<5)|(q.a<<6),w:v.w|wm,s:v.s|sm,z,codes:[A,B,C,D,F,p.c,q.c]};
     if(!r.a)continue;
     if(!nodes.every(i=>r.codes[i]===codeRow(r,i)))throw Error('22-bit code mismatch');
     rows.push(r);
   }
 }
 if(!rows.length)return;
 let t=support(G,rows);if(!t)return;
 let V=t.rows;
 if(h.C.some((v,j)=>v>0&&!V.some(r=>pick(r,j))||v<6&&V.every(r=>pick(r,j))))return;
 if(h.K.some((v,j)=>v>0&&!V.some(r=>bit(r.w,j))||v+1<6&&V.every(r=>bit(r.w,j))))return;
 return t;
}
const labels=rng(6),bits8=labels.map(i=>1<<i),e8=rng(64).filter(p=>len[p]===2),t8=rng(64).filter(p=>len[p]===3),q8=rng(64).filter(p=>len[p]===4);
const emap=rng(64,i=>e8.indexOf(i)),tmap=rng(64,i=>t8.indexOf(i));
const ec =new Map();
function graphs(d){
 const key=d.join('');
 if(ec.has(key))return ec.get(key);
 let added=[],out=[];
 function rec(i){
   while(i<6&&!d[i])i++;
   if(i===6){out.push(added.slice());return;}
   let v=1<<i;
   for(let j=i+1;j<6;j++)if(d[j]){
     let w=1<<j;
     d[j]--;added.push(emap[v|w]);
     if(d[i]===1)rec(i+1);
     else if(d[i]===2){
      for(let k=j+1;k<6;k++)if(d[k]){
       d[k]--;added.push(emap[v|1<<k]);rec(i+1);added.pop();d[k]++;
      }
     }else throw Error('bad graph');
     added.pop();d[j]++;
   }
 }
 rec(0);ec.set(key,out);return out;
}

const edge3=t8.map(t=>e8.reduce((n,e,j)=>n|(sub(t,e)<<j),0));
const edgeto3=e8.map(e=>t8.reduce((n,t,j)=>{if(sub(t,e))n.push(j);return n;},[]));
const localCache=new Map(),canCache=new Map(),eHit=bits8.map(v=>e8.reduce((n,b,i)=>n|((+(!!(v&b)))<<i),0));
function local(codes,N1,once=false){
 let key=[N1,...codes].join(',');if(localCache.has(key))return localCache.get(key);
 let W=codes.map(c=>c>>1&63),S=codes.map(c=>c>>7);
 let base=W.map((w,v)=>(codes[v]&1)?2*len[w]-len[S[v]]:-999);
 let deg=base.slice(),G=hits4.map((g,i)=>graphs(W.map((w,v)=>2*bit(w,i)-len[S[v]&g])));
 let q2=[],q1=[],cnt=new Uint8Array(15),seen=new Uint8Array(20);
 let opts=[];
 function plus(t,m){
  for(let b=edge3[t];b;b&=b-1)cnt[31-Math.clz32(b&-b)]+=m;
  for(let b=t8[t];b;b&=b-1)deg[31-Math.clz32(b&-b)]+=m;
  seen[t]=+(m===1);if(m===1)q1.push(t);else q1.pop();
 }
 function fill(){
  if(once&&opts.length)return;
  let open=-1,num=0,def=0,fresh=0,k=-1;
  for(let i=0;i<15;i++)if(cnt[i]===1){num++;open=i;}
  if(num>3*(N1-q1.length))return;
  let M=0;
  for(let j=0;j<15;j++)if(cnt[j]===1)M|=1<<j;
  for(let i=0;i<6;i++){
    let a=pop(M&eHit[i]);
    if(a>2*(5-deg[i])||(!a&&deg[i]>0&&deg[i]<4))return;
  }
  for(let i=0;i<6;i++)if(codes[i]&1){
   if(deg[i]>5)return;
   if(deg[i]===0){fresh|=1<<i;k=i;}
   if(deg[i]<4)def+=4-deg[i];
  }
  if(def>3*(N1-q1.length))return;
  if(q1.length===N1){
   if(num||def)return;
   let D=0;for(let i=0;i<15;i++)if(cnt[i]===2)D|=1<<i;
   opts.push({q2:q2.slice(),q1:q1.slice(),D});return;
  }
  if(open<0&&k<0)return;
  let set=open>=0?edgeto3[open]:rng(20).filter(j=>bit(t8[j],k)&&sub(fresh,t8[j]));
  outer:for(let t of set){
    if(seen[t])continue;
    for(let b=edge3[t];b;b&=b-1)if(cnt[31-Math.clz32(b&-b)]===2)continue outer;
    for(let b=t8[t];b;b&=b-1){const d=deg[31-Math.clz32(b&-b)];if(d===5||d<0)continue outer;}
    plus(t,1);fill();plus(t,-1);
  }
 }

 let ord=rng(6).sort((a,b)=>G[a].length-G[b].length);
 const next=rng(7,j=>W.map((w,v)=>ord.slice(j).reduce((n,k)=>n+2*bit(w,k)-len[S[v]&hits4[k]],0)));
 function go(j,open,occ){
  if(once&&opts.length)return;
  if(j===6){fill();return;}
  let k=ord[j];
  for(let g of G[k]){
    let mask=0;for(let t of g)mask|=1<<t;
    if(mask&(occ&~open))continue;
    let M=open^mask,F=occ|mask;
    let ok=true;
    for(let u=0;u<6;u++){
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
 let key=[n,...C].join(",");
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
 let cols=[...allowCodes].filter(c=>need.every((d,j)=>d>=bit(c,j+7))&&W.every((d,j)=>d+1>=bit(c,j+1)));
 cols.sort((a,b)=>len[b>>7]-len[a>>7]||b-a);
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
    let forced=2*len[(c>>1)&63]-len[c>>7];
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
  if(start>=U||len[cols[start]>>7]*left<needSum)return;
  for(let j=0;j<15;j++)if(need[j]>left||need[j]&&!bit(rem[start],j+7))return;
  for(let j=0;j<6;j++)if(W[j]>left||W[j]>0&&!bit(rem[start],j+1))return;
  outer:for(let i=start;i<U;i++){
   let c=cols[i];
   if(len[c>>7]*left<needSum)break;
   for(let j=0;j<15;j++)if(bit(c,j+7)>need[j])continue outer;
   for(let j=0;j<6;j++)if(bit(c,j+1)>W[j]+1)continue outer;
   for(let j=0;j<15;j++)need[j]-=bit(c,j+7);
   for(let j=0;j<6;j++)W[j]-=bit(c,j+1);
   C.push(c);dfs(left-1,i,countA+(c&1),sumW+len[(c>>1)&63],needSum-len[c>>7]);C.pop();
   for(let j=0;j<15;j++)need[j]+=bit(c,j+7);
   for(let j=0;j<6;j++)W[j]+=bit(c,j+1);
  }
 }
 dfs(6,0,0,0,N);
 return {iter,trials,H};
}



// Exterior six-label bound and independent necessary intervals at marked vertices.
function spectrum6(){
 const bucket=rng(3,()=>new Map());
 const activeT=t8.map(t=>e8.reduce((s,e,i)=>s|(sub(t,e)<<i),0));
 const atE=e8.map(e=>t8.reduce((s,t,i)=>s|(sub(t,e)<<i),0));
 const K=[...t8,...q8,...bits8.map(v=>63^v)];
 const em=K.map(t=>e8.reduce((s,e,i)=>s|(sub(t,e)<<i),0));
 const tm=K.map(t=>t8.reduce((s,e,i)=>s|(sub(t,e)<<i),0));
 const stats=[];
 for(let N=0;N<=5;N++){
   const F=[];
   for(let j=0;j<N;j++){
      const k=j+1===N&&N>=4?0:j+1;
      F.push(63^(1<<j|1<<k));
   }
   const fixed=t8.reduce((s,t,j)=>s|(F.some(q=>sub(q,t))<<j),0);
   const known=e8.map(e=>F.filter(q=>sub(q,e)).length);
   const c=K.map(t=>1-len[t]+F.filter(q=>sub(t,q)).length);
   const rem=((1<<20)-1)^fixed;
   let checked=0,good=0;
   outer:for(let j=0;;j=(j-rem)&rem){
      const T=fixed|j,nt=pop(T);
      let req=0,n4=0,n5=0,ok=true;
      for(let k=0;k<15;k++){
        const r=pop(T&atE[k]),f=known[k];
        if(r)req|=1<<k;
        if(r<2?f!==0:r===2?f>1:r===3?f<1||f>2:f<3||f>4){ok=false;break;}
        n5+=+(r===3&&f===1||r===4&&f===3);n4+=+(r===4&&f===4);
      }
      if(ok){
        const rest=32767^req;
        sets:for(let k=rest;;k=(k-1)&rest){
          const A=k|req,na=len[A],p=-5+na-nt+N;
          checked++;
          if(Math.abs(p)<=1){
            let valid=true;
            for(let h=0;h<K.length;h++)if(Math.abs(c[h]+len[em[h]&A]-pop(tm[h]&T))>1){valid=false;break;}
            if(valid){
              good++;const tag=N*32+na,n1=2*nt-4*N;
              let slot=bucket[p+1].get(tag);
              if(!slot){slot={N,na,nt,n1,bmin:16,bmax:-1};bucket[p+1].set(tag,slot);}
              slot.bmin=Math.min(slot.bmin,n5);slot.bmax=Math.max(slot.bmax,na-n4);
            }
          }
          if(!k)break;
        }
      }
      if(j===rem)break;
   }
   stats.push({N,checked,good});
 }
 return {stats,S:bucket.map(u=>[...u.values()])};
}
const spectrum=spectrum6();
const cycleKey=(x,b,d,s)=>(((x*7+b)*31+d)*31+s);
const DP=(()=>{
 const A=new Uint8Array(7*7*31*31),patterns=[];
 for(let d=4;d<=5;d++)for(let v=0;v<1<<d;v++){
   const w=((v<<1)&((1<<d)-1))|bit(v,d-1);
   patterns.push([d-4,len[v],len[v&w]]);
 }
 A[0]=1;
 for(let x=0;x<6;x++)for(let b=0;b<=x;b++)for(let d=0;d<=5*x;d++)for(let s=0;s<=d;s++){
   if(!A[cycleKey(x,b,d,s)])continue;
   for(let [B,D,S] of patterns)A[cycleKey(x+1,b+B,d+D,s+S)]=1;
 }
 return A;
})();
const vertexMemo=new Map(),ch3=[0,0,0,1,4,10,20];
const lforms=[[1,0],[0,1],[1,1],[2,1],[3,1],[1,-1],[2,-1],[3,-1]];
function localRange(a,q,r,k,lo,hi,maxw){
 const key=((((((a*64+q+16)*128+r)*64+k+8)*64+lo)*64+hi)*8+maxw);
 if(vertexMemo.has(key))return vertexMemo.get(key);
 const out=new Int16Array(16);
 let valid=false;
 for(let x=Math.max(maxw,6-a);x<=6;x++){
    let L=a+x;
    for(let d=Math.max(lo,r);d<=Math.min(hi,5*x);d++){
      let b=2*L-12-d+k,n=2*L-4-q-d;
      if(b<0||b>x||n<0||n>ch3[x]||d-r+3*n>x*(x-1)||!DP[cycleKey(x,b,d,r)])continue;
      for(let j=0;j<8;j++){
         let u=lforms[j][0]*x+lforms[j][1]*n;
         if(!valid||u<out[j])out[j]=u;
         if(!valid||u>out[j+8])out[j+8]=u;
      }
      valid=true;
    }
 }
 const ans=valid?out:null;vertexMemo.set(key,ans);return ans;
}
const starQ=nodes.map(i=>Equad.filter(q=>bit(q,i)));
function aggregate(h){
 let {D,F,C,K,mask}=h;
 const bounds=new Int16Array(16);
 for(let i=0;i<7;i++){
    let a=0,q=0,r=0,k=0,lo=0,hi=0,maxw=0;
    for(let j of starW[i]){
      a+=D[Epair[j]];k+=K[j];
      let u=K[j]+!(mask[j]&1);
      lo+=u;hi+=K[j]+!!(mask[j]&2);maxw=Math.max(maxw,u);
    }
    for(let j of starS[i])r+=C[j];for(let t of starQ[i])q+=D[t];
    let b=localRange(a,q,r,k,lo,hi,maxw);if(!b)return false;
    for(let j=0;j<16;j++)bounds[j]+=b[j];
 }
 let a=0,p4=0,p3=0;
 for(let e of Epair)a+=D[e];for(let f of Equad)p4+=D[f]>0;for(let c of C)p3+=c;
 for(let k=1;k<=2;k++){
    trial:for(let {N,na,nt,n1,bmin,bmax} of spectrum.S[1+F[127]]){
       let x=49+k-a-na;
       if(x<bounds[0]||x>bounds[8]||n1<bounds[1]||n1>bounds[9])continue;
       let p2=36+k+h.mass-p4-p3-n1-N,b=p2-4*na+6*nt-6*N;
       if(p2<0||b<bmin||b>bmax)continue;
       for(let j=2;j<8;j++){
          let u=lforms[j][0]*x+lforms[j][1]*n1;
          if(u<bounds[j]||u>bounds[j+8])continue trial;
       }
       return true;
    }
 }
 return false;
}

function trial(callback,first,last){
 let iroot=0;
 const log={first,last,visited:0,enough:0,available:0,preRows:0,peakRows:0,calls:[0,0,0,0,0],mstep:0,mmax:0,mvalid:0,maxValid:0,pass:[0,0,0,0,0],rows:0,postPeak:0};
 const report=enumerate((h0,p,q,c,index)=>{
    let h=core7(h0,p,q,c);if(!h)return;h.index=index;log.visited++;
    if(!aggregate(h))return;log.enough++;
    let t=available(h);if(!t)return;
    log.available++;log.preRows+=t.rows.length;log.peakRows=Math.max(log.peakRows,t.rows.length);
    let iv=[0,1,2,3,4];
    for(let j=0;j<5;j++){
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
 },first,last);
 log.last=Math.min(last,report.root.canon);return {overlap,code,wing:[mkWing(mA).receipt,mkWing(mB).receipt],...report,...log};
}
function covers(t,callback=()=>{},limit=1e6){
 const {rows:R,G:L}=t;
 const N=R.length;
 let codes=R.map(r=>r.codes),M=7;
 const base=L.map(m=>(1n<<BigInt(m.length))-1n);
 const idx=L.map((m,i)=>new Map([...new Set(m.flatMap(a=>a.H))].map(x=>[x,rng(8,t=>m.reduce((b,a,j)=>b|(BigInt(+(a.H.reduce((s,c)=>s+(c===x),0)>=t))<<BigInt(j)),0n))])));
 const counts=L.map(_=>Object.create(null));
 for(let i=0;i<M;i++)for(let c of codes)counts[i][c[i]]=0;
 let score=R.map(h=>L.reduce((n,m,i)=>n+m.filter(a=>a.H.includes(h.codes[i])).length/m.length,0));
 let order=rng(N).sort((i,j)=>score[i]-score[j]);
 const ends=L.map(_=>Object.create(null));
 for(let i=0;i<M;i++)for(let k=0;k<N;k++)ends[i][R[order[k]].codes[i]]=k;
 const crit=order.map((j,k)=>codes[j].map((c,i)=>ends[i][c]===k));
 let total=0,iter=0,P=[],depth=Array(9).fill(0);
 function dfs(d,start,avail){
   if(++iter>limit)throw Error("covers budget");depth[d]++;
   if(d===6){total++;return callback(P,avail);}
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
 const N4=Equad.reduce((n,q)=>n+(h.D[q]>0),0),N3=z.reduce((n,r)=>n+pop(r.s)+pop(r.z),0);
 const N1i=nodes.map(i=>{
  const L=starW[i].reduce((n,j)=>n+h.D[Epair[j]],0)+z.reduce((n,r)=>n+bit(r.a,i),0);
  const signed=Equad.reduce((n,b)=>n+(bit(b,i)?h.D[b]:0),0);
  return 2*L-4-signed-z.reduce((n,r)=>n+pop(r.w&knownW[i]),0);
 });
 const N1=N1i.reduce((n,t)=>n+t,0),N2=z.reduce((n,r)=>n+pop(r.w),0)-3*N3/2;
 if(N1i.some(n=>n<0)||!Number.isInteger(N2)||N2<0)throw Error('malformed counts');
 const options=[1,2].map(k=>({k,Q:36+k+h.mass-N4-N3-N2-N1,E:49+k-A})).filter(l=>l.Q>=0&&l.Q<=15&&l.E>=0&&l.E<=15);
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
 let S=rng(7,k=>lift(z.map(r=>r.codes[k]),N1[k]));
 let improve=true;
 while(improve&&S.every(L=>L.length)){
  improve=false;
  for(let i=0;i<7;i++)for(let j=0;j<7;j++)if(i!==j){
   let l=ord[i].indexOf(j),r=ord[j].indexOf(i);
   let allowed=new Set(S[i].map(o=>o.q2[l]));
   let a=S[j].filter(o=>allowed.has(o.q2[r]));
   if(a.length<S[j].length){improve=true;S[j]=a;}
  }
 }
 return S;
}


function eachassignment(S,callback){
 let order=rng(7).sort((i,j)=>S[i].length-S[j].length),set=[];
 function go(t){
  if(t===7)return callback(set);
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
 for(let d of z)if(!d.delta)d.delta=base.map(v=>-1+len[v&d.a]-pop(wSet[v]&d.w)+pop(sLo[v]&d.s)+pop(sHi[v]&d.z));
 let c=new Uint8Array(20);
 for(let i=0;i<7;i++)for(let t of S[i].q1)c[t]|=1<<i;
 let odd=0;
 for(let t=0;t<20;t++){
   if(len[c[t]]>2)return;
   odd+=len[c[t]]&1;
 }
 stats[1]++;
 levels=levels.filter(l=>odd<=4*l.Q);
 if(!levels.length)return;
 stats[2]++;
 let g=new Uint32Array(15),w=new Uint8Array(15);
 for(let i=0;i<7;i++){
   for(let b=S[i].D;b;b&=b-1)w[31-Math.clz32(b&-b)]|=1<<i;
   for(let j=0;j<6;j++)if(ord[i][j]>i){
    const k=starW[i][j];
    for(let b=S[i].q2[j];b;b&=b-1)g[31-Math.clz32(b&-b)]|=1<<k;
   }
 }
 let active=0,possible=0;
 const masks=new Uint8Array(15);
 for(let e=0;e<15;e++){
   const observed=2*len[w[e]]-pop(g[e]);
   if(observed>5||observed<0)return;
   let mask=observed?2:3;
   const [i,j]=inv8[e];
   for(let s=0;s<128;s++){
     let p=h.F[s]+z[i].delta[s]+z[j].delta[s]-len[w[e]&s]+pop(g[e]&wSet[s]);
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




function finish6(h,z,J,P,V){
 const T=t8.filter(t=>t<32),Q=q8.filter(d=>d<32),H=T.reduce((s,t,j)=>s|((len[P.c[tmap[t]]]&1)<<j),0);
 const F=Q.map(d=>T.reduce((s,t,j)=>s|(sub(d,t)<<j),0));
 const L=Array(32);L[0]=H;
 const status=[0,0,0,0,0,0,0];V.push(status);
 const cnt=new Uint8Array(128),B=new Int16Array(8192);
 outer:for(let x=0;x<32;x++){
    let y=x?L[x]=(L[x&(x-1)]^F[31-Math.clz32(x&-x)]):H;
    let w=len[x]+pop(y),opt=P.levels.find(l=>l.Q===w);
    if(!opt)continue;
    status[0]++;cnt.fill(0);
    for(let f=x;f;f&=f-1)cnt[Q[31-Math.clz32(f&-f)]]=1;
    for(let f=y;f;f&=f-1)cnt[32|T[31-Math.clz32(f&-f)]]=1;
    for(let d of q8)if(cnt[d])for(let t=(d-1)&d;t;t=(t-1)&d)cnt[t]++;
    let total=0,match=true;
    for(let j=0;j<15;j++){
       let n=cnt[e8[j]]+2*len[P.w[j]]-pop(P.g[j]);
       if(n!==0&&n!==4&&n!==5)continue outer;
       let a=n>>2;
       if(!bit(P.masks[j],a))match=false;
       total+=a;
    }
    status[1]++;
    if(total!==opt.E)continue;status[2]++;
    if(!match)continue;status[3]++;
    for(let j=0;j<20;j++){
       let n=cnt[t8[j]]+len[P.c[j]];
       if(n!==0&&n!==2)continue outer;
    }
    status[4]++;
    B.fill(0);B[0]=1;
    for(let i=0;i<13;i++)B[1<<i]=-1;
    for(let t of allmask)B[t]=len[t]===3?-h.D[t]:h.D[t];
    for(let [v,r] of z.entries()){
      let b=1<<(7+v);
      for(let i=0;i<7;i++)B[b|(1<<i)]=bit(r.a,i);
      for(let [j,e] of Epair.entries())B[b|e]=-bit(r.w,j);
      for(let [j,t] of Etri.entries())B[b|t]=pick(r,j);
    }
    for(let [j,e] of e8.entries()){
       let b=e<<7;
       B[b]=(cnt[e]+2*len[P.w[j]]-pop(P.g[j]))>>2;
       for(let i=0;i<7;i++)B[b|(1<<i)]=-bit(P.w[j],i);
       for(let [k,p] of Epair.entries())B[b|p]=bit(P.g[j],k);
    }
    for(let [j,t] of t8.entries()){
       let b=t<<7;B[b]=-(cnt[t]+len[P.c[j]])/2;
       for(let i=0;i<7;i++)B[b|(1<<i)]=bit(P.c[j],i);
    }
    for(let d of q8)B[d<<7]=cnt[d];
    status[5]++;
    for(let i=1;i<8192;i*=2)for(let s=0;s<8192;s+=2*i)for(let r=s;r<s+i;r++)B[r+i]+=B[r];
    for(let x of B)if(x>1||x< -1)continue outer;
    status[6]++;throw Error('bounded survivor');
 }
}

function candidate(first=0,last=Infinity){
 let finishes=[];
 let rowSets=0,numberCompatible=0,arcCompatible=0,maxSteps=0,steps=0,stats=Array(5).fill(0),peeks=[];
 const log=trial((h,t)=>{
  let c=covers(t,z=>{
   let {N1i,options}=levels(h,z);if(!options.length)return;
   numberCompatible++;
   const G=liftall(h,z,N1i);if(G.some(a=>!a.length))return;
   arcCompatible++;
   eachassignment(G,V=>{
    const P=quickrest(h,z,V,options,stats);if(!P)return;
    peeks.push([h.index,...P.levels.map(l=>l.Q)]);finish6(h,z,V,P,finishes);
   });
  },2e6);
  steps+=c.iter;maxSteps=Math.max(maxSteps,c.iter);rowSets+=c.total;
 },first,last);
 return {...log,rowSets,steps,maxSteps,numberCompatible,arcCompatible,stats,all:peeks.length,peeks:peeks.slice(0,5),finishes};
}



function verify(first=0,last=Infinity){
 if(!Number.isInteger(first)||first<0||first>=last||(!Number.isInteger(last)&&last!==Infinity))throw Error("bad range");
 let r=candidate(first,last);
 if(r.finishes.some(v=>v[6])||r.finishes.length!==r.all||r.last<=first)throw Error("incomplete or survivor");
 return r;
}
 return {verify,rootgen,enumerate,spectrum};
}
const c=process.argv.slice(2);console.log(JSON.stringify(mixed(c[0]||"112").verify(...c.slice(1).map(Number))));
