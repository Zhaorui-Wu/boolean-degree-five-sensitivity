"use strict";
// Exclusive petal / core of full cycle + two doubled positives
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


function links(){
 let R=[];
 for(let V=5;V<=8;V++)for(let F of normal(V,[3,3]).ret){
  let M=1<<V,A=new Int16Array(M);A[0]=-1;
  for(let i=1;i<M;i*=2)A[i]=1;
  for(let y of F){A[y]=1;for(let i of bits(y))A[y^i]=-1}
  for(let step=1;step<M;step*=2)for(let i=0;i<M;i+=2*step)for(let j=i;j<i+step;j++)A[j+step]+=A[j];
  let bad=0,max=0;
  for(let i=0;i<M;i++){
    max=Math.max(max,Math.abs(A[i]),Math.abs(A[i]+1-pop(i&3)));
    if(Math.abs(A[i])>2||Math.abs(A[i]+1-pop(i&3))>2)bad++;
  }
  R.push({V,F,bad,max});
 }
 return R;
}
const masksU=(m,k)=>bitsub(m).filter(x=>pop(x)===k);
function bitsub(m){let z=[];for(let r=m;r;r=(r-1)&m)z.push(r);return z;}
function shapes(){
 let out=[];
 for(let s of [2,3]){
   let U=(1<<(5-s))-1,P=31^U,neg=bits(P).map(x=>31^x),seen=new Set();
   for(let r=1;r<=3;r++)for(let Jf=31;;Jf=(Jf-1)&31){
      if(pop(Jf)===3-r)for(let A of masksU(31^Jf,2)){
         let W=(32<<r)-32,J=Jf|W,D=bits(A).map(v=>v|J);
         if(D.some(d=>neg.some(q=>pop(d&q)>=3)))continue;
         let key=[s,r,pop(U&Jf),pop(U&A)].join(':');
         if(seen.has(key))continue;seen.add(key);
         out.push({s,r,U,P,neg,J,Jf,A,D,X:W,K:31|W,key})
      }
      if(!Jf)break;
   }
 }
 return out;
}
function xcatalog(g){
 let X=g.X&-g.X,A=bits(g.A),R=bits(31&~(g.A|g.Jf)),H=new Map();
 for(let {V,F} of links()){
  let M=(1<<V)-1,Y=Array(1<<V).fill(0);
  for(let t of F)for(let m=t;m;m=(m-1)&t)Y[m]++;
  let ord=[...A],B=Array(32).fill(0);
  function rec(d,z){
    if(d<g.r){
       rec(d+1,z);
       for(let x of bits(z)){ord[bit(x)]=R[d];rec(d+1,z^x);ord[bit(x)]=0}
       return;
    }
    let C=Array(32).fill(0);
    for(let i of bits(M))if(ord[bit(i)])C[ord[bit(i)]]=1;
    for(let i of bits(g.Jf))C[i]=1;
    for(let t of masksU(M,2))if(Y[t]){
       let p=bits(t).reduce((u,j)=>u|(ord[bit(j)]||0),0);if(pop(p)===2)C[p]=-1;
    }
    for(let t of F){
       let p=bits(t).reduce((u,j)=>u|(ord[bit(j)]||0),0);if(pop(p)===3)C[p]=1;
    }
    for(let d of g.D){
       for(let t of masksU(d&31,2))C[t]--;
       if(g.r===1)C[d&31]=2;
    }
    let id=C.join(',');
    if(!H.has(id))H.set(id,{C,V:new Set(),rows:new Map()});
    let h=H.get(id);h.V.add(V);
    let v=ord.slice(0,V),mask=0;for(let i of bits(M))if(v[bit(i)])mask|=i;
    let iso=g.K^31;
    let ext=bits(M^mask).map(i=>{
       let T=0,Q=0;
       for(let j of bits(mask))if(Y[i|j])T|=v[bit(j)];
       for(let t of masksU(mask,2))if(Y[i|t]){
         let p=bits(t).reduce((u,j)=>u|(v[bit(j)]||0),0);
         Q|=1<<masksU(31,2).indexOf(p);
       }
       return 1|(T<<1)|(Q<<6);
    });
    while(ext.length<8-g.r)ext.push(0);
    ext.sort((a,b)=>a-b);h.rows.set(ext.join(','),ext);
  }
  rec(0,M^3);
 }
 return [...H.values()];
}
function pval(B){
 let C=B.slice();for(let k=1;k<C.length;k*=2)for(let i=0;i<C.length;i+=2*k)for(let j=i;j<i+k;j++)C[j+k]+=C[j];
 return C;
}
function baselist(g){
 let {s,r,U,P,neg}=g,B=Array(32).fill(0),L=[];
 B[0]=1;for(let i of bits(31))B[i]=-1;
 for(let e of masksU(31,2))B[e]=s===2?+(!!(e&P)):+(pop(e&U)!==1);
 for(let t of masksU(31,3))B[t]=+(s===2?t===U:(U&t)===U);
 for(let q of neg)B[q]=-1;
 let H=s===2?bits(U).map(i=>i|P):[P];
 function rec(j){
   if(j===H.length){
      let V=pval(B);if(V.every(x=>Math.abs(x)<=1))L.push(B.slice());return;
   }
   for(let k=0;k<=2;k++){B[H[j]]=-k;rec(j+1)}
 }
 for(let i of bits(U)){
   let q=31^i,b=-1;
   for(let e of masksU(q,2))if(s===2?within(e,U):pop(e&U)===1){
      let d=g.D.filter(h=>within(e,h)).length;
      if(d>1||b>=0&&d!==b)return [];
      b=d;
   }
   if(b<0)throw Error("none");
   B[q]=b;
 }
 if(s===2)for(let k=0;k<=1;k++){B[P]=k;rec(0)}
 else rec(0);
 return L;
}

