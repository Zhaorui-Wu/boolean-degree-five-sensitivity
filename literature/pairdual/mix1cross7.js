'use strict';
// Actual overlap 2: two unit negatives, sole cubic departure crosses the private sides; c=1/2.
// Seven marked labels; pair1 and local graph lift adapted from overlap3derivRest.js.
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
const p3=perms([0,1,2]),pair5=rng(64).filter(x=>len[x]===2),tri5=rng(64).filter(x=>len[x]===3),pkeys=rng(64).filter(x=>len[x]>0&&len[x]<=3),same=pkeys.filter(s=>s&4);
const textkey=(v,K)=>String.fromCharCode(...K.map(s=>v[s]+4));
function wing(m,single){
 const H=new Map();
 let tests=0;
 for(let {faces:F,deg,V} of single.C){
  const inc=new Uint8Array(4096);
  for(let f of F)for(let s=f;s;s=(s-1)&f)inc[s]++;
  for(let p of p3)for(let x=3;x<12;x++)for(let y=3;y<12;y++)for(let h=3;h<12;h++)if(x!==y&&h!==x&&h!==y){
   tests++;
   let Q=p.concat([x,y,h]);
   const map=[0];for(let j=0;j<6;j++)for(let i=0;i<1<<j;i++)map[i|1<<j]=map[i]|1<<Q[j];
   const d=new Int8Array(64);
   for(let j=0;j<6;j++)d[1<<j]=j<3?+(deg[Q[j]]>=6):+(Q[j]<V);
   for(let s of pair5)d[s]=(inc[map[s]]>>1)-(s<8?(m+1)>>1:0);
   for(let s of tri5)d[s]=s===7?-m:inc[map[s]];
   let key=textkey(d,pkeys);
   if(!H.has(key))H.set(key,{id:H.size,d,key,mate:textkey(d,same),hist:new Map()});
   let C=[];
   for(let z=3;z<12;z++)if(z!==x&&z!==y&&z!==h){
    let code=+(z<V),u=1<<z;
    for(let i=0;i<6;i++)if(inc[u|1<<Q[i]])code|=1<<i+1;
    for(let j=0;j<15;j++)if(inc[u|map[pair5[j]]])code|=1<<j+7;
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

const nodes=rng(7),base=rng(128),Epair=base.filter(s=>len[s]===2),Etri=base.filter(s=>len[s]===3),Equad=base.filter(s=>len[s]===4);
const allmask=Epair.concat(Etri,Equad);
const ord=nodes.map(i=>i<3?nodes.filter(j=>j!==i):[0,i<5?1:2,((i-1)^1)+1,...(i<5?[2,5,6]:[1,3,4])]);
const local2=ord.map((order,i)=>rng(64,b=>order.reduce((m,j,k)=>m|(bit(b,k)<<j),1<<i)));
const glob2=ord.map((order,i)=>base.map(s=>order.reduce((m,j,k)=>m|(bit(s,j)<<k),0)));
const shared=allmask.filter(s=>(s&24)&&(s&96));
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

const keyAt=nodes.map(i=>shared.filter(s=>bit(s,i)&&(!(i%2===0)||!bit(s,i-1))).map(s=>[glob2[i][s],2**shared.indexOf(s)]));
const xySwap=s=>(s&1)|((s&2)<<1)|((s&4)>>1),ordS=[0,1,2,4,6,3,5,7],lo0=[1,0,0,-1,0,-1,0,-1],hi0=[1,0,0,0,0,0,0,1];
const idxS=rng(32,t=>(t&3)|((t&~3)<<1)),flip5=pkeys.map(s=>(s&15)|((s&16)<<1)|((s&32)>>1));
const mateMask=rng(6).filter(i=>i!==2).map(i=>pair5.indexOf(4|1<<i)+7);
function init7(W){
 const lookup=new Map(W.all.map(r=>[r.key,r.id]));
 for(let r of W.all){
   const D=r.d.slice();D[0]=-1;for(let p of pair5)D[p]*=-1;
   for(let b=1;b<64;b*=2)for(let j=0;j<64;j++)if(b&j)D[j]+=D[j^b];
   r.U=new Int8Array(32);r.V=new Int8Array(32);
   for(let t=0;t<32;t++){r.U[t]=D[idxS[t]];r.V[t]=D[idxS[t]|4];}
   r.flip=lookup.get(textkey(r.d,flip5));if(r.flip===undefined)throw Error('missing flip');
   r.cross=Array(7).fill(0);
   for(let i=3;i<7;i++)for(let [u,v] of keyAt[i]){
      if(r.d[u]!==0&&r.d[u]!==1)throw Error('cross near signed');
      r.cross[i]+=v*r.d[u];
   }
   let fixed=-8;for(let i=0;i<6;i++)fixed+=4*r.d[1<<i];
   for(let p of pair5)fixed-=r.d[p]*len[p&52];
   r.mc=new Set();r.minLeak=Infinity;
   for(let x of r.hist){
      let leak=fixed+x.reduce((s,h)=>s+4*(h&1)-len[(h>>1)&52],0);r.minLeak=Math.min(r.minLeak,leak);x.leak=leak;
      let code=0;for(let a of x.map(h=>mateMask.reduce((s,k,i)=>s|(bit(h,k)<<(i+1)),bit(h,3))).sort((a,b)=>a-b))code=64*code+a;
      r.mc.add(code);
   }
 }
}
function common7(a,b){for(let t of a)if(b.has(t))return true;return false;}
function bounds7(x,y,lo,hi){
 for(let t=0;t<32;t++){
   const a=x.U[t],b=y.U[t],c=x.V[t]+b;
   let l=-1-Math.min(0,a,b,c),h=1-Math.max(0,a,b,c);
   const m=t<8?lo0[t]:len[t]===1?0:-1,M=t<8?hi0[t]:len[t]<=2?0:1;
   if(l>h||l>M||h<m)return false;
   lo[t]=l;hi[t]=h;
 }
 return true;
}
function join7(cb){
 let W=mkWing(1);init7(W);
 let M=new Map(),N=W.all.length,A=[0,0,0],B=[0,0,0],joint=0,cano=0,bound=0,hit=0;
 const canonical=(x,y)=>Math.min(x,y)*N+Math.max(x,y);
 let lo=new Int8Array(32),hi=new Int8Array(32);
 for(let G of W.groups.values())for(let x of G)for(let y of G){
   let n=x.id*N+y.id;
   if(x.id>y.id||n>canonical(x.flip,y.flip))continue;
   A[0]++;
   if(!common7(x.mc,y.mc))continue;A[1]++;
   if(!bounds7(x,y,lo,hi))continue;A[2]++;
   let key=x.cross[3]+y.cross[4],L=M.get(key);
   if(!L){L=[];M.set(key,L);}
   L.push({x,y,n,lo:lo.slice(),hi:hi.slice()});
 }
 let L0=new Int8Array(8),H0=new Int8Array(8);
 for(let G of W.groups.values())for(let u of G)for(let v of G){
   let key=u.cross[5]+v.cross[6],L=M.get(key);
   if(!L)continue;B[0]++;
   if(!common7(u.mc,v.mc))continue;B[1]++;
   if(!bounds7(u,v,lo,hi))continue;B[2]++;
   let min=Math.min(canonical(u.id,v.id),canonical(u.flip,v.flip));joint+=L.length;
   next:for(let h of L){
      if(h.n>min)continue;cano++;
      for(let i of ordS){
        let j=xySwap(i),p=u.U[j],q=v.U[j],r=u.V[j]+q;
        let l=Math.max(lo0[i],h.lo[i],h.lo[i+8]-p,h.lo[i+16]-q,h.lo[i+24]-r);
        let k=Math.min(hi0[i],h.hi[i],h.hi[i+8]-p,h.hi[i+16]-q,h.hi[i+24]-r);
        if(l>k)continue next;
        L0[i]=l;H0[i]=k;
      }
      bound++;
      for(let a=1+L0[3];a<=1+H0[3];a++)for(let b=1+L0[5];b<=1+H0[5];b++)for(let c=L0[7];c<=H0[7];c++){
        let t=a+b-1-c;
        if(t<0||t>2)continue;
        hit++;if(cb)cb([null,null,null,h.x,h.y,u,v],a,b,t);
      }
   }
 }
 return {wing:W.receipt,profiles:N,A,groups:M.size,B,joint,cano,bound,hit};
}

const pNext=Epair.map(p=>Etri.filter(t=>sub(t,p))),tNext=Etri.map(t=>Equad.filter(q=>sub(q,t)));
const pNum=base.map(s=>Epair.indexOf(s)),tNum=base.map(s=>Etri.indexOf(s)),qNum=base.map(s=>Equad.indexOf(s));
const pTri=pNext.map(L=>L.map(t=>tNum[t]));
const anchors=[3,4,5,6],w3=Etri.filter(s=>(s&7)===0);
const subpicked=allmask.filter(s=>s&120).map(s=>{
 const i=anchors.find(i=>bit(s,i));return [s,i,glob2[i][s]];
});
function cyclic(d){
 let F=new Int8Array(d);F[0]=1;for(let i=0;i<7;i++)F[1<<i]=-1;
 for(let t of Etri)F[t]*=-1;
 for(let b=1;b<128;b*=2)for(let j=0;j<128;j++)if(b&j)F[j]+=F[j^b];
 return F;
}
function core7(cb){
 let margins=0,budget=0;
 let d=new Int8Array(128),C=new Uint8Array(35),W=new Uint8Array(21),K=new Int8Array(21);
 let stats=join7((four,a,b,t)=>{
   d[3]=a;d[5]=b;d[6]=1;d[7]=t;
   for(let [s,i,m] of subpicked)d[s]=four[i].d[m];
   for(let j=0;j<35;j++){
      let count=d[Etri[j]]*2;
      for(let u of tNext[j])count-=d[u];
      if(count<0||count>6)return;
      C[j]=count;
   }
   let out=C[0];
   for(let j=0;j<21;j++){
      let p=Epair[j],k=d[p]*4,max=0,sum=0;
      for(let r of pTri[j]){k-=d[Etri[r]];sum+=C[r];if(C[r]>max)max=C[r];}
      if(sum&1)throw Error("parity defect");max=Math.max(max,sum>>1);
      let mask=0;
      for(let v of p===6?[-1,2]:[0,1]){
         const w=k+v;if(w<max||w>6)continue;
         mask|=1<<w;
      }
      if(!mask)return;
      W[j]=mask;K[j]=k;
      if(p<8)out+=(31-Math.clz32(mask&-mask))-(sum>>1);
   }
   margins++;
   let free=2*(38-out+d[120]-2*w3.reduce((s,u)=>s+d[u],0));
   let base=anchors.reduce((s,i)=>s+four[i].minLeak,0);
   if(base>free)return;
   budget++;
   if(cb){
      let F=cyclic(d);if(F.some(v=>Math.abs(v)>1))throw Error('p range');
      cb({four,D:d,C,W,K,F,base,free});
   }
 });
 return {...stats,margins,budget};
}

const commonBits=nodes.map(i=>nodes.map(j=>i===j?null:[
    1+ord[i].indexOf(j),...nodes.filter(k=>k!==i&&k!==j).map(k=>7+pair5.indexOf(glob2[i][(1<<j)|(1<<k)]))
]));
function project(c,i,j){
 let y=0;for(let b of commonBits[i][j])y=y*2+bit(c,b);return y;
}
function stamp(i,H){
 let sig=nodes.map(j=>{
   if(i===j)return 0;
   let y=0;for(let x of H.map(c=>project(c,i,j)).sort((a,b)=>a-b))y=y*64+x;return y;
 });
 return {H,sig};
}
function staged(i,r){
 if(!r.sa)r.sa=new Map();
 if(!r.sa.has(i))r.sa.set(i,r.hist.map(h=>stamp(i,h)));
 return r.sa.get(i);
}
function support(G,rows=null){
 let old=-1;
 while(true){
   let n=G.reduce((s,g)=>s+(g?g.length:0),0)+(rows?rows.length:0);
   if(n===old)return {G,rows};old=n;
   for(let i=0;i<7;i++)if(G[i]){
      if(!G[i].length)return null;
      if(rows){
         let have=new Set(rows.map(r=>r.codes[i]));
         G[i]=G[i].filter(h=>h.H.every(c=>have.has(c)));if(!G[i].length)return null;
         let wanted=new Set(G[i].flatMap(h=>h.H));rows=rows.filter(r=>wanted.has(r.codes[i]));
         if(!rows.length)return null;
      }
      for(let j=0;j<7;j++)if(j!==i&&G[j]){
         let S=new Set(G[i].map(h=>h.sig[j]));G[j]=G[j].filter(h=>S.has(h.sig[i]));
         if(!G[j].length)return null;
      }
   }
 }
}
function wingTrim(h){
 let G=h.four.map((r,i)=>r?staged(i,r).filter(z=>z.H.leak<=h.free-h.base+r.minLeak):null);
 return support(G);
}

const starW=nodes.map(i=>ord[i].map(j=>pNum[(1<<i)|(1<<j)])),starS=nodes.map(i=>pair5.map(p=>tNum[local2[i][p]]));
function codeSet(){
  let S=new Set([0]);
  for(let h of [4,5]){
    let path=[];
    function go(k,mask){
      if(k===h){
         let code=1|(mask<<1);
         for(let i=0;i<h;i++){
           let p=path[i]|path[(i+1)%h];
           if(len[p]===2)code|=1<<(7+pair5.indexOf(p));
         }
         S.add(code);return;
      }
      path[k]=0;go(k+1,mask);
      for(let a=63^mask;a;a&=a-1){path[k]=a&-a;go(k+1,mask|path[k]);}
    }
    go(0,0);
  }
  return S;
}
const valid=codeSet(),centre=[0,1,2];
const low=rng(128,t=>{
  const a=t&7,w=t>>3&7,s=t>>6,code=centre.map(i=>bit(a,i)|(s<<7)|(bit(w,starW[i][0])<<1)|(bit(w,starW[i][1])<<2));
  const delta=rng(8,r=>-1+len[r&a]-(r===7?len[w]:len[r]===2?bit(w,pNum[r]):0)+(r===7?s:0));
  return {a,w,s,code,delta};
});
const toU=nodes.map(i=>centre.map(j=>rng(64,p=>{
 if(i<3)return 0;
 const B=commonBits[j][i];let v=0;for(let k=0;k<6;k++)v|=bit(p,5-k)<<B[k];return v;
})));
const cmask=7|128,loMap=new Map();
for(let code of valid){let u=code&~cmask,z=(code&7)|((code>>4)&8);loMap.set(u,(loMap.get(u)||0)|1<<z);}
const loIndex=low.map(r=>r.code.map(code=>(code&7)|((code>>4)&8)));
const pCache=nodes.map(()=>new Map());
function profile(i,c){
 let m=pCache[i],x=m.get(c);if(x)return x;
 if(!valid.has(c))throw Error('invalid wing column');
 let P=nodes.map(j=>j===i?0:project(c,i,j)),U=centre.map(j=>toU[i][j][P[j]]);
 let d=new Int8Array(128);d[1<<i]=c&1;
 for(let j=0;j<6;j++){
   let e=Epair[starW[i][j]];
   if(!(e&120&((1<<i)-1)))d[e]=-bit(c,1+j);
 }
 for(let j=0;j<15;j++){
   let t=Etri[starS[i][j]];
   if(!(t&120&((1<<i)-1)))d[t]=bit(c,7+j);
 }
 for(let b=1;b<128;b*=2)for(let j=0;j<128;j++)if(b&j)d[j]+=d[j^b];
 x={c,P,U,d};m.set(c,x);return x;
}
function colLimits(h){
 let need=nodes.map(()=>0),ban=nodes.map(()=>0);
 for(let i of nodes){
   for(let j=0;j<6;j++){
     let v=h.W[starW[i][j]];
     if(v===1)ban[i]|=1<<j+1;
     if(v===64)need[i]|=1<<j+1;
   }
   for(let j=0;j<15;j++){
     let v=h.C[starS[i][j]];
     if(v===0)ban[i]|=1<<j+7;
     if(v===6)need[i]|=1<<j+7;
   }
 }
 return {need,ban};
}
function allowable(h,G,stats){
 const {need,ban}=colLimits(h),A=anchors.slice(),list=G.map((g,i)=>g?[...new Set(g.flatMap(r=>r.H))].filter(x=>!(x&ban[i])&&(x&need[i])===need[i]).map(c=>profile(i,c)):null);
 A.sort((i,j)=>list[i].length-list[j].length);
 let B=low.filter(l=>centre.every(i=>!(l.code[i]&ban[i])&&(l.code[i]&need[i])===(need[i]&cmask)));
 const out=[],sel=Array(7),L=new Int8Array(8),H=new Int8Array(8);
 function finish(){
   stats[0]++;
   let a=sel[3],b=sel[4],c=sel[5],d=sel[6];
   let x=a.U[0]|b.U[0]|c.U[0]|d.U[0],y=a.U[1]|b.U[1]|c.U[1]|d.U[1],z=a.U[2]|b.U[2]|c.U[2]|d.U[2];
   let ax=loMap.get(x),ay=loMap.get(y),az=loMap.get(z);
   if(!ax||!ay||!az)return;
   stats[1]++;
   for(let s=0;s<8;s++){
      let l=-2,w=2;
      for(let p=s;p<128;p+=8){
         let v=h.F[p]+a.d[p]+b.d[p]+c.d[p]+d.d[p];
         if(-1-v>l)l=-1-v;if(1-v<w)w=1-v;if(l>w)return;
      }
      L[s]=l;H[s]=w;
   }
   stats[2]++;
   next:for(let r of B){
      let [u,v,w]=r.code;
      if(!(ax>>(u&7|(u>>4&8))&1)||!(ay>>(v&7|(v>>4&8))&1)||!(az>>(w&7|(w>>4&8))&1))continue;
      for(let s=0;s<8;s++)if(r.delta[s]<L[s]||r.delta[s]>H[s])continue next;
      stats[3]++;
      out.push({codes:[x|u,y|v,z|w,a.c,b.c,c.c,d.c]});
   }
 }
 function dfs(k){
    if(k===4){finish();return;}
    let i=A[k];
    next:for(let x of list[i]){
      for(let j=0;j<k;j++)if(sel[A[j]].P[i]!==x.P[A[j]])continue next;
      sel[i]=x;dfs(k+1);
    }
 }
 dfs(0);return out;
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

const core4=pair5,hits4=rng(6,i=>core4.reduce((n,p,j)=>n|(bit(p,i)<<j),0));
const edge3=t8.map(t=>e8.reduce((n,e,j)=>n|(sub(t,e)<<j),0));
const edgeto3=e8.map(e=>t8.reduce((n,t,j)=>{if(sub(t,e))n.push(j);return n;},[]));
const localCache=new Map();
function local(codes,N1){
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
  let open=-1,num=0,def=0,fresh=0,k=-1;
  for(let i=0;i<15;i++)if(cnt[i]===1){num++;open=i;}
  if(num>3*(N1-q1.length))return;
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
 function go(j){
  if(j===6){fill();return;}
  for(let g of G[j]){
    if(g.some(t=>cnt[t]>=2))continue;
    let mask=0;for(let t of g){cnt[t]++;mask|=1<<t;}
    q2.push(mask);go(j+1);q2.pop();
    for(let t of g)cnt[t]--;
  }
 }
 if(N1>=0)go(0);
 if(localCache.size>50000)localCache.clear();localCache.set(key,opts);return opts;
}

function mult(h,i,allow){
 const marked=starW[i].reduce((n,j)=>n+h.D[Epair[j]],0);
 const need=starS[i].map(j=>h.C[j]),W=starW[i].map(j=>h.W[j]);
 const signed=Equad.reduce((n,b)=>n+(bit(b,i)?h.D[b]:0),0);
 const Ksum=starW[i].reduce((n,j)=>n+h.K[j],0),used=Array(6).fill(0);
 let H=[],iter=0,trials=0,N=need.reduce((n,d)=>n+d,0),cols=[...allow];
 cols.sort((a,b)=>len[b>>7]-len[a>>7]||b-a);
 let U=cols.length,rem=rng(U+1,()=>0);for(let i=U-1;i>=0;i--)rem[i]=rem[i+1]|cols[i];
 let C=[];
 function dfs(left,start,countA,sumW,needSum){
   iter++;
   if(!left){
      if(needSum||marked+countA<6||W.some((q,j)=>!bit(q,used[j])))return;
      let n1=2*(marked+countA)-4-signed-sumW;
      if(n1<0)return;
      const bneed=2*(marked+countA)-12+Ksum-sumW;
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
      if(local(L,n1).length)H.push(L);
      return;
   }
   if(countA+left+marked<6)return;
   if(start>=U||len[cols[start]>>7]*left<needSum)return;
   for(let j=0;j<15;j++)if(need[j]>left||need[j]&&!bit(rem[start],j+7))return;
   for(let j=0;j<6;j++){
     let M=bit(rem[start],j+1)?(2<<left)-1:1;
     if(!((W[j]>>used[j])&M))return;
   }
   next:for(let k=start;k<U;k++){
     let c=cols[k];
     if(len[c>>7]*left<needSum)break;
     for(let j=0;j<15;j++)if(bit(c,j+7)>need[j])continue next;
     for(let j=0;j<6;j++)if(!(W[j]>>(used[j]+bit(c,j+1))))continue next;
     for(let j=0;j<15;j++)need[j]-=bit(c,j+7);
     for(let j=0;j<6;j++)used[j]+=bit(c,j+1);
     C.push(c);dfs(left-1,k,countA+(c&1),sumW+len[(c>>1)&63],needSum-len[c>>7]);C.pop();
     for(let j=0;j<15;j++)need[j]+=bit(c,j+7);
     for(let j=0;j<6;j++)used[j]-=bit(c,j+1);
   }
 }
 dfs(6,0,0,0,N);
 return {iter,trials,H};
}
function trialC(cb=null){
 let log={trim:0,pre:0,post:0,types:0,peak:0,stats:[0,0,0,0],mcalls:0,mvis:0,mmax:0,trials:0,mrows:0,rowMax:0,survive:[0,0,0],colTotal:0,colPeak:0};
 let stats=core7(h=>{
    let t=wingTrim(h);if(!t)return;
    log.trim++;
    let U=allowable(h,t.G,log.stats);if(!U.length)return;
    log.pre++;
    t=support(t.G,U);if(!t)return;
    log.post++;log.types+=t.rows.length;log.peak=Math.max(log.peak,t.rows.length);
    for(let i of centre){
       let z=mult(h,i,new Set(t.rows.map(r=>r.codes[i])));
       log.mcalls++;log.mvis+=z.iter;log.mmax=Math.max(log.mmax,z.iter);log.trials+=z.trials;
       log.mrows+=z.H.length;log.rowMax=Math.max(log.rowMax,z.H.length);
       if(!z.H.length)return;
       t.G[i]=z.H.map(x=>stamp(i,x));t=support(t.G,t.rows);if(!t)return;
       log.survive[i]++;
    }
    log.colTotal+=t.rows.length;log.colPeak=Math.max(log.colPeak,t.rows.length);
    if(cb)cb(h,t);
 });
 return {...stats,...log};
}

const dense=new Map([...valid].map((x,i)=>[x,i]));
function covers(t,callback=()=>{},limit=Infinity){
 const {rows:R,G:L}=t;
 const N=R.length;
 let codes=R.map(r=>r.codes.map(c=>dense.get(c))),M=7;
 const base=L.map(m=>(1n<<BigInt(m.length))-1n);
 const idx=L.map((m,i)=>new Map([...new Set(m.flatMap(a=>a.H))].map(x=>[dense.get(x),rng(7,t=>m.reduce((b,a,j)=>b|(BigInt(+(a.H.reduce((s,c)=>s+(c===x),0)>=t))<<BigInt(j)),0n))])));
 const counts=L.map(_=>new Uint8Array(valid.size));
 let score=R.map(h=>L.reduce((n,m,i)=>n+m.filter(a=>a.H.includes(h.codes[i])).length/m.length,0));
 let order=rng(N).sort((i,j)=>score[i]-score[j]);
 const ends=L.map(_=>new Int32Array(valid.size));
 for(let i=0;i<M;i++)for(let k=0;k<N;k++)ends[i][codes[order[k]][i]]=k;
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

function levels(h,z){
 let A=Epair.reduce((n,p)=>n+h.D[p],0),sumW=0,N3=0;
 const N4=Equad.reduce((n,q)=>n+(h.D[q]>0),0);
 const N1i=nodes.map(i=>{
   let L=starW[i].reduce((n,j)=>n+h.D[Epair[j]],0),W=0;
   for(let r of z){
     let c=r.codes[i];
     L+=c&1;A+=c&1;W+=len[(c>>1)&63];N3+=len[c>>7];
   }
   sumW+=W;
   const signed=Equad.reduce((n,q)=>n+(bit(q,i)?h.D[q]:0),0);
   return 2*L-4-signed-W;
 });
 N3/=3;sumW/=2;
 let N2=sumW-3*N3/2,N1=N1i.reduce((n,t)=>n+t,0);
 if(N1i.some(n=>n<0)||!Number.isInteger(N2)||!Number.isInteger(N3)||N2<0)throw Error('counts');
 let opts=[1,2].map(c=>({c,Q:38+c-N4-N3-N2-N1,E:49+c-A})).filter(x=>x.Q>=0&&x.Q<=15&&x.E>=0&&x.E<=15);
 return {N1i,opts};
}
const parity=new Map(),fx=q8.map(q=>t8.reduce((s,t,i)=>s|(sub(q,t)<<i),0));
for(let m=0;m<32768;m++){
 let y=0;for(let d=m;d;d&=d-1)y^=fx[31-Math.clz32(d&-d)];
 let k=y*16+len[m];if(!parity.has(k))parity.set(k,[]);parity.get(k).push(m);
}
function leaf(h,z,J,opt,m,log){
 log.parity++;
 const Q=[],c=opt.c,y=new Int8Array(8192);
 const add=(mask,w=1)=>{if(y[mask]||len[mask]!==4)throw Error('mask');y[mask]=w;Q.push(mask);};
 for(let q of Equad)if(h.D[q])add(q,h.D[q]);
 for(let j=0;j<6;j++)for(let u=0;u<35;u++){
    let t=Etri[u],i=31-Math.clz32(t&-t);
    if(bit(z[j].codes[i],7+starS[i].indexOf(u)))add(t|(128<<j));
 }
 for(let i of nodes){
    for(let t of J[i].q1)add((1<<i)|(t8[t]<<7));
    for(let k=0;k<6;k++)if(ord[i][k]>i){
       let t=(1<<i)|(1<<ord[i][k]);
       for(let b=J[i].q2[k];b;b&=b-1)add(t|(e8[31-Math.clz32(b&-b)]<<7));
    }
 }
 for(let b=m;b;b&=b-1)add(q8[31-Math.clz32(b&-b)]<<7);
 if(Q.length!==40+c)throw Error('quartet count');
 let d=new Int16Array(8192),bvec=[];
 for(let q of Q)for(let e=q;e;e=(e-1)&q)d[e]+=y[q];
 let active=0;
 for(let i=0;i<13;i++)for(let j=0;j<i;j++){
   const p=(1<<i)|(1<<j),n=d[p];
   if(!(p===6?[3,6]:[0,1,4,5]).includes(n))return;
   const a=+(n>=3),b=n-4*a;active+=a;
   if(b)bvec.push([p,b]);
 }
 if(active!==49+c)return;
 log.pairs++;
 for(let u=0;u<8192;u++){
   let s=c;
   for(let [e,b] of bvec)s-=b*(1-2*(len[e&u]&1));
   for(let q of Q)s+=y[q]*(1-2*(len[q&u]&1));
   if(s!==-16&&s!==0&&s!==16){log.violations[s]=(log.violations[s]||0)+1;return;}
 }
 throw Error('remaining derivative');
}
function verify(){
 let end={coverSteps:0,rowSets:0,counts:0,arc:0,joined:0,parity:0,pairs:0,violations:{}};
 let root=trialC((h,t)=>{
   let r=covers(t,z=>{
      let {N1i,opts}=levels(h,z);if(!opts.length)return;
      end.counts++;
      let A=liftall(h,z,N1i);if(A.some(t=>!t.length))return;
      end.arc++;
      eachassignment(A,J=>{
        end.joined++;
        let y=0;
        for(let i=0;i<7;i++)for(let t of J[i].q1)y^=1<<t;
        for(let opt of opts)for(let m of parity.get(y*16+opt.Q)||[])leaf(h,z,J,opt,m,end);
      });
   });
   end.coverSteps+=r.iter;end.rowSets+=r.total;
 });
 return {root,end};
}
if(typeof module!=='undefined'&&module.exports)module.exports=verify;
verify;
