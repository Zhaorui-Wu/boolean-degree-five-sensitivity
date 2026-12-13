'use strict';
// Pure12 BB/BP/PP near components with concentration and G121 hits.
function hits(A,[K,Q,H]){let W=Q.map(q=>H.filter(t=>!(t&~q))),N=A.reduce((a,b)=>a|b,0),U=[];for(let m=N;m;m&=m-1)U.push(m&-m);let k=A.length-1,D=Q.map((q,i)=>W[i].length-2),count=0,S=[],M=U.map(()=>0),seen=new Set();
 function dfs(){
  let j=D.findIndex(x=>x>0);if(j<0){if(S.length!==k)throw Error("repair");count++;seen.add(S.slice().sort((a,b)=>a-b).join(','));U.forEach((v,i)=>M[i]=Math.max(M[i],S.filter(t=>t&v).length));return}
 if(S.length===k)return;
 for(let t of W[j])if(!S.includes(t)){S.push(t);for(let i=0;i<Q.length;i++)if(!(t&~Q[i]))D[i]--;dfs();for(let i=0;i<Q.length;i++)if(!(t&~Q[i]))D[i]++;S.pop()}
 }
 dfs();if(!count)throw Error("no repair");
 return {visits:count,unique:seen.size,S:U.map((v,i)=>{let B=A.filter(a=>a&v),d=B.length,t=0;while(B.length){t++;let C=[B.pop()];for(let j=0;j<C.length;j++)B=B.filter(a=>{let q=a&C[j];for(let l=0;l<3;l++)q&=q-1;if(q){C.push(a);return false}return true})}return [v,d,t,M[i]]})}
}

'use strict';
// PP candidate reduction, e=6 or 7, actual Johnson adjacency.
function solve(boards){
const hkey=(d,h)=>d*10+h;
let near={};
for(let k of [1,2,3,4]){
 const L=new Set();
 for(let {A,hits:Z} of boards[k])for(let H of Z){
    let r=hits(A,H);
    if(r.S.some(([v,d,t,h])=>t!==1))throw Error('unexpected disconnected near role');
    L.add(r.S.map(([v,d,t,h])=>hkey(d,h)).sort((a,b)=>a-b).join(','));
 }
 near[k]=Array.from(L,y=>y.split(',').map(Number));
}
let ledger=[];
function run(G,roles,x){
  let k=G.length,M=roles.flat().reduce((s,w)=>s+Math.floor(w/10)-1,0),budget=28+x-M;
  if(budget<0)return;
  let exact=G.reduce((s,n)=>s+(n<0?-n:n-1),0)===9;
  let need=[],R=roles.map(L=>[0,...new Set(L)]),mult=roles.map((L,i)=>R[i].map(r=>L.filter(z=>r===z).length));
  let opt=[[],[],[]]; // shared, P-only, ordinary
  function role(i,d,t,h,bits,core,full){
    if(i===k){
       if(exact&&h>4)return;
       let loss=0;
       if(d>=2&&!(t===1&&full&&d<=3)&&(loss=d+t-3)<=budget)opt[0].push({d,t,h,bits,core,loss,r:need.slice()});
       if(d>=3&&(loss=d+t-6)>=0&&loss<=budget)opt[1].push({d,t,h,bits,core,loss,r:need.slice()});
       if(d>=4&&(d!==4||t===4)&&(d!==5||t>=3)&&(!core||d>=6)&&(loss=d+t-8)>=0&&loss<=budget)opt[2].push({d,t,h,bits,core,loss,r:need.slice()});
       return;
    }
    R[i].forEach((w,z)=>{
      need[i]=z;
      let q=Math.floor(w/10);
      role(i+1,d+q,t+!!q,h+w%10,bits|(q?1<<i:0),core||(G[i]<0&&q===-G[i]),full||(G[i]<0&&q>0));
    });
  }
  role(0,0,0,0,0,false,false);
  let L=[],types=[];for(let [a,n] of [x,5-x,5-x,4+x].entries())for(let i=0;i<n;i++)types.push(a);
  let at=[],stats=[0,0,0,0,0];
  function visit(u,start,s){
    stats[0]++;
    if(u===x)stats[1]++;
    if(u===5)stats[2]++;
    if(u===10-x)stats[3]++;
    if(u===14){
      stats[4]++;
      if(s||mult.some(v=>v.some(n=>n)))throw Error('capacities');
      throw Error('survivor')
    }
    let a=types[u],O=opt[[0,1,1,2][a]];
    outer:for(let j=start;j<O.length;j++){
       let z=O[j];if(z.loss>s)continue;
       for(let i=0;i<k;i++)if(z.r[i]&&!mult[i][z.r[i]])continue outer;
       if(a===1||a===2){
          for(let i=0;i<u;i++)if((types[i]===0||types[i]===a)&&!(z.bits&L[i].bits))continue outer;
       }
       if(u===4||u===9-x){
         let P=[...L.slice(0,x),...L.slice(u-(4-x)),z];
         for(let i=0;i<k;i++){
           let V=P.map(r=>Math.floor(R[i][r.r[i]]/10)),cnt=v=>V.filter(w=>w===v).length;
           if(G[i]===1&&cnt(1)===5)continue outer;
           if(G[i]===2&&cnt(2)===4&&cnt(1))continue outer;
           if(G[i]===-3&&cnt(3)+Math.min(2,cnt(2))>=4)continue outer;
           if(G[i]===-4&&cnt(4)===3&&cnt(2))continue outer;
         }
       }
       L.push(z);
       for(let i=0;i<k;i++)if(z.r[i])mult[i][z.r[i]]--;
       visit(u+1,a===types[u+1]?j:0,s-z.loss);
       for(let i=0;i<k;i++)if(z.r[i])mult[i][z.r[i]]++;
       L.pop();
    }
  }
  visit(0,0,budget);
  ledger.push({G,x,M,roles,profiles:opt.map(L=>L.length),stats});
}
for(let G of [[-3,-3,-3,1,1,1],[-3,-3,-3,2,1],[-3,-3,-4,1,1],[-3,-3,2,2,2],[-3,-3,3,2,1],[-3,-3,4,1,1],[-3,-4,2,2,1],[-3,-4,3,1,1],[-4,-4,2,1,1]]){
 function add(T){
    if(T.length===G.length){for(let x=0;x<=4;x++)run(G,T,x);return}
    let k=G[T.length];if(k<0)add([...T,[...Array(3).fill(-11*k),...Array(-k).fill(21)]]);
    else for(let L of near[k])add([...T,L]);
 }
 add([]);
}
return {near,ledger};
}
if(typeof module!=='undefined')module.exports=solve;
solve