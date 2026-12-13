"use strict";
// Two exceptional b edges both touching the unique negative Q; binary non-Q T.
function solve(mode,mag,dd=null){
const pairs={aa:[[0,1],[0,2]],ab:[[0,1],[2,3]],ac:[[0,1],[0,4]],ad:[[0,1],[2,4]],xx:[[0,4],[0,5]],xy:[[0,4],[1,5]]}[mode];
if(!pairs)throw Error('pattern');
const inner=Array(4).fill(0),outer=Array(4).fill(0);
for(let [i,j] of pairs)if(j<4){inner[i]|=1<<j;inner[j]|=1<<i}else outer[i]++;
function pair1(t,deg,V,h=[],cap=2e8){
 const pop=x=>{let n=0;while(x){x&=x-1;++n}return n};
 const z=deg.filter(q=>q<=4).length,L=V-z,F=2*L-2;
 const n3=h.filter(x=>x===3).length,n6=h.length-n3,n5=3*F-4*(V-3-h.length)-deg.reduce((x,y)=>x+y)-3*n3-6*n6,n4=V-3-h.length-n5;
 if(n4<0||n5<0||L<5)return {n:0,valid:0,iter:0,reps:[]};
 const nn=1<<V,edges=new Uint8Array(nn),used=new Uint8Array(nn),D=new Int8Array(V),faces=[],E=[],bits=new Int8Array(nn),odd=new Int16Array(V),ban=new Uint8Array(nn);
 for(let i=0;i<V;i++){bits[1<<i]=i;for(let j=0;j<i;j++)E.push((1<<i)|(1<<j));}
 const maxD=v=>v<3?deg[v]:n6?6:5;
 let iter=0,n=0,valid=0;const reps=[];
 function add(X,v){
  let A=X;while(A){
   let u=A&-A;A-=u;let a=bits[u],y=X^u,c=bits[y&-y],d=bits[y^(y&-y)];
   D[a]+=v;edges[y]+=v;odd[c]^=1<<d;odd[d]^=1<<c;
  }
  used[X]=v>0;if(v>0)faces.push(X);else faces.pop();
 }
 function bounded(){
  let a=new Int16Array(nn);a[0]=-1;
  for(let v=0;v<V;v++)a[1<<v]=v<3&&deg[v]<=4?0:1;
  for(let e of E)a[e]=-(edges[e]>>1)+(e<8?1:0);
  for(let f of faces)a[f]=1;
  a[7]-=2;
  for(let s=1;s<nn;s*=2)for(let b=0;b<nn;b+=s+s)for(let j=0;j<s;j++)a[b+s+j]+=a[b+j];
  for(let i=0;i<nn;i++)if(Math.abs(a[i])>2)return false;
  return true;
 }
 function go(R){
  if(++iter>cap)throw Error('iter limit');
  let r=F-faces.length,pick=0,score=-1,need=0,v5=0,v6=0,f4=0,f5=0,closed=0,three=0,count=0,minsum=4*(V-R);
  for(let i=0;i<3;i++){
    let diff=deg[i]-D[i];
    if(diff>r||diff<0||pop(odd[i])>2*diff)return;
    if(diff&&!need)need=1<<i;minsum+=diff;
  }
  for(let i=3;i<R;i++){
    const d=D[i],o=odd[i],no=pop(o),low=d+(no>>1);
    if(low>6)return;
    if(low>=4)count++;if(low>=5)v5++;if(low>=6)v6++;
    if(!o){
      if(d===3){three|=1<<i;continue;}
      closed|=1<<i;if(d===4)f4++;if(d===5)f5++;continue;
    }
    minsum+=Math.max(4-d,no>>1);if(d*5+no>score){pick=(1<<i)|(1<<(31-Math.clz32(o)));score=d*5+no;}
  }
  minsum+=Math.max(0,pop(three)-n3)*3-Math.max(0,n3-pop(three));if(minsum>3*r)return;
  if(count>V-3-n3||v5>n5+n6||v6>n6||f4>n4||f5>n5||pop(three)>n3+n6-v6)return;
  if(!pick)for(let i=0;i<3;i++)if(odd[i]){pick=(1<<i)|(odd[i]&-odd[i]);break;}
  if(r===0){
    if(R<V||pick||need||pop(three)!==n3||f4!==n4||f5!==n5||v6!==n6)return;
    n++;
    if(!bounded())return;
    valid++;reps.push(faces.slice());return;
  }
  if((V-R)*3>3*r)return;
  if(v6===n6)closed|=three;
  let lock=[];
  function next(x,K){
    if(x===7||used[x]||ban[x])return;
    let A=x;
    while(A){
      let u=A&-A;A-=u;let a=bits[u],y=x^u;
      if(D[a]===maxD(a)||(y>7&&edges[y]===2))return;
    }
    add(x,1);go(K);add(x,-1);
    if(K===R){lock.push(x);ban[x]=1;}
  }
  if(pick){
    let as=((1<<Math.min(R+1,V))-1)&~(pick|closed);
    while(as){let u=as&-as;as-=u;next(pick|u,R+(u===(1<<R)));}
  }else if(need){
    let as=(7|three)&~(need|closed);
    while(as){
      let u=as&-as;as-=u;
      for(let js=as;js;js&=js-1)next(need|u|(js&-js),R);
      if(R<V)next(need|u|(1<<R),R+1);
    }
    if(R+2<=V)next(need|(3<<R),R+2);
  }else{
    let as=three&~closed;
    while(as){
      let u=as&-as;as-=u;
      for(let js=as;js;js&=js-1){
        let v=js&-js;
        for(let ks=js^v;ks;ks&=ks-1)next(u|v|(ks&-ks),R);
        if(R<V)next(u|v|(1<<R),R+1);
      }
      if(R+2<=V)next(u|(3<<R),R+2);
    }
    if(R+3<=V)next(7<<R,R+3);
  }
  for(let x of lock)ban[x]=0;
 }
 if(t===1)add(7,1);go(3);
 return {n,valid,iter,reps};
};
function coreclasses(pcat,t) {
 let perm=A=>A.length?A.flatMap(x=>perm(A.filter(y=>y!=x)).map(b=>[x,...b])):[[]];
 const pop=x=>{let n=0;while(x){x&=x-1;++n;}return n};
 const bit=x=>31-Math.clz32(x);
 function sig(f,core){
 let [i,j,k]=core, adj=Array(12).fill(0),nodes=0,es=[];for(let x of f)if(x>>i&1){
   let y=x^(1<<i),z=y&-y;adj[bit(z)]|=y^z;adj[bit(y^z)]|=z;nodes|=y;es.push(y);}
 // ordinary nodes have degree 2. Classify by cycles and core-core paths.
 let out=[],marked=(1<<j)|(1<<k),rest=nodes&~marked;
 for(let a of [j,k]){
 while(adj[a]){let sta=adj[a]&-adj[a];let v=a,b=bit(sta),n=0;
 while(true){adj[v]^=1<<b;adj[b]^=1<<v;++n;if(b===j||b===k){out.push((a===j?'a':'b')+(b===j?'a':'b')+n);break;}
 rest&=~(1<<b);v=b;if(!adj[b])throw Error('bad degree');b=bit(adj[b]);}
 }}
 while(rest){let z=rest&-rest,C=0;while(z){C|=z;let a=z&-z;z=(z^a)|(adj[bit(a)]&~C);}rest&=~C;out.push('c'+pop(C));}
 return out.sort().join('');
 }
 let out=[];
 for(let P of pcat)if(P.t===t)for(let [r,faces] of P.reps.entries()){
   let S={faces,deg:P.d,V:P.V,id:out.length,kind:P.kind};S.signature=perm([0,1,2]).map(p=>sig(faces,p));out.push(S)
 }
 return out
};
function hist(cc) {
 const pop=x=>{let n=0;while(x){x&=x-1;++n}return n};
 const perm=a=>a.length?a.flatMap(i=>perm(a.filter(j=>j!==i)).map(b=>[i,...b])):[[]];
 let data={},P=perm([0,1,2]), classes=new Map();
 for(let c of cc)for(let [idx,p] of P.entries()){
 let nc=c.kind>>2,ne=c.kind&3;
 let role=p.reduce((n,j,i)=>n|(+(j>=3-nc)<<i),8*ne);
 let z=p.reduce((n,j,i)=>n|((c.deg[j]<=4)<<i),0);
 let b=p.reduce((n,j,i)=>n|((c.deg[j]%2)<<i),0);
 let r=p.map(j=>c.faces.filter(f=>(f&(7^(1<<j)))===(7^(1<<j))).length>>1);
 let val=(e,x)=>+c.faces.some(f=>(f&(e|x))===(e|x));
 let row=x=>+(x<(1<<c.V))|p.reduce((n,j,i)=>n|(val(1<<j,x)<<i+1)|(val(7^(1<<j),x)<<i+4),0);
 let ext=Array.from({length:9},(_,l)=>row(1<<(l+3))).sort((a,b)=>a-b);
 let key=role+'_'+z+'_'+r.join('');let sig=p.map((j,i)=>c.signature[P.findIndex(a=>a.join('')===[j,...p.filter(k=>k!==j)].join(''))]);
 let M={z,b,r,key,sig,ext,id:c.id,p};
 let rep=JSON.stringify([key,sig,ext]);if(!classes.has(rep)){classes.set(rep,M);(data[key]??=[]).push(M);M.raw=[];} classes.get(rep).raw.push([c.id,p]);
 }return data;
};
function setup(m){
 const pcat=[],stats=[];
 const types=[...new Set(V.map(i=>4*pop(inner[i])+outer[i]))];
 function asc(n,vals,min=0){
   if(!n)return [[]];
   return vals.filter(v=>v>=min).flatMap(v=>asc(n-1,vals,v).map(a=>[v,...a]))
 }
 for(let kind of types){
    let nc=kind>>2,ne=kind&3,iter=0,num=0;
    for(let x of asc(3-nc,[3,6,7]))for(let y of asc(nc,[4,5,8]))for(let h of asc(ne,[3,6])){
      let d=[...x,...y];if(kind===2&&dd!==null&&d.join("")!==dd)continue;
      for(let z=5;z<=12;z++){
         let r=pair1(m,d,z,h);iter+=r.iter;num+=r.valid;
         if(r.valid)pcat.push({t:m,d,V:z,kind,...r})
      }
    }
    stats.push([kind,iter,num])
 }
 const C=coreclasses(pcat,m),D=hist(C);
 return {C,D,breakdown:stats}
}
const pop=x=>{let n=0;while(x){x&=x-1;++n;}return n;};
const rng=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const bit=(x,j)=>(x>>j)&1;
const perm=a=>a.length?a.flatMap(i=>perm(a.filter(j=>j!==i)).map(b=>[i,...b])):[[]];
const V=rng(4),Q=15,all=rng(16),P=all.filter(x=>pop(x)===2),T=V.map(i=>Q^(1<<i));
const within=(p,s)=>!(p&~s);
const maps=perm(V).filter(p=>V.every(i=>outer[i]===outer[p[i]]&&V.every(j=>bit(inner[i],j)===bit(inner[p[i]],p[j])))).map(p=>{
 let tr=x=>p.reduce((s,j,i)=>s|bit(x,i)<<j,0);
 let f=P.map(t=>P.indexOf(tr(t)));
 return {p,tr,f,mov:rng(64,n=>f.reduce((s,j,i)=>s|bit(n,i)<<j,0))};
});
const pairidx=(i,j)=>P.indexOf((1<<i)|(1<<j));
const row=V.map(i=>{
 let v=V.filter(j=>i!==j),e=v.map(j=>pairidx(i,j));
 return {i,v,e,code:({a,w,s})=>v.reduce((t,j,k)=>t|bit(w,e[k])<<(k+1)|bit(s,j)<<(k+4),bit(a,i))};
});
const pm=all.map(u=>P.reduce((s,p,i)=>s|(within(p,u)<<i),0));
const tm=all.map(u=>T.reduce((s,p,i)=>s|(within(p,u)<<i),0));
// Canonical marked-4 restriction and the nine one-label columns.
function roots(m,D){
 let out=[];
 for(let z=0;z<64;z++){
  if(maps.some(p=>p.mov[z]<z))continue;
  const group=maps.filter(p=>p.mov[z]===z);
  for(let mask=0;mask<625;mask++){
   let r=V.map(i=>Math.floor(mask/5**i)%5);
   if(group.some(p=>V.reduce((s,i)=>s+r[i]*5**p.p[i],0)<mask))continue;
   let F=all.map(u=>1-pop(u)+pop(pm[u]&~z)-V.reduce((s,i)=>s+(r[i]-(m===3?2:1))*bit(tm[u],i),0)-(u===Q?m:0));
   if(F.some(t=>Math.abs(t)>1))continue;
   let H=row.map(({v,e,i})=>D[v.reduce((s,j,l)=>s|(bit(inner[i],j)<<l),8*outer[i])+'_'+e.reduce((s,g,i)=>s|bit(z,g)<<i,0)+'_'+v.map(j=>r[j]).join('')]||[]);
   if(H.some(h=>!h.length))continue;
   out.push({m,z,r,F,H});
  }
 }
 return out;
}
function cols4(q){
 let out=[],{r,z,F,m}=q;
 for(let a=0;a<16;a++)for(let w=0;w<64;w++){
   if(P.some((p,k)=>bit(w,k)&&!within(p,a)))continue;
   for(let s=0;s<16;s++){
     if(V.some(i=>bit(s,i)&&((pm[T[i]]&~w)||r[i]*2<=(m&1))))continue;
     if(all.some(u=>Math.abs(F[u]-1+pop(a&u)-pop(w&pm[u])+pop(s&tm[u]))>1))continue;
     out.push({a,w,s,codes:row.map(t=>t.code({a,w,s}))});
   }
 }
 return out;
}
function trim(q){
 let A=cols4(q),H=q.H.slice(),n=-1;
 while(true){
  let nn=A.length+H.reduce((s,x)=>s+x.length,0);if(nn===n)break;n=nn;
  let sig=P.map(()=>null);
  for(let {i,e} of row)e.forEach((g,j)=>{
    let h=new Set(H[i].map(x=>x.sig[j]));sig[g]=sig[g]?new Set([...sig[g]].filter(t=>h.has(t))):h;
  });
  for(let {i,e} of row){
   let have=new Set(A.map(t=>t.codes[i]));
   H[i]=H[i].filter(x=>e.every((g,j)=>sig[g].has(x.sig[j]))&&x.ext.every(k=>have.has(k)));
   if(!H[i].length)return null;
   let can=new Set(H[i].flatMap(x=>x.ext));
   A=A.filter(t=>can.has(t.codes[i]));
  }
 }
 return {A,H};
}
// Select one histogram per marked vertex, then solve their shared multiset.
function tuples(q,R,cb){
 let n=0,H=R.H,sel=[],signature=[],dcount=[];
 let order=V.slice().sort((i,j)=>H[i].length-H[j].length);
 function go(k){
   if(k===4){n++;if(cb)cb(sel);return;}
   let i=order[k],e=row[i].e;
   for(let x of H[i]){
    if(e.some((g,j)=>signature[g]!==undefined&&signature[g]!==x.sig[j]))continue;
    let added=[];e.forEach((g,j)=>{if(signature[g]===undefined){signature[g]=x.sig[j];added.push(g)}});
    sel[i]=x;go(k+1);for(let g of added)signature[g]=undefined;
   }
 }
 go(0);return n;
}
function joinStars(q,R,cb){
 let A=R.A,H=R.H,n=0,count=0,valid=0;let solution=[],keys=new Map(),nums=new Map();
 const lists=V.map(i=>rng(128,k=>A.map((a,j)=>a.codes[i]===k?j:-1).filter(j=>j!==-1)));
 function visit(h){
   const left=V.map(i=>{let t=new Int8Array(128);for(let k of h[i].ext)t[k]++;return t;});
   let any=false;
   let blocked=new Uint8Array(A.length);
   function go(d){
    n++;
    if(d===9){if(cb)cb(h,solution.map(j=>A[j]));any=true;count++;return;}
    let best=null,cap=Infinity;
    for(let i=0;i<4;i++){
     let prev=-1;
     for(let k of h[i].ext)if(k!==prev&&left[i][k]){
      prev=k;
      let L=[];
      for(let j of lists[i][k])if(!blocked[j]){
       let c=A[j].codes;
       if(left[0][c[0]]&&left[1][c[1]]&&left[2][c[2]]&&left[3][c[3]])L.push(j);
      }
      if(!L.length)return;
      if(L.length<cap){best=L;cap=L.length;}
     }
    }
    if(best===null)throw Error('incomplete');
    for(let j of best){
     let c=A[j].codes;
     for(let i=0;i<4;i++)left[i][c[i]]--;
     solution.push(j);go(d+1);solution.pop();
     for(let i=0;i<4;i++)left[i][c[i]]++;
     blocked[j]=1;
    }
    for(let j of best)blocked[j]=0;
   }
   go(0);if(any)valid++;
 }
 let ts=tuples(q,R,visit);
 return {tuples:ts,valid,n,count};
}
const W=rng(512),EP=W.filter(x=>pop(x)===2),ET=W.filter(x=>pop(x)===3),EW=W.filter(x=>pop(x)===4),EID=Object.fromEntries(EP.map((x,i)=>[x,2**i]));
// Restore the complete links in every histogram, including ties of row code.
function canonH(h,C){
 const graphs=new Map();
 for(let [id,p] of h.raw){
  let {faces,V:n}=C[id],ext=rng(n-3,y=>p.reduce((s,j,i)=>{
    const v=8<<y,test=u=>+faces.some(f=>within(v|u,f));
    return s|test(1<<j)<<(i+1)|test(7^(1<<j))<<(i+4);
  },1));
  let map=rng(12);for(let i=0;i<3;i++)map[p[i]]=i+9;
  function go(j,used){
   if(j===ext.length){
    let list=[];
    for(let f of faces)if(pop(f>>3)>=2){let v=0;for(let g=f;g;g&=g-1)v|=1<<map[31-Math.clz32(g&-g)];list.push(v);}
    list.sort((x,y)=>x-y);
    graphs.set(list.join('.'),list);return;
   }
   for(let k=0;k<9;k++)if(!bit(used,k)&&h.ext[k]===ext[j]){
    map[j+3]=k;go(j+1,used|1<<k);
   }
  }
  go(0,0);
 }
 h.variants=[...graphs.values()];
}
const epidx=(()=>{let ix=new Int8Array(512);EP.forEach((e,i)=>ix[e]=i);return ix})();
function queued(h){
 if(h.prep)return;
 if(!h.variants)canonH(h,h.src);
 h.prep=h.variants.map(L=>{
   let E=new Uint8Array(36),faces=[];
   for(let p of L){
    const s=p&511,a=p>>9;
    if(a){E[epidx[s]]|=1|(a<<1);}
    else {faces.push(s);for(let v=s;v;v&=v-1)E[epidx[s^(v&-v)]]|=1;}
   }
   return {touch:EP.flatMap((e,j)=>E[j]?[{u:31-Math.clz32(e&-e),v:31-Math.clz32(e^(e&-e)),t:E[j]}]:[]),faces};
 });
}
const gcode=V.map(i=>rng(16,x=>!x?0:row[i].e.reduce((s,j,l)=>s|(bit(x,l+1)?16<<j:0),1<<i)));
function actual(h,i,A,table,pref){
 const index=rng(9).sort((j,k)=>A[j].codes[i]-A[k].codes[i]);
 const mask=1<<(i+10),rc=gcode[i];
 let forced=0,req=new Uint8Array(36);
 for(let e=0;e<36;e++)if(!table[e][mask]){req[e]=1;forced++}
 let out=[];
 next:for(let z of h.prep){
   let need=forced,cx=new Uint16Array(36),q=[0,0,0,0];
   for(let {u,v,t} of z.touch){
      let e=epidx[(1<<index[u])|(1<<index[v])],r=rc[t];
      if(!table[e][mask|r])continue next;
      cx[e]=r;need-=req[e];
      for(let a=t>>1;a;a&=a-1)q[row[i].v[31-Math.clz32(a&-a)]]+=2**e;
   }
   if(need)continue;
   if(pref)for(let [j,ok] of pref)if(!ok.has(q[j]))continue next;
   out.push({q,cx,z,index});
 }
 return out;
}
function restore(sel){
 for(let g of sel)if(!g.t){
    g.t=EP.filter((p,j)=>g.cx[j]);
    g.faces=g.z.faces.map(x=>{let s=0;for(let y=x;y;y&=y-1)s|=1<<g.index[31-Math.clz32(y&-y)];return s;});
 }
}
function pairDomains(q,R,cache){
 let n=R.A.length,T=Array(n*n),masks=rng(16,u=>u|P.reduce((s,v,k)=>s|((v&u?16:0)<<k),0));
 return function(a,b){
    let u=Math.min(a.id,b.id),v=Math.max(a.id,b.id),k=u*n+v;
    if(T[k])return T[k];
    let table=new Uint8Array(16384);
    let must=0;
    const active=a.a&b.a;
    for(let d=0;d<16;d++)if(!(d&~active)){
       const possible=a.w&b.w&pm[d];
       for(let w=possible;;w=(w-1)&possible){
          let fixed=2*pop(d)-pop(w),allow=cache(a,b,d,w,fixed);
          if(allow&&fixed<=5&&(!d||allow&2)){
             let code=(w<<4)|d;
             for(let z=1;z<16;z++)table[(z<<10)|(code&masks[z])]=1
          }
          if(!w)break
       }
    }
    return T[k]=table
 }
}
function maskBudget(q,h){
 let s=q.m+2*q.r.reduce((v,r)=>v+r-1,0);
 for(let i=0;i<4;i++){
    let b=h[i],L=3-pop(b.z)+b.ext.reduce((n,v)=>n+(v&1),0);
    s+=2*L-4;
    for(let j=i+1;j<4;j++){
       let c=row[i].v.indexOf(j)+1;
       for(let t of b.ext)s-=bit(t,c);
       for(let x of V)if(x!==i&&x!==j)s-=q.r[x]-1
    }
 }
 return s
}
function match(q,s,R,cb,dom){
 const [ids,indices]=s,A=indices.map(j=>R.A[j]),h=ids.map((k,i)=>R.H[i][k]);
 if(maskBudget(q,h)>38)return 0;
 let table=ee.map(([x,y])=>dom(A[x],A[y]));
 let G=V.map(()=>null),O=V.slice(),done=[];
 for(let x of h)queued(x);
 O.sort((i,j)=>h[i].prep.length-h[j].prep.length);
 for(let i of O){
   G[i]=actual(h[i],i,A,table,done.map(j=>[j,new Set(G[j].map(g=>g.q[i]))]));
   if(!G[i].length)return 0;
   done.push(i);
 }
 let prev=-1;
 while(true){
   let n=G.reduce((s,g)=>s+g.length,0);
   if(n===prev)break;
   prev=n;
   for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j){
    let H=new Set(G[i].map(g=>g.q[j]));
    G[j]=G[j].filter(g=>H.has(g.q[i]));
    if(!G[j].length)return 0;
   }
 }
 let count=0,sel=[];O=V.slice().sort((i,j)=>G[i].length-G[j].length);
 let rowCode=rng(5,()=>new Uint16Array(36));
 function go(k,seen){
   if(k===4){count++;if(cb){restore(sel);cb(q,A,sel);}return;}
   let i=O[k],mask=seen|(1<<i);
   next:for(let g of G[i]){
     for(let t=0;t<k;t++){let j=O[t];if(sel[j].q[i]!==g.q[j])continue next;}
     let from=rowCode[k],to=rowCode[k+1];
     for(let r=0;r<36;r++){
        let val=from[r]|g.cx[r];
        if(!table[r][(mask<<10)|val])continue next;to[r]=val
     }
     sel[i]=g;go(k+1,mask);
   }
 }
 go(0,0);return count;
}
const ee=EP.map(p=>rng(9).filter(j=>bit(p,j)));
const pp=P.map(p=>V.filter(j=>bit(p,j)));
// Local allowable activity bits for an exterior pair.
function pairCache(q,cols){
 const n=cols.length;
 const memo=new Int8Array(n*n*1024);
 cols.forEach((u,i)=>{u.id=i;u.wt=all.map(X=>pop(u.a&X)-pop(u.w&pm[X])+pop(u.s&tm[X]));});
 return (a,c,d,w,v)=>{
   const key=((a.id*n+c.id)*16+d)*64+w;
   if(memo[key])return memo[key]-1;
   let lo=0,hi=0;
   for(let X=1;X<16;X++){
    const D=q.F[X]-1+a.wt[X]+c.wt[X]-pop(X&d)+pop(pm[X]&w);
    if(D<lo)lo=D;
    if(D>hi)hi=D;
   }
   const z=(lo>=0&&hi<=2&&v<=4?1:0)|(lo>=-1&&hi<=1&&v<=8?2:0);
   memo[key]=z+1;
   return z;
 };
}
function pTest(q,A,G,cache){
 const t=new Uint8Array(512),e=new Uint8Array(512),b=new Uint8Array(512);
 let positive=0;
 for(let i of V){
   for(let p of G[i].t)t[p]|=1<<i;
   for(let p of G[i].faces){b[p]|=1<<i;positive++;}
 }
 let k=0;
 for(let y=0;y<9;y++){k+=pop(A[y].a);positive+=pop(A[y].s);}
 for(let i=0;i<6;i++){
  const [u,v]=pp[i],f=G[u].q[v];
  if(!f)continue;
  for(let j=f,l=0;j;j=Math.floor(j/2),l++)if(j%2){e[EP[l]]|=1<<i;positive++;}
 }
 let need=0,active=0,free=0;
 const g=new Int8Array(512),inc=new Int8Array(512);
 for(let i=0;i<36;i++){
   const p=EP[i],[y,z]=ee[i],d=t[p],w=e[p];
   const v=2*pop(d)-pop(w);inc[p]=v;
   let allow=cache(A[y],A[z],d,w,v);
   if(!allow)return 1;
   if(v>5||allow===1&&v>0)return 2;
   if(v)allow=2;
   g[p]=allow;
   if(allow===2)active++;else if(allow===3)free++;
 }
 for(let p of ET)if(pop(b[p])>2)return 4;
 let exact=50-pop(63&~q.z)-k;
 if(active>exact+1||active+free<exact)return 3;
 return {g,t,e,b,inc,need,k,positive,active,free,exact};
}
// Intersect all sixteen translated derivative ranges on each exterior subset.
function pAll(q,A,G,t){
 const D=all.map(X=>new Int16Array(512));
 for(let X=1;X<16;X++){
   const row=D[X];
   row[0]=q.F[X]-1;
   for(let j=0;j<9;j++){let {a,w,s}=A[j];row[1<<j]=pop(a&X)-pop(w&pm[X])+pop(s&tm[X]);}
   for(let p of EP)row[p]=-pop(X&t.t[p])+pop(pm[X]&t.e[p]);
   for(let p of ET)row[p]=pop(X&t.b[p]);
   for(let s=1;s<512;s*=2)for(let j=0;j<512;j+=s+s)for(let y=0;y<s;y++)row[j+s+y]+=row[j+y];
 }
 const low=new Int16Array(512),high=new Int16Array(512),L=[0,0,0];
 for(let u of W){
  let min=0,max=0;for(let X=1;X<16;X++){
   let w=D[X][u];if(w<min)min=w;if(w>max)max=w;
  }
  if(max-min>2)return null;
  low[u]=-1-min;high[u]=1-max;
  L[2-(max-min)]++;
 }
 return {low,high,L};
}
function canonM(q,R,M){
 const actions=maps.filter(p=>p.mov[q.z]===q.z&&V.every(i=>q.r[p.p[i]]===q.r[i]));
 const code=t=>((t.a*64+t.w)*16+t.s);
 const trans=actions.map(p=>R.A.map(({a,w,s})=>code({a:p.tr(a),w:p.mov[w],s:p.tr(s)})));
 const key=(S,T)=>String.fromCharCode(...S.map(k=>T[k]).sort((a,b)=>a-b));
 let out=[],n=0;
 for(let [k,s] of M.entries()){
   const A=s[1],K=key(A,trans[0]);if(trans.some(t=>key(A,t)<K))continue;
   out.push(k);n++;
 }
 return out;
}

