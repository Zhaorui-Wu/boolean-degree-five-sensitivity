"use strict";
function verifyPPP(){
 const C=1<<11,D=1<<12,X=2047,W=X^3,Q=C|D|3,
   bits=m=>{let L=[];for(;m;m&=m-1)L.push(m&-m);return L;},
   faces=m=>bits(m).map(x=>m^x),
   pick=(m,k)=>{let a=[];for(let t=m;t;t=(t-1)&m)if(bits(t).length===k)a.push(t);return a;},
   perm=t=>t?bits(t).flatMap(x=>perm(t^x).map(u=>[x,...u])):[[]],
   pairs=pick(8191,2),Rset=pick(W,3).map(r=>faces(r).map(x=>x|3)),
   side=pick(X,5).map(faces),p2=new Map(pick(8191,4).map(x=>[x,pick(x,2)]));
 function atlas(anchor,low,B,F,opp) {
   const h=anchor===C?D:C,rows=[];
   for(let p of faces(B))for(let pole of bits((3|h)^low))rows.push(anchor|pole|p);
   for(let p of faces(F))rows.push(anchor|low|p);
   const f=bits(F);
   for(let i=1;i<=7;i++){
     let q=anchor;
     for(let j=0;j<3;j++)q|=i>>j&1?opp[j]:f[j];
     rows.push(q);
   }
   return rows;
 }
 let out=[];
 for(let mode of [D,2]){
   let First=atlas(C,mode,28,224,[256,512,1024]),N=mode===D?224:28;
   let H={low:mode,maps:0,boundary:{},leaves:[0,0],r:[0,0],survive:[0,0]};
   for(let single of [1,2,C])for(let free of pick(W^N,3))for(let opp of perm(W^N^free)){
     let [B,F]=single===C?[free,N]:[N,free],Second=atlas(D,single,B,F,opp);
     let K=[...new Set(First.concat(Second))];if(K.length!==29)throw Error("atlas");
     H.maps++;
     let L=new Set();
     function toggle(t){if(!L.delete(t))L.add(t)}
     for(let q of K)for(let t of faces(q))toggle(t);
     if([...L].some(t=>t>X))throw Error("inside");
     H.boundary[L.size]=(H.boundary[L.size]||0)+1;
     const added=[],seen=new Set();
     function leaf(){
        let id=added.slice().sort((a,b)=>a-b).join();
        if(seen.has(id))return;seen.add(id);
        let k=added.length-4;
        H.leaves[k]++;
        const A=K.concat(added),cnt=new Int8Array(8192);
        function add(q,n){for(let p of p2.get(q))cnt[p]+=n}
        for(let q of A)add(q,1);add(Q,-2);
        for(let R of Rset){
           if(R.some(x=>A.includes(x)))continue;
           H.r[k]++;
           for(let q of R)add(q,2);
           if(pairs.every(p=>cnt[p]===0||cnt[p]===1||cnt[p]===4||cnt[p]===5))H.survive[k]++;
           for(let q of R)add(q,-2);
        }
     }
     function go(left){
        if(L.size>4*left)return;
        if(!L.size){
          if(!left)leaf();
          if(left===5)for(let row of side){added.push(...row);leaf();added.length=0;}
          return;
        }
        const t=Math.min(...L);
        for(let x of bits(X^t)){
           let q=t|x;
           if(added.includes(q))continue;
           added.push(q);for(let g of faces(q))toggle(g);
           go(left-1);
           added.pop();for(let g of faces(q))toggle(g);
        }
     }
     go(4);go(5);
   }
   out.push(H);
 }
 return out;
}
if(typeof process!=="undefined")console.log(JSON.stringify(verifyPPP()));