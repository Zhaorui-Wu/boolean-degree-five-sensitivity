"use strict";
// No negative quartic, three exceptional pairs with max degree two and binary T: b_e in {-1,2}.
// c=1, L>=6. No files or dependencies are needed.
const pop=x=>{let n=0;while(x){x&=x-1;++n;}return n;};
const rng=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const bit=x=>31-Math.clz32(x);
const bits=x=>{let b=[];for(let m=x;m;m&=m-1)b.push(m&-m);return b;};
const within=(p,s)=>!(p&~s);
const masks=(m,k)=>rng(1<<m).filter(v=>pop(v)===k);
const perm=a=>a.length?a.flatMap(i=>perm(a.filter(j=>j!==i)).map(b=>[i,...b])):[[]];
// Enumerate all ordinary triangle links up to arbitrary relabelling,
// allowing duplicate isomorphic leaves and disconnected components.
// Vertices numbered 0..h.length-1 are distinguished; each of their links may be disconnected.
function normal(V,h=[]){
 const B=h.length,F=2*V-4,n5=3*F-h.reduce((s,x)=>s+x,0)-4*(V-B),n4=V-B-n5;
 if(n4<0||n5<0)return {V,h,ret:[],visits:0};
 const limit=i=>i<B?h[i]:5;
 const deg=new Uint8Array(V),edge=new Uint8Array(1<<V),used=new Uint8Array(1<<V),faces=[];
 const inc=Array.from({length:V},()=>new Uint16Array(V)),L=rng(V,i=>rng(V,j=>i===j?0:(1<<i)|(1<<j)).filter(Boolean));
 const ret=[];
 let visits=0;
 function step(f,v){
  for(let t=f;t;t&=t-1){
   let x=t&-t,y=f^x,a=y&-y,b=y^a;
   edge[y]+=v;deg[bit(x)]+=v;inc[bit(x)][bit(a)]^=b;inc[bit(x)][bit(b)]^=a;
  }
  used[f]=+(v===1);if(v===1)faces.push(f);else faces.pop();
 }
 function possible(f){
  for(let t=f;t;t&=t-1){
   let x=t&-t,u=bit(x),v=f^x,z=v&-v;
   if(u<B)continue; // do not force a single component here
   let start=z,prev=0,w=0;
   while(z){
      w++;let nx=inc[u][bit(z)]&~prev;
      prev=z;z=nx&-nx;
      if(z===start)break;
   }
   if(z===start&&(w<4||deg[u]!==w))return false;
  }
  return true;
 }
 function go(k){
  visits++;
  const r=F-faces.length;
  let closed=0,four=0,five=0,score=-1,pick=0,need=(V-k)*4;
  for(let i=0;i<k;i++){
   let q=0,last=0;for(let e of L[i])if(edge[e]===1){q++;last=e;}
   if(i<B){
    if(deg[i]+(q>>1)>h[i])return;
    need+=h[i]-deg[i];
    if(!q){if(deg[i]===h[i])closed|=1<<i;continue;}
   }else{
    if(!q){if(deg[i]<4)return;closed|=1<<i;if(deg[i]===4)four++;else five++;continue;}
    let v=Math.max(4-deg[i],q>>1);
    if(deg[i]+v>5)return;need+=v;
   }
   let s=deg[i]*5+q;if(s>score){score=s;pick=last;}
  }
  if(need>3*r||four>n4||five>n5)return;
  if(!r){
   if(k<V||pick)return;
   ret.push(faces.slice());return;
  }
  if(!pick){
   for(let j=0;j<B;j++)if(deg[j]<h[j]){
    if(B===2&&deg[1-j]<h[1-j]&&edge[3]===0&&k<V){
      let v=3|(1<<k);step(v,1);go(k+1);step(v,-1);
    }
    if(k+2<=V){let v=(1<<j)|(3<<k);step(v,1);go(k+2);step(v,-1);}
    return;
   }
   if(k+3>V)return;
   let v=7<<k;step(v,1);go(k+3);step(v,-1);return;
  }
  let a=pick&-pick,b=pick^a;
  if(deg[bit(a)]===limit(bit(a))||deg[bit(b)]===limit(bit(b)))return;
  for(let m=((1<<Math.min(k+1,V))-1)&~(closed|pick);m;m&=m-1){
   let x=m&-m,f=pick|x,j=bit(x);
   if(used[f]||deg[j]===limit(j)||edge[a|x]===2||edge[b|x]===2)continue;
   let nw=k+(j===k);
   step(f,1);if(possible(f))go(nw);step(f,-1);
  }
 }
 go(B);return {V,h,ret,visits};
}