function enumerate(m){
 const {C,D,breakdown}=setup(m),H=Object.values(D).flat();
 for(let h of H){
  if(h.r.some(x=>x<0||x>4))throw Error("unexpected range");
  h.src=C;
 }
 let stats={
   m,mode,dd,breakdown,linkLeaves:C.length,histogramClasses:H.length,
   labeledLinks:0,
   initialStates:0,trimmedStates:0,shapes:[],survivors:0
 };
 const out=[];
 for(let q of roots(m,D)){
  stats.initialStates++;
  const r=trim(q);if(!r)continue;
  

  stats.trimmedStates++;
  const M=[];
  const tally=joinStars(q,r,(h,A)=>M.push([h.map((x,i)=>r.H[i].indexOf(x)),A.map(x=>r.A.indexOf(x))]));
  const ids=canonM(q,r,M), cache=pairCache(q,r.A), dom=pairDomains(q,r,cache);
  let report={z:q.z,r:q.r,columns:r.A.length,tuples:tally,afterSym:ids.length,matched:0,passedPairs:0,survivors:0};
  for(let k of ids){
   match(q,M[k],r,(q,A,G)=>{
     report.matched++;
     let d=pTest(q,A,G,cache);if(typeof d==='number')return;
     report.passedPairs++;
     if(!tied(A,d))return;
     let p=pAll(q,A,G,d);if(!p)return;
     report.survivors++;
     out.push({q:{m,z:q.z,r:q.r,F:q.F},A,d,p,m,z:q.z,cols:r.A});
   },dom);
  }
  stats.shapes.push(report);
 }
 stats.survivors=out.length;stats.labeledLinks=H.reduce((s,h)=>s+(h.variants?.length||0),0);
 return {stats,out};
}

