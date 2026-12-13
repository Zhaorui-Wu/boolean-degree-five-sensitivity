"use strict";
const bits=n=>{let a=[];for(let i=n;i;i&=i-1)a.push(i&-i);return a};
const pc=n=>{let c=0;for(;n;n&=n-1)c++;return c};
const union=A=>A.reduce((m,x)=>m|x,0);
const sum=A=>A.reduce((m,x)=>m+x,0);
const sort=A=>A.sort((a,b)=>a-b);
const canon=A=>{
  const V=bits(union(A)), n=A.length;
  // columns labelled by incidence with supports, repeated when identical
  const C=V.map(v=>sum(A.map((e,i)=>v&e?1<<i:0)));
  // sort rows by pairwise intersection histogram and their column counts
  const R=A.map((e,i)=>sort(A.map(f=>pc(e&f))).join("")+":"+sort(C.filter(x=>x&(1<<i)).map(pc)).join(""));
  const U=[...R].sort();
  let best;
  function rec(i,m,H) {
    if(i===n) {
      let t=String.fromCharCode(...sort(H.map(x=>x+32)));
      if(best===undefined||t<best)best=t;
      return;
    }
    const seen=[];
    for(let j=0;j<n;++j) if(!(m>>j&1)&&R[j]===U[i]) {
      // twin supports: transposition preserves the multiset of columns
      if(seen.some(k=>C.every((x,l)=>!((x>>j^x>>k)&1)||C.includes(x^(1<<j)^(1<<k))&&C.filter(y=>y===x).length===C.filter(y=>y===(x^(1<<j)^(1<<k))).length))) continue;
      seen.push(j);
      rec(i+1,m|(1<<j),H.map((v,l)=>v|((C[l]>>j&1)<<i)));
    }
  }
  rec(0,0,V.map(()=>0));
  return best;
};
function next(P,lower=0) {
  const B=new Map();
  for(const A of P) {
    let W=union(A),X=W|(W+1);
    for(let S of A)for(let a of bits(S))for(let b of bits(X^S)) {
      let U=a^b^S;if(A.includes(U)||pc(W|U)<lower)continue;
      const M=A.concat(U), k=canon(M);
      if(!B.has(k)) B.set(k,M);
    }
  }
  return [...B.values()];
}

const sub=(x,y)=>(x&y)===x;
function CC(n){let X=[[31]];for(let j=2;j<=n;j++)X=next(X);return X;}
function cyclic(X){
 let T=X.reduce((x,y)=>x&y),R=union(X)^T;
 return X.length>=3&&pc(T)===3&&pc(R)===X.length&&bits(R).every(v=>X.filter(y=>v&y).length===2);
}
function components(X){
 let todo=X.slice(),G=[];
 while(todo.length){
    let c=[todo.pop()];
    for(let i=0;i<c.length;i++)for(let j=todo.length-1;j>=0;j--)if(pc(c[i]&todo[j])===4)c.push(...todo.splice(j,1));
    G.push(c);
 }
 return G;
}
function catalog(j){
 let out=[];
 for(let X of CC(j)){
    let C={};
    for(let x of X)for(let v of bits(x))C[x^v]=(C[x^v]||0)+1;
    let e=Math.min(j-1+(cyclic(X)?1:0),sum(Object.values(C).map(q=>q>>1)));
    let M=0,r={},t={};
    for(let v of bits(union(X))){
       let D=X.filter(x=>x&v),k=sum(X.map((x,i)=>x&v?1<<i:0));
       t[k]=components(D).length;r[k]=(r[k]||0)+1;M+=D.length-t[k];
    }
    out.push({X,e,M,r,t});
 }
 return out;
}
const cat=[[],...Array.from({length:5},(_,i)=>catalog(i+1))];
const groups6=[[5,2,2,1],[5,3,1,1],[4,4,1,1],[4,3,2,1],[4,2,2,2],[3,3,3,1],[3,3,2,2]];
function collect(p){
 let classes=[];
 function step(i,A,j){
    if(i===p.length){
       let E=sum(A.map(x=>x.e)),M=sum(A.map(x=>x.M));
       if(E>=7&&M<=28)classes.push({A,E,M,rows:A.flatMap(g=>g.X)});
       return;
    }
    for(let k=j;k<cat[p[i]].length;k++)step(i+1,A.concat(cat[p[i]][k]),p[i+1]===p[i]?k:0);
 }
 step(0,[],0);
 return classes;
}

