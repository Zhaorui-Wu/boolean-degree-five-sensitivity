"use strict";
// The main D3000 or M3000 source can also be run directly; this driver
// restricts comparisons only by a half-open interval of right records.
function pairedReplay(source, rightIndex, key='D3000', encoded=null) {
 if(!['D3000','M3000'].includes(key))throw Error('inventory');
 const [sets,collect,encode,decodePack,fnv,monitor,checkSurfaces]=eval(source+';[sets,collect,encode,decodePack,fnv,monitor,checkSurfaces]');
 const {W,Z,M,info}=sets(),surfaces=checkSurfaces();
 function generate(left) {
   let C=left?collect(Z.slice(0,M)):collect(Z,M);
   if(C.report.cut||C.packed.length!==11*C.report.matched)throw Error('pack');
   if(decodePack(encode(C.packed))!==C.packed)throw Error('encode');
   return C.packed;
 }
 const Q=encoded?decodePack(encoded[2]):generate(false);
 const P=key==='M3000'?Q:encoded?decodePack(encoded[1]):generate(true);
 if(fnv(Q)!=='e1735530'||(P!==Q&&fnv(P)!=='44cfe7ef')||Q.length!==11*87761||P.length!==11*(key==='M3000'?87761:47422))throw Error('hash/length');
 let result=[];
 for(let i of rightIndex){
    let a=i*11000,b=Math.min(a+11000,Q.length/11);
    if(!Number.isInteger(i)||a<0||a>=b)throw Error('index');
    let r=monitor(W,Z,P,Q.slice(11*a,11*b),0,Infinity,Infinity,true);
    if(r.ex||r.counts[3]||r.counts[4]||r.term.length)throw Error('unclosed');
    result.push({i,a,b,...r});
 }
 return {key,surfaces,info,result};
}
if(typeof module!=='undefined'&&module.exports)module.exports=pairedReplay;
pairedReplay;