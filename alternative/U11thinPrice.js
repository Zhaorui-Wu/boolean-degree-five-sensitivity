(()=>{
"use strict";
// K: arbitrary connected components; J: full-cycle lengths.
// flag=true restricts to disjoint cycle cores.
const sheet=[
[[],[3,3,5],false,[2,24,-12,-9,-12,-9,-18,-9]],
[[],[3,4,4],false,[1,13,-7,-5,-8,-5,-8,-5]],
[[1],[3,3,4],false,[1,11,0,-5,-5,-6,-5,-6,-3,3,0]],
[[1],[5,5],false,[1,11,0,-8,-3,-8,-5,3,0]],
[[2],[3,3,3],true,[1,9,0,-3,-3,-3,-3,-3,-3,3,0]],
[[2],[4,5],false,[1,11,0,-6,-3,-8,-5,1,2]],
[[3],[3,5],false,[2,22,-2,-10,-10,-16,-6,4,1]],
[[3],[4,4],false,[2,23,-2,-13,-7,-16,-10,3,2]],
[[4],[3,4],false,[3,34,-4,-16,-15,-19,-10,4,2]],
[[5],[3,3],false,[4,44,-4,-20,-16,-24,-16,6,3]],
[[6],[5],false,[4,44,-6,-32,-12,6,1]],
[[7],[4],false,[4,44,-6,-24,-12,6,1]],
[[8],[3],false,[2,21,-3,-9,-6,3,0]],
[[3,3],[5],false,[1,10,-1,-1,-7,-3,2,0,2,0]]
];
function price(d,t,c,p) {
 if(d===1)return 8;
 if(d===2)return p?8:t===1?6:5;
 if(d===3)return c===3?6:t<=2?5:3;
 if(d===4)return t===1?5:t<=3?3:0;
 return d===5&&t<=2?3:0;
}

function rows(K,J,disjoint=false) {
 let right=[14,...K.map(k=>5*k),...J.flatMap(j=>[3,j]),...K.flatMap(k=>[-k-4,-2*k-6])];
 let L=[];function col(i,w,d,t,c,p) {
   if(i===J.length){
     function tail(h,E,G,u,v){
       if(h===K.length){if(u>0)L.push([[1,...E,...w,...G],price(u,v,c,p)]);return;}
       for(let a=0;a<=K[h];a++)for(let b=a?1:0;b<=a;b++)tail(h+1,E.concat(a),G.concat(-b,-Math.min(2,a)),u+a,v+b);
     }
     tail(0,[],[],d,t);return;
   }
   col(i+1,w.concat(0,0),d,t,c,p);
   if(!(disjoint&&c))col(i+1,w.concat(1,0),d+J[i],t+1,J[i],p);
   col(i+1,w.concat(0,1),d+2,t+1,c,p+1);
 }
 col(0,[],0,0,0,0);
 return {L,right};
}

function verify() {
 let out=[];
 for(let [i,[K,J,disjoint,[m,...y]]] of sheet.entries()) {
    if(K.concat(J).reduce((u,v)=>u+v,0)!==11)throw Error("weight");
    let {L,right}=rows(K,J,disjoint);
    if(y.length!==right.length||!(m>0)||y.slice(1+K.length+2*J.length).some(x=>x<0))throw Error('format');
    const dot=v=>v.reduce((u,x,i)=>u+y[i]*x,0);
    let slack=L.map(([v,h])=>m*h-dot(v)),sum=dot(right);
    if(Math.min(...slack)<0||sum<=45*m)throw Error('failed '+i);
    out.push({i,K,J,disjoint,columns:L.length,sum,den:m,gap:sum-45*m});
 }
 return out;
}
if(typeof module!=='undefined')module.exports=verify;
return verify;
})()