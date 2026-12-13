
'use strict';
const pop=m=>{let n=0;while(m){m&=m-1;n++}return n},bit=(m,i)=>(m>>i)&1,arr=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i)),bits=m=>arr(12).filter(i=>bit(m,i));
const all=arr(12),B=63,P=4032,Y=3,Low=48;
function cases(cb){
 let stat=[0,0,0];
 for(let Q of [15,23,51,71,83,195]){
   if(pop(Q)!==4)throw Error('Q');
   let pairs=[];for(let i of bits(Q))for(let j of bits(Q))if(i<j&&j!==1)pairs.push((1<<i)|(1<<j));
   for(let z=0;z<32;z++)for(let l=0;l<2;l++)for(let tot=50;tot<=51;tot++){
      if((Low&Q)===Low&&!l)continue;
      let inactive=pairs.filter((e,i)=>bit(z,i)),d=pop(z);
      let need=tot-41-l+d;
      let lo=[],mult=arr(12,()=>0),eq=0;
      for(let e of inactive)for(let i of bits(e))mult[i]++;
      for(let i of all){
         let core=5- +(!l&&bit(Low,i));
         let b=i<2?2:i===4||i===5?0:1;
         let hard=bit(Q,i)?pop(Q&(i<6?P:B)):0;
         lo[i]=Math.max(hard,5-core+mult[i]+Math.ceil((b+mult[i])/2));
         if(i>6&&bit(Q,i)===bit(Q,i-1)&&!bit(Q,i))eq|=1<<i
      }
      let T=[[],[]],seq=[];
      function rec(i,start,w){
        if(i===start+6){
            if(!w)T[start?1:0].push(seq.slice());return
        }
        let n=0;for(let j=i+1;j<start+6;j++)n+=lo[j];
        for(let x=Math.max(lo[i],bit(eq,i)?seq[i-1]:0);x<=Math.min(6,w-n);x++){
           seq[i]=x;rec(i+1,start,w-x)
        }
      }
      rec(0,0,need);rec(6,6,need);
      stat[0]++;stat[1]+=T[0].length*T[1].length;
      for(let A of T[0])for(let C of T[1]){
         let r=A.concat(C.slice(6)),M=arr(12,()=>0),bad=false;
         for(let i=0;i<6&&!bad;i++){
            for(let j=6;j<12;j++){
               let e=(1<<i)|(1<<j),q=(e&~Q)===0;
               let bound=q?inactive.includes(e)?5:7:6;
               if(r[i]+r[j]<bound){
                  if(q){bad=true;break}
               }else{M[i]|=1<<j;M[j]|=1<<i}
            }
         }
         if(bad||all.some(i=>pop(M[i])<r[i]))continue;
         stat[2]++;
         if(cb)cb({Q,l,tot,need,r,M,inactive,mult});
      }
   }
 }
 return stat
}

function matrices(C,cb){
 let {Q,l,tot,need,r,M,inactive}=C,rem=r.slice(),A=arr(12,i=>((i<6?B:P)^(1<<i))&~(!l&&bit(Low,i)?Low:0));
 let ord=arr(6).sort((u,v)=>(pop(M[u])-r[u])-(pop(M[v])-r[v]));
 function go(k){
   if(k===6){if(rem.slice(6).some(x=>x))throw Error('sum');cb(C,A);return}
   let i=ord[k],must=bit(Q,i)?P&Q:0,candidates=0;
   for(let j=6;j<12;j++)if(rem[j]&&bit(M[i],j))candidates|=1<<j;
   for(let t=candidates;;t=(t-1)&candidates){
      if(pop(t)===r[i]&&!(must&~t)){
          A[i]|=t;for(let j of bits(t)){A[j]|=1<<i;rem[j]--}
          let ok=true;
          for(let j=6;j<12;j++){
             let n=0;for(let f=k+1;f<6;f++)n+=bit(M[ord[f]],j);
             if(rem[j]>n)ok=false;
          }
          if(ok)go(k+1);
          for(let j of bits(t)){A[j]^=1<<i;rem[j]++}
          A[i]^=t;
      }
      if(!t)break
   }
 }
 go(0)
}

let first=0,second=0,byQ={};
let ledger=cases(c=>matrices(c,({Q,l,tot,r,inactive},A)=>{
 let roots=all.filter(i=>r[i]!==1);
 if(roots.length!==2||roots[0]>=6||roots[1]<6)throw Error("not a pair of stars");
 let [u,v]=roots;
 if(!(Q&P)){
   if(inactive.length||r[u]!==5||r[v]!==5||bit(A[u],v))throw Error("type I");
   first++
 }else{
   if((Q&P)!==(1<<v)||!bit(Q,u)||r[u]!==6||r[v]!==6||inactive.length!==1||inactive[0]!==((1<<u)|(1<<v)))throw Error("type II");
   second++
 }
 byQ[Q]=(byQ[Q]||0)+1
}));
console.log(JSON.stringify({ledger,first,second,byQ}));
