'use strict';
// PPP all-unit 11 endgame. Only small integer arithmetic. See companion proof.
const atoms=()=>{
let A=[];for(let u=0;u<=4;u++)for(let r=4-u;r>=0;r--)for(let s=r;s>=0;s--)for(let t=s;t>=0;t--){
let x=5-u-r-s,y=5-u-r-t,z=5-u-s-t,o=14-(x+y+z+r+s+t+u);
if(Math.min(x,y,z,o)<0)continue;
let pp=[r,s,t].reduce((a,b)=>a+(b+u>=3?b:0),0);
A.push([o,u,r,s,t,x,y,z,pp])}
return A};
function sm(r,raw=false){
 let q=[[1,1,1,1,1]];
 let I=0;
 for(let j=1;j<r;j++){
   let Q=[],seen=new Set();
   for(let L of q){
     for(let h=1;h<1<<j;h*=2)for(let i=0;i<L.length;i++)if((L[i]&h)&&(!i||L[i]!=L[i-1]))for(let k=0;k<=L.length;k++)if(!(L[k]&h)&&(!k||L[k]!=L[k-1])){
     let A=L.map((a,m)=>a|((m===k||m!==i&&a&h)?1<<j:0));if(k===L.length)A.push(1<<j);
     let D=0;for(let y of A)if(!(y&1<<j))D|=y;
     if(D!==((1<<j)-1))continue;
     A.sort((a,b)=>a-b);let key=A.join(',');
     if(seen.has(key))continue;seen.add(key);Q.push(A)
   }}
   I+=Q.length;q=Q;
 }
 if(raw)return q;
 let out=new Map();
 for(let L of q){
 let N=Array(r).fill(0),su=0;
 for(let i=0;i<r;i++)for(let j=0;j<i;j++)if(L.filter(w=>(w&1<<i)&&(w&1<<j)).length===4){N[i]|=1<<j;N[j]|=1<<i;su++;}
 let R=L.map(w=>{let h=w,t=0,d=0;while(h){t++;let u=h&-h;while(u){let y=u&-u;h-=y;u=((u-y)|N[31-Math.clz32(y)])&h;d++;}}return 10*d+t}).sort((a,b)=>a-b);
 let key=R.join(',');if(!out.has(key))out.set(key,{R,L,su});
 }
 return {I,u:q.length,n:out.size,W:[...out.values()]}
}
function kbound(V,r,need) {
 let A=Array.from({length:r},(_,i)=>V.reduce((s,v,j)=>s|((v&1<<i)?1<<j:0),0));
 let M=new Map();
 for(let a of A)for(let y=a;y;y&=y-1){let b=a^(y&-y);M.set(b,(M.get(b)||0)+1)}
 let C=[...M].filter(([b,n])=>n>=2);
 let K=C.reduce((s,[b,n])=>s+(n>>1),0);
 let D=A.reduce((s,a)=>s+Math.min(2,C.filter(([b,n])=>!(b&~a)).length),0);
 return {A,C,K,D,ok:K>=need&&D>=need*2}
}
function projection(V,r,go,U=null) {
 let {A,C,K,D}=kbound(V,r,r-1);
 if(K<r-1||D<2*(r-1))return;
 function bits(x){let q=[];for(;x;x&=x-1)q.push(x&-x);return q}
 let ts=[...new Set(C.flatMap(([Q])=>bits(Q).map(x=>Q^x)))];
 let M=ts.length;
 let choices=C.map(([Q,h])=>bits(Q).map(x=>ts.indexOf(Q^x)));
 let singles=[];
for(let a of A)for(let x=a;x;x&=x-1){let Q=a^(x&-x);if(!C.some(([Y])=>Y===Q)){let L=ts.map((t,i)=>t&~Q?-1:i).filter(i=>i>=0);if(L.length>=3)singles.push(L)}}
let state=new Int8Array(M),mode=new Int8Array(C.length),B=[],T=[],cost=[],max=V.map(()=>0);
 let exact=0;
 function check(n){
  if(U)U[1]++;
  for(let L of singles){let z=0;for(let x of L)if(state[x]===1)z++;if(z>=3)return}
  for(let i=0;i<A.length;i++){
    let h=0;
    for(let j=0;j<M;j++)if(state[j]===1&&!(ts[j]&~A[i]))h++;
    if(h>7)return;
  }
  for(let i=0;i<C.length;i++)if(!mode[i]&&choices[i].filter(j=>state[j]===1).length>2)return;
  if(U)U[2]++;
  let taken=new Int8Array(M),hits=V.map(()=>0);
  max.fill(0);
  let opt=false,bad=false;
  function rec(d){
   if(bad)return;
   let z=0,avail=0;
   while(z<B.length){
     avail=0;
     for(let i of B[z])avail+=taken[i];
     if(avail<cost[z])break;
     z++;
   }
   if(z===B.length){
     if(d<r-1){bad=true;return}
     opt=true;
     for(let i=0;i<V.length;i++)if(hits[i]>max[i]){max[i]=hits[i];if(max[i]>4){bad=true;return}}
     return;
   }
   if(d===r-1)return;
   for(let i of B[z])if(!taken[i]){
     taken[i]=1;
     for(let x=ts[i];x;x&=x-1)hits[31-Math.clz32(x&-x)]++;
     rec(d+1);
     for(let x=ts[i];x;x&=x-1)hits[31-Math.clz32(x&-x)]--;
     taken[i]=0;if(bad)return;
   }
  }
  rec(0);
  if(!bad){if(U)U[3]++;go({A,V,max:max.slice(),opt,n,H:ts.filter((t,i)=>state[i]===1),Q:C.filter((t,i)=>mode[i])})}
 }
 function dfs(i,n,left){
  if(U)U[0]++;
  if(n+left<r-1)return;
  if(i===C.length)return check(n);
  let h=Math.min(2,C[i][1]>>1),L=choices[i];
  mode[i]=0;dfs(i+1,n,left-h);
  mode[i]=1;
  outer:for(let miss=h===2?-1:0;miss<4;miss++) {
    let fresh=[];
    for(let j=0;j<4;j++){let v=j===miss?-1:1;if(state[L[j]]&&state[L[j]]!==v){for(let x of fresh)state[x]=0;continue outer}if(!state[L[j]]){state[L[j]]=v;fresh.push(L[j])}}
    B.push(L.filter((x,j)=>j!==miss));cost.push(miss<0?2:1);dfs(i+1,n+cost.at(-1),left-h);cost.pop();B.pop();for(let x of fresh)state[x]=0;
  }
 }
 dfs(0,0,C.reduce((s,[Q,n])=>s+Math.min(2,n>>1),0));
}
function rolesSmall() {
 let z={1:{"110,110,110,110,110":1}},U=[0,0,0,0];
 for(let r=2;r<=4;r++){
  let M=z[r]={};
  for(let V of sm(r,true))projection(V,r,D=>{
    if(!D.opt)return;
    let key=V.map((v,i)=>{let I=D.A.filter((x,j)=>v&1<<j),C=[I.pop()];for(let j=0;j<C.length;j++)for(let k=I.length-1;k>=0;k--){let x=C[j]&I[k],n=0;for(;x;x&=x-1)n++;if(n===4)C.push(...I.splice(k,1))}if(I.length)throw Error('small disconnected role');let d=0;for(;v;v&=v-1)d++;return 100*d+10+D.max[i]}).sort().join(',');
    M[key]=(M[key]||0)+1;
  },U)
 }
 return {z,U};
}
function tinyPPP(pa,q11) {
 const full=j=>[...Array(3).fill(101*j+10),...Array(j).fill(211)];
 const near=j=>Object.keys(q11[j]).map(k=>k.split(',').map(Number));
 const groups=[[-3,-3,-3,1,1],[-3,-3,-3,2],[-3,-3,-4,1],[-3,-3,3,2],[-3,-3,4,1],[-3,-4,3,1],[-3,-4,2,2],[-4,-4,2,1]];
 function pc(x){return x?1+pc(x&(x-1)):0}
 let count={},stats={},tot=0;
 for(let G of groups){
 let K=G.length, gap=G.filter(t=>t<0).length+11-K-9, hit=!gap;
 let S=stats[G]=[0,0,0,0];
 count[G]=0;
 let rs=[];
 function make(){
 if(rs.length<K){let n=G[rs.length];for(let R of n<0?[full(-n)]:near(n)){rs.push(R);make();rs.pop()}return}
 let M=rs.flat().reduce((s,w)=>s+Math.floor(w/100)-Math.floor(w/10)%10,0);
 if(M>34)return;
 let mult=[],ix=0,z=rs.map(A=>[0,...new Set(A)].map(w=>{let i=ix++;mult[i]=A.filter(x=>x===w).length;return {w,i}}));
 let options=[[],[],[],[],[]],R=[],ops=[];
 function col(d,t,h,m,e,core,cc){
 if(R.length<K){
 let i=R.length;
 for(let {w,i:k} of z[i]){
 let r=Math.floor(w/100),c=Math.floor(w/10)%10;
 R.push(w);if(w)ops.push(k);
 col(d+r,t+c,h+w%10,m|(w?1<<i:0),e||!!(w&&G[i]<0),core||!!(w&&G[i]<0&&r===-G[i]),cc+(r?1:0));
 if(w)ops.pop();R.pop()
 }
 return
 }
 if(!d||hit&&h>4)return;
 let o={d,t,h,m,e,core,cc,R:R.slice(),ops:ops.slice()};
 for(let [j,b] of [8,6,4,3,2].entries()){
 if(d<[4,3,2,2,1][j]||d+t<b||d>11||j===0&&(d===4&&t<4||d===5&&t<3))continue;
 if((j===2||j===3)&&e&&cc===1&&d<=3)continue;
 if(d+t-b>34-M)continue;
 options[j].push({...o,loss:d+t-b,low:j===0&&d===4||j===1&&d===3})
 }
 }
 col(0,0,0,0,false,false,0);
 for(let Y of pa) {
 let [ord,u,r,s,t,a,b,c,zp]=Y,budget=28+zp-M;
 if(budget<0)continue;
 let types=[];
 for(let [mask,n,ty] of [[7,u,4],[3,r,u+r>=3?3:2],[5,s,u+s>=3?3:2],[6,t,u+t>=3?3:2],[1,a,1],[2,b,1],[4,c,1],[0,ord,0]])if(n>0)types.push({mask,n,ty});
 types.sort((x,y)=>(x.mask===0)-(y.mask===0)||options[x.ty].filter(o=>o.loss<=budget).length-options[y.ty].filter(o=>o.loss<=budget).length);
 let cat=types.flatMap(t=>Array(t.n).fill(t));
 let J=[],X=Array(3).fill(0).map((_,i)=>cat.map((y,j)=>y.mask&1<<i?j:-1).filter(j=>j>=0));
 function go(i,min,b,l){
 S[0]++;
 if(i===14){
 if(b||mult.some(m=>m))throw Error("remaining");
 count[G]++;tot++;
 return;
 }
 let T=cat[i],O=options[T.ty];
 outer:for(let j=min;j<O.length;j++){
 let d=O[j];if(d.loss>b||l&&d.low)continue;
 for(let k of d.ops)if(!mult[k])continue outer;
 for(let k=0;k<K;k++){let r=0;for(let p of z[k])r+=mult[p.i];if(r===14-i&&!d.R[k])continue outer;}
 S[1]++;
 if(T.mask)for(let k=0;k<i;k++)if((pc(T.mask&cat[k].mask)===1)&&!(d.m&J[k].m))continue outer;
 S[2]++;
 J[i]=d;
 for(let x of X)if(x[4]===i) {
 for(let v of x)if(pc(cat[v].mask)===1){let R=J[v].m;for(let j=0;j<K;j++)if(Math.floor(J[v].R[j]/100)===1&&x.every(y=>v===y||(R&J[y].m)===(1<<j)))continue outer;}
 for(let j=0;j<K;j++){
 let a=G[j],L=x.map(k=>Math.floor(J[k].R[j]/100)),ct=n=>L.filter(y=>y===n).length;
 if(a===-3&&ct(3)+Math.min(2,ct(2))>=4)continue outer;
 }
 }
 S[3]++;for(let k of d.ops)mult[k]--;
 go(i+1,cat[i+1]===T?j:0,b-d.loss,l||d.low);
 for(let k of d.ops)mult[k]++;
 }
 }
 go(0,0,budget,false);
 }
 }
 make();
 }
 return {count,stats,tot}
}
function classD(r,b,g,cb=()=>{}) {
 let q=[[1,1,1,1,1]],stat=[]; 
 function pc(a){let d=0;for(;a;a&=a-1)d++;return d}
 let degree=Array.from({length:2048},(_,i)=>pc(i));
 function key(A,j) {
   let pre=Array.from({length:j},(_,i)=>i),dist=pre.map(()=>0),B=A.slice(1),H=pre.map(()=>0);
   for(let a of B)for(let y=a;y;y&=y-1)dist[31-Math.clz32(y&-y)]+=2**(4*degree[a]);
   for(let i=0;i<j;i++)for(let h=0;h<i;h++){let e=0;for(let a of A)if((a&1<<i)&&(a&1<<h))e++;
     if(e===4){H[i]|=1<<h;H[h]|=1<<i}
   }
   if(j===r){
     let h=0;
     for(let a of A)if(degree[a]===6){
       let w=a&-a,C=w;
       while(w){let m=H[31-Math.clz32(w&-w)]&a&~C;C|=m;w=w&(w-1)|m}
       if(C===a)h++;
     }
     if(h<b)return;
   }
   for(let i=0;i<j;i++)dist[i]+=degree[H[i]]*2**46;
   pre.sort((x,y)=>(x>=6)-(y>=6)||dist[x]-dist[y]);
   let rank=pre.map((_,i)=>pre.indexOf(i));
   let V=B.map(w=>{let u=0;for(;w;w&=w-1)u|=1<<rank[31-Math.clz32(w&-w)];return u});
   return V.sort((a,b)=>a-b).join(',');
 }
 for(let j=1;j<r;j++){
  let Q=[],seen=new Set(); let tries=0;
  for(let L of q){
   for(let h=1;h<1<<j;h*=2){
    let i0=j<6?1:(h<64?0:1);
    for(let i=i0;i<L.length;i++)if((L[i]&h)&&(i<2||L[i]!==L[i-1])&&(j<6||h>=64||i===0))for(let k=1;k<=L.length;k++)if(!(L[k]&h)&&(k===1||L[k]!==L[k-1])){
      
      let A=L.map((a,m)=>a|((m===k||m!==i&&a&h)?1<<j:0));
      if(k===L.length)A.push(1<<j);
      if(A.length<j+5-g||A.length>r+4-g) continue;
      let D=0,lc=0;for(let y of A){if(!(y&1<<j))D|=y;let d=degree[y];if(d<=6&&d>=j+1+6-r)lc++}
      if(D!==((1<<j)-1)||j+1+6>r&&lc<b)continue;
      tries++;let K=key(A,j+1);if(!K||seen.has(K))continue;seen.add(K);
      let f=A[0];A[0]=0;A.sort((a,b)=>a-b);A[0]=f;
      Q.push(A);
   }}
  }
  stat.push([tries,Q.length]);q=Q;
 }
 for(let A of q)cb(A)
 return {stat,n:q.length};
}
function cKey(V,r){
 let W=Array.from({length:r},(_,i)=>i);
 function pc(w){let a=0;for(;w;w&=w-1)a++;return a}
 let score=W.map(i=>V.filter(v=>v&1<<i).map(v=>pc(v)).sort().join(''));
 let P=score.slice().sort(),map=[],best=null;
 function run(i,U){
 if(i===r){
 let B=V.map(v=>{let g=0;for(let x=v;x;x&=x-1)g|=1<<map[31-Math.clz32(x&-x)];return g}).sort((a,b)=>a-b).join(',');
 if(best===null||B<best)best=B;return
 }
 for(let x=U;x;x&=x-1){
 let b=x&-x,j=31-Math.clz32(b);
 if(score[j]===P[i]){map[j]=i;run(i+1,U^b)}
 }
 }
 run(0,(1<<r)-1);return best;
}
function run8(){
 let ledger=[];
 for(let r=6;r<=7;r++)for(let g=0;g<=r-1;g++){
   let b=g+1,S=new Set(),stat=[0,0,0,0],above=0,n=0;
   let grow=classD(r,b,g,V=>{
     if(!kbound(V,r,r-1).ok)return;
     n++;let c=cKey(V,r);if(S.has(c))return;S.add(c);
     projection(V,r,D=>{
       if(D.opt)throw Error('e8 residual '+JSON.stringify(D));
       // Site projection admits cost > r-1 only for the full six-cycle with a concentrated ordinary core point (separately impossible).
       if(r!==6||D.V.filter(x=>x===63).length!==3)throw Error('e8 excess');
       above++;
     },stat)
   });
   ledger.push({r,g,raw:grow.n,cap:n,distinct:S.size,stat,above});
 }
 return ledger;
}
function profiles(y){
 let [o,u,r,s,t,a,b,c,z]=y;
 let W=[o,a+b+c,r+s+t-z,z,u], cap=o+z-9;
 if(cap<0)return [];
 let opts=W.map((_,j)=>{
  let A=[];
  for(let d=1;d<=11;d++)for(let n=1;n<=d;n++){
   if(!j&&(d<4||d===4&&n<4||d===5&&n<3))continue;
   if(j===1&&(d<3||d+n<6))continue;
   if(j===2&&(d<2||d+n<4)||j===3&&d<2)continue;
   let L=+(j===0&&d===4||j===1&&d===3),B=+(!j&&d===6&&n===1),g=d+n-[8,6,4,3,2][j]+B;
   if(g<0)throw Error('loss');
   if(g<=cap){if(n>=10)throw Error('encoding');A.push([d,n,L,B,g])}
  }
  return A;
 });
 let R=[],V=[];
 function go(j,i,start,l,b,loss,d,t){
  if(j===5){if(!d&&t<=18&&(z!==6||loss>=2))R.push([55-t,b,loss,V.slice()]);return}
  if(i===W[j]){go(j+1,0,0,l,b,loss,d,t);return}
  for(let k=start;k<opts[j].length;k++){
   let [a,x,L,B,g]=opts[j][k];
   if(a>d)break;
   if(l+L>1||loss+g>cap||t+x>18)continue;
   V.push(1000*j+10*a+x);go(j,i+1,k,l+L,b+B,loss+g,d-a,t+x);V.pop();
  }
 }
 go(0,0,0,0,0,0,55,0);
 return R;
}
function fit(U,V) {
let R=[];
for(let [Y,Z] of U)for(let [m,b,g,T] of Z){
 if(m<=36||Y[8]===6&&g<2)continue;
 let W=T,n=W.length,rem=W.slice();
 for(let s=1;s<=5;s++)for(let {R:A,L} of V[s-1].W){
    let ma=A.reduce((a,b)=>a+Math.floor(b/10)-b%10,0),G=m-36-ma+4*(s-1);
    if(G<0)continue;
    function go(j,k){
      if(j===A.length){
       let Z=rem.filter(x=>x%1000>0);
       if(Z.length>15-s||Z.length<6||Z.some(x=>Math.floor(x%1000/10)>11-s))return;
       R.push({Y,m,b,g,T,s,A,G,rem:rem.slice()});return;
      }
      let a=A[j];
      for(let i=k;i<n;i++){
        if(rem[i]!==W[i]||i>k&&rem[i-1]===rem[i])continue;
        if(W[i]%10<a%10)continue;
        let y=W[i]%1000-a,d=Math.floor(y/10),t=y%10;
        if(y<0||t>d||d&&!t) continue;
        rem[i]-=a;go(j+1,(A[j+1]===a?i+1:0));rem[i]+=a;
      }
    }
    go(0,0)
 }
}
return R
}
function packTest(W,A) {
 let Y=W.map(y=>y.toString(2).split('1').length-1).sort((a,b)=>b-a),cnt=0;
 let L=A.slice().sort((a,b)=> (b%10-a%10)|| (b%1000-a%1000)); 
 function visit(i){
   if(i===L.length){cnt++;return}
   let u=L[i],d=Math.floor(u%1000/10),t=u%10;
   
   function choose(k,left,n){
     if(!n){if(!left)visit(i+1);return}
     for(let p=k,x=0;p<Y.length;p++)if(Y[p]&&Y[p]<=left&&Y[p]!==x){x=Y[p];Y[p]=0;choose(p+1,left-x,n-1);Y[p]=x;if(cnt)return}
   }
   choose(0,d,t)
 }
 visit(0);return cnt;
}
function run9(pa){
 let U=pa.map(Y=>[Y,profiles(Y)]),V=[1,2,3,4,5].map(s=>sm(s)),W=fit(U,V),ledger=[];
 for(let r=6;r<=10;r++)for(let g=0;g<=3;g++){
   let s=11-r;if(s<3&&g===0)continue;
   let b=Math.max(5,4+g),Q=W.filter(y=>y.s===s&&y.G===g),cap=0,packs=0,full=0,privateCut=0;
   let grow=classD(r,b,g,A=>{
      let T=kbound(A,r,r-(s<3?1:2));
      if(!T.ok)return;
      cap++;
      for(let x of Q){
        if(!packTest(A,x.rem))continue;
        packs++;
        let p=x.rem.filter(y=>y===2000||y===3000).length;
        if(Math.min(T.K,T.D/2)<r-1){
          if(s!==3||x.A.join(',')!=='21,21,21,31,31,31'||p){full++;continue}
        }
        let h=x.T.filter((a,i)=>a===x.rem[i]&&(a>=2000&&a<4000)).length;
        if(p&&h&&p+h>x.Y[2]){privateCut++;continue}
        throw Error('e9 residual '+JSON.stringify([A,x,T]));
      }
   });
   ledger.push({r,g,b,raw:grow.n,cap,options:Q.length,packs,full,privateCut});
 }
 return {profiles:U.reduce((s,[y,L])=>s+L.length,0),small:V.map(({u,n})=>[u,n]),options:W.length,ledger};
}
function verify(stage=0) {
 const pa=atoms();
 if(pa.some(y=>y[0]+Math.min(4,y[8])>11||y[8]>4&&y.join(',')!=='7,1,2,2,2,0,0,0,6'))throw Error('atom bound');
 let R={atoms:pa.length};
 if(!stage||stage===67){
  let q=rolesSmall(),T=tinyPPP(pa,q.z);if(T.tot)throw Error('tiny');
  R.small=q;R.e67=T;
 }
 if(!stage||stage===8)R.e8=run8();
 if(!stage||stage===9)R.e9=run9(pa);
 return R;
}
if(typeof module!=="undefined")module.exports=verify;
verify