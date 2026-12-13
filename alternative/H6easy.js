'use strict';
const bits=x=>{let a=[];for(;x;x&=x-1)a.push(x&-x);return a;}, pop=x=>{let c=0;for(;x;x&=x-1)c++;return c;};
const V=bits(16383), sub=(x,y)=>(x&y)===x, sum=A=>A.reduce((a,b)=>a+b,0), tri=m=>Math.max(m,0)*Math.max(m+1,0)/2;
const cnt=(A,v)=>sum(A.map(x=>+!!(x&v)));
const cyc=(T,P)=>bits(P).map(x=>T|(P^x));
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
          let d=V.map(x=>cnt(N,x));
          out.push({T,P,U,R,A,a,b,c,N,t,core,d,single,lower});return;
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
 let {N}=o;for(let i=0;i<7;i++)for(let j=0;j<i;j++)if(!(N[i]&N[j])){
   let Q=N[i]|N[j],w=0;
   for(let h=0;h<7;h++)if(sub(N[h],Q)){
      let z=N.indexOf(Q^N[h]),m=h===6?2:1;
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
 for(let u of ['','s','b','p'])for(let i=0;i<=5-3*u.length;i++)for(let j=0;j<=5-3*u.length-i;j++)L.push('S'.repeat(i)+'B'.repeat(j)+'P'.repeat(5-3*u.length-i-j)+u);
 return L;
}
function masks(o,kind){
 let {N,T,P,U,R,A,core,d}=o,types=[...kind],ns=types.length;
 let slot=types.map(sizes);
 let ms=(t)=>sum(types.map((x,i)=>x===t?1<<i:0));
 const B=ms('B'),b=ms('b'),Q=ms('P'),q=ms('p'),S=ms('S'),s=ms('s');
 let L=V.map((x,i)=>{
   let deg=d[i],touch=+(!!(x&A))+ +(!!(x&(P|R)));
   let opts=[];
   for(let h=0;h<1<<ns;h++){
      let nQ=pop(h&Q),nB=pop(h&B),wB=nB+3*pop(h&b),wS=pop(h&S)+3*pop(h&s),pay=wB+wS+nQ+3*pop(h&q);
      if(deg+pay<3||pop(h&(s|S))>1)continue;
      if(core&x){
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

function assign(o,u){
 let {N}=o,{ns,slot,L,Q,q,B,b}=u;
 let rows=slot.slice(),x=V.map((v,i)=>({v,i,D:sum(N.map((e,j)=>e&v?1<<j:0)),opts:L[i]}));
 x.sort((a,b)=>a.opts.length-b.opts.length||a.D-b.D||a.v-b.v);
 let sel=[],runs=0,duplicate=0;
 function go(k){
    runs++;
    if(k===14){
       let M=slot.map((_,j)=>sum(sel.map((m,i)=>m>>j&1?x[i].v:0)));
       if(new Set([...N,...M]).size!==7+ns){duplicate++;return;}
       throw Error('completed distinct residual assignment');
    }
    let a=x[k],same=k&&a.D===x[k-1].D;
    branch:for(let m of a.opts){
       if(same&&m<sel[k-1])continue;
       for(let j=0;j<ns;j++)if(rows[j]-(m>>j&1)<0||rows[j]-(m>>j&1)>13-k)continue branch;
       for(let i=0;i<k;i++)if(!(a.D&x[i].D)){
          let r=sel[i]&m;
          if(!(r&(b|B))&&!(r&q)&&pop(r&Q)===1)continue branch;
       }
       sel[k]=m;
       for(let j=0;j<ns;j++)rows[j]-=m>>j&1;
       go(k+1);
       for(let j=0;j<ns;j++)rows[j]+=m>>j&1;
    }
 }
 go(0);
 return {runs,duplicate};
}
function verifyHeavy(){
 let A=initial();let N=A.filter(o=>ten(o)),out=[];
 for(let [i,o] of N.entries())for(let kind of kinds()){
   if(!ten(o,kind.includes('p')?3:kind.includes('P')?2:1))continue;
   let u=masks(o,kind);if(!u)continue;
   let part=assign(o,u);
   out.push({i,N:o.N,kind,...part});
 }
 return {initial:A.length,afterTen:N.length,kinds:kinds().length,afterMasks:out.length,nodes:sum(out.map(x=>x.runs)),duplicates:sum(out.map(x=>x.duplicate)),completed:0,out};
}

if(typeof process!=='undefined')console.log(JSON.stringify(verifyHeavy()));