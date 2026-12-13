(()=>{const bits=x=>{let a=[];for(let y=x;y;y&=y-1)a.push(y&-y);return a},pc=x=>{let a=0;for(let y=x;y;y&=y-1)a++;return a},bit=x=>31-Math.clz32(x),union=A=>A.reduce((s,q)=>s|q,0),sum=A=>A.reduce((s,q)=>s+q,0);
function repack([K,Q,H],k){
 if(K!==Q.length||Q.some(q=>H.filter(t=>!(t&~q)).length!==3))throw Error('bad');
 let G=H.map(t=>Q.reduce((s,q,i)=>s|(!(t&~q)<<i),0));
 let Hstar=new Set(),limit=Array(14).fill(k?0:0),cnt=0,quota=Math.max(0,k-1);
 function rec(d,B,U){
    if(!B){
       if(U.length!==quota)throw Error("nonmin");
       cnt++;
       let m=new Int16Array(14);
       for(let x of U){
          Hstar.add(x);
          for(let v=x;v;v&=v-1)m[31-Math.clz32(v&-v)]++;
       }
       for(let j=0;j<14;j++)limit[j]=Math.max(limit[j],m[j]);
       return;
    }
    if(U.length>=quota)return;
    let a=B&-B;
    for(let i=0;i<G.length;i++)if(a&G[i]){
      U.push(H[i]);rec(d+1,B&~G[i],U);U.pop();
    }
 }
 rec(0,(1<<K)-1,[]);
 if(!cnt)throw Error("minimum missing");
 return {K,Q,H,limit,Hstar};
}


function base({A,hits}){
 let h=hits.map(y=>repack(y,A.length)),g=new Map();
 for(let v of bits(union(A))){
    let C=A.filter(x=>x&v),d=C.length,r=sum(A.map((x,i)=>x&v?1<<i:0)),t=0,w=Math.min(...h.map(x=>x.limit[bit(v)]));
    while(C.length){
      let B=[C.pop()];t++;
      for(let i=0;i<B.length;i++)for(let j=C.length-1;j>=0;j--)if(pc(B[i]&C[j])===4)B.push(...C.splice(j,1));
    }
    if(!g.has(r))g.set(r,{r,d,t,w,cls:0,U:0,n:0});
    let y=g.get(r);if(y.w!==w)throw Error("W asym");y.U|=v;y.n++;
 }
 return {A,h,C:[...g.values()]};
}
function full(j=3){return {C:[{r:0,d:j,t:1,w:j,cls:j===3?3:0,n:3},{r:0,d:2,t:1,w:1,cls:2,n:j}]}}
function charges(d,t,exclusive,p,slack){
 let b=3-p,options=[];
 for(let i=0;i<=p;i++)for(let j=0;j<=b;j++){
    let r=i+j,z=2*(d+t-8)+5*i+8*j;
    if(z>slack)continue;
    if(!r&&(d<=3||d===4&&t<4||d===5&&t<=2))continue;
    if(d===1&&(r<2||r===2&&i>=1))continue;
    if((d===2&&t===1||exclusive)&&r<2)continue;
    if(d===2&&r===1&&!j)continue;
    if(exclusive&&!j&&i<3)continue;
    if(i===1&&!j&&d+t<=5)continue;
    if(z<0)throw Error("price");
    options.push([i,j,z]);
 }
 return options;
}
function plan(S,p,price){
 let R=[],L=[],cols=[],M=0;
 for(let B of S){
   let G=[];
   for(let v of B.C){M+=v.n*(v.d-v.t);G.push({...v,h:R.length});R.push(v.n)}
   L.push(G)
 }
 let slack=72+p-2*(M+2);
 function gen(i,d,t,w,sel){
    if(i===L.length){
       if(!d||price&&w>4)return;
       let e=sel.length===1&&sel[0].cls>0,o=charges(d,t,e,p,slack);
       if(o.length)cols.push({i:cols.length,G:sel.map(q=>q.h),d,t,w,e,o});
       return;
    }
    gen(i+1,d,t,w,sel);
    for(let y of L[i])gen(i+1,d+y.d,t+y.t,w+y.w,sel.concat(y));
 }
 gen(0,0,0,0,[]);
 let order=R.map((n,i)=>({v:i,x:cols.filter(v=>v.G.includes(i)).length/n})).sort((x,y)=>x.x-y.x).map(u=>u.v);
 let rank=order.map((_,i)=>order.indexOf(i));
 let by=order.map((v,i)=>cols.filter(x=>x.G.includes(v)&&x.G.every(g=>rank[g]>=i)));
 return {R,L,cols,slack,order,by,M};
}
function solve(S,p,price,cb){
 let {R,L,cols,slack,order,by,M}=plan(S,p,price),lens=L.map(y=>y.map(x=>x.h)),mult=[],size=1;
 for(let n of R){mult.push(size);size*=n+1}
 if(size>2**40)throw Error("key");
 for(let x of cols)x.key=sum(x.G.map(i=>mult[i]));
 let H=[],vis=0,profiles=0,yes=0,fail=new Set(),stats={};
 function rec(i,l,a,b,z,key){
    vis++;
    while(i<order.length&&!R[order[i]]){i++;l=0}
    let k=14-H.length;
    if(!k){
       if(a||b||key)return false;
       if(z)throw Error("budget");
       profiles++;
       let r=cb?.(S,p,H,L);if(r===3)yes++;
       stats[r]=(stats[r]||0)+1;return true;
    }
    if(i===order.length||a>k*p||b>k*(3-p)||z<0)return false;
    let sig=[key,k,a,b,z,l,i].join(":");
    if(fail.has(sig))return false;
    for(let g of lens)if(sum(g.map(j=>R[j]))>k){fail.add(sig);return false}
    let A=by[i],hit=false;
    loop:for(let x=l;x<A.length;x++){
       let u=A[x];
       for(let j of u.G)if(!R[j])continue loop;
       for(let j of u.G)--R[j];
       for(let [r,s,w] of u.o){
          if(r>a||s>b||w>z)continue;
          H.push({u,r,s});if(rec(i,x,a-r,b-s,z-w,key-u.key))hit=true;H.pop();
       }
       for(let j of u.G)++R[j];
    }
    if(!hit)fail.add(sig);
    return hit;
 }
 rec(0,0,5*p,3*(3-p),slack,size-1);
 return {M,slack,columns:cols.length,vis,profiles,memo:fail.size,stats,yes}
}
function walk(D,id,cb,P=[0,1,2,3]){
 let pairs=id===53?[5,3]:id===44?[4,4]:id===52?[5,2]:id===43?[4,3]:id===4?[2]:null;
 let sets=pairs.map(k=>D[k].map(base)),out=[];
 for(let [a,A] of sets[0].entries())for(let [b,B] of (sets[1]||[null]).entries()){
   if(id===44&&a>b)continue;
   let S=B?[A,B,full(11-pairs[0]-pairs[1])]:[A,full(),full(),full()];
   for(let p of P)out.push({a,b,p,...solve(S,p,id!==4,cb)});
 }
 return out;
}
function terminal(S,p,H,L){
 if(p!==3||S.length!==4||S[0].A.length!==2)throw Error('new branch');
 let C=Array(2).fill(0),cycles=[];
 function labels(g){
    let v=0;for(let i=0;i<14;i++)if(H[i].u.G.includes(g.h))v|=1<<i;
    if(pc(v)!==g.n)throw Error("column");
    return v;
 }
 for(let x of L[0]){
    let mask=labels(x);
    for(let i=0;i<2;i++)if(x.r>>i&1)C[i]|=mask;
 }
 let forbidden=[C[0]&C[1]];
 for(let i=1;i<=3;i++){
    let [T,P]=L[i].map(labels);
    let D=bits(P).map(x=>T|(P^x));
    for(let a of C)for(let b of D)if(pc(a&b)>=4)return 1;
    C.push(...D);cycles.push([T,P]);
    for(let x of bits(P))forbidden.push(T|x);
 }
 let P=[0,0,0],adj=bits(16383).map(x=>union(C.filter(y=>x&y))),sigs=[],masks=[0,1,2,3,4,5,6,7];
 function visit(i){
    if(i===14){
       if(P.some(v=>pc(v)!==5||C.includes(v))||new Set(P).size!==3)return false;
       if(forbidden.some(q=>P.some(t=>!(q&~t))))return false;
       return true;
    }
    outer:for(let x of masks){
       if(pc(x)!==H[i].r)continue;
       for(let j=0;j<i;j++)if(!(adj[i]>>j&1)&&pc(x&sigs[j])%2)continue outer;
       sigs[i]=x;
       for(let j=0;j<3;j++)if(x>>j&1)P[j]|=1<<i;
       if(P.every(v=>pc(v)<=5)&&visit(i+1))return true;
       for(let j=0;j<3;j++)if(x>>j&1)P[j]^=1<<i;
    }
    return false;
 }
 return visit(0)?3:2;
}

function verify(D){
 let r={};for(let id of [53,44,4,52,43]){
   r[id]=walk(D,id,terminal);
   if(r[id].some(x=>x.yes))throw Error('survivor');
 }
 return r;
}
if(typeof module!=="undefined")module.exports=verify;
return verify;
})()