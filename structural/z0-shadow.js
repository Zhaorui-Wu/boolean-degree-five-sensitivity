// Run cat z1-near.js z1-catalog123.js z0-shadow.js | node
function shadowBound(C){
 let minima=Infinity,at=-1,minimumS=Infinity;
 for(const [i,H] of C.entries()){
   const D=deg(H),G=new Set(H),r=130-H.length;
   if(G.size!==H.length||H.some(t=>!TT.includes(t))||QQ.some(q=>faces(q).filter(t=>G.has(t)).length>2))
     throw Error("invalid free class");
   const S=sum(EE.map(e=>(6-D[e])**2));
   const P=[];
   for(const t of TT)if(!G.has(t)){
      const cost=V.filter(v=>!(v&t)&&faces(t|v).filter(e=>G.has(e)).length===2).length;
      if(!cost)continue;
      P.push(2*sum(faces(t).map(e=>D[e]))-33+3*cost);
   }
   if(P.length<r)continue;
   P.sort((a,b)=>a-b);
   const L=S+sum(P.slice(0,r));
   minimumS=Math.min(minimumS,S);
   if(L<minima){minima=L;at=i;}
 }
 if(minima<=392)throw Error("unexcluded class "+at);
 return {size:C[0].length,classes:C.length,minimumS,minima,at};
}
function shadow(){
 const H=blow(14), M=new Map();
 for(let e of H){let U=H.filter(t=>t!==e);M.set(key(U),U);}
 if(H.length!==126||M.size!==5||G.length!==75||G123.length!==1062)throw Error("catalog sizes");
 return [[H],[...M.values()],G,G123].map(shadowBound);
}
console.log(JSON.stringify(shadow()));