// No other negative is allowed. For each active exterior pair e the total
// of T over triples containing e must be 4 or 5. Compute the possible range
// for each such triple using the simultaneous translated p-intervals.
function test(u,stats){
 const {d,p}=u;
 if(d.need||ET.some(t=>pop(d.b[t])>2))return;
 stats.potential++;
 const ext=EP.slice().sort((a,b)=>(d.inc[b]>0)-(d.inc[a]>0)||d.g[a]-d.g[b]);
 const mins=[],maxs=[],ends=ext.map(w=>[w&-w,w^(w&-w)]);
 // Check each triple when its last pair has been assigned.
 const completed=ext.map((e,h)=>ET.filter(t=>within(e,t)&&!ext.slice(h+1).some(f=>within(f,t))));
 const a=new Int8Array(512),T=new Int8Array(512),H=new Int8Array(512),b=ET.reduce((s,t)=>{s[t]=+!!d.b[t];return s;},new Int8Array(512));
 let n=0,z=0;
 for(let i=35;i>=0;i--){
   let e=ext[i];n+=+(d.g[e]===2||d.inc[e]>0);z+=+!!(d.g[e]&2);
   mins[i]=n;maxs[i]=z;
 }
 function trial(k,total){
  if(k===36){
   if(total<d.exact||total>d.exact+1)return;
   stats.complete++;
   for(let e of ext)if(a[e]){
     let lo=pop(d.t[e]),hi=lo;
     for(let v=1;v<512;v*=2)if(!(v&e)){lo+=T[v|e];hi+=H[v|e]}
     if(lo>5||hi<4)return;
   }
   stats.survivors++;return;
  }
  if(total+mins[k]>d.exact+1||total+maxs[k]<d.exact)return;
  let e=ext[k],[x,y]=ends[k];
  for(let v=+(d.inc[e]>0);v<=1;v++)if(bit(d.g[e],v)){
    a[e]=v;
    let ok=true;
    for(let t of completed[k]){
     let j=t^e,s=v+a[x|j]+a[y|j];
     T[t]=Math.max(b[t],s-2-p.high[t]);
     H[t]=Math.min(+(s===3),s-2-p.low[t]);
     if(T[t]>H[t]){ok=false;break;}
    }
    if(ok)trial(k+1,total+v);
  }
 }
 trial(0,0);
}
function tied(A,t){
 const last=[];
 for(let y=0;y<9;y++){
  const j=A[y].id;
  if(last[j]===undefined&&!A.slice(y+1).some(a=>a.id===j))continue;
  let bits=[];
  for(let x=0;x<9;x++)if(y!==x){
    const p=(1<<x)|(1<<y);bits.push(A[x].id*1024+t.t[p]*64+t.e[p]);
  }
  const code=String.fromCharCode(...bits.sort((x,y)=>x-y));
  if(last[j]!==undefined&&code<last[j])return false;
  last[j]=code;
 }
 return true;
}

function verify(){
 return [mag].map(m=>{
  const {stats,out}=enumerate(m),results={potential:0,complete:0,survivors:0};
  for(let u of out)test(u,results);
  
  
  return {stats,results};
 });
}
return verify()[0];
}

const degrees=['333','336','337','366','367','377','666','667','677','777'];
function verify(d,m=2){
 if(!degrees.includes(d))throw Error('invalid degree partition');
 let r=solve('xx',m,d);if(r.results.survivors)throw Error('survivor '+d);return r
}
if(typeof process!=='undefined')console.log(JSON.stringify((process.argv[2]?[process.argv[2]]:degrees).map(d=>verify(d))));
