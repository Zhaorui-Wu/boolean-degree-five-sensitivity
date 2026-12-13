'use strict';
const bits=x=>{let a=[];for(;x;x&=x-1)a.push(x&-x);return a;}, pop=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
const V=bits(16383), sub=(x,y)=>(x&y)===x, sum=A=>A.reduce((a,b)=>a+b,0), tri=m=>Math.max(m,0)*Math.max(m+1,0)/2;
const cnt=(A,v)=>sum(A.map(x=>+!!(x&v)));
const cyc=(T,P)=>bits(P).map(x=>T|(P^x));
function append(A,cb,w=5){
 let groups=new Map();
 for(let x of bits(16383)){
    let k=sum(A.map((R,i)=>R&x?1<<i:0));if(!groups.has(k))groups.set(k,[]);groups.get(k).push(x);
 }
 let W=[...groups.values()];
 function go(i,m,left){
     if(!left){if(!A.includes(m))cb(m);return;}
     if(i===W.length)return;
     go(i+1,m,left);for(let x of W[i]){if(--left<0)break;m|=x;go(i+1,m,left)}
 }
 go(0,0,w)
}


const F=x=>bits(x).map(v=>x^v),join=A=>A.reduce((x,y)=>x|y,0),meet=A=>A.reduce((x,y)=>x&y);
const tripleList=(T,P)=>bits(P).flatMap(x=>F(T).map(t=>t|x));
function full43(cb){
 const T=7,P=120,X=bits(P).map((x,j)=>T|x|bits(P)[(j+1)%4]),px=tripleList(T,P);
 let a=0,b=0,c=0;
 append(X,U=>{
  if(pop(U&T)>1)return;
  append(X.concat(U),R=>{
    if(R&U)return;
    let Y=cyc(U,R),Z=X.concat(Y);
    if(X.some(x=>Y.some(y=>pop(x&y)>=4)))return;
    let faces=[...px,...tripleList(U,R)],bad=[...bits(P).map(x=>T|x),...bits(R).map(x=>U|x)];
    if(new Set(faces).size<faces.length||faces.includes(T)||faces.includes(U))return;
    if(Z.some(x=>faces.filter(t=>sub(t,x)).length>7))return;
    let h={},badQ=[];
    for(let t of faces)for(let x of V)if(!(t&x)){
      let q=t|x;h[q]=(h[q]||0)+1;if(h[q]===3&&!bad.includes(q))badQ.push(q);
      if(h[q]===4)return;
    }
    if(pop(join(badQ))>5)return;
    a++;
    append(Z,A=>{
      if(bad.some(q=>sub(q,A))||!sub(join(badQ),A))return;
      if(faces.filter(t=>sub(t,A)).length>8)return;
      b++;
      let N=Z.concat(A),d=V.map(x=>cnt(N,x));
      if(sum(d.map(v=>Math.max(0,3-v)))>20)return;
      let o={X,Y,N,d,T,P,U,R,A,faces,bad,single:0};
      if(!ten(o))return;
      c++;cb(o);
    })
  },3)
 },3)
 return [a,b,c];
}
function ten(o,max=3){
 let {N}=o;for(let i=0;i<8;i++)for(let j=0;j<i;j++)if(!(N[i]&N[j])){
   let Q=N[i]|N[j],w=0;
   for(let h=0;h<8;h++)if(sub(N[h],Q)){
      let z=N.indexOf(Q^N[h]),m=h===7?2:1;
      if(z<0){
         let C=Q^N[h];
         if(!(sub(o.T,C)&&(C&o.P)||sub(o.U,C)&&(C&o.R)))w+=m*max;
      }else if(h>z)w-=m;
   }
   if(w<0)return false;
 }
 return true;
}
const sizes=t=>({P:5,B:3,S:1})[t.toUpperCase()];
function kinds(){
 let L=[];
 for(let u of ['','s','b','p'])for(let i=0;i<=4-3*u.length;i++)for(let j=0;j<=4-3*u.length-i;j++)L.push('S'.repeat(i)+'B'.repeat(j)+'P'.repeat(4-3*u.length-i-j)+u);
 return L;
}