function shapeKey(V,h,F){
 let label=new Int8Array(V);label.fill(-1);
 const tr=f=>bits(f).reduce((s,x)=>s|(1<<label[bit(x)]),0);
 function run(seed){
   let Q=[],next=0,seen=new Set();
   label.fill(-1);
   function add(f,v){
    if(seen.has(f))return;seen.add(f);Q.push(f);
    for(let x of v){let k=bit(x);if(label[k]<0)label[k]=next++;}
   }
   add(seed.reduce((s,x)=>s|x,0),seed);
   for(let k=0;seen.size<F.length||k<Q.length;k++){
     if(k===Q.length){let f=F.find(y=>!seen.has(y));add(f,bits(f));}
     let f=Q[k],ord=bits(f).sort((a,b)=>label[bit(a)]-label[bit(b)]);
     for(let x of ord){
       let e=f^x,g=F.find(y=>y!==f&&(y&e)===e);if(!g)throw Error('unclosed');
       add(g,bits(g));
     }
   }
   if(next!==V)throw Error('bad n');
   return JSON.stringify([h.map((v,i)=>v*16+label[i]).sort((a,b)=>a-b),F.map(tr).sort((a,b)=>a-b)]);
 }
 let keys=F.flatMap(f=>perm(bits(f)).map(run)).sort();return keys[0];
}
function compress(catalog){
 return catalog.map(({V,h,ret,visits})=>{
   let seen=new Set(),faces=ret.filter(f=>{let k=shapeKey(V,h,f);if(seen.has(k))return false;seen.add(k);return true;});
   return {V,h,ret:faces,raw:ret.length,visits};
 });
}
// Mark the minimum link at i=d. Vertices 0..d-1 are its neighbors N.
// C=N+i has d+1 labels; the rest U are the other 12-d labels.
function rootData(d,faces,h=[]){
 const N=(1<<d)-1,I=1<<d,C=N|I,U=12-d,E=bits(N);
 const pairs=masks(d,2),triples=masks(d,3),quartets=masks(d,4);
 let K=new Set(faces),links=E.map(v=>faces.filter(f=>f&v).map(f=>f^v)),adj=links.map(L=>L.reduce((s,v)=>s|v,0));
 let colKey=(y,tri,qua)=>y+(tri<<1)+qua*(2<<d);
 let vals=x=>({a:x&1,t:(x>>1)&N,q:x>>(d+1)});
 let qq=pairs.map((p,h)=>({p,v:1<<h}));
 return {N,I,C,U,E,pairs,triples,quartets,K,links,adj,colKey,vals,qq,d,h};
}
// Conjugate an unlabelled link on V vertices by every embedding of the
// marked i-cycle. Then place each further internal label or omit.
function stars(D,catalog,j){
 const {N,I,C,U,E,pairs,triples,quartets,K,links,adj,colKey,vals,qq,d}=D;
 const y=E[j],fixed=bits(adj[j]),opt=bits(N&~(adj[j]|y));
 const rows=new Map();
 const localPairs=pairs.filter(p=>!(p&y)),localTriples=triples.filter(t=>!(t&y));
 const bin=pairs.map((p,h)=>[p,1<<h]),flag=Object.fromEntries(bin);
 let generated=0;
 for(let {V,ret,h} of catalog)if(V>=d&&V-1-fixed.length<=U+opt.length&&h.length+D.h.length-+(!!D.h[j])<=3)
 for(let F of ret){
   let full=(1<<V)-1,occ=new Uint8Array(1<<V);
   for(let f of F)for(let p=f;p;p=(p-1)&f)occ[p]++;
   for(let i of bits(full)){
    if((h[bit(i)]||0)!==(D.h[j]||0))continue;
    let labels=F.filter(f=>f&i).reduce((s,f)=>s|(f^i),0);
    if(pop(labels)!==fixed.length)continue;
    let unused=full^(labels|i);
    for(let order of perm(bits(labels))){
     let tr=new Int32Array(I+1);tr[I]=i;fixed.forEach((v,k)=>tr[v]=order[k]);
     if(links[j].some(p=>!occ[i|tr[p&-p]|tr[p^(p&-p)]]))continue;
     function assign(k,free){
      if(k<opt.length){
       let v=opt[k];tr[v]=0;assign(k+1,free);
       for(let x of bits(free)){tr[v]=x;assign(k+1,free^x);}
       return;
      }
      if(pop(free)>U)return;
      generated++;
      let a=0,us=bits(free);for(let v of E)if(tr[v])a|=v;
      const pairMap=Object.fromEntries(localPairs.map(p=>[p,tr[p&-p]|tr[p^(p&-p)]]));
      const T=localPairs.filter(p=>within(p,a)&&occ[pairMap[p]]),Q=localTriples.filter(p=>within(p,a)&&occ[bits(p).reduce((s,z)=>s|tr[z],0)]);
      let M=us.map(x=>{
        let t=0,q=0;
        for(let v of E)if(tr[v]&&occ[tr[v]|x])t|=v;
        for(let p of localPairs)if(within(p,a)&&occ[pairMap[p]|x])q|=flag[p];
        return colKey(1,t,q);
      });
      while(M.length<U)M.push(0);
      let codes=M.slice().sort((u,v)=>u-v);
      // Sorted marked degrees and images of all their partners, using C+1 for anonymous exterior slots.
      let partner=h.map((v,t)=>i===(1<<t)?I:E.find(x=>tr[x]===(1<<t))||C+1);
      let key=JSON.stringify([a,T,Q,codes,h,partner]);
      if(!rows.has(key)){
       let sig=E.map(z=>{
         if(!(z&a))return '0';
         let t=T.reduce((s,p)=>p&z?s|(p^z):s,0),q=Q.filter(v=>v&z).map(v=>v^z).sort((u,v)=>u-v);
         let ext=codes.map(v=>{
          let r=vals(v),w=0;for(let {p,v:k} of qq)if((p&z)&&(r.q&k))w|=p^z;
          return +(!!(r.t&z))|(w<<1);
         }).sort((u,v)=>u-v);
         return JSON.stringify([t,q,ext,h[partner.indexOf(z)]||0]);
       });
       // For a special pair contained in N, charge the smaller endpoint.
       rows.set(key,{a,T,Q,codes,sig,L:V,partner,h,extra:partner.filter(u=>u>I||(u>y&&u<I)).length});
      }
     }
     assign(0,unused);
    }
   }
 }
 return {rows:[...rows.values()],generated};
}
// Match the shared pair information, including its histogram projected
// onto a single exterior label, in both directions.
function prepare(D,catalog){
 let gen=D.E.map((y,j)=>stars(D,catalog,j)),R=gen.map(b=>b.rows);
 let n=Infinity;
 while(true){
  let c=R.reduce((s,b)=>s+b.length,0);if(c===n)break;n=c;
  for(let i=0;i<D.d;i++)for(let j=0;j<D.d;j++)if(i!==j){
   const can=new Set(R[j].map(h=>h.sig[i]));R[i]=R[i].filter(v=>can.has(v.sig[j]));
  }
 }
 return {gen,R};
}

