
// Run: cat z1-near.js z1-catalog123.js z1-joint123.js | node
function jfit(C,F) {
 const ans=[];let minPriceCommon=999;let counters=[0,0,0,0,0,0];
 for(let [i,g] of C.entries()){

   let H=new Set(g), c=TT.filter(t=>!H.has(t)).map(t=>[V.filter(v=>!(t&v)&&faces(t|v).filter(e=>H.has(e)).length===2).length,t]).filter(x=>x[0]>0).sort((a,b)=>a[0]-b[0]);
   let D=deg(g),n=126+F-g.length;
   let lo=sum(c.slice(0,n).map(x=>x[0]));
   for(let [e,a,b,U] of W)if(!D[e]){
     let L=EE.filter(t=>!(e&t)&&H.has(t|a)&&H.has(t|b));
     function visit(v,j,m){if(!j){
       ++counters[0];
       let k=L.filter(x=>!(x&m)).length; minPriceCommon=Math.min(minPriceCommon,lo+k);
       if(k+lo>16)return;
       ++counters[1];
       if(F!==4&&k+lo<=14){ans.push({i,e,m,k,lo,why:"res"});return}
       const hi=x=>x&e?23+F:x&m?29:28;
       if(V.some(x=>D[x]>hi(x)))return;
       ++counters[2];
       let M=c.filter(([p,t])=>(t&e)!==e&&bits(t).every(x=>D[x]<hi(x)));
       if(M.length<n||sum(M.slice(0,n).map(x=>x[0]))+k>16)return;
       ++counters[3];
       const rem=V.map(x=>hi(x)-D[x]);
       function fill(r,f,p,A) {
         if(!f){
          ++counters[5];
          if(rem.some(x=>x>1))return;
          ans.push({i,e,m,k,lo,why:"sat",A});return;
         }
         for(let s=r;s<=M.length-f;s++) {
           let [cost,t]=M[s];if(cost*f+p+k>16)break;
           let J=bits(t).map(v=>V.indexOf(v));
           if(J.some(h=>rem[h]===0))continue;
           for(let h of J)--rem[h];++counters[4];fill(s+1,f-1,p+cost,A.concat(t));for(let h of J)++rem[h];
         }
       }
       fill(0,n,0,[]);return;
     }
       for(let k=v;k<=U.length-j;k++)visit(k+1,j-1,m|U[k]);}
     visit(0,F,0);
   }
 }
 return [counters,ans,minPriceCommon];
}

for(let F=0;F<=4;++F) {
 const [counters,solutions,minPriceCommon]=jfit(G123,F);
 if(solutions.length)throw Error("surviving marking "+JSON.stringify(solutions[0]));
 console.log(JSON.stringify({F,counters,minPriceCommon}));
}
