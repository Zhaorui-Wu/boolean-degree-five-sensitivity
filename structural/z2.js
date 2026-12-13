"use strict";
// Run with node z2.js. Uses only integers <= 16,384, masks and exact tuples.
// Input: listed representatives as differences from the explicit base below.
// External premise: Markstrom-Talbot unrestricted counts (Figure 1).
function checkZ2() {
  const changes = [[[82,146,274,530],[19,50]],[[1030,1034,1282,1538],[1027,3074]],[[1030,1034,1282,1538,7168],[1027,3074,5122]],[[69,133],[]],[[69,1029],[]],[[69,73],[]],[[69,137],[]],[[69,1033],[]],[[69,81],[]],[[69,145],[]],[[69,273],[]],[[69,1281],[]],[[69,74],[]],[[69,138],[]],[[69,1034],[]],[[69,146],[]],[[69,274],[]],[[69,1282],[]],[[69,1104],[]],[[69,1168],[]],[[69,7168],[]],[[1029,2053],[]],[[1029,1033],[]],[[1029,2057],[]],[[1029,1281],[]],[[1029,2305],[]],[[1029,1034],[]],[[1029,2058],[]],[[1029,1282],[]],[[1029,2306],[]],[[1029,1104],[]],[[1029,2128],[]],[[1029,7168],[]],[[69],[]],[[1029],[]],[[7168],[]],[[],[]]];
  const assert = (p,s) => { if (!p) throw new Error(s); };
  const V = Array.from({length:13}, (_,i)=>1<<i);
  const T = [], Q = [], E = [];
  for (let t=1; t<8192; ++t) {
    const n = V.filter(v=>t&v).length;
    if (n===2) E.push(t);
    if (n===3) T.push(t);
    if (n===4) Q.push(t);
  }
  const bits = t=>V.filter(v=>t&v), faces = t=>bits(t).map(v=>v^t);
  const base = T.filter(t=>{
    const a = [...new Set(bits(t).map(v=>Math.min(5,V.indexOf(v)>>1)))];
    if(a.length===1) return true;
    if(a.length!==3) return false;
    const [i,j,k]=a;
    const adjacent = d=>d===1||d===4;
    return k===5 ? adjacent(j-i) : [j-i,k-j,k-i].filter(adjacent).length===1;
  });
  assert(base.length===101,"base size");
  const reps=changes.map(([minus,plus])=>new Set(base.filter(t=>!minus.includes(t)).concat(plus)));
  const degree=(G,x)=>[...G].filter(t=>(t&x)===x).length;
  const link=(G,v)=>[...G].filter(t=>t&v).map(t=>t^v);
  const seen=new Set(), histogram={};
  let twins=0, nodes=0, pairs=0, minCommon=100, minAfterThree=100;

  // R is a 3-graph on the eleven vertices U.  B is the retained link.
  // A putative new link A must contain exactly size edges, no triangle,
  // at most one edge per R-triple, and at most eleven edges of B.
  function search(U,R,B,size) {
    const P=E.filter(e=>bits(e).every(v=>U.includes(v)));
    const conflict=new Map(), triangle=new Map();
    for(const x of P) {conflict.set(x,new Set()); triangle.set(x,[]);}
    for(const t of T.filter(t=>bits(t).every(v=>U.includes(v)))) {
      const F=faces(t);
      for(const x of F) {
        const [y,z]=F.filter(e=>e!==x);
        if(R.has(t)){conflict.get(x).add(y); conflict.get(x).add(z);}
        else triangle.get(x).push([y,z]);
      }
    }
    function visit(chosen,cand,overlap) {
      ++nodes;
      if(chosen.length===size) throw new Error("unexpected replacement "+JSON.stringify(chosen));
      if(chosen.length+cand.length<size) return;
      // Partition candidates greedily into cliques of the conflict graph.
      // Any feasible extension takes at most one edge per such class.
      const classes=[];
      for(const x of cand) {
        let i=0;
        while(i<classes.length && !classes[i].every(y=>conflict.get(x).has(y))) ++i;
        if(i===classes.length) classes.push([]);
        classes[i].push(x);
      }
      if(chosen.length+classes.length<size) return;
      const order=[], bound=[];
      classes.forEach((C,i)=>{for(const x of C){order.push(x);bound.push(i+1);}});
      // Branch on the last chosen candidate in this order.
      while(order.length) {
        if(chosen.length+bound.pop()<size) return;
        const x=order.pop(), cov=overlap+Number(B.has(x));
        if(cov>11) continue;
        const forbidden=new Set(conflict.get(x));
        for(const [y,z] of triangle.get(x)) {
          if(chosen.includes(y)) forbidden.add(z);
          if(chosen.includes(z)) forbidden.add(y);
        }
        visit(chosen.concat(x),order.filter(y=>!forbidden.has(y)),cov);
      }
    }
    visit([],P.sort((x,y)=>conflict.get(x).size-conflict.get(y).size),0);
  }
  for(const G of reps) {
    assert([...G].every(t=>T.includes(t)),"edge size");
    assert(Q.every(q=>faces(q).filter(t=>G.has(t)).length<=2),"not free");
    histogram[G.size]=(histogram[G.size]||0)+1;
    const d=Array(8192).fill(0);
    for(const x of [...V,...E]) d[x]=degree(G,x);
    const key=[];
    for(const e of E) {
      const [a,b]=bits(e), U=V.filter(v=>!(v&e));
      // Isomorphism invariant. Full tuple strings are used, not hashes.
      const tail=U.map(v=>JSON.stringify([d[v],Math.min(d[v|a],d[v|b]),
                        Math.max(d[v|a],d[v|b]),Number(G.has(v|e))])).sort();
      key.push(JSON.stringify([Math.min(d[a],d[b]),Math.max(d[a],d[b]),d[e],tail]));
      if(d[e]!==0) continue;
      ++pairs;
      const A=link(G,a), B=new Set(link(G,b)), both=A.filter(x=>B.has(x));
      minCommon=Math.min(minCommon,both.length);
      for(const t of T) if(!(t&e)) {
        minAfterThree=Math.min(minAfterThree,both.filter(x=>!(x&t)).length);
      }
      if(A.length!==B.size || A.length!==both.length) continue;
      ++twins;
      const R=new Set([...G].filter(t=>!(t&e)));
      search(U,R,B,99-R.size-B.size);
    }
    const full=JSON.stringify(key.sort());
    assert(!seen.has(full),"classes not distinguished");
    seen.add(full);
  }
  assert(histogram[99]===33 && histogram[100]===3 && histogram[101]===1 && seen.size===37,
         "class counts");
  assert(minCommon>=12 && minAfterThree>=2,"insufficient common links");
  return {histogram,pairs,twins,nodes,minCommon,minAfterThree};
}
console.log(JSON.stringify(checkZ2()));
