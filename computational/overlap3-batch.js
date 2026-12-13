'use strict';
// Partition only the right-hand aligned records. All cross-role turns,
// assignments and residual solves for a record stay in the same part.
function batch(source,m,n,parts=8,observe=(i,info)=>{}){
 const [prepare,checkSurfaces,solve]=eval(source+';[prepare,checkSurfaces,solve]');
 let A=prepare(m),B=(m==n?A:prepare(n)),N=B.pack.length/12;
 let agg=null;
 for(let i=0;i<parts;i++){
   let lo=Math.floor(N*i/parts),hi=Math.floor(N*(i+1)/parts);
   let D=solve(A.C,m,A.pack,B.C,n,B.pack.slice(12*lo,12*hi),Infinity,Infinity);
   if(D.exceptions.length)throw Error('residual');
   delete D.r.index;delete D.r.elapsed;
   observe(i,{lo,hi,...D});
   if(!agg){agg=D;continue;}
   if(D.r.A!=agg.r.A||D.r.distinct!=agg.r.distinct)throw Error('mismatched left partition');
   for(let k of ['E','raw','ok','passed'])agg.r[k]+=D.r[k];
   for(let k=0;k<5;k++)agg.r.stats[k]+=D.r.stats[k];
   for(let k of ['hist','counts'])for(let j=0;j<D[k].length;j++)agg[k][j]+=D[k][j];
   for(let [k,v] of Object.entries(D.byKnown))agg.byKnown[k]=(agg.byKnown[k]||0)+v;
   agg.mx=Math.max(agg.mx,D.mx);agg.terminalRecords.push(...D.terminalRecords);
 }
 return {m,n,surfaces:checkSurfaces(),left:A.stats,right:B.stats,...agg};
}
if(typeof module!=='undefined'&&module.exports)module.exports=batch;
batch;