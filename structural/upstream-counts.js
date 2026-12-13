"use strict";
function auditedCounts(){
  const levels=[{n:14,a:16,L:[1,2],X:[-1,0,3,4]}, {n:364,a:-104,L:[0,-1],X:[-3,-2,1,2]}, {n:2002,a:104,L:[0,1],X:[-1,-2,-3,2,3]}];
  function spectrum(j){
    let {n,a,L,X}=levels[j],e=X.map(x=>(x-L[0])*(x-L[1])/2),out=[];
    function pick(i,r,t,w,F){
      if(i<X.length){let q=X[i];for(let k=0;k<=r&&t+k*e[i]<=(j===2?14:5);k++)pick(i+1,r-k,t+k*e[i],w-k*q,F.concat(k));return;}
      let beta=(w-r*L[0])/(L[1]-L[0]),alpha=r-beta;
      if(beta<0||alpha<0||!Number.isInteger(beta))return;
      out.push({j,F,t,A:alpha,B:beta,sum2:alpha*L[0]**2+beta*L[1]**2+X.reduce((s,x,k)=>s+F[k]*x**2,0)});
    }
    pick(0,n,0,a,[]);return out;
  }
  let S=spectrum(0),T=spectrum(1),Q=spectrum(2),rows=[],raw=0,freq={},types={},triple={};
  for(let q of Q){
    let [u,w,v,p2,p3]=q.F,c=u+3*w+6*v,r=u+w+v;
    if(c<9)continue;
    for(let s of S)for(let t of T){
      if(s.t+t.t+q.t!==14)continue;
      if(s.sum2+t.sum2+q.sum2!==256)throw Error('parseval');
      raw++;
      if(5*r+s.t+3*t.t+5*(q.t-c)<42)continue;
      let row=[u,w,v,...s.F,...t.F,p2,p3];
      rows.push(row);
      let key=[u,w,v].join(',');
      freq[key]=(freq[key]||0)+1;
      if(v)triple[u]=(triple[u]||0)+1;
      if(!w&&!v){
        let id=(s.F[0]+s.F[3]?'s3':'')+'S'.repeat(s.F[1]+s.F[2])+(t.F[0]+t.F[3]?'b3':'')+'B'.repeat(t.F[1]+t.F[2])+(p3?'p3':'')+'P'.repeat(p2);
        let m=types[u]||={};m[id]=(m[id]||0)+1;
      }
    }
  }
  let neg3=rows.filter(row=>!!row[2]).length,post3=rows.length-neg3;
  return {raw,screened:rows.length,neg3,post3,freq,triple,types,rows};
}
console.log(JSON.stringify(auditedCounts()));