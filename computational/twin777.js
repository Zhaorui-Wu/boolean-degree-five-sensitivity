'use strict';
// Two 777/27 anchors, integer parity certificate. No solver or dual vectors.
function twin777(){
 const pc=m=>{let n=0;for(;m;m&=m-1)n++;return n},all=Array.from({length:128},(_,i)=>i);
 const pairs=all.filter(x=>pc(x)===2),trip=all.filter(x=>x<64&&pc(x)===3),
   faces=all.filter(x=>pc(x)===4),basis=faces.filter(x=>x<64);
 const flag=(x,e)=>+( (e&~x)===0 );
 const proj=all.map(x=>pairs.reduce((z,e,i)=>z|(flag(x,e)<<i),0));
 const F=[],E=[3,5,10,20,24];
 for(let V of all)if(pc(V)===5){
   const start=V&-V;
   function visit(x,left,Z){
     if(!left){if((Z[0]^start)<x)F.push(Z.concat(x|start));return}
     for(let a=left;a;a&=a-1){let y=a&-a;visit(y,left-y,Z.concat(x|y))}
   }
   visit(start,V-start,[]);
 }
 let odd=0,tested=0,hits=0,doubles=0,matches=0;
 for(let h=0;h<1<<basis.length;h++){
    let A=basis.filter((q,k)=>h>>k&1);
    for(let t of trip)if(A.reduce((n,q)=>n+flag(q,t),0)&1)A.push(t|64);
    if(A.length!==13)continue;
    odd++;
    let S=null,base=pairs.map(e=>A.reduce((n,q)=>n+flag(q,e),0)+3*Number(E.includes(e)));
    for(let R of F){
       tested++;let b=0,target=0;
       for(let i=0;i<pairs.length;i++){
          let z=base[i]+3*Number(R.includes(pairs[i]));
          b+=z&1;target|=((z>>1)&1)<<i;
       }
       if(b!==16)continue;
       hits++;
       if(!S){
          S=new Set();
          for(let a=0;a<10;a++)for(let b=a+1;b<11;b++)
          for(let c=b+1;c<12;c++)for(let d=c+1;d<13;d++)
             S.add(proj[A[a]]^proj[A[b]]^proj[A[c]]^proj[A[d]]);
       }
       for(let D of faces)if(!A.includes(D)){
          doubles++;
          if(S.has(target^proj[D]))matches++;
       }
    }
 }
 if(matches)throw Error("compatible signatures");
 return {rims:F.length,states:1<<basis.length,odd,tested,hits,doubles,matches};
}
if(typeof module!=='undefined'&&module.exports)module.exports=twin777;
twin777;