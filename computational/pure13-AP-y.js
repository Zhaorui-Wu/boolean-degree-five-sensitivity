function atlas4(){
 let E=at3(),G=glue(E),F=make3(E),{bits,range,L,U,idx,D:pc}=E;
 function cycle(edges){
   let x=edges[0]&-edges[0],last=0,P=[x];
   while(P.length<edges.length){
      let y=edges.find(t=>(t&x)&&!(t&last));
      if(!y)throw Error('cycle');
      last=x;x=y^x;P.push(x);
   }
   return P;
 }
 let ports=E.M.map((row,i)=>{
    let m=row.m,G=E.act(row),T=row.T,J=range(m),P=[];
    for(let a of J)for(let b of J)for(let c of J)if(a!==b&&b!==c&&a!==c){
       let pos=[a,b,c],key=(a*m+b)*m+c;
       if(G.some(p=>(idx(p[a])*m+idx(p[b]))*m+idx(p[c])<key))continue;
       let C=pos.map(x=>cycle(T.filter(t=>t>>x&1).map(t=>t^(1<<x))).map(idx));
       let used=new Set(pos.concat(...C));
       P.push({m,pos,C,n:used.size});
    }
    return P;
 });
 function *active(y,r,max){
    let {tri}=r,V=U^y,cycles=L.map(j=>cycle(tri.filter(t=>(t&y)&&(t&j)).map(t=>t^(y|j))));
    let z=cycles.flat().reduce((a,b)=>a|b,7168),n=pc[z],keys=new Set();
    for(let i=0;i+6<=max;i++)for(let o of ports[i]){
       if(o.n!==n||cycles.some((p,j)=>p.length!==o.C[j].length))continue;
       let M=range(o.m).fill(0),T=E.M[i].T;
       o.pos.forEach((x,j)=>M[x]=L[j]);
       function *go(k,mask){
          if(k<3){
             let c=o.C[k],v=cycles[k],l=c.length;
             for(let b of [-1,1])for(let t=0;t<l;t++){
                let add=0,ok=true;
                for(let w=0;w<l;w++){
                   let x=c[w],j=v[(l+t+b*w)%l];
                   if(M[x]){if(M[x]!==j){ok=false;break;}}
                   else if((mask|add)&j){ok=false;break;}
                   else {M[x]=j;add|=j;}
                }
                if(ok)yield*go(k+1,mask|add);
                if(add)for(let x=0;x<M.length;x++)if(M[x]&add)M[x]=0;
             }
             return;
          }
          let x=M.indexOf(0);
          if(x>=0){
             for(let a=V&~mask;a;a&=a-1){let j=a&-a;M[x]=j;yield*go(k,mask|j);M[x]=0;}
             return;
          }
          let B=T.map(t=>bits(t).reduce((a,z)=>a|M[idx(z)],0)),id=B.slice().sort((a,b)=>a-b).join();
          if(keys.has(id))return;keys.add(id);
          yield {m:o.m,B,mask};
       }
       yield *go(0,7168);
    }
 }
 function bounds(p){
    let q=F.project(p);if(!q)return null;
    let M=E.L.map(v=>q.tri.filter(x=>x&v).reduce((a,b)=>a|b,0)&1023);
    return {...q,U:M.reduce((a,b)=>a|b,0),I:M.reduce((a,b)=>a&b,1023)};
 }
 return {active,bounds};
}
function extraY(list){
 let {E,F,L,Q,G}=ap(),{bounds,active}=atlas4(),{D,bits}=E,mask=i=>i|((D[i]&1)?512:0);
 let R=[];
 for(let {k,j,s,n,left} of list){
    let p=Array.from(L.list(...k.split('').map(Number)))[j],q=bounds(p),J=[],nActive=0;
    for(let y of bits(q.I))for(let a of active(y,q,10)){
       nActive++;
       
       let T=a.B.filter(z=>z<1024).map(z=>z|y),B=bits(a.mask&1023).filter(z=>a.B.filter(t=>t&z).length===5).map(z=>z|y);
       let V=new Int8Array(512);for(let z of T)V[z&511]=1;for(let z of B)V[z&511]=-1;
       F.fwt(V);
       let A=Int8Array.from(q.A,(x,i)=>x-V[i]),H=Int8Array.from(q.B,(x,i)=>x-V[i]);
       let ok=true;
       for(let i=0;i<512;i++){
          let w=i^(y===512?511:y);
          if((A[i]-A[w])%16){ok=false;break;}
          A[i]=Math.max(A[i],A[w]);H[i]=Math.min(H[i],H[w]);
          if(A[i]>H[i]){ok=false;break;}
          if(H[i]-A[i]===32&&H[i]!==16)throw Error("interval");
       }
       if(!ok)continue;
       J.push({y,tri:T,two:B,m:a.m,f:{A,B:H,base:q.base-T.length-B.length,tri:q.tri.concat(T),two:q.two.concat(B)}});
    }
    let Y=Array.from({length:1024},(_,x)=>x).filter(x=>D[x]===(n===4?7:9)&&(q.U&x)===q.U);
    let rec={k,j,s,n,nActive,compatible:J.length,cases:[],failed:[],low:1e15,steps:0};

    function one(f,u,forbid,data,neg=[]){
       let r=G.run(f,{s,n,pos:u,forbid,neg,S:100,chk:4});
       rec.steps+=r.V.at(-1)[0];
       if(r.val>0){rec.low=Math.min(rec.low,r.val);return r.val;}
       if(neg.length>=Math.min(2,n)){
          rec.failed.push([u,data,neg,r.val]);return null;
       }
       let C=Q.filter(x=>x!==u&&!forbid.includes(x)&&!neg.includes(x)),Z=[];
       for(let j=0;j<=C.length-(n-neg.length);j++){
          Z.push(one(f,u,forbid.concat(C.slice(0,j)),data,neg.concat(C[j])));
       }
       return Z;
    }
    for(let [u] of left){
       let Z=mask(u),a=[],b=[];
       for(let M of Y)if((M&Z)===Z){
          let v=one(q,u,Q.filter(i=>(mask(i)&M)!==mask(i)),{M});a.push([M,v]);
       }
       for(let i=0;i<J.length;i++){
          let {y,f,m}=J[i];if(y&Z)continue;
          let need=q.U&~q.I|Z,forbid=Q.filter(x=>!!(mask(x)&y)||D[need|mask(x)]>(n===4?7:9));
          if(forbid.length>Q.length-1-n)continue;
          let v=one(f,u,forbid,{i,y});b.push([i,y,m,v]);
       }
       rec.cases.push({u,a,b});
    }
    R.push(rec);
 }
 return R;
}
extraY;