// Append after soleP.js, soleP-vec.js, soleP-tree.js.
// Example: for(let j=6;j<=9;j++)for(let i=6;i<=j;i++)console.log(verifySoleP(i,j).s)
function verifySoleP(i,j,opt={}){
 let B=block(i,j),K=B.L.length,lo=opt.lo??0,hi=opt.hi??K,primary=!!opt.primary,rows=[],keys=[],
  s={i,j,L:hi-lo,rows:0,skip:0,mid:0,end:0,empty:0,energy:0,step:[0,0,0,0,0,0],pGap:1e15,tails:0},run;
 if(lo<0||hi>K||hi<lo)throw Error("range");
 if(!primary){Object.assign(s,{minvec:1e15,ex:0});run=vecall(i,j)}
 for(let h=lo;h<hi;h++)for(let m=6;m<=10;m++){
   let x=B.row(h,m);rows.push(x);s.rows++;
   if(x[2]==="blocked"){if(j!==10&&m>=j&&B.L[h].n!==10)throw Error("skip");s.skip++;continue}
   s.mid+=x[2];s.end+=x[3];s.empty+=x[4];s.energy+=x[5];for(let k=0;k<6;k++)s.step[k]+=x[6+k];
   if(x[12]<=0)throw Error("gap");s.pGap=Math.min(s.pGap,x[12]);
   let t=x[13]?x[13].split('.'):[];s.tails+=t.length;
   if(x.slice(4,12).reduce((a,b)=>a+b,0)+t.length!==x[3])throw Error("tally");
   for(let c of t){
      if(primary){keys.push([h,m,c]);continue}
      let [k,g]=run(h,m,c);keys.push([h,m,c,k,g]);
      if(g>0)s.minvec=Math.min(s.minvec,g);else s.ex++;
   }
 }
 let ct=primary?[]:confirmSoleP(i,j,keys.filter(x=>x[4]<=0));
 return {s,rows,keys,ct};
}
function confirmSoleP(i,j,residual){
 let tree=trees(i,j),ct=[];
 for(let [h,m,c] of residual){
   let z=tree(h,m,c,6000);
   if(z.length!==2||!z.every(t=>t.ok&&t.nodes===2*t.leaves-1&&t.low>0))throw Error('unresolved '+[i,j,h,m,c]);
   ct.push([h,m,c,z]);
 }
 return ct;
}