function roots(g,cb){
 let X=bits(g.X),catalog=xcatalog(g),Blist=baselist(g),chosen=[],stats=[Blist.length,catalog.length,0,0,0];
 for(let h of catalog){h.Vals=pval(h.C);for(let s=0;s<32;s++)h.Vals[s]--}
 let W=rng(32,i=>(1-pop(i&g.A))*(1-2*+(!!(i&g.Jf))));
 function fit(C,R,sec){
    for(let s=0;s<32;s++)if(Math.abs(C[s]+R[s]+(sec?W[s]:0))>1)return false;return true;
 }
 function save(F){
    let B=F.slice();
    X.forEach((x,i)=>{
       let h=chosen[i];
       for(let p=0;p<x;p++){
          if(!p)B[x]=-1;
          else if(p<32)B[x|p]=h.C[p];
          else if(pop(p)===1)B[x|p]=1;
          else if(pop(p)===2)B[x|p]=-g.D.filter(d=>within(x|p,d)).length;
          else if(pop(p)===3)B[x|p]=g.D.includes(x|p)?2:0;
          else B[x|p]=0;
       }
    });
    if(pval(B).some(v=>Math.abs(v)>1))throw Error("core value");
    cb?.(g,B,chosen);
 }
 for(let F of Blist){
    let P=pval(F),R=catalog.filter(h=>fit(P,h.Vals,false)),one=R.map(h=>P.map((s,i)=>s+h.Vals[i]));
    function rec(i,start,C){
       if(i===X.length){save(F);return}
       for(let j=start;j<R.length;j++){
         let h=R[j];if(i===1&&!fit(C,h.Vals,true))continue;
         if(i===2&&(!fit(C,h.Vals,false)||!fit(one[chosen[0].u],h.Vals,true)||!fit(one[chosen[1].u],h.Vals,true)))continue;
         h.u=j;chosen.push(h);stats[i+2]++;rec(i+1,j,i===0?one[j]:C.map((s,t)=>s+h.Vals[t]+W[t]));chosen.pop();
       }
    }
    rec(0,0,P);
 }
 return stats;
}
function sums(g,B,cb){
 let U=g.K,E=8-g.r,L=masksU(U,1),P=masksU(U,2),T=masksU(U,3),Q=masksU(U,4),W=new Int8Array(U+1);
 for(let q of Q)if(B[q])for(let i of bits(q))W[q^i]+=B[q];
 for(let t of T){let w=-2*B[t]-W[t];if(w<0||w>E)return false;W[t]=w}
 let H=new Uint8Array(U+1),Z=new Uint8Array(U+1);
 for(let p of P){
    let w=0,m=0,l=0;
    for(let j of bits(U^p)){let t=p|j;l-=B[t];w+=W[t];m=Math.max(m,W[t]);}
    let ok=0;
    for(let b=0;b<=1;b++){
      let R=4*B[p]+b-l,z=2*R-w;
      if(R<0||R>E||m>R||z<0||(z&1)||z>R*(R-1))continue;
      ok|=1<<b;
    }
    if(!ok)return false;
    H[p]=ok;
 }
 cb?.(W,H);return true;
}

