"use strict";
function search(mode){
 const ids=Array.from({length:14},(_,i)=>1<<i);
 const pop=new Uint8Array(16384);for(let i=1;i<16384;i++)pop[i]=pop[i&(i-1)]+1;
 const T=[7,56,448],P=[(1<<9)|(1<<10)|(1<<11),(1<<9)|(1<<10)|(1<<12),(1<<11)|(1<<12)|(mode?4:8192)],B=T.map((t,i)=>t|P[i]),C=[];
 for(let i=0;i<3;i++)for(let x=P[i];x;x&=x-1)C.push(B[i]^(x&-x));
 const R=Array(14).fill(3),ear=new Int8Array(14),M=new Int8Array(14),D=new Int8Array(14),A=new Int8Array(14),S=new Int16Array(5),pairs=Array.from({length:14},()=>new Int8Array(14));
 R[13]=4;
 for(let i=0;i<14;i++){
  let a=0;for(let b of B)if(b&ids[i]){A[i]|=1<<B.indexOf(b);a|=b;R[i]--;}
  D[i]=4*R[i]+(a?pop[a]-1:0)-((mode&&(i===2||i===13))?0:11);
  if(i>=1&&i<9&&i%3)ear[i]=1;
 }
 if(mode)ear[2]=0;
 ear[10]=1;
 if(R.reduce((a,b)=>a+b)!==25)throw Error('R');
 let opt=R.map(k=>Array.from({length:32},(_,i)=>i).filter(x=>pop[x]===k));
 let stats={mode,r:R,N:0,D:0,leaf:0,depth:Array(15).fill(0)},witness=[];
 function leaf(){
  stats.leaf++;
  let Q=C.concat([...S]);
  for(let i=0;i<14;i++)for(let j=0;j<i;j++)if(i>=9&&pop[Q[i]&Q[j]]>3)return;
  stats.N++;
  for(let i=0;i<14;i++)for(let j=0;j<i;j++)if(!(Q[i]&Q[j])){
   let w=Q[i]|Q[j];if(!Q.some((y,l)=>l!==i&&l!==j&&!(y&~w)))return;
  }
  stats.D++;
  if(witness.length<8)witness.push(Q);
 }
 function rec(i){
  stats.depth[i]++;
  if(i===14)return leaf();
  let less=ear[i]?M[i-1]:0,required=0,free=0,tie=0;
  for(let j=0;j<5;j++){
   if(pop[S[j]]+14-i<5)return;
   if(pop[S[j]]+14-i===5)required|=1<<j;
   if(pop[S[j]]<5)free|=1<<j;
   if(j&&S[j-1]===S[j])tie|=1<<j;
  }
  outer:for(let m of opt[i]){
   if(m<less||required&~m||m&~free||tie&m&~(m<<1))continue;
   let budget=D[i];
   for(let j=0;j<i;j++){
    let hit=pop[m&M[j]];
    if(hit&&!(A[i]&A[j]))hit--;
    if(hit>D[j]||(budget-=hit)<0)continue outer;
    pairs[i][j]=hit;
   }
   for(let j=0;j<i;j++)D[j]-=pairs[i][j];
   let old=D[i];D[i]=budget;M[i]=m;
   for(let j=0;j<5;j++)if(m>>j&1)S[j]|=1<<i;
   rec(i+1);
   for(let j=0;j<5;j++)if(m>>j&1)S[j]^=1<<i;
   D[i]=old;for(let j=0;j<i;j++)D[j]+=pairs[i][j];
  }
 }
 rec(0);
 return {stats,witness};
}
console.log(JSON.stringify([search(0),search(1)]));
