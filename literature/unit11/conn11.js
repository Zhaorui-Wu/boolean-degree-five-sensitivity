
function supportGraphs(K,B,cb,stop=9) {
 let stats=[];
 for(let k=2;k<=K;k++)for(let n1=0;n1<=k;n1++)for(let n2=0;n1+n2<=k;n2++)for(let n3=0;n1+n2+n3<=k;n3++){
    let n4=k-n1-n2-n3,p=n1+2*n2+n3,e=2*k-n1-p/2;
    if(e>k||n1>4||e%1!==0||e<k-1)continue;
    let D=[n4,n3,n2,n1].flatMap((n,i)=>Array(n).fill(4-i));
    if(D[0]>=k)continue;
    let G=Array(k).fill(0),R=D.slice(),N=0;
    function rec(i){
      if(i===k){
         let m=1,l=0;
         while(m!==l){l=m;for(let j=0;j<k;j++)if(m>>j&1)m|=G[j]}
         if(m!==(1<<k)-1)return;
         N++;cb?.(D,G.slice(),p,e);return;
      }
      let list=[],last=new Map();
      for(let j=i+1;j<k;j++)if(R[j]){
         let key=(D[j]<<11)|G[j],g=last.get(key);
         if(!g){last.set(key,g=[]);list.push(g)}
         g.push(j);
      }
      function link(l,z){
        if(!z){
          for(let j=i+1;j<k;j++)if(R[j]>k-i-2)return;
          rec(i+1);return;
        }
        if(l===list.length)return;
        let g=list[l];link(l+1,z);
        for(let b=0;b<g.length&&b<z;b++){
          let j=g[b];G[i]|=1<<j;G[j]|=1<<i;R[j]--;link(l+1,z-b-1);
        }
        for(let b=0;b<g.length&&b<z;b++){let j=g[b];G[i]^=1<<j;G[j]^=1<<i;R[j]++}
      }
      link(0,R[i]);
    }
    rec(0);if(N)stats.push({k,p,e,n1,n2,n3,n4,N});
 }
 return stats;
}
function Ypart(D,G,defect=1){
 let k=D.length,E=[],V=D.map(x=>[]),js=[];
 for(let i=0;i<k;i++){if(D[i]===2)js.push(i);
 for(let j=i+1;j<k;j++)if(G[i]>>j&1){V[i].push(E.length);V[j].push(E.length);E.push([i,j])}}
 function partition(x){
   let parent=E.map((a,i)=>i);
   function root(i){while(parent[i]!==i)i=parent[i];return i}
   for(let j=0;j<k;j++)if(!(x>>j&1)){
      let z=root(V[j][0]);for(let r of V[j])parent[root(r)]=z;
   }
   let sizes=Array(E.length).fill(0),odd=0;
   for(let a=0;a<E.length;a++)sizes[root(a)]++;
   for(let c of sizes)odd+=c&1;
   if(E.length+odd<2*(k-defect)||sizes.some(c=>c&&!(c&1)))return null;
   let edges=E.map((z,i)=>root(i)),anchors=V.map((v,j)=>v.length===2&&edges[v[0]]!==edges[v[1]]);
   let split=anchors.reduce((s,t,j)=>s|(t<<j),0);
   return {value:(E.length+odd)/2,split,sizes,edges};
 }
 let q=js.reduce((s,i)=>s|1<<i,0),m=new Map();
 for(let S=q;;S=(S-1)&q){
    let p=partition(S);
    if(p){
       if(m.has(p.split)&&m.get(p.split).value!==p.value)throw Error('ambiguous');
       m.set(p.split,p)
    }
    if(!S)break;
 }
 return [...m.values()];
}
const popx=new Uint8Array(1<<14);for(let i=1;i<popx.length;i++)popx[i]=popx[i>>1]+(i&1);
function Yembed(D,G,caseX,cb){
 let k=D.length,V=(1<<k)-1,order=[],ad=[],size=[],pairM=G.map(g=>G.map(h=>popx[g&h])),done=0,max=0,calls=0;
 for(let t=0;t<k;t++){
    let win=-1,u=-1;
    for(let j=0;j<k;j++)if(!(done>>j&1)){
      let val=popx[G[j]&done]*100+D[j]*10+popx[done&G[j]];
      if(win<val){win=val;u=j}
    }
    order.push(u);ad.push(G[u]&done);done|=1<<u;
 }
 let bundles=[],cross=caseX.split;
 // recompute bundles using split-only adjacency.
 bundles=[];for(let r=cross;r;){
   let a=r&-r,prev=0,L=0;
   while(a!==prev){prev=a;for(let m=a;m;m&=m-1)L|=G[31-Math.clz32(m&-m)];a|=L&cross}
   r&=~a;
   let count=2*popx[a];for(let m=a;m;m&=m-1)count-=popx[a&G[31-Math.clz32(m&-m)]]/2;
   if(count>5)return [0,0];
   bundles.push({mask:a|L,int:a,count});
 }
 let req=order.map(i=>bundles.filter(b=>b.mask>>i&1).map(b=>b.mask));
 let A=Array(k).fill(0),omit=Array(k).fill(0);
 A[order[0]]=31;
 function go(d,used,U){
    if(popx[U]+k-d<k+3)return;calls++;
    if(d===k){max++;cb?.(A,order,U,bundles);return}
    let i=order[d],v=ad[d],j=31-Math.clz32(v&-v),S=A[j],avail=U|(U+1);
    if(avail>>14)avail=U;
    let G=avail&~S,old=used;
    outer:for(let rem=S&~omit[j];rem;rem&=rem-1){
      let rm=rem&-rem;
      // duplicate columns of assigned rows are interchangeable.
      for(let h=rem&(rem-1);h;h&=h-1){
        let clone=true,x=h&-h;
        for(let r=used;r;r&=r-1){let T=A[31-Math.clz32(r&-r)];if(!!(T&rm)!==!!(T&x)){clone=false;break}}
        if(clone)continue outer;
      }
      add:for(let ext=G;ext;ext&=ext-1){
        let a=ext&-ext;
        if(a<=U)for(let h=ext&(ext-1)&U;h;h&=h-1){
          let clone=true,x=h&-h;
          for(let r=used;r;r&=r-1){let T=A[31-Math.clz32(r&-r)];if(!!(T&a)!==!!(T&x)){clone=false;break}}
          if(clone)continue add;
        }
        let B=(S^rm)|a,drops=0;
        for(let q=used;q;q&=q-1){
          let m=31-Math.clz32(q&-q),T=A[m],p=popx[B&T];
          if(p>4||pairM[i][m]&&(p<3||pairM[i][m]>2&&p<4))continue add;
          if(v>>m&1){
            if(p<4||(T&~B&omit[m])||(B&~T&drops))continue add;
            drops|=B&~T;
          }
        }
        for(let b of req[d]){
          let T=B;
          for(let u=used&b;u;u&=u-1)T&=A[31-Math.clz32(u&-u)];
          if(popx[T]<3)continue add;
        }
        A[i]=B;omit[i]=drops;
        for(let q=v;q;q&=q-1){let m=31-Math.clz32(q&-q);omit[m]|=A[m]&~B}
        go(d+1,used|1<<i,U|a);
        for(let q=v;q;q&=q-1){let m=31-Math.clz32(q&-q);omit[m]^=A[m]&~B}
        A[i]=0;omit[i]=0;
      }
    }
 }
 go(1,1<<order[0],31);return [calls,max];
}"use strict";
const bits=n=>{let a=[];for(let i=n;i;i&=i-1)a.push(i&-i);return a};
const pc=n=>{let c=0;for(;n;n&=n-1)c++;return c};
const union=A=>A.reduce((m,x)=>m|x,0);
const sum=A=>A.reduce((m,x)=>m+x,0);
const sort=A=>A.sort((a,b)=>a-b);
function quick(A){
 let cols=bits(union(A)).map(v=>sum(A.map((s,i)=>(s&v)?1<<i:0)));
 let score=A.map((s,i)=>sort(A.map(t=>pc(s&t))).join('')+sort(cols.filter(v=>v>>i&1).map(pc)).join('')),P=A.map((s,i)=>i).sort((i,j)=>score[i]<score[j]?-1:score[i]===score[j]?i-j:1);
 let a=cols.map(v=>P.reduce((s,i,j)=>s|((v>>i&1)<<j),0));return String.fromCharCode(...sort(a));
}

function board(A,lower=A.length-1,cut=A.length+2,cb){
 let M=new Map(),H=new Int8Array(16384),cap=new Int8Array(16384).fill(2),cnt=new Int8Array(16384),vis=0,los=0,win=0,scores=0;
 for(let x of A)for(let i of bits(x))M.set(x^i,(M.get(x^i)||0)+1);
 let Z=new Map();
 for(let [q,v] of M)cap[q]=Math.min(4,2+(v>>1));
 let Q=[...M.keys()].filter(q=>cap[q]>2),covMap=new Map(Q.map(x=>[x,Q.reduce((s,q)=>s+(pc(x&q)===3),0)])),cov=x=>covMap.get(x);
 Q.sort((x,y)=> (+Z.has(y)-+Z.has(x))*1000+100*(cap[y]-cap[x])+cov(y)-cov(x));
 let F=Q.map(q=>bits(q).map(x=>x^q)),T=[...new Set(F.flat())],at={},w={},s={},D={},all=union(A),Hmax=0;
 for(let t of T){
  at[t]=bits(all&~t).map(x=>t|x).filter(z=>M.has(z));w[t]=bits(t).map(x=>t^x);
  s[t]=A.filter(x=>(t&x)===t);D[t]=Q.reduce((m,q,i)=>m|(((q&t)===t)<<i),0);
 }
 
 let B=Q.length,rem=Array(B+1).fill(0),dem=0,x2=0;
 if(B>29)throw Error('wide');
 for(let i=B-1;i>=0;i--)rem[i]=rem[i+1]+cap[Q[i]]-2;
 let U=new Uint8Array(14),W=new Uint8Array(14),selected=[],best=0,c0=0,choices=[],least=9;
 function hit(y,g,k,stop,all=false){
  if(!y){
    if(k<best){best=k;choices=selected.slice();}
    if(all)for(let j=0;j<14;j++)if(U[j]>W[j])W[j]=U[j];
    return true;
  }
  if(k>=stop)return false;
  let i=31-Math.clz32(y&-y),ans=false;
  // Pick a triple intersecting as many currently unsatisfied quartets as possible.
  for(let cost=1;cost>=0;cost--)for(let t of F[i])if(H[t]===1){
    let z=D[t]&y;
    if(+!!(z&(z-1))!==cost)continue;
    H[t]=-2;selected.push(t);
    if(all)for(let b=t;b;b&=b-1)U[31-Math.clz32(b&-b)]++;
    let u=hit((y^z)|(g&z),g&~z,k+1,stop,all);
    if(all)for(let b=t;b;b&=b-1)U[31-Math.clz32(b&-b)]--;
    selected.pop();H[t]=1;
    if(u&&!all)return true;
    ans=ans||u;
  }
  return ans;
 }
 function rec(i){
  vis++;
  if(pc(dem)+pc(x2)+rem[i]<cut)return;
  let threshold=lower-rem[i];
  if(threshold>0){
    scores++;
    if(hit(dem,x2,0,threshold-1))return;
  }
  if(i===B){
    los++;
    best=10;W.fill(0);let eight=hit(dem,x2,0,lower,true);
    win++;
    if(cb)cb(A,eight?lower:lower+1,pc(dem)+pc(x2),T.filter(t=>H[t]===1),T.filter(t=>H[t]===-1),Q.filter((q,j)=>dem>>j&1),W.slice(),choices.slice());
    return;
  }
  let q=Q[i],g=cap[q],f=F[i],z=Z.get(q)||0;
  for(let t0 of g===4?[0,...f]:f){
    if(z>1&&t0)continue;
    if(t0&&H[t0]===1||f.some(t=>t!==t0&&H[t]===-1))continue;
    let P=f.filter(t=>t!==t0&&!H[t]),ok=true;
    for(let t of P){
      H[t]=1;
      for(let r of at[t])if(++cnt[r]>cap[r])ok=false;
      for(let r of w[t])if(++cnt[r]>6)ok=false;
      for(let r of s[t])if(++cnt[r]>7)ok=false;
    }
    let mark=t0&&H[t0]===0;if(mark)H[t0]=-1;
    if(ok){dem|=1<<i;if(!t0)x2|=1<<i;rec(i+1);dem^=1<<i;if(!t0)x2^=1<<i;}
    if(mark)H[t0]=0;
    for(let t of P){H[t]=0;for(let r of at[t])cnt[r]--;for(let r of w[t])cnt[r]--;for(let r of s[t])cnt[r]--;}
  }
  if(!z&&cnt[q]<=2){cap[q]=2;rec(i+1);cap[q]=g;}
 }
 rec(0);return {vis,scores,los,win};
}function components(){
 let stats={},out={};
 supportGraphs(11,0,(D,G,p,e)=>{
   let k=D.length;
   for(let z of Ypart(D,G,2)){
      if(k-z.value===2&&k!==11&&k>8)continue;
      if(k-z.value===2&&e===k&&k!==11)continue;
      let code=k*100+z.value,H=out[code]??=new Map(),s=stats[code]??={graphs:0,r:0,p:0,keys:0,by:{}};
      s.graphs++;
      if(z.value===k&&(D.some(x=>x!==2)||z.split!==(1<<k)-1))throw Error("tight");
      let [r,n]=Yembed(D,G,z,(A,o,U)=>{
         if(e===k&&pc(U)!==k+3)return;
         if(k-z.value===2&&k!==11&&pc(U)!==k+4)return;
         let id=quick(A);if(H.has(id))return;H.set(id,A.slice());
         let u=pc(U),w=bits(U).map(i=>A.filter(x=>x&i).length);
         let L=[k+4-u,w.filter(i=>i===1).length,w.filter(i=>i===2).length];
         s.by[L]=(s.by[L]||0)+1;
      });
      s.r+=r;s.p+=n;s.keys=H.size;
   }
 });
 out[100]=new Map([[0,[31]]]);
 return {stats,out:Object.fromEntries(Object.entries(out).map(([k,v])=>[k,[...v.values()]]))};
}
const profile=[];
for(let a=0;a<=3;a++)for(let b=0;b<=3-a;b++)profile.push([a,b,3-a-b]);
profile.push([0,0,0,1],[0,0,0,2],[0,0,0,3]);
function options(t,a,b,p,special){
 let W=[];
 if(t===4)return [[0,0,0]];
 if(special)return [[1,0,0]];
 for(let x=0;x<=Math.min(a,1);x++)for(let y=0;y<=b;y++)for(let z=0;z<=p;z++){
   let g=x+y+z;
   if(t===0&&(g<2||!x&&g<3||!y&&z>0&&z<3||z===1&&y===1))continue;
   if(t===1&&g<2)continue;
   if(t===2&&(!g||g===1&&!y))continue;
   if(t===3&&!g)continue;
   W.push([x,y,z]);
 }
 return W.filter(w=>!W.some(r=>r!==w&&w.every((u,j)=>u>=r[j])));
}
let profs=profile.map(row=>{
 let [a,b,p,h]=row;
 return {row,cap:h?[[1,3,5][h-1],0,0]:[a,b*3,p*5], options:[0,1,2,3].map(t=>options(t,...row))};
});
const feasible=new Map();
function low11(A){
 let U=union(A),S=[0,0,0,0];
 for(let v=1;v<16384;v*=2){
    let M=A.filter(a=>a&v),r=M.length;
    if(!r)return [S,[]];
    if(r===1)S[0]++;
    if(r===2)S[pc(M[0]&M[1])===4?1:2]++;
    if(r===3)S[3]++;
 }
 let k=S.join(',');
 if(feasible.has(k))return [S,feasible.get(k)];
 let V=[];
 for(let p of profs){
   let t=S.flatMap((n,i)=>Array(n).fill(i)),memo=new Set();
   function go(i,r){
     if(i===t.length)return true;
     let k=[i,...r].join(':');if(memo.has(k))return false;memo.add(k);
     return p.options[t[i]].some(v=>v.every((x,j)=>r[j]>=x)&&go(i+1,r.map((x,j)=>x-v[j])));
   }
   if(go(0,p.cap))V.push(p.row.join(''));
 }
 feasible.set(k,V);return [S,V];
}function signed11(A,key,cb){
 if(key!=='003'&&key!=='012')return true;
 let records=bits(16383).map(x=>{
   let p=A.filter(a=>a&x),m=p.length,n=union(p),r=m===1?3:m===2&&pc(p[0]&p[1])===4?2:m<=3?1:0;
   return {x,p,n,m,r};
 }).sort((a,b)=>b.r-a.r);
 let D=[0,0,0],rem=[5,5,key==='003'?5:3],sig=[],lo=records.map(v=>v.r);
 for(let i=12;i>=0;i--)lo[i]+=lo[i+1];
 function go(i,cap){
    if(i===14){if(D[0]===D[1]||key==='003'&&(D[0]===D[2]||D[1]===D[2]))return false;cb?.(D.slice(),records,sig);return true;}
    let {x,p,n,m,r}=records[i],forbid=0,must=0,same=0;
    for(let j=0;j<3;j++){
       if(!rem[j])forbid|=1<<j;
       if(rem[j]===14-i)must|=1<<j;
       if((j===1||j===2&&key==='003')&&D[j]===D[j-1])same|=1<<j;
    }
    row:for(let y=0;y<8;y++){
       let k=pc(y);
       if(k<r||k>cap-(lo[i+1]||0)||y&forbid||must&~y||y&same&~(y<<1))continue;
       if(m===2&&k===1&&(key==='003'||y!==4))continue;
       for(let h=0;h<i;h++)if(!(records[h].x&n)){
          let z=sig[h]&y;
          if(!(key==='012'&&z&4)&&(pc(z)&1))continue row;
       }
       sig[i]=y;
       for(let j=0;j<3;j++)if(y>>j&1){rem[j]--;D[j]|=x}
       if(go(i+1,cap-k))return true;
       for(let j=0;j<3;j++)if(y>>j&1){rem[j]++;D[j]^=x}
    }
    return false;
 }
 return go(0,sum(rem));
}const Ucache=new WeakMap();
function info(A){
 let z=Ucache.get(A);if(z)return z;
 let U=union(A),L=bits(U),col=[],sub=[],I=[],by={};
 for(let v of L){
   let code=0;
   for(let i=0;i<A.length;i++)if(A[i]&v)code|=1<<i;
   col[v]=code;let u=by[code]||0;by[code]=u|v;
   I[v]=u;
 }
 let G=new Map();
 for(let y of A)for(let x of bits(y)){
    let q=x^y,B=bits(q);
    if(B.some(b=>I[b]&~q))continue;
    B.sort((l,r)=>col[l]-col[r]||l-r);G.set(q,{q,B});
 }
 let quads=[...G.values()];for(let g of quads)g.out=bits(U^g.q).filter(x=>!(I[x]&~g.q));
 Ucache.set(A,z={U,L,col,quads,k:A.length+4-L.length});return z;
}
function merge(A,B,Z,cb,five){
 const a=info(A),b=info(B),k=a.k+b.k+(+five);
 if(k>1)return;
 let total=A.length+B.length+4-k;if(total>14)return;
 let tr=[],used=new Set(),Y=B.slice();
 function send(){
    let v=1<<a.L.length;
    for(let x of b.L)if(!tr[x]){tr[x]=v;v*=2}
    for(let i=0;i<B.length;i++){
       let w=0;for(let m=B[i];m;m&=m-1)w|=tr[m&-m];Y[i]=w;
    }
    Z[0]++;
    if(five&&Y.some(y=>A.includes(y)))return;
    let key=String.fromCharCode(...Y);
    if(used.has(key))return;used.add(key);
    Z[1]++;cb(A.concat(Y));
 }
 for(let p of a.quads)for(let q of b.quads){
    let V=q.B,W=p.B,h=[];
    function go(i,r){
       if(i===4){
         if(five){
            for(let v of q.out)for(let w of p.out){
               for(let x of b.L)tr[x]=0;
               for(let j=0;j<4;j++)tr[V[j]]=h[j];
               tr[v]=w;send();
            }
         }else{
            for(let x of b.L)tr[x]=0;
            for(let j=0;j<4;j++)tr[V[j]]=h[j];
            send();
         }
         return;
       }
       let floor=i&&b.col[V[i]]===b.col[V[i-1]]?h[i-1]:0;
       for(let j=0;j<4;j++)if(r>>j&1){
           if(W[j]<floor||j&&a.col[W[j]]===a.col[W[j-1]]&&(r>>(j-1)&1))continue;
           h[i]=W[j];go(i+1,r^(1<<j));
       }
    }
    go(0,15);
 }
}
function join11(out,step){
 let stats={};
 let keys=Object.keys(out).filter(k=>out[k].length).map(Number),n=k=>Math.floor(k/100),gap=k=>n(k)-k%100;
 let tight=keys.filter(k=>gap(k)===0),lo=keys.filter(k=>gap(k)===1);
 function run(parts){
    let id=parts.join(':'),Z=stats[id]={join:[],raw:0,budget:0,by:{},wins:0},mid=new Set();
    function go(i,A){
       if(i===parts.length){
          Z.raw++;step(A,Z);return;
       }
       let h=Z.join[i-1]??=[0,0,0];
       for(let B of out[parts[i]])for(let five of [false,true]){
          if(i===parts.length-1&&info(A).k+info(B).k+(+five)!==1)continue;
          merge(A,B,h,C=>{
             if(i+1<parts.length){
                let k=quick(C);if(mid.has(k))return;mid.add(k);
             }
             h[2]++;
             go(i+1,C);
          },five);
       }
    }
    for(let A of out[parts[0]])go(1,A);
 }
 for(let k of keys){
    if(n(k)===11){run([k]);continue}
    for(let h of keys){
       if(gap(k)+gap(h)<=2&&n(k)+n(h)===11&&k>=h)run([k,h]);
    }
 }
 for(let k of tight)for(let u of lo)for(let v of lo)if(n(k)+n(u)+n(v)===11)run([k,u,v]);
 return stats;
}
function coverage(out,limit=100){
 let hits=[],wins=0,F=join11(out,(A,Z)=>{
   let [S,P]=low11(A);
   if(!P.length)return;
   Z.budget++;
   for(let k of P){
      Z.by[k]=(Z.by[k]||0)+1;
      if(signed11(A,k)){
         Z.wins++;wins++;
         if(hits.length<limit)hits.push([A,S,k]);
      }
   }
 });
 return {F,hits,wins};
}

function verify(){
 const {stats,out}=components();
 let {F,hits,wins}=coverage(out,Infinity),T={vis:0,scores:0,los:0,win:0},seen=new Set();
 for(let [A,S,k] of hits){
    let id=quick(A);if(seen.has(id))continue;seen.add(id);
    let w=board(A,9,9);
    for(let j of Object.keys(T))T[j]+=w[j];
    if(w.win)throw Error("unresolved "+JSON.stringify([A,S,k,w]));
 }
 return {stats,F,wins,boards:seen.size,T};
}
if(typeof module!=="undefined")module.exports=verify;
verify