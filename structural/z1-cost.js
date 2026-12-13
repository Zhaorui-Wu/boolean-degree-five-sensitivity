
// Run concatenated after z1-near.js: cat z1-near.js z1-cost.js | node
function extensionCosts(C) {
  function costs(H) {
    const B=new Set(H);
    if(B.size!==H.length || H.some(t=>!TT.includes(t)) ||
       QQ.some(q=>faces(q).filter(t=>B.has(t)).length>2)) throw Error("not free");
    return TT.filter(t=>!B.has(t)).map(t=>V.filter(v=>
      !(t&v)&&faces(v|t).filter(e=>B.has(e)).length===2).length).sort((a,b)=>a-b);
  }
  const H=blow(14), A=new Map();
  if(H.length!==126)throw Error("126 count");
  for(let e of H) {
    let R=H.filter(t=>e!==t); A.set(key(R),R);
  }
  if(A.size!==5||C.length!==75||new Set(C.map(key)).size!==75)
      throw Error("class count");
  let X=[H].map(costs),Y=[...A.values()].map(costs),Z=C.map(costs);
  if(X[0][0]!==4 || Y.some(c=>c[0]!==0||c[1]<3))throw Error("unexpected price");
  function lo(B){return rng(8).map(d=>Math.min(...B.map(c=>sum(c.slice(0,d+1)))))}
  if(lo(Z)[7]!==14)throw Error("8th threshold");
  return {classes:[X.length,Y.length,Z.length],
     positivePrefix:[X,Y,Z].map(B=>lo(B.map(c=>c.filter(x=>x>0)))),
     rawPrefix:[X,Y,Z].map(lo),
     size125FirstNine:Y.map(c=>c.slice(0,9))};
}
console.log(JSON.stringify(extensionCosts(G)));
