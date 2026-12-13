'use strict';
const bits=x=>{let a=[];for(;x;x&=x-1)a.push(x&-x);return a;}, pop=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
const V=bits(16383), sub=(x,y)=>(x&y)===x, sum=A=>A.reduce((a,b)=>a+b,0), tri=m=>Math.max(m,0)*Math.max(m+1,0)/2;
const cnt=(A,v)=>sum(A.map(x=>+!!(x&v)));
const cyc=(T,P)=>bits(P).map(x=>T|(P^x));
function append(A,cb){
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
 go(0,0,5)
}

function initial(){
 let out=[];
 for(let a=0;a<=2;a++)for(let b=0;b<=a&&a+b<=2;b++)for(let c=0;c<=3-a;c++){
    let T=7,P=56,U=(1<<a)-1<<3|((1<<(3-a))-1)<<6,R=(1<<b)-1|((1<<c)-1)<<(3+a)|((1<<(3-b-c))-1)<<(9-a);
    if([U,R].some(x=>pop(x)!==3)||U&R||T&U||pop(U&P)!==a||pop(R&T)!==b||pop(P&R)!==c)throw Error('geometry');
    let groups=[T&R,T&~R,P&U,U&~P,P&R,P&~(U|R),R&~(T|P),16383&~(T|P|U|R)];
    function go(k,A,left){
       if(left===0){
          let units=[...cyc(T,P),...cyc(U,R)],N=units.concat(A),core=T|U,t=core&(A|P|R);
          if(units.includes(A)||bits(P).some(x=>sub(T|x,A))||bits(R).some(x=>sub(U|x,A)))return;
          let single=sum(bits(core).map(x=>tri(+(!!(x&A)) + +(!!(x&(P|R))))));
          let lower=4*single+2*(a+b)+pop(A&core);
          if(lower>12)return;
          
          append(N,I=>{
            if(units.some(e=>pop(e&I)>=4))return;
            let M=units.concat(I,A),D=V.map(x=>cnt(M,x));
            out.push({T,P,U,R,A,I,a,b,c,N:M,t,core,d:D,single,lower});
          });return;
       }
       if(k===groups.length)return;
       go(k+1,A,left);
       for(let x of bits(groups[k])){A|=x;if(--left<0)break;go(k+1,A,left)}
    }
    go(0,0,5);
 }
 return out;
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
 let {N,core,T,U,A,I,d,P,R}=o;
 let need=0,zeros=0;
 for(let i=0;i<14;i++){
   let x=1<<i,v=d[i];
   if(core&x){
      if(v===3||v===4&&(I&x)&&pop((x&T?T:U)&I)===1)need++;
   }else if(v===0){need+=3;zeros++;}
   else if(v===1){need+=2;}
   else if(v===2){need+=1+ +(!!(x&(P|R)));}
   
 }
 return {need,zeros};
}
function masks(o,kind){
 let {N,T,P,U,R,A,core,d}=o,types=[...kind],ns=types.length;
 let slot=types.map(sizes);
 let ms=(t)=>sum(types.map((x,i)=>x===t?1<<i:0));
 const B=ms('B'),b=ms('b'),Q=ms('P'),q=ms('p'),S=ms('S'),s=ms('s');
 let rs=pop(S)+3*pop(s),rb=pop(B)+3*pop(b);
 if(rs<o.single||o.pre.need+o.single+4*rs+2*rb>20)return null;
 if(o.pre.zeros&&!b&&!B&&rs<3)return null;
 let L=V.map((x,i)=>{
   let deg=d[i],hits=N.filter(y=>x&y),touch=+(!!(x&A))+ +(!!(x&(P|R)));
   let opts=[];
   for(let h=0;h<1<<ns;h++){
      let nQ=pop(h&Q),nB=pop(h&B),wB=nB+3*pop(h&b),wS=pop(h&S)+3*pop(h&s),pay=wB+wS+nQ+3*pop(h&q);
      if(deg+pay<3||pop(h&(s|S))>1)continue;
      if(core&x){
         if((x&o.I)&&deg===4&&pop((x&T?T:U)&o.I)===1&&!(h&(B|b|Q|q)))continue;
         if(wS<tri(touch)||deg===3&&!(h&(B|b|Q|q)))continue;
      }else if(deg===0){
         if(h&q){
            if(pay<=4)continue;
         }else{
            if(nQ===1&&wB<=3||nQ===2&&wB<=2||nQ>=1&&nQ<=4&&!wB)continue;
         }
      }else if(deg===1){
         if(!(h&q)){
            if(nQ===1&&wB<=1||nQ===2&&!wB)continue;
         }
      }else if(deg===2){
         let mixed=hits.includes(A),inter=pop(hits[0]&hits[1]);
         if(pay===1&&(!mixed&&inter===4))continue;
      }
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

function c3test(T,A,extras,b){
 const R=extras.filter(x=>pop(x)>1);
 if(!R.some(x=>pop(x&T)>=2&&(x!==T||b)))return false;
 for(let i of bits(T)){
    let V=R.filter(x=>x&i);
    if(!V.length)return false;
    if(V.some(x=>pop(x&T)>=2))continue;
    if(V.length===1&&V[0]!==A)return false;

 }
 return true
}
function forced(o,kind,D){
 let {T,P,U,R,I,A,N}=o;
 let pos=D.filter(x=>pop(x)===5);
 const forbidden=C=>sub(T,C)&&(C&P)||sub(U,C)&&(C&R);
 if(pos.some(forbidden))return 0;
 let W=N.concat(pos);
 for(let p of pos){
    for(let t of bits(p).flatMap(x=>bits(p^x).map(y=>p^x^y)))if(!D.includes(t)){
       let total=0;
       for(let n of N)if(sub(t,n))total-=n===A?2:1;
       for(let y of pos)if(sub(t,y))total+=kind[D.indexOf(y)]==='P'?2:3;
       if(total>5)return 1;
    }
 }
 let w=W.map((x,i)=>i<7?-1:i===7?-2:kind[D.indexOf(x)]==='p'?3:2),F=new Set();
 for(let i=0;i<W.length;i++)for(let j=0;j<i;j++)if(!(W[i]&W[j])&&w[i]*w[j]>0){
    let Q=W[i]|W[j],upper=0,hits=[];
    for(let h=0;h<W.length;h++)if(sub(W[h],Q)){
      let C=Q^W[h],k=W.indexOf(C);
      if(k<0){if(h<8&&!forbidden(C)){upper-=w[h];hits.push([C,-w[h]])}}
      else if(k<h)upper-=w[h]*w[k];
    }
    if(upper<0)return 2;
    for(let [x,pay] of hits)if(upper<pay)F.add(x);
 }
 let L=[...F];
 for(let k=2;k<L.length;k++)for(let j=1;j<k;j++)for(let i=0;i<j;i++){
    let t=L[i]&L[j]&L[k];
    if(pop(t)===3&&pop(L[i]|L[j]|L[k])===6&&!D.includes(t)&&!W.some(x=>sub(t,x)))return 4;
 }
 if(!c3test(T,A,N.slice(3).concat(D),kind.includes("b"))||!c3test(U,A,N.slice(0,3).concat(I,A,...D),kind.includes("b")))return 3;
 return 5
}

function verify331(){
 let L=initial(),N=L.filter(o=>ten(o)),out=[],tally=[0,0,0,0,0,0],ex=[],n=0,nodes=0,leaves=0;
 for(let [i,o] of N.entries()){
   o.pre=prescan(o);
   for(let kind of kinds()){
     if(!ten(o,kind.includes('p')?3:kind.includes('P')?2:1))continue;
     let u=masks(o,kind);if(!u)continue;
     n++;
     let z=assign(o,u,hits=>{
        let k=forced(o,kind,hits);tally[k]++;
        if(k===5&&ex.length<30)ex.push({i,N:o.N,hits:hits.slice(),kind})
     });
     nodes+=z.runs;leaves+=z.leaves;
     if(z.leaves)out.push([i,kind,z.leaves])
   }
 }
 if(tally[5])throw Error('candidate '+JSON.stringify(ex[0]));
 return {initial:L.length,afterTen:N.length,kinds:kinds().length,afterMasks:n,nodes,leaves,tally,out};
}
if(typeof process!=='undefined')console.log(JSON.stringify(verify331()));