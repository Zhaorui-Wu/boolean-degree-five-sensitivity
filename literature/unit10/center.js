'use strict';
// Six-label projection. No upper or lower bound imposed on individual quartics.
function check(){
 const pc=x=>{let n=0;while(x){x&=x-1;n++;}return n;};
 const A=Array.from({length:64},(_,i)=>i),B=A.filter(x=>pc(x)===1),E=A.filter(x=>pc(x)===2),T=A.filter(x=>pc(x)===3),D=A.filter(x=>pc(x)===4);
 const X=E.filter(e=>!(e&7)),H=[30,43,53];
 const L=[11,22,37,41,26,52],R=[35,14,21,49,42,28],W=L.concat(R);
 const sub=(s,e)=>(s&e)===e;
 const G=e=>e<8?-1:!(e&7)?1:0;
 const ct=(list,e)=>list.filter(t=>sub(t,e)).length;
 const sum=(list,f)=>list.reduce((n,x,j)=>n+f(x,j),0);
 const F=(s,list)=>-1+pc(s&56)-sum(E,e=>sub(s,e)?(G(e)+ct(list,e))/2:0)+sum(list,t=>+sub(s,t));
 const DX=s=>1+pc(s&7)-pc(s&56)+sum(E,e=>sub(s,e)?G(e):0);
 const dom=A.map(s=>{
   const x=F(s,L),y=F(s,R),z=x+y+DX(s);
   const v=[-1,0,1].filter(k=>[x,y,z].every(t=>Math.abs(k+t)<=1));
   if(!v.length)throw Error("translation");
   const need=!s?[1]:pc(s)===1?[0]:pc(s)===2?(X.includes(s)?[-1,0]:[0]):pc(s)===3?[0,1]:pc(s)===4?(H.includes(s)?[0,1]:[1]):pc(s)===5?[1]:[0,1];
   const broad=!s?[1]:pc(s)===1?[0]:pc(s)===2?[-1,0]:[-1,0,1];
   if(String(broad.filter(k=>v.includes(k)))!==String(need))throw Error("domain "+s);
   return need;
 });
 const K=E.map(e=>G(e)+ct(W,e));
 const slots=B.map(v=>sum(T,(x,j)=>(x&v)?1<<j:0));
 const hist=Array(64).fill(0);
 let total=0,linear=0,cap=0,minimum=99;
 for(let h=0;h<8;h++)for(let d=0;d<8;d++){
   const z=pc(h),r=pc(d);if(z!==r&&!(z===3&&!r))continue;
   const w=10+(2*z+4*r)/3;
   const de=X.filter((e,i)=>d>>i&1),Dz=H.filter((e,i)=>h>>i&1);
   const tar=B.map(v=>w-5-Dz.filter(t=>!(t&v)).length-de.filter(t=>!(t&v)).length);
   outer:for(let m=0;m<1<<20;m++){
      if(pc(m)!==w)continue;
      total++;
      for(let i=0;i<6;i++)if(pc(slots[i]&m)!==tar[i])continue outer;
      linear++;
      const p=new Int16Array(64);
      p[0]=1;
      for(let e of de)p[e]=-1;
      for(let i=0;i<20;i++)p[T[i]]=1-(m>>i&1);
      for(let x of D)p[x]=1-Number(Dz.includes(x));
      for(let v of B)p[63^v]=1;
      p[63]=(z-r)/3;
      if(!A.every(a=>dom[a].includes(p[a])))throw Error("domain mismatch");
      for(let v of B)for(let s of A)if(s&v)p[s]-=p[s^v];
      if(A.some(s=>pc(s)>=5&&p[s]))throw Error("degree");
      
      cap++;
      const Q4=D.map(t=>p[t]);
      const N3=T.map(t=>-2*p[t]-ct(W,t)-sum(D,x=>sub(x,t)?p[x]:0));
      const N2=E.map((e,i)=>4*p[e]+1-K[i]-sum(D,x=>sub(x,e)?p[x]:0)-sum(T,(x,j)=>sub(x,e)?N3[j]:0));
      const neg=a=>sum(a,b=>Math.max(0,-b));
      const cost=neg(Q4)+neg(N3)+neg(N2);
      if(cost>=hist.length)throw Error("histogram");
      minimum=Math.min(minimum,cost);
      hist[cost]++;
      
   }
 }
 return {total,linear,cap,minimum,hist:hist.slice(0,64-hist.slice().reverse().findIndex(x=>x))};
}
if(typeof module!=="undefined")module.exports=check;
check