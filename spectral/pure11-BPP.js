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
let near={};
for(let k=1;k<=5;k++){
 const L=new Set();
 for(let {A,hits:Z} of boards[k])for(let H of Z){
   let r=hits(A,H);
   L.add(r.S.map(([v,d,t,h])=>d*100+t*10+h).sort((a,b)=>a-b).join(','));
 }
 near[k]=Array.from(L,y=>y.split(',').map(Number));
}
let ledger=[];
const deg=r=>Math.floor(r/100),cnt=r=>Math.floor(r/10)%10;
function run(G,roles,u,z,a,b){
 let j=z+u,y=a+b,k=G.length,gg=G.join(','),M=roles.flat().reduce((s,v)=>s+deg(v)-cnt(v),0);
 let types=[];for(let [w,n] of [[3,z],[7,u],[5,a],[6,b],[1,5-j-a],[2,5-j-b],[4,3-u-y],[0,1+y+z+2*u]])for(let i=0;i<n;i++)types.push(w);
 if(types.length!==14)throw Error('invalid');
 let lim=[8,6,6,3+(j<=2),4,3,3,2];
 let budget=110-types.reduce((s,w)=>s+lim[w],0)-M;
 if(budget<0)return;
 let exact=G.reduce((s,n)=>s+(n<0?-n:n-1),0)===9;
 let R=roles.map(L=>[0,...new Set(L)]),mult=roles.map((L,i)=>R[i].map(w=>L.filter(z=>z===w).length));
 let opt=Array.from({length:8},()=>[]),need=[];
 function enumerate(i,d,t,h,bits,core,full){
   if(i===k){
      if(exact&&h>4)return;
      for(let w=0;w<8;w++){
         let loss=d+t-lim[w];if(loss<0||loss>budget)continue;
         if(!w&&(d<4||d===4&&t!==4||d===5&&t<3||core&&d<6))continue;
         if((w===1||w===2||w===4)&&(d<3||core&&d<4))continue;
         if((w===3||w===5||w===6)&&d<2)continue;
         if(w===3&&t===1&&full&&d<=3)continue;
         if(w===7&&!d)continue;
         opt[w].push({d,t,h,bits,core,loss,r:need.slice()});
      }
      return
   }
   R[i].forEach((v,z)=>{
      need[i]=z;
      enumerate(i+1,d+deg(v),t+cnt(v),h+v%10,bits|(v?1<<i:0),core||(G[i]<0&&deg(v)===-G[i]),full||(G[i]<0&&!!v))
   });
 }
 enumerate(0,0,0,0,0,false,false);
 let L=[],stats=[0,0,0,0],last=[0,types.lastIndexOf(1),types.lastIndexOf(2)];
 for(let p of [1,2])last[p]=types.reduce((s,w,i)=>w&p?i:s,-1);
 function visit(v,start,s){
   stats[0]++;if(v===10-j)stats[1]++;if(v===13-y-z-2*u)stats[2]++;
   if(v===14){
     if(s||mult.some(X=>X.some(n=>n)))throw Error('capacity');
     stats[3]++;
     throw Error('survivor');
     return;
   }
   let w=types[v],O=opt[w];
   outer:for(let e=start;e<O.length;e++){
      let r=O[e];if(r.loss>s)continue;
      for(let i=0;i<k;i++)if(r.r[i]&&!mult[i][r.r[i]])continue outer;
      for(let i=0;i<v;i++){
         let m=w&types[i];
         if((m===1||m===2)&&!(r.bits&L[i].bits))continue outer;
      }
      for(let p of [1,2])if(v===last[p]){
         let P=[...L.filter((x,i)=>types[i]&p),r];
         for(let i=0;i<k;i++){
            let V=P.map(r=>deg(R[i][r.r[i]])),num=c=>V.filter(w=>w===c).length;
            if(G[i]===1&&num(1)===5)continue outer;
            if(G[i]===2&&num(2)===4&&num(1))continue outer;
            if(G[i]===-3&&num(3)+Math.min(2,num(2))>=4)continue outer;
            if(G[i]===-4&&num(4)===3&&num(2))continue outer;
         }
      }
      L.push(r);for(let i=0;i<k;i++)if(r.r[i])mult[i][r.r[i]]--;
      visit(v+1,w===types[v+1]?e:0,s-r.loss);
      for(let i=0;i<k;i++)if(r.r[i])mult[i][r.r[i]]++;
      L.pop()
   }
 }
 visit(0,0,budget);
 ledger.push([G,[u,z,a,b],M,budget,stats]);
}
for(let G of [[-3,-3,-3,2],[-3,-3,-4,1],[-3,-3,3,2],[-3,-3,4,1],[-3,-4,2,2],[-3,-4,3,1],[-4,-4,2,1],[-3,5,3],[-3,4,4]]){
 function add(T){
   if(T.length===G.length){
     for(let u=0;u<=3;u++)for(let z=0;z+u<=4;z++)
     for(let a=0;a+u<=3&&a+z+u<=5;a++)for(let b=a;a+b+u<=3&&b+z+u<=5;b++)run(G,T,u,z,a,b);
     return
   }
   let k=G[T.length];if(k<0)add([...T,[...Array(3).fill(-101*k+10),...Array(-k).fill(211)]]);
   else for(let L of near[k])add([...T,L])
 }
 add([])
}
return ledger
}
if(typeof module!=='undefined')module.exports=verify;
verify