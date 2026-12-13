function auditPort(verifySpheres,at3,glue,make3,first=0,last=30){
 const E=at3(),A=glue(E),F=make3(E),shapes=verifySpheres().slice(0,5),assert=(ok,why)=>{if(!ok)throw Error(why)},B=i=>1<<i,seq=n=>Array.from({length:n},(_,i)=>i),idx=L=>31-Math.clz32(L);
 function permute(X,visit,r=0){
   if(r===X.length){visit(X);return}
   for(let j=r;j<X.length;j++){
     [X[r],X[j]]=[X[j],X[r]];permute(X,visit,r+1);[X[r],X[j]]=[X[j],X[r]]
   }
 }
 function perms(X){let out=[];permute(X,P=>out.push(P.slice()));return out}
 const bits=x=>{let y=[];for(let i=0;i<13;i++)if(x&B(i))y.push(i);return y}
 const image=(i,p)=>bits(i).reduce((s,x)=>s|B(p[x]),0),num=(x,y)=>x-y;
 const iso={},type=new Map,ledger={},aut=[];
 for(const {m,T} of shapes){
   const G=[],known=new Set(T),lists=T.map(bits);
   permute(seq(m),p=>{for(let [i,j,k] of lists)if(!known.has(B(p[i])|B(p[j])|B(p[k])))return;G.push(p.slice())});
   let C=E.roots[m-6],pairs=new Set;aut.push([m,G.length,C.list.length]);
   assert(C.m===m&&C.count===G.length,'automorphism count');
   let data=iso[m]=[];
   for(let port of C.list){
     let {i,j}=port,key=100*i+j,stab=0;
     assert(i!==j&&!pairs.has(key),'duplicate root');
     for(let p of G){if(p[i]===i&&p[j]===j)stab++;pairs.add(100*p[i]+p[j])}
     let outside=seq(m).filter(x=>x!==i&&x!==j),k=outside.length,
       mask=seq(m).map(x=>x===i?10:x===j?11:outside.indexOf(x)),
       tri=T.map(t=>image(t,mask)),deg=seq(m).map(v=>tri.filter(t=>t&B(mask[v])).length),deg5=mask.filter((x,v)=>deg[v]===5),
       h=Number(tri.some(t=>(t&3072)===3072)),
       ports=[10,11].map(x=>{
         let e=tri.filter(t=>t&B(x)).map(t=>t^B(x)),set=bits(e.reduce((a,b)=>a|b,0)).filter(t=>t<10);
         let v=e.map(t=>bits(t).map(y=>y<10?set.indexOf(y):set.length).sort(num));
         return {set,len:e.length,e:v};
       }),
       used=new Set(ports.flatMap(p=>p.set)).size;
     let spec={m,i,j,k,h,stab,tri,deg5,ports,used,key:[m,i,j].join('.')};
     assert(stab>0&&h===port.h,'root geometry');
     type.set(port,spec);data.push(spec)
   }
   assert(pairs.size===m*(m-1),'missing root');
 }
 const fall=(n,t)=>{let a=1;for(let j=0;j<t;j++)a*=n-j;return BigInt(a)}
 function align(a,b){
   if(a.len!==b.len||a.set.length!==b.set.length)return [];
   let result=[];
   permute(seq(b.set.length),p=>{
      let q=p.concat(p.length);
      for(let [i,j] of a.e)if(!b.e.some(([u,v])=>u===q[i]&&v===q[j]||u===q[j]&&v===q[i]))return;
      result.push(a.set.map((x,j)=>[x,b.set[p[j]]]))
   });
   return result
 }
 // Count raw embeddings with the first branch fixed, allowing all unused-label permutations.
 function independent(C){
    let [b,c,d]=C,bc=align(b.ports[0],c.ports[0]),bd=align(b.ports[1],d.ports[0]),cd=align(c.ports[1],d.ports[1]);
    if(!bc.length||!bd.length||!cd.length)return 0n;
    let total=0n,p=new Int32Array(30),m=new Int32Array(30);
    const rep=x=>{while(p[x]!==x)x=p[x];return x};
    const join=(s,z,w)=>{
       for(let [i,j] of s){
         let u=rep(z+i),v=rep(w+j);if(u===v)continue;
         if(m[u]&m[v])return false;
         p[u]=v;m[v]|=m[u]
       }
       return true
    };
    for(let e of bc)for(let f of bd)for(let g of cd){
       for(let i=0;i<30;i++){p[i]=i;m[i]=B(Math.floor(i/10))}
       if(!join(e,0,10)||!join(f,0,20)||!join(g,10,20))continue;
       let t=0;for(let i=0;i<30;i++)if(p[i]===i&&(m[i]&(m[i]-1)))t++;
       if(t<=10)total+=fall(10,t);
    }
    let den=fall(10,b.k)*BigInt(c.stab*d.stab);
    for(let r of C)total*=fall(10-r.used,r.k-r.used);
    assert(total%den===0n,'fraction');return total/den;
 }
 let ids=[],kk=seq(10),Q=[10,11,12],perm=seq(5).map(i=>perms(seq(10-(i+4)).map(x=>x+i+4)));
 for(let m=6;m<=10;m++)for(let n=6;n<=Math.min(9,m);n++)for(let r=6;r<=n;r++)ids.push([m,n,r]);
 assert(JSON.stringify(ids)===JSON.stringify(A.groups),'sorted triples');
 for(let id of ids.slice(first,last)){
    let [m,n,r]=id,ori=new Map,tot=0n,actual=new Map,count=0;
    for(let b of iso[m])for(let c of iso[n])for(let d of iso[r]){
       if(b.h!==c.h||b.h!==d.h)continue;
       let C=[b,c,d],t=independent(C),key=C.map(x=>x.key).join('/');
       if(t){ori.set(key,t);tot+=t;actual.set(key,new Set)}
    }
    for(let p of A.list(...id)){
       count++;
       let C=[p.b,p.c,p.d].map(x=>type.get(x)),key=C.map(x=>x.key).join('/'),D=actual.get(key);
       assert(!!D,'unexpected roots');
       let Y=[kk.slice(0,m-2),p.P.map(idx),p.Q.map(idx)],V=[],W=[];
       for(let z=0;z<3;z++){
          assert(new Set(Y[z]).size===C[z].k&&Y[z].every(j=>j>=0&&j<10),'injection');
          let map=Y[z].slice();[map[10],map[11]]=Q.filter(w=>w!==Q[z]);
          V.push(C[z].tri.map(t=>image(t,map)|B(Q[z])));
          W.push(C[z].deg5.map(t=>B(map[t])|B(Q[z])))
       }
       let v=Array.from(new Set(V.flat())).sort(num),w=Array.from(new Set(W.flat())).sort(num),sv=F.supports(p);
       for(let z=0;z<3;z++){
          assert(v.filter(x=>x&B(Q[z])).join()===V[z].sort(num).join(),'shared quintics');
          assert(w.filter(x=>x&B(Q[z])).join()===W[z].sort(num).join(),'shared cubics');
       }
       assert(v.join()===sv.tri.sort(num).join()&&w.join()===sv.two.sort(num).join(),'code support');
       for(let h of perm[m-6]){
          let map=Y[0].concat(h,Q),s=v.map(x=>image(x,map)).sort(num);
          D.add(String.fromCharCode(...s));
       }
    }
    for(let [k,v] of actual)assert(BigInt(v.size)===ori.get(k),'coverage '+[k,v.size,ori.get(k)]);
    ledger[id.join('')]=[count,ori.size,String(tot)]
 }
 return {aut,ledger};
}
function checkAtlas(){
 const fs=require('fs'),path=require('path');
 const source=n=>fs.readFileSync(path.join(__dirname,n+'.js'),'utf8');
 const verify=Function(source('triang')+'\nreturn verifySpheres')();
 const chart=Function(source('active3')+'\nreturn [at3,glue,make3]')();
 return auditPort(verify,...chart);
}
if(typeof module!=='undefined')module.exports=checkAtlas;
checkAtlas