function tuples(D,R,fn){
 let {d,E,U}=D,sel=[],stats=[0,0,0,0];
 let order=E.map((v,i)=>i).sort((i,j)=>R[i].length-R[j].length);
 let idx=R.map((z,i)=>E.map((_,j)=>{
   let P=new Map();for(let r of z){if(!P.has(r.sig[j]))P.set(r.sig[j],[]);P.get(r.sig[j]).push(r)}return P;
 }));
 function go(k,total,exceptions){
  if(k===d){
   stats[0]++;
   if(total!==51)return;
   stats[1]++;
   // restricted p on C
   let P=new Int16Array(D.C+1);P[0]=1;
   for(let v of E){P[v]=-1;P[v|D.I]=1;}
   P[D.I]=-1;
   for(let i=0;i<d;i++){
    let y=E[i],r=sel[i];
    for(let z of bits(r.a)){P[y|z]=1;if(z&D.adj[i])P[y|z|D.I]=-1;}
    for(let p of r.T)P[y|p]=-1;
    for(let f of r.Q)P[y|f]=1;
   }
   for(let t of D.K)P[t|D.I]=1;
   for(let b=1;b<=D.C;b*=2)for(let j=0;j<=D.C;j+=2*b)for(let x=0;x<b;x++)P[j+b+x]+=P[j+x];
   if(P.some(v=>v< -1||v>1))return;
   stats[2]++;
   if(fn&&fn(sel,P))stats[3]++;
   return;
  }
  let i=order[k];
  let L=R[i];
   for(let l=0;l<k;l++){let j=order[l],B=idx[i][j].get(sel[j].sig[i]);if(!B)return;if(B.length<L.length)L=B}
   more:for(let r of L){
   if(exceptions+r.extra>3)continue;
   for(let l=0;l<k;l++){let j=order[l];if(sel[j].sig[i]!==r.sig[j])continue more;}
   sel[i]=r;
   go(k+1,total+pop(r.a&(E[i]-1))+r.L-1-pop(r.a),exceptions+r.extra);
  }
 }
 // i has d neighbors; its U nonneighbors form a clique.
 go(0,d+U*(U-1)/2,D.h.length);
 return stats;
}