function profile(g,B,W,H,y){
 let K=g.K,U=K^y,E=8-g.r,marks=bits(U),s=0,t=0,a=0,r=0,lim=0,up=0,minM=0,cnt=0;
 let req=Array(K+1).fill(0),lo=req.slice(),hi=req.slice();
 for(let p of masksU(U,2)){
    let k=W[y|p];req[p]=k;s+=k;minM=Math.max(minM,k)
 }
 for(let t0 of masksU(U,3))t+=B[y|t0];
 for(let i of marks){
    let m=4*B[y|i];a+=B[y|i];
    for(let p of masksU(U^i,2))m-=B[y|i|p];
    lo[i]=m+ +(H[i|y]===2);
    hi[i]=m+ +(H[i|y]!==1);
    let w=bits(U^i).reduce((s,j)=>s+req[i|j],0);
    if(w>hi[i])return null;
    lim+=lo[i];up+=hi[i];
 }
 let options=[];
 for(let n=Math.max(minM,6-a);n<=E;n++){
    let F=2*(a+n)-4-t;
    if(F<s)continue;
    let low=0,high=0;
    for(let i of marks){let x=lo[i],z=hi[i],w=bits(U^i).reduce((s,j)=>s+req[i|j],0);
      let p=Math.max(x,w),q=Math.min(z,w+n*(n-1)/2,n+(w>>1));
      if(p>q){high=-100;break}
      low+=p;high+=q;
    }
    if(3*F-4*n<low||3*F-5*n>high||F+s<low||F+s-n*(n-1)*(n-2)/6>high)continue;
    options.push([n,F]);
 }
 return options.length?{K,U,E,marks,req,lo,hi,options}:null;
}
function gen(cb){
 let ledger=[];
 for(let g of shapes()){
   let count=[0,0],Q=roots(g,(g,B,C)=>sums(g,B,(W,H)=>{
      count[0]++;
      let profiles=bits(31).map(y=>profile(g,B,W,H,y));
      if(profiles.some(p=>!p))return;
      count[1]++;cb(g,B.slice(),C.slice(),W,H,profiles);
   }));
   ledger.push([g.key,...Q,...count]);
 }
 return ledger;
}

function tabs(g,B,C,W,H,y,profile){
 let {K,U,E,marks,req,lo,hi,options}=profile;
 let X=bits(g.X),Y=bits(31),L=masksU(K,2),pairs=Object.fromEntries(L.map((p,j)=>[p,1<<j]));
 let E0=8191^K,Xrows=X.map((x,h)=>{
    let lookup=new Map(),masks=masksU(31,2);
    for(let R of C[h].rows.values()){
      let codes=R.map(v=>{
         let t=+(!!(v&(y<<1))),q=0;
         for(let j=0;j<masks.length;j++)if((v&(1<<(j+6)))&&masks[j]&y)q|=masks[j]^y;
         return t|(q<<1)
      }).sort((a,b)=>a-b).join(',');
      lookup.set(codes,true);
    }
    return lookup;
 });
 // raw face sets containing y and at least one exterior label
 let ret=new Map(),stats=[0,0,0,0],at=[...marks,...bits(E0)],cell=Array(8192).fill(0);
 let faces=[],deg=new Uint8Array(8192),edge=new Uint8Array(8192),used=new Uint8Array(8192);
 let seen=new Set(),M=masksU(U,2);
 function step(f,d){
    used[f]=+(d>0);
    for(let v=f;v;v&=v-1){let x=v&-v;deg[x]+=d;edge[f^x]+=d}
    if(d>0)faces.push(f);else faces.pop();
 }
 function save(n,Eused){
    stats[1]++;
    let codes=bits(E0).map(z=>{
       let a=+!!(Eused&z),t=0,q=0;
       for(let i of marks)if(edge[z|i])t|=i;
       for(let p of M)if(used[p|z])q|=pairs[p];
       return [a,t,q];
    });
    let sig=bits(K).map(x=>codes.map(([a,t,q])=>{
       let m=0;for(let p of M)if((p&x)&&(pairs[p]&q))m|=p^x;
       return +!!(t&x)|(m<<1)
    }).sort((a,b)=>a-b).join(','));
    for(let i=0;i<X.length;i++)if(!Xrows[i].has(sig[bit(X[i])]))return;
    stats[2]++;
    codes.sort((a,b)=>(a[0]-b[0])||(a[1]-b[1])||(a[2]-b[2]));
    let key=JSON.stringify(codes);
    if(!ret.has(key))ret.set(key,{n,codes,sig});
 }
 function go(n,F,N,V,R){
    stats[0]++;
    let cells=V|U,remaining=F-faces.length,pick=0,demand=0,closed=0,need=4*(n-pop(V)),missing=0;
    for(let e of M){
       if(edge[e]<req[e]){demand+=req[e]-edge[e];if(!pick)pick=e}
    }
    if(demand>remaining)return;
    for(let t=cells;t;t&=t-1){
       let i=t&-t,open=0,last=0,r=(i&U)?V:(V|U)^i;
       for(;r;r&=r-1){let j=r&-r;if(edge[i|j]===1){open++;last=i|j}}
       if(!pick&&open)pick=last;
       if(i&U){
         let v=Math.max(lo[i]-deg[i],(open+1)>>1);
         if(deg[i]+v>hi[i])return;
         need+=v;
       }else{
         if(!open){if(deg[i]<4)return;closed|=i;continue;}
         let v=Math.max(4-deg[i],open>>1);
         if(deg[i]+v>5)return;need+=v;
       }
    }
    if(need>3*remaining)return;
    if(!remaining){
       if(pick||pop(V)!==n)return;
       save(n,V);return;
    }
    if(!pick){
       let fixed=0;
       for(let i of marks)if(deg[i]<lo[i]){fixed=i;break}
       if(fixed){
          if(pop(V)+2>n||deg[fixed]+3>hi[fixed])return;
          let f=fixed|(R*3);step(f,1);go(n,F,N,V|f&~U,R*4);step(f,-1);return;
       }
       // no unfinished mark, and each mark needs >=3 extra if any
       if(pop(V)+3>n)return;
       let f=7*R;step(f,1);go(n,F,N,V|f,R*8);step(f,-1);return;
    }
    let i=pick&-pick,j=pick^i;
    if(deg[i]>=((i&U)?hi[i]:5)||deg[j]>=((j&U)?hi[j]:5))return;
    if((pick&~U)&&edge[pick]>=2)return;
    let pool=V|(R&N);
    if(pick&~U)pool|=U;
    for(let r=pool&~(pick|closed);r;r&=r-1){
       let l=r&-r,f=pick|l;
       if(used[f]||deg[l]>=((l&U)?hi[l]:5))continue;
       if(edge[i|l]>=(((i|l)&~U)?2:req[i|l])||edge[j|l]>=(((j|l)&~U)?2:req[j|l]))continue;
       step(f,1);go(n,F,N,V|(l&~U),l===R?R*2:R);step(f,-1);
    }
 }
 for(let [n,F] of options)go(n,F,((1<<n)-1)*(K+1),0,K+1);
 stats[3]=ret.size;return {stats,rows:[...ret.values()]};
}