const groups5=[[4,3,1,1,1],[3,3,2,1,1]];
function roles(z,j,bound=0){
 let counts=[],kbits=[],off=0;
 for(let g of z.A){
    let G=[{t:0,r:0,s:0}];
    for(let x in g.r){
      let l=g.X.length,sz=pc(x);
      let hit=l===1?0:l===2?+(sz===2):(sz===l?l:1);
      G.push({t:g.t[x],r:x<<off,s:hit,b:counts.length});counts.push(g.r[x]);
    }
    kbits.push(G);
    off+=g.X.length;
 }
 let k=(j===3?22:28-3*j)-z.M;
 let S=[[],[],[],[]],vmin=[j===3?1:2,3,3,4];
 function gen(i,q,t,a,s){
    if(bound&&s>4)return;
    if(i<kbits.length){
       for(let d of kbits[i])gen(i+1,q|d.r,t+d.t,d.r?[...a,d.b]:a,s+d.s);
       return;
    }
    let u=pc(q),m=u-t;
    for(let l=0;l<4;l++){
       if(u<vmin[l])continue;
       if(l===3&&(u===4&&m||u===5&&m>2))continue;
       if(bound&&s===4&&(l===0||l===2))continue;
       let w=u+t-(l===3?8:vmin[l]+1);
       if(w<=k)S[l].push({a,q,u,t,w,n:u-vmin[l]});
    }
 }
 gen(0,0,0,[],0);
 let cmp=(x,y)=>x.w-y.w||x.q-y.q;
 return {S:S.map(A=>A.sort(cmp)),counts,k};
}
function join(z,j,bound,max=14){
 let {S,counts,k}=roles(z,j,bound),nodes=Array(15).fill(0),last={},rem=[];
 let R=[],X=new Array(10).fill(0),ok=0;
 let A=((1<<j)-1)|(((1<<(5-j))-1)<<5),P=31,top=10-j;
 function step(i,l,w,n){
   nodes[i]++;
   if(i===5&&X.includes(P)||i===top&&X.includes(A))return;
   if(i===14){
     if(counts.some(x=>x!==0)||w||n)throw Error("unmatched");
     for(let y=0,b=0;y<z.A.length;b+=z.A[y++].X.length)for(let a=0;a<z.A[y].X.length;a++)for(let c=0;c<b;c++)if(pc(X[b+a]&X[c])>=4)return;
     ok++;let c=final6(X,A,bound);last[c]=(last[c]||0)+1;if(c)return;
     if(rem.length<10)rem.push(X.slice());
     return;
   }
   if(i===max)return;
   let C=S[i<j?0:i<5?1:i<top?2:3];
   outer:for(let h=l;h<C.length;h++){
      let y=C[h];if(y.w>w)break;
      if(y.n>n)continue;
      for(let a of y.a)if(!counts[a])continue outer;
      if(i>=j&&i<5)for(let d of R)if(!(d.q&y.q))continue outer;
      for(let a of y.a)--counts[a];
      R.push(y);
      for(let q=y.q;q;q&=q-1)X[31-Math.clz32(q&-q)]|=1<<i;
      step(i+1,i+1===j||i===4||i+1===top?0:h,w-y.w,n-y.n);
      R.pop();
      for(let q=y.q;q;q&=q-1)X[31-Math.clz32(q&-q)]^=1<<i;
      for(let a of y.a)++counts[a];
   }
 }
 if(k>=0)step(0,0,k,j===3?7:4);
 return {nodes,ok,rem,last};
}
function ten9(N){
 for(let i=1;i<N.length;i++)for(let j=0;j<i;j++)if(!(N[i]&N[j])){
   let Q=N[i]|N[j],upper=0,pay=0;
   for(let h=0;h<N.length;h++)if(sub(N[h],Q)){
       let C=Q^N[h],v=N.indexOf(C),m=h===N.length-1?2:1;
       if(v<0){upper+=m;pay=Math.max(pay,m)}
       else if(v<h)upper-=m;
   }
   if(upper+pay<0)return false;
 }
 return true;
}


function final6(X,A,bound){
 let N=X.concat(A);
 if(!ten9(N))return 1;
 if(bound)for(let a of X)for(let b of X)if(pc(a&b)===4&&sub(a&b,A))return 2;
 return 0;
}
function whole(max=14){
 return [groups6,groups5].map((P,i)=>P.map(p=>collect(p).map(z=>({rows:z.rows,E:z.E,M:z.M,join:(i?[0,1,2,3]:[0]).map(j=>join(z,j,i,max))}))));
}
