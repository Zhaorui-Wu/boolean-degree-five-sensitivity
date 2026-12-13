// Same entry as sole-check.js but append after sole.js + sole-universal.js + sole-tree-core.js.
const vectorKeys=[[6,6,0,7,"escgi"],[6,6,0,8,"1355lg"],[6,6,0,8,"4d6pda"],[7,7,9,6,"7eb9"],[7,8,12,7,"393te5u"],[7,8,12,8,"1r0e1i"],[7,8,18,6,"489pz"],[7,8,18,7,"ps6pn6"],[7,8,18,8,"q0mh7e"],[7,8,18,8,"1ieblg"],[8,8,39,7,"cw7txk"],[8,8,39,8,"1qjazu"],[8,8,41,7,"393v4ps"],[8,8,41,8,"13rmty"],[8,8,87,6,"5au83"],[8,8,87,6,"ijut"]];
function soleTailVerifier(i,j){
 let check=vecall(i,j),tree=trees(i,j),limit=i===7&&j===7?8000:2000;
 return (h,m,c)=>{
    if(vectorKeys.some(z=>z[0]===i&&z[1]===j&&z[2]===h&&z[3]===m&&z[4]===c)){
       let g=c==="7eb9"?Math.min(...lastSole()):check(h,m,c)[1];
       if(!(g>0))throw Error("unresolved vector "+[i,j,h,m,c]);
       return [h,m,c,g,0];
    }
    let t=tree(h,m,c,limit);
    if(t.length!==2||!t.every(z=>z.ok&&z.nodes===2*z.leaves-1&&z.low>0))throw Error('unresolved '+[i,j,h,m,c]);
    return [h,m,c,-t[0].nodes-t[1].nodes,Math.min(t[0].low,t[1].low)];
 };
}
function vectorSole(){
 let V=[];
 for(let [i,j,h,m,c] of vectorKeys)V.push([i,j,...soleTailVerifier(i,j)(h,m,c)]);
 return V;
}
function verifySole(i,j,opt={}){
 let B=block(i,j),K=B.L.length,lo=opt.lo??0,hi=opt.hi??K,primary=!!opt.primary,rows=[],keys=[],
  s={i,j,L:hi-lo,rows:0,skip:0,mid:0,end:0,empty:0,energy:0,step:[0,0,0,0,0,0],pGap:1e15,tails:0},
  run;
 if(lo<0||hi>K||hi<lo)throw Error("range");
 if(!primary){Object.assign(s,{vec:0,ct:0,ex:0,minvec:1e15,mintree:1e15,nodes:0});run=soleTailVerifier(i,j)}
 for(let h=lo;h<hi;h++)for(let m=6;m<=10;m++){
   let x=B.row(h,m);rows.push(x);s.rows++;
   if(x[2]==="blocked"){if(j!==10||m!==10)throw Error("skip");s.skip++;continue}
   s.mid+=x[2];s.end+=x[3];s.empty+=x[4];s.energy+=x[5];for(let k=0;k<6;k++)s.step[k]+=x[6+k];
   if(x[12]<=0)throw Error("gap");s.pGap=Math.min(s.pGap,x[12]);
   let t=x[13]?x[13].split('.'):[];s.tails+=t.length;
   if(x.slice(4,12).reduce((a,b)=>a+b,0)+t.length!==x[3])throw Error("tally");
   for(let c of t){
      if(primary){keys.push([h,m,c]);continue}
      let z=run(h,m,c);keys.push(z);
      if(z[3]>0){s.vec++;s.minvec=Math.min(s.minvec,z[3])}
      else{s.ct++;s.nodes-=z[3];s.mintree=Math.min(s.mintree,z[4])}
   }
 }
 return {s,rows,keys};
}
// For selected independent tail replays use keys=JSON.parse(sole-universal-keys.json).
// Explicit key list selects a proof path, never rejection by itself.
function confirmTails(keys,opt={}){
 let s={vec:0,tree:0,nodes:0,minvec:1e15,mintree:1e15},match=opt.filter||(()=>true);
 for(let [i,j,R] of keys){
   let go=null;
   for(let z of R){
     if(!match(i,j,...z))continue;
     if(!go)go=soleTailVerifier(i,j);
     let out=go(z[0],z[1],z[2]);
     if(out[3]!==z[3]||out[4]!==z[4])throw Error('diagnostic mismatch '+[i,j,z[0],z[1],z[2]]);
     if(out[3]>0){s.vec++;s.minvec=Math.min(s.minvec,out[3])}
     else{s.tree++;s.nodes-=out[3];s.mintree=Math.min(s.mintree,out[4])}
   }
 }
 return s;
}
