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

function verify(boards){
 let out={};
 for(let k of [1,2,3,4,5,6,7]){
   let stats={boards:0,branches:0,repairs:0,max4:0,classes:{},roles:{}};
   for(let {A,hits:choices} of boards[k])for(let H of choices){
     stats.boards++;
     let {visits,unique,S}=hits(A,H);
     stats.branches+=visits;stats.repairs+=unique;
     if(S.some(([v,d,t,h])=>h>4))continue;
     stats.max4++;
     let b=S.filter(([v,d,t])=>d===6&&t===1).length;
     let M=S.reduce((s,[v,d,t])=>s+d-t,0);
     let key=[M,b].join(':');
     stats.classes[key]=(stats.classes[key]||0)+1;
     for(let [v,d,t,h] of S){
       let role=[d,t].join(':');
       stats.roles[role]=Math.min(stats.roles[role]??99,h);
     }
   }
   out[k]=stats;
 }
 return out;
}
if(typeof module!=='undefined')module.exports=verify;
verify