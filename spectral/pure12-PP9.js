'use strict';
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const range=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const pats=(n,k)=>range(1<<n).filter(u=>pop(u)===k);
function cc(R,m=(1<<R.length)-1){
 let n=0;
 while(m){
   n++;
   let a=m&-m;m^=a;
   for(;a;){
     let i=a&-a;a^=i;
     for(let h=m;h;h&=h-1){
       let j=h&-h;if(pop(R[31-Math.clz32(i)]&R[31-Math.clz32(j)])===4){m^=j;a|=j}
     }
   }
 }
 return n;
}
function cases(){
 let C=[];
 // [count,degree,t] grouped by H (4 shared), P, ordinary, concentrated implied.
 for(let D of [
   [[4,2,1],[2,4,2],[1,4,4],[2,5,3]],
   [[4,2,1],[1,3,3],[1,4,2],[3,5,3]],
   [[4,2,1],[2,3,3],[2,5,3],[1,6,2]],
   [[4,2,1],[2,3,3],[2,5,3]],
   [[3,2,1],[1,2,2],[2,3,3],[2,5,3]],
   [[4,2,1],[2,3,3],[1,5,3],[1,5,4]]
 ]){
   let A=D.flatMap(([n,d,t],g)=>range(n,()=>({g,d,t})));
   if(A.reduce((s,v)=>s+v.d,6*(14-A.length))!==60)throw Error('total');
   C.push(A)
 }
 return C;
}
function outer(A,K,cb){
 let k=K[0]+K[1],R=range(k,()=>0),X=[],Y=[],N=A.length,all=(1<<k)-1;
 let stats=[0,0,0,0,0];
 let left=(1<<K[0])-1;
 let opts=A.map(({d,t})=>range(all+1).filter(m=>{
   let w=pop(m);if(w>d)return false;
   if(t===1&&w&&(d!==w||((m&left)&&(m&~left))))return false;
   if(t===d&&((K[0]===2&&pop(m&left)===2)||(K[1]===2&&pop(m&~left)===2)))return false;
   return true;
 }));
 function step(i,start){
    stats[0]++;
    if(i===N){
       if(!R.every(r=>pop(r)===5)||new Set(R).size!==k)return;
       stats[1]++;
       if(cc(R)!==2||cc(R,(1<<K[0])-1)!==1||cc(R,all^((1<<K[0])-1))!==1)return;
       stats[2]++;
       for(let j=0;j<N;j++){
         let t=A[j].t-cc(R,X[j]), d=A[j].d-pop(X[j]);
         if(t<+(d>0)||t>d)return;
         Y[j]={d,t};
       }
       stats[3]++;
       for(let j=0;j<4;j++)for(let l=4;l<6;l++)if(!(X[j]&X[l])&&(!Y[j].d||!Y[l].d))return;
       stats[4]++;
       cb(R.slice(),X.slice(),Y.slice());
       return;
    }
    for(let m of opts[i]){
       if(m<start)continue;
       let ok=true;
       for(let j=0;j<k;j++){
         if((m>>j)&1)R[j]|=1<<i;
         if(pop(R[j])>5||pop(R[j])+N-i-1<5)ok=false;
       }
       X[i]=m;
       if(ok){
          for(let j=0;j<k&&ok;j++)for(let l=0;l<j;l++){
            let same=(j<K[0])===(l<K[0]),near=same&&K[+(j>=K[0])]===2;
            if(!same&&pop(R[j]&R[l])>=4)ok=false;
            if(near&&(pop(R[j]&~R[l])>1||pop(R[l]&~R[j])>1))ok=false;
          }
       }
       if(ok)step(i+1,A[i+1]?.g===A[i].g?m:0);
       for(let j=0;j<k;j++)R[j]&=~(1<<i);
    }
 }
 step(0,0);
 return stats;
}
function verify(){
 let ledger=[];
 for(let [i,A] of cases().entries())for(let K of [[1,1],[2,1],[3,1],[2,2]]){
    let leaves={},r=12-K[0]-K[1],b=14-A.length;
    let stats=outer(A,K,(R,X,Y)=>{
       let low=Y.reduce((s,z)=>s+(z.d===z.t?z.d:0),0);
       leaves[low]=(leaves[low]||0)+1;
       if(K[0]>2||low<r-(12-b))throw Error('outside survivor');
    });
    ledger.push({i,K,b,r,stats,leaves});
 }
 return ledger;
}
if(typeof module!=='undefined')module.exports=verify;
verify