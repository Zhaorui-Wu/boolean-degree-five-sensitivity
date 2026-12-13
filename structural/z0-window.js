// Run after z1-d5.js by concatenation, or replace its final coextend line with these lines.
function window13(C){
 const hist={};
 for(let G of C){
   const B=new Set(G),D=new Int8Array(8192);
   for(let t of G)for(let v of V)if(!(v&t))++D[t|v];
   const S=new Map();let m=0;
   for(let t of T)if(!B.has(t)){
      const U=V.filter(x=>!(x&t)&&D[t|x]===2);
      if(U.length!==1)continue;
      const k=U[0];
      for(let e of faces(t))if(!B.has(e|k)){
        const key=8192*e+k;
        S.set(key,(S.get(key)||0)+1);
        m=Math.max(m,S.get(key));
      }
   }
   let h=hist[G.length]||={};h[m]=(h[m]||0)+1;
   if(m>2||G.length>=99&&m>1)throw Error("unexpected window");
 }
 return hist;
}
console.log(JSON.stringify(window13(catalog())));
