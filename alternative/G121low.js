function fastBound(R){
 const edge=E.map(e=>[e&-e,e^(e&-e),e]);
 const H=new Set(R),N=new Int16Array(8192),p=new Int8Array(8192),pop=new Int8Array(8192);
 for(let i=1;i<8192;i++)pop[i]=1+pop[i&(i-1)];
 for(let t of R)for(let b=t;b;b&=b-1){let x=b&-b;N[t^x]|=x;p[t^x]++;}
 const missing=[];
 for(let t of T)if(!H.has(t)){
   let [a,b,c]=bits(t),i=a|b,j=a|c,k=b|c;
   let M=(N[i]&N[j])|(N[i]&N[k])|(N[j]&N[k]);
   missing.push([a,b,c,2*(p[i]+p[j]+p[k])-33,pop[M]]);
 }
 const rows=new Int16Array(100),d=new Int16Array(8192);
 return J=>{
   rows.fill(0);
   let S=0;
   for(let i=0;i<13;i++){
      let x=1<<i;d[x]=pop[J[x]];
      if(d[x]>6)return false;
      S+=(6-d[x])**2;
   }
   for(let [a,b,e] of edge){
      let used=+(!!(J[a]&b)),m=p[e]+used;
      if(m>6)return false;
      S+=(6-m)**2;
      if(!used){
        let price=pop[(J[a]&J[b])|((J[a]|J[b])&N[e])];
        if(price)rows[2*(p[e]+d[a]+d[b])+3*price]++;
      }
   }
   for(let [a,b,c,k,l] of missing){
      let extra=+(!!(J[a]&b))+(!!(J[a]&c))+(!!(J[b]&c)),price=l+(extra===2);
      if(price)rows[33+k+2*extra+3*price]++;
   }
   let need=9;
   for(let i=0;i<100&&need;i++)if(rows[i]){
      let u=Math.min(rows[i],need);S+=u*(i-33);need-=u;
   }
   return !need&&S<=392;
 }
}
// Append after z1-d5.js (its final coextend print may be suppressed).
function kSmall(K,begin=0,end=999){
function degree(R,n){
 let d=new Int16Array(n);
 for(let x of R)while(x){++d[31-Math.clz32(x&-x)];x&=x-1;}
 return d;
}
function goodmin(H,Y,n,k){
 let d=H.slice();
 for(let j=0;j<Y.length;j++){
   let m=Y[j];
   ++d[31-Math.clz32(m&-m)];
   ++d[31-Math.clz32(m&(m-1))];
 }
 for(let i=0;i<n;i++)if(d[i]<k)return false;
 return true;
}
function build122(B,cb){
 let stat={},index=0;
 for(let R of B){
  let n=121-R.length;if(n!==K)continue;if(index++<begin||index>end)continue;
  let D=degree(R,13),H=new Set(R),T=stat[n]||={roots:0,calls:0,links:0,min:0};++T.roots;
  
  const quick=fastBound(R),twins=[];
  for(let i=0;i<13;i++)for(let j=0;j<i;j++){
    let A=1<<i,B=1<<j;
    if(D[i]===D[j]&&R.every(t=>!((t&A)&&!(t&B))||H.has(t^A^B)))twins.push([A,B]);
  }
  const J=new Int16Array(8192);
  let u=extend12(H,n,Y=>{
   for(let i=0;i<13;i++)J[1<<i]=0;
   for(let e of Y){let x=e&-e,y=e^x;J[x]|=y;J[y]|=x;}
   for(let [a,b] of twins)if((J[a]&~b)<(J[b]&~a))return;
   T.canon=(T.canon||0)+1;
   if(!goodmin(D,Y,13,n))return;
   ++T.min; if(n!==20){if(!quick(J))return;T.pref=(T.pref||0)+1;}
   cb(R.concat(Array.from(Y,t=>t|8192)),T);
  },{n:13});
  T.calls+=u.calls;T.links+=u.count;
 }
 return stat;
}const rng=n=>Array.from({length:n},(_,i)=>i),sum=L=>L.reduce((a,b)=>a+b,0),bits=m=>V.filter(v=>v&m),faces=m=>bits(m).map(v=>m^v);
const V=rng(14).map(i=>1<<i),EE=[],TT=[],QQ=[],SS=[];
for(let i=1;i<16384;i++){let l=bits(i).length; if(l>=2&&l<=5)[EE,TT,QQ,SS][l-2].push(i)}
function deg(H){let d=new Int16Array(1<<14);for(let e of H)for(let v of V)if(v&e){d[v]++;d[e^v]++}return d}
const charge=x=>x>0?x*(x+1)/2:0;
function rawB(H,Z=TT){
 const D=deg(H),A=new Set(H),n=130-H.length;
 if(EE.some(e=>D[e]>6))return null;
 let S=sum(EE.map(e=>(6-D[e])**2));
 let P=sum(V.map(v=>charge(D[v]-28))),M=0,T=0,C=new Int16Array(16384),B=new Int16Array(16384);
 for(let t of TT){
  let d=sum(faces(t).map(e=>D[e]))-15;C[t]=d;
  M+=charge(d);T+=charge(d+(+A.has(t)));
  if(A.has(t))for(let v of V)if(!(t&v))++B[t|v];
 }
 let K=sum(QQ.map(q=>Math.max(0,B[q]-2)));let top=[S+2*P+2*M-392+3*K,S+2*P+2*M-374+2*K,2*(T+P)-28+K,P+T-5];
 let opts=[];
 if(top[2]>0||top[3]>0)return {top,opts};
 for(let t of Z)if(!A.has(t)&&!faces(t).some(e=>D[e]>=6)){
  let c=V.filter(v=>!(t&v)&&B[v|t]>=2).length;if(!c)continue;
  let s=2*C[t]-3,p=sum(bits(t).map(v=>Math.max(0,D[v]-27)));
  let m=charge(C[t]+3)-charge(C[t]),a=charge(C[t]+4)-charge(C[t]);
  for(let e of faces(t))for(let v of V)if(!(t&v)){
    let u=e|v;
    m+=Math.max(0,C[u]+1);a+=Math.max(0,C[u]+1+(+A.has(u)));
  }
  opts.push({t,c,cost:[s+3*c+2*(p+m),s+2*c+2*(p+m),c+2*(p+a),p+a]});
 }
 return {top,opts};
}
function search(H){
 let nodes=0,solution=null,root={};
 function go(U,X){
   ++nodes;
   
   let n=130-U.length,x=rawB(U,X);if(!x)return;
   let {top,opts}=x;
   if(opts.length<n||top.slice(2).some(v=>v>0))return;
   if(!n){if(top.some(v=>v>0))return;throw Error("surviving extension "+JSON.stringify(U));}
   let cuts=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[0,1,1,0],[0,1,2,0],[1,0,1,0],[1,0,2,0],[0,1,1,1],[1,0,1,2]];
   for(let [a,b,c,d]of cuts){
      let dot=z=>a*z[0]+b*z[1]+c*z[2]+d*z[3];
      let cost=opts.map(y=>dot(y.cost)).sort((p,q)=>p-q);
      let m=dot(top)+sum(cost.slice(0,n-1));
      if(m+cost[n-1]>0)return;
      opts=opts.filter(y=>m+dot(y.cost)<=0);
   }
   opts.sort((a,b)=>a.cost[0]-b.cost[0]);
   if(nodes===1)root={top,choices:opts.length};
   for(let i=0;i<=opts.length-n;i++){
     go(U.concat(opts[i].t),opts.slice(i+1).map(y=>y.t));
     
   }
 }
 go(H);
 return {nodes,solution,root};
}
const V14=Array.from({length:14},(_,i)=>1<<i),E14=[],T14=[];
for(let i=0;i<14;i++)for(let j=0;j<i;j++){
 E14.push(1<<i|1<<j);
 for(let k=0;k<j;k++)T14.push(1<<i|1<<j|1<<k);
}
function evalG(H){
 let D=new Int16Array(16384);
 for(let t of H){
  D[t]=1;
  for(let x=t;x;x&=x-1){let v=x&-x;++D[v];++D[t^v];}
  for(let v of V14)if(!(v&t))++D[t|v];
 }
 let S=0,R=0;
 for(let e of E14)S+=(6-D[e])**2;
 for(let v of V14)if(D[v]>28)R+=(D[v]-28)*(D[v]-27)/2;
 let A=[],B=[],C=[];
 for(let t of T14)if(!D[t]){
  let price=0,k=-33;
  for(let v of V14)if(!(v&t)&&D[t|v]===2)++price;
  if(!price)continue;
  for(let x=t;x;x&=x-1)k+=2*D[t^(x&-x)];
  A.push(k+3*price);B.push(k+2*price);C.push(price);
 }
 let n=130-H.length,sum=a=>a.sort((x,y)=>x-y).slice(0,n).reduce((s,t)=>s+t,0);
 return [S,S+sum(A),S+sum(B),sum(C),R];
}

const ledger=build122(catalog(),(H,h)=>{
 const [S,L,M,K,R]=evalG(H);
 if(L+2*R>392||M+2*R>374||K+2*R>28)return;
 h.expanded=(h.expanded||0)+1;
 const r=search(H);
 h.nodes=(h.nodes||0)+r.nodes;
});
return ledger;
}