function prescan(o){
 let {N,T,P,U,R,A,d}=o,need=0,zeros=0,ones=0;
 for(let i=0;i<14;i++){
   let x=1<<i,v=d[i];
   if(U&x){
     if(v===3)need++;
   }else if(v===0){need+=3;zeros++;}
   else if(v===1){need+=2;ones++;}
   else if(v===2){need+=2;}
   else if(v===3){
      let hits=N.filter(y=>x&y);
      if(hits.some(m=>pop(m&~hits.filter(r=>r!==m).reduce((a,b)=>a|b,0))>=3))need++;
   }
 }
 let absent=F(T).filter(p=>!N.slice(4).some(x=>sub(p,x)));
 return {need,zeros,ones,absent};
}
function masks(o,kind){
 let {N,T,P,U,R,A,core,d}=o,types=[...kind],ns=types.length;
 let slot=types.map(sizes);
 let ms=(t)=>sum(types.map((x,i)=>x===t?1<<i:0));
 const B=ms('B'),b=ms('b'),Q=ms('P'),q=ms('p'),S=ms('S'),s=ms('s');
 let rs=pop(S)+3*pop(s),rb=pop(B)+3*pop(b);
 if(rs<o.single||o.pre.need+o.single+4*rs+2*rb+(S&&B?0:o.pre.ones)>20)return null;
 if(o.pre.zeros&&!b&&!B&&rs<3)return null;
 let L=V.map((x,i)=>{
   let deg=d[i],hits=N.filter(y=>x&y),touch=+(!!(x&A))+ +(!!(x&(P|R))),hard=false;
   if(deg===3)hard=hits.some(m=>pop(m&~hits.filter(r=>r!==m).reduce((a,b)=>a|b,0))>=3);
   let opts=[];
   for(let h=0;h<1<<ns;h++){
      let nQ=pop(h&Q),nB=pop(h&B),wB=nB+3*pop(h&b),wS=pop(h&S)+3*pop(h&s),pay=wB+wS+nQ+3*pop(h&q);
      if(o.pre.absent.some(p=>x&p)&&!(h&(B|b|Q|q)))continue;
      if(deg+pay<3||pop(h&(s|S))>1)continue;
      if(U&x){
         if(deg===3&&!(h&(B|b|Q|q)))continue;
      }else if(deg===0){
         if(h&q){
            if(pay<=4)continue;
         }else{
            if(nQ===1&&wB<=3||nQ===2&&wB<=2||nQ>=1&&nQ<=4&&!wB)continue;
         }
      }else if(deg===1){
         if(!(h&q)){
            if(nQ===1&&wB<=1||nQ===2&&!wB||pay===2&&!wS)continue;
         }
      }else if(deg===2){
         let mixed=hits.includes(A),inter=pop(hits[0]&hits[1]);
         if(pay===1&&(!mixed&&inter===4||nQ&&(!mixed||inter>=2)))continue;
      }else if(deg===3&&hard&&!pay)continue;
      opts.push(h)
   }
   return opts;
 });
 if(L.some(l=>!l.length))return null;
 const index=Array.from({length:1<<ns},(_,i)=>i),capacity=index.map(m=>sum(slot.map((x,i)=>m>>i&1?x:0)));
 while(true){
    let changed=false;
    for(let m=1;m<1<<ns;m++){
       let need=L.map(l=>Math.min(...l.map(h=>pop(h&m)))),r=sum(need),high=L.map(l=>Math.max(...l.map(h=>pop(h&m)))),v=sum(high);
       if(r>capacity[m]||v<capacity[m])return null;
       for(let i=0;i<L.length;i++){
         let s=capacity[m]-r+need[i],t=capacity[m]-v+high[i];
         let k=L[i].filter(h=>pop(h&m)<=s&&pop(h&m)>=t);
         if(!k.length)return null;
         if(k.length!==L[i].length){L[i]=k;changed=true}
       }
    }
    if(!changed)break;
 }
 return {B,b,Q,q,S,s,ns,slot,types,L};
}


function assign(o,u,cb){
 let {N}=o,{ns,slot,L,Q,q,B,b,types}=u;
 let x=V.map((v,i)=>({v,i,D:sum(N.map((e,j)=>e&v?1<<j:0)),opts:L[i]}));
 x.sort((a,b)=>a.opts.length-b.opts.length||a.D-b.D||a.v-b.v);
 let states=1<<ns,all=(1<<states)-1,R=Array(states).fill(0).map((_,j)=>j),bit=Array(ns).fill(0).map((_,j)=>1<<j);
 let C=bit.map(n=>sum(R.map(x=>x&n?1<<x:0))),agreement=R.map(m=>sum(R.map(h=>!(m&h&(b|B))&&pop(m&h&(q|Q))===1?0:1<<h)));
 let nonadj=x.map((s,i)=>x.map((t,j)=>j>i&&!(s.D&t.D)?j:-1).filter(j=>j>=0));
 
 let row=slot.slice(),hits=Array(ns).fill(0),runs=0,leaves=0;
 let M=x.map(v=>sum(v.opts.map(h=>1<<h)));
 function go(k,D,last){
   runs++;
   if(k===14){
      let X=N.concat(hits);
      if(new Set(X).size!==X.length)return;
      if(hits.some((h,j)=>pop(h)!==slot[j]))throw Error('capacity');
      leaves++;cb(hits);return;
   }
   let force=all;
   for(let j=0;j<ns;j++){
      let lo=0,hi=0;
      for(let l=k;l<14;l++){
        if(D[l]&C[j])hi++;
        if(!(D[l]&~C[j]))lo++;
      }
      if(row[j]<lo||row[j]>hi)return;
      if(row[j]===hi&&(D[k]&C[j]))force&=C[j];
      if(row[j]===lo&&(D[k]&~C[j]))force&=~C[j];
   }
   let node=x[k],min=k&&x[k-1].D===node.D?last:0;
   branch:for(let v=D[k]&force&~((1<<min)-1);v;v&=v-1){
      let m=31-Math.clz32(v&-v);
      
      let E=D.slice();
      for(let j of nonadj[k])if(!(E[j]&=agreement[m]))continue branch;
      for(let j=0;j<ns;j++)if(m>>j&1){row[j]--;hits[j]|=node.v;}
      go(k+1,E,m);
      for(let j=0;j<ns;j++)if(m>>j&1){row[j]++;hits[j]^=node.v;}
   }
 }
 go(0,M,0);
 return {runs,leaves}
}

function verifyFull(){
 let n=0,nodes=0,leaves=0,H={};
 let L=full43(o=>{
    o.pre=prescan(o);
    if(o.pre.need>20)return;
    for(let k of kinds()){
       let u=masks(o,k);if(!u)continue;
       n++;H[k]=(H[k]||0)+1;
       let z=assign(o,u,hits=>{throw Error('candidate '+JSON.stringify([o.N,k,hits]))});
       nodes+=z.runs;leaves+=z.leaves;
    }
 });
 return {L,n,H,nodes,leaves}
}
if(typeof process!=='undefined')console.log(JSON.stringify(verifyFull()));