// One column places a common exterior label in a chosen row code of
// each link. Test every completion of all the histograms by such columns.
function possible(D,sel,F){
 const {N,I,C,U,E,pairs,triples,quartets,K,links,adj,colKey,vals,qq,d}=D;
 let codes=sel.map(r=>[...new Set(r.codes)].map(c=>{
   let w=vals(c),sig=E.map(v=>{
     let t=+(!!(w.t&v)),q=0;
     for(let x of qq)if((x.p&v)&&(w.q&x.v))q|=x.p^v;
     return t+(q<<1);
   });
   return {...w,c,sig};
 }));
 const count=[0,0,0];
 let order=E.map((v,i)=>i).sort((i,j)=>codes[i].length-codes[j].length),M=[],L=[];
 function go(k){
  if(k===d){
   count[0]++;
   let b=new Int16Array(I);
   for(let i=0;i<d;i++){
    let z=E[i],c=M[i];
    if(c.a)b[z]=1;
    for(let y of bits(c.t))b[y|z]=-1;
    for(let {p,v} of qq)if(c.q&v)b[p|z]=1;
   }
   for(let y=1;y<I;y*=2)for(let j=0;j<I;j+=2*y)for(let x=0;x<y;x++)b[j+x+y]+=b[j+x];
   for(let t=0;t<=C;t++)if(Math.abs(F[t]-1+b[t&N])>1)return;
   count[1]++;
   L.push({codes:M.map(v=>v.c)});return;
  }
  let i=order[k];
  next:for(let v of codes[i]){
   for(let l=0;l<k;l++){let j=order[l];if(v.sig[j]!==M[j].sig[i])continue next;}
   M[i]=v;go(k+1);
  }
 }
 go(0);
 // Iterate nondecreasing lists of column indices, allowing repetitions.
 let rem=sel.map(r=>r.codes.slice());
 function go2(k,first){
  if(k===U){count[2]++;return;}
  for(let j=first;j<L.length;j++){
   let c=L[j].codes;
   if(!c.every((v,i)=>rem[i].includes(v)))continue;
   c.forEach((v,i)=>rem[i].splice(rem[i].indexOf(v),1));
   go2(k+1,j);
   c.forEach((v,i)=>rem[i].push(v));
  }
 }
 go2(0,0);return count;
}


function verify(){
 const catalog=compress([[],[3],[6],[3,3],[3,6],[6,6]].flatMap(h=>rng(8,i=>normal(i+5,h)))),checks=[];
 for(let {V:d,h,ret} of catalog)if(d>=6&&d<=7)for(let [index,faces] of ret.entries()){
   const D=rootData(d,faces,h),{gen,R}=prepare(D,catalog);
   let columns=[0,0,0],groups={};
   let tuplesSeen=tuples(D,R,(sel,P)=>{
     const key=sel.filter(x=>x.h.length).map(x=>x.h.join('')).sort().join('.');
     let v=possible(D,sel,P),row=groups[key]??=[0,0,0,0];
     row[0]++;
     v.forEach((x,i)=>{columns[i]+=x;row[i+1]+=x;});
     return v[2];
   });
   
   if(columns[2])throw Error('open simultaneous tuple');
   checks.push({d,h,index,generated:gen.map(r=>r.generated),rows:gen.map(r=>r.rows.length),
    trimmed:R.map(r=>r.length),tuples:tuplesSeen,columns,groups});
 }
 return {links:catalog.map(c=>({V:c.V,h:c.h,raw:c.raw,leaves:c.ret.length,visits:c.visits})),checks};
}
if(typeof module!=='undefined'&&module.exports)module.exports=verify;
verify;