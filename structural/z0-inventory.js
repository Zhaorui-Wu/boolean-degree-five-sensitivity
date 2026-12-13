"use strict";
// Negative counts n1,n2,n3. Residual counts by actual signed coefficient values.
function inventory(){
 const rows=[],summary={};
 
 function tails(post,c0,row){
   if(!post.length){if(!c0)emit(row);return;}
   const [cost,...rest]=post;
   for(let i=0;i*cost<=c0;i++)tails(rest,c0-i*cost,row.concat(i));
 }
 function emit(row){
   let [n1,n2,n3,sm1,s0,s3,s4,tm3,tm2,t1,t2,p2,p3]=row;
   const c=n1+3*n2+6*n3,r=n1+n2+n3;
   const s=sm1+s0+s3+s4,ss=-sm1+3*s3+4*s4;
   const s2=16-ss-(14-s),s1=14-s-s2;
   const tm1=104-3*tm3-2*tm2+t1+2*t2,t0=364-tm1-tm3-tm2-t1-t2;
   const p1=104+n1+2*n2+3*n3-2*p2-3*p3,p0=2002-r-p1-p2-p3;
   if(Math.min(s1,s2,tm1,t0,p1,p0)<0)return;
   const R1=s0+s3+3*(sm1+s4),T=tm2+t1,D=tm3+t2,R3=T+3*D,R5=p2+3*p3;
   if(c+R1+R3+R5!==14)throw Error('cost');
   let a=5*r+R1+6*T+9*D+5*R5;
   let b=10*r+2*R1+9*T+18*D+10*R5;
   let i=Math.min(3*T,5*n2+s0+s3);
   let k=5*r+R1+3*R3+5*R5;
   if(a<42||b+i<84)return;
   let guards=b>=84?1:0;if(k>=42)guards=2;
   if(n3&&n1<6)return;
   let id=[n1,n2,n3].join(',');
   let H=summary[id]||={residual:14-c,primary:0,special:0,full:0};
   H.primary++;if(guards>=1)H.special++;if(guards>=2)H.full++;
   rows.push(row.concat(guards));
 }
 for(let n3=0;n3<=2;n3++)for(let n2=0;n2<=4;n2++)for(let n1=0;n1<=14;n1++){
    let c=n1+3*n2+6*n3;if(c<9||c>14)continue;
    tails([3,1,1,3,3,1,1,3,1,3],14-c,[n1,n2,n3]);
 }
 const live=rows.filter(x=>x[13]===2&&x[2]===0&&!(x[0]===3&&x[1]===2));
 let survivors={};
 for(let row of live){let k=row.slice(0,3).join(',');survivors[k]=(survivors[k]||0)+1;}
 if(live.length!==654)throw Error('inventory mismatch');
 return {columns:"n1 n2 n3 s-1 s0 s3 s4 t-3 t-2 t1 t2 q2 q3 guard".split(" "),summary,survivors,rows};
}
console.log(JSON.stringify(inventory()));
