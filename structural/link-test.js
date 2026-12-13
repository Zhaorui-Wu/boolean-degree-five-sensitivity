"use strict";
// Standard JavaScript. Exhausts graphs with labelled first two adjacent
// degree-five vertices and degree sequence 5^(2n-12),4^(12-n).
function linkTest(n) {
  const V=Array.from({length:n},(_,i)=>i);
  const high=2*n-12, d=V.map(i=>i<high?5:4);
  const G=V.map(()=>V.map(()=>0));
  let graphs=0, feasible=0, triplesets=0, commonHistogram={};
  function test() {
    ++graphs;
    const E=[];
    for(const i of V)for(const j of V)if(i<j&&G[i][j])E.push([i,j]);
    const T=[];
    for(const [i,j] of E)for(const k of V)if(k>j&&G[i][k]&&G[j][k])T.push([i,j,k]);
    const inc=E.map(([i,j])=>T.map((t,k)=>t.includes(i)&&t.includes(j)?k:-1).filter(k=>k>=0));
    if(inc.some(L=>L.length<2))return;
    const mark=T.map(()=>-1);
    let any=false;
    function fill() {
      let pivot=-1;
      for(const L of inc) {
        let yes=0,unknown=0,one=-1;
        for(const t of L) { if(mark[t]===1) ++yes; if(mark[t]===-1){++unknown;one=t;} }
        if(yes>2||yes+unknown<2)return;
        if(unknown) pivot=one;
      }
      if(pivot<0) {++triplesets;any=true;return;}
      for(let bit of [0,1]) {mark[pivot]=bit;fill();}
      mark[pivot]=-1;
    }
    fill();
    if(!any)return;
    ++feasible;
    const c=V.filter(v=>G[0][v]&&G[1][v]).length;
    commonHistogram[c]=(commonHistogram[c]||0)+1;
  }
  function rec(i) {
    if(i===n){test();return;}
    const rem=V.filter(j=>j>i&&d[j]>0);
    function place(k,left) {
      if(left===0) {
        if(!G[0][1])return;
        if(V.some(j=>j>i&&d[j]>n-i-2))return;
        rec(i+1);return;
      }
      for(let a=k;a<=rem.length-left;a++){
        const j=rem[a];G[i][j]=G[j][i]=1; --d[j];place(a+1,left-1);++d[j];G[i][j]=G[j][i]=0;
      }
    }
    place(0,d[i]);
  }
  rec(0);
  if(n===7&&feasible!==0)throw Error("unexpected order-seven link");
  if(n===8&&(!feasible||Object.keys(commonHistogram).some(k=>k!=="2")))throw Error("unexpected order-eight link");
  return {n,graphs,feasible,triplesets,commonHistogram};
}
console.log(JSON.stringify([7,8].map(linkTest)));