function finish(g,B,C,W,H,P,cb){
 let L=masksU(g.K,2),M=masksU(31,2),flags=Object.fromEntries(L.map((p,i)=>[p,1<<i])),K=bits(g.K),k=K.length;
 let R=[],stats=[0,0,0,0,0];
 for(let y of bits(31)){
    let z=tabs(g,B,C,W,H,y,P[bit(y)]);
    stats[0]+=z.stats[0];stats[1]+=z.stats[1];stats[2]+=z.rows.length;
    if(!z.rows.length)return stats;
    R.push(z.rows);
 }
 for(let h of C){
    let items=[];
    for(let Q of h.rows.values())if(Q.length===8-g.r){
       let codes=Q.map(q=>{
          let f=0;for(let i=0;i<M.length;i++)if(q&(1<<(i+6)))f|=flags[M[i]];
          return [q&1,(q>>1)&31,f];
       });
       let sig=K.map(x=>codes.map(([a,t,q])=>{
          let m=0;for(let p of L)if((p&x)&&(flags[p]&q))m|=p^x;
          return +!!(t&x)|(m<<1)
       }).sort((a,b)=>a-b).join(','));
       items.push({codes,sig,n:codes.reduce((s,c)=>s+c[0],0)});
    }
    R.push(items);
 }
 let count=Infinity;
 for(;;){
    for(let i=0;i<k;i++)for(let j=0;j<k;j++)if(i!==j){
       let J=new Set(R[j].map(z=>z.sig[i]));
       R[i]=R[i].filter(z=>J.has(z.sig[j]));
       if(!R[i].length)return stats;
    }
    let n=R.reduce((s,r)=>s+r.length,0);if(n===count)break;count=n;
 }
 stats[3]=count;
 let sel=[],ord=rng(k).sort((i,j)=>R[i].length-R[j].length);
 function rec(d){
    if(d===k){
       stats[4]++;
       if(cb)cb(g,B,sel,flags,L);return;
    }
    let i=ord[d];
    next:for(let r of R[i]){
       for(let j=0;j<d;j++){let l=ord[j];if(r.sig[l]!==sel[l].sig[i])continue next}
       sel[i]=r;rec(d+1);
    }
 }
 rec(0);return stats;
}

function columns(g,B,R,flags,L,cb){
 let K=bits(g.K),k=K.length,E=13-k,M=K.map((x,j)=>{
   let rows=new Map();
   for(let [a,t,q] of R[j].codes){
      let key=[a,t,q].join(','),r=rows.get(key);
      if(!r){
         let sig=K.map(u=>{
            let v=0;for(let p of L)if((u&p)&&(flags[p]&q))v|=p^u;
            return +!!(t&u)|(v<<1);
         });
         rows.set(key,r={a,t,q,sig,n:0});
      }
      r.n++;
   }
   return [...rows.values()];
 });
 let A=L.reduce((s,p)=>s+B[p],0)+R.reduce((s,r)=>s+r.n,0),pc=pval(B),order=rng(k).sort((i,j)=>M[i].length-M[j].length),Y=[],V=[],stats=[0,0,0];
 function rec(d){
    if(d===k){
       stats[0]++;
       let val=new Int16Array(1<<k);val[0]=-1;
       K.forEach((x,i)=>{
          let r=Y[i];val[x]=r.a;
          for(let z of bits(r.t))val[x|z]=-1;
          for(let p of L)if(flags[p]&r.q)val[x|p]=1;
       });
       let delta=pval(val);if(pc.some((v,s)=>Math.abs(v+delta[s])>1))return;
       stats[1]++;V.push(Y.slice());return;
    }
    let i=order[d];
    next:for(let r of M[i]){
       for(let j=0;j<d;j++){let o=order[j];if(r.sig[o]!==Y[o].sig[i])continue next}
       Y[i]=r;rec(d+1);
    }
 }
 rec(0);
 let cols=[];
 function select(d,start){
   if(d===E){stats[2]++;cb?.(g,B,cols,A);return}
   for(let j=start;j<V.length;j++)if(V[j].every(z=>z.n)){
      for(let z of V[j])z.n--;cols.push(V[j]);select(d+1,j);cols.pop();for(let z of V[j])z.n++;
   }
 }
 select(0,0);return stats;
}

function lift(g,B,cols,A){
 const K=g.K,V=bits(K),L=masksU(K,2),E=cols.length;
 let pc=pval(B),delta=cols.map(c=>{
   let R=new Int16Array(K+1);R[0]=-1;
   V.forEach((x,i)=>{
      let r=c[i];R[x]=r.a;
      for(let z of bits(r.t))R[x|z]=-1;
      L.forEach((p,j)=>{if((1<<j)&r.q)R[x|p]=1});
   });
   return pval(R);
 });
 let C=[];
 for(let i=0;i<E;i++)for(let j=0;j<i;j++){
   let m=0;for(let x of V)if(cols[i][bit(x)].a&&cols[j][bit(x)].a)m|=x;
   let base=pc.map((s,h)=>s+delta[i][h]+delta[j][h]),P=[];
   for(let a=0;a<=1;a++)for(let t of a?[0,...bitsub(m)]:[0]){
      let U=L.filter(p=>{
         let x=p&-p,y=p^x;
         return within(p,t)&&(cols[i][bit(x)].t&y)&&(cols[j][bit(x)].t&y);
      });
      if(U.length>28)throw Error('pair mask width');
      for(let e=0;e<(1<<U.length);e++){
         let q=U.filter((p,k)=>(1<<k)&e);
         if(q.length>5)continue;
         let D=new Int16Array(K+1);D[0]=a;for(let x of bits(t))D[x]=-1;for(let p of q)D[p]=1;
         let R=pval(D);
         if(!base.some((s,h)=>Math.abs(s+R[h])>1))P.push({a,t,q});
      }
   }
   C.push({i,j,P});
 }
 return C;
}

function verify(){
 let runs={},leaf=[];
 let core=gen((g,B,C,W,H,P)=>{
    let T=runs[g.key]??={n:0,stages:[0,0,0,0,0],columns:[0,0,0]};
    T.n++;
    let z=finish(g,B,C,W,H,P,(g,B,R,F,L)=>{
       let x=columns(g,B,R,F,L,(g,B,cols,A)=>{
          let lengths=lift(g,B,cols,A).map(r=>r.P.length);
          if(!lengths.includes(0))throw Error('survivor');
          leaf.push([g.key,A,...lengths]);
       });
       x.forEach((v,j)=>T.columns[j]+=v);
    });
    z.forEach((v,j)=>T.stages[j]+=v);
 });
 return {core,runs,leaf};
}
if(typeof module!=='undefined')module.exports=verify;
verify