
'use strict';
const pc=x=>{let c=0;for(;x;x&=x-1)c++;return c};
const bits=x=>{let a=[];for(;x;x&=x-1)a.push(x&-x);return a};
const V=bits(4095), [p,q,z,x]=V, k=2048, P=15,W=240,E=2032, Y=bits(E), A=bits(2047);
const pairs=m=>bits(m).flatMap(a=>bits(m&(a-1)).map(b=>a|b));
const F=m=>bits(m).map(a=>a^m);
const paths=(t,a,b,S)=>{
 let O=[];
 for(let c of bits(S)){
   O.push([t|a|c,t|c|b]);
   for(let d of bits(S^c))O.push([t|a|c,t|c|d,t|d|b]);
 }
 return O
};
const match=S=>{
 if(!S)return [[]];
 let a=S&-S;return bits(S^a).flatMap(b=>match(S^a^b).map(m=>[a|b,...m]))
}
function all(L){
 let [u,v,t]=L,G=[],out=[],nY=u+v+t;
 function path(B){
  for(let i=0;i+1<B.length;i++)G.push(B[i]|B[i+1]);
 }
 path([x,Y[0],...Y.slice(4,u+2),Y[1],x]);
 path([x,Y[2],...Y.slice(u+2,u+v),Y[3],x]);
 if(t)path([...Y.slice(4),Y[4]]);
 if(G.length!==nY+2||G.some(a=>pc(a)!==2))throw Error('graph');
 let choices=[[p,x,z,q|E],[q,x,z,p|E],[z,p,q,x|E]].map(args=>paths(...args));
 let tally={path:0,eligible:0,nodes:0,complete:0};
 function extend(T,used,i){
   if(i<3){
      let a=1<<i;
      for(let L of choices[i]){
         if(T.some(t=>t&a&&!L.includes(t))||L.some(t=>t&used&&!T.includes(t)))continue;
         extend([...new Set([...T,...L])],used|a,i+1);
      }
      return;
   }
   tally.path++;
   const d=new Int8Array(4096),R=T.slice();
   for(let t of T){
     for(let y of bits(t&E))if(++d[y]>5)return;
     for(let h of F(t))if(h&E&&++d[h]>2)return;
   }
   for(let y of Y)for(let c of bits(P|k))if(d[y|c]===1)return;
   tally.eligible++;
   function go(){
     tally.nodes++;
     let e=pairs(E).find(e=>d[e]===1);
     if(!e){
        if(Y.some(y=>d[y]&&d[y]<4))return;
        tally.complete++;out.push(R.filter(t=>!(t&k)));return;
     }
     for(let u of bits(E^e)){
        let h=e|u;
        if(R.includes(h)||bits(h).some(y=>d[y]===5)||F(h).some(f=>d[f]===2))continue;
        R.push(h);for(let m of [...F(h),...bits(h)])d[m]++;
        go();
        R.pop();for(let m of [...F(h),...bits(h)])d[m]--;
     }
   }
   go();
 }
 for(let M of match(p|q|W))extend([...G.map(e=>k|e),...M.map(e=>x|e)],k|x,0);
 return {L,G,tally,out}
}
const shapes=[[2,4,0],[3,3,0],[2,5,0],[3,4,0],[2,2,3]];

function verifyCleanFour(){
 let Z=shapes.map(s=>all(s)),M=x|Y[2]|Y[3];
 if(Z.slice(1).some(s=>s.out.length))throw Error('unexpected shape');
 if(Z[0].out.length!==2||Z[0].out.some(A=>!A.includes(M)))throw Error('missing common positive');
 if(!Z[0].G.includes(x|Y[2]))throw Error('missing common edge');
 return {M,Z};
}
if(typeof process!=='undefined')console.log(JSON.stringify(verifyCleanFour()));