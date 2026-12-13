// Independent reconstruction from nearClean.md, not the original search.
// The replay runner compares this function's output with nearClean.json.
// The search itself reads no receipts or other files.
(()=>{
"use strict";

function enumerate(j, activeDefect, L) {
  // 0 = remaining core point, 1 = defect, 2..j = mandatory petals.
  // All additional labels in the family are active (unused labels suppressed).
  const n = j + L - activeDefect;
  const min = [4 + 2*j, 4 + 4*activeDefect, ...Array(n-2).fill(4)];
  const deg = Array(n).fill(0), pair = Array(n*n).fill(0);
  const seen = new Set(), leaves = new Map();
  const edge = (x,y) => Math.min(x,y)*n + Math.max(x,y);
  let nodes = 0;
  function cap(x,y) {
    if (x > y) return cap(y,x);
    if (x === 0 && y > 1) return y <= j ? 2 : 4;
    if (x > 1 && y <= j && y-x === 1) return 2;
    // Upper vertex degree = min + 1, rounded down to an even number.
    return Math.min(min[x],min[y]);
  }
  function change(i,k,h,dir) {
    const mask = (1<<i) | (1<<k) | (1<<h);
    if (dir === 1) seen.add(mask); else seen.delete(mask);
    deg[i] += dir; deg[k] += dir; deg[h] += dir;
    pair[edge(i,k)] += dir; pair[edge(k,h)] += dir; pair[edge(h,i)] += dir;
  }
  for (let i=1; i<=j; ++i) change(0,i,i%j+1,1);

  function dfs(next,remaining) {
    ++nodes;
    let lower = 0, upper = 0, oddTwice = 0, ex = -1, ey = -1, unfinished = -1;
    for (let i=0; i<n; ++i) {
      let odd = 0;
      for (let k=0; k<n; ++k) if (pair[edge(k,i)] & 1) {
        ++odd;
        if (ex < 0) { ex=i; ey=k; }
      }
      oddTwice += odd;
      // Each new face can fix two odd pairs at i. If none are odd,
      // a nonempty extension at i must itself be an even graph (>=3 edges).
      const need = Math.max(odd/2, min[i]-deg[i], !odd && deg[i]<min[i] ? 3 : 0);
      if (need > min[i]+1-deg[i]) return;
      lower += need; upper += min[i]+1-deg[i];
      if (unfinished < 0 && need > 0) unfinished = i;
    }
    if (lower > 3*remaining || upper < 3*remaining || oddTwice > 6*remaining) return;
    if (!remaining) {
      let zeros = 0;
      for (let x=j+1; x<n; ++x) if (!pair[edge(0,x)]) ++zeros;
      const key = [activeDefect,L,zeros,pair[edge(0,1)]].join("/");
      // Collapse only identical labelled face sets, not presumed symmetries.
      leaves.set([...seen].sort((a,b)=>a-b).join(","), key);
      return;
    }
    function add(i,k,h) {
      if (i===k || i===h || k===h || seen.has((1<<i)|(1<<k)|(1<<h))) return;
      for (const [x,y] of [[i,k],[i,h],[h,k]]) {
        if (deg[x] > min[x] || deg[y] > min[y] || pair[edge(x,y)] >= cap(x,y)) return;
      }
      change(i,k,h,1);
      dfs(Math.max(next,i+1,k+1,h+1),remaining-1);
      change(i,k,h,-1);
    }
    // A fixed odd pair must acquire another face. Otherwise pick any
    // unfinished vertex, including one starting a wholly new component.
    // Unintroduced exterior labels are interchangeable until first use.
    if (ex >= 0) {
      for (let h=0; h<n && h<=next; ++h) add(ex,ey,h);
    } else if (unfinished >= 0) {
      const u = Math.max(next,unfinished+1);
      for (let i=0; i<n && i<=u; ++i)
        for (let h=i+1; h<n && h<=Math.max(u,i+1); ++h) add(unfinished,i,h);
    }
    // If all lower bounds were met with no odd pairs, each vertex has
    // at most one spare incidence and no additional even extension exists.
  }
  dfs(j+1,2*L-4+j); // j prescribed faces already inserted
  return {nodes,leaves};
}

function verify() {
  return [4,5].map(j => {
    let visits = 0;
    const hist = {};
    for (const a of [0,1]) for (let L=6; L<=12-j+a; ++L) {
      const {nodes,leaves} = enumerate(j,a,L);
      visits += nodes;
      for (const key of leaves.values()) hist[key] = (hist[key] || 0) + 1;
    }
    return {j,visits,hist};
  });
}
if (typeof module !== "undefined") module.exports = verify;
return verify;
})()
