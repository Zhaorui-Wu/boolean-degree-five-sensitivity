'use strict';
// Selected-piece generation adapted from literature/unit11/near83.js and large9.js.
function generation(k0){
function supportGraphs(K,B,cb,stop=9) {
 let stats=[];
 for(let k=2;k<=K;k++)for(let n1=0;n1<=k;n1++)for(let n2=0;n1+n2<=k;n2++)for(let n3=0;n1+n2+n3<=k;n3++){
    let n4=k-n1-n2-n3,p=n1+2*n2+n3,e=2*k-n1-p/2;
    if(e>2*k||n1>2||e%1!==0||e<k-1)continue;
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
         let key=(D[j]<<10)|G[j],g=last.get(key);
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
    if(popx[U]+k-d<k-(k0===8?1:0))return;calls++;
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

function components(){
 let stats={},out={};
 supportGraphs(k0,0,(D,G,p,e)=>{
   let k=D.length;
   for(let z of Ypart(D,G)){
      let code=k*100+z.value,H=out[code]??=new Map(),s=stats[code]??={graphs:0,r:0,p:0,keys:0,by:{}};
      s.graphs++;
      
      let [r,n]=Yembed(D,G,z,(A,o,U)=>{
         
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
function blocks(B,V){
 let classes=[];
 outer:for(let x of bits(V)){
    for(let i=0;i<classes.length;i++){
      let y=classes[i]&-classes[i],u=x|y;
      if(B.every(a=>!(a&u)||(a&u)===u||B.includes(a^u))){classes[i]|=x;continue outer}
    }
    classes.push(x)
 }
 return classes;
}
function overlay(A,B,needTouch,cb,limit=14){
 let U=union(A),W=union(B),ca=blocks(A,16383),cb2=blocks(B,W).sort((x,y)=>pc(y)-pc(x)),images=new Int32Array(14);
 function go(k,occ){if(pc(occ&U)>limit)return;
    if(k===cb2.length){
      if(needTouch&&pc(occ&U)<4)return;
      let C=B.map(w=>{let t=0;for(;w;w&=w-1)t|=images[31-Math.clz32(w&-w)];return t});
      if(C.some(b=>A.includes(b)))return;
      let touches=C.some(b=>A.some(a=>pc(a&b)===4));
      if(touches!==needTouch)return;
      cb(A.concat(C));return;
    }
    let c=cb2[k],l=pc(c);
    function project(j,left,M){
       if(!left){
          let r=c;for(let z=M;z;z&=z-1){images[31-Math.clz32(r&-r)]=z&-z;r&=r-1}
          go(k+1,occ|M);return;
       }
       if(j===ca.length)return;
       let u=ca[j]&~occ;
       project(j+1,left,M);
       for(;u&&left;u&=u-1){
         M|=u&-u;left--;project(j+1,left,M)
       }
    }
    project(0,l,0);
 }
 go(0,0);
}


function buildT(out,k,f=3,cb){
 let T=[],seen=new Set(),stats=[];
 function parts(rem,m,loss){
   if(!rem){T.push(m.slice());return}
   for(let i=Math.min(rem,m.length?Math.floor(m.at(-1)/100):rem);i>=1;i--)for(let t=0;t<=loss;t++){
      let c=i*101-t;
      if(!out[c]?.length||m.length&&c>m.at(-1))continue;
      m.push(c);parts(rem-i,m,loss-t);m.pop();
   }
 }
 parts(k,[],1);
 for(let P of T){
    let z={P,n:0,count:0,uniq:0,used:0};stats.push(z);
    function step(A,V){
       let u=pc(union(A)),charge=A.length+4-u;
       if(charge>f)return;
       if(!V.length){
          z.count++;
          let key=quick(A);if(seen.has(key))return;
          seen.add(key);z.uniq++;
          if(cb?.(A,z))z.used++;
          return;
       }
       for(let j=0;j<V.length;j++){
          if(j&&V[j]===V[j-1])continue;
          for(let B of out[V[j]]){
             let extra=B.length+4-pc(union(B));
             let limit=4+f-charge-extra;if(limit<4)continue;
             overlay(A,B,true,R=>{z.n++;step(R,V.slice(0,j).concat(V.slice(j+1)))},limit);
          }
       }
    }
    for(let A of out[P[0]])step(A,P.slice(1));
 }
 return stats;
}
function canon(A,U){
 let n=31-Math.clz32(U)+1,Q=bits(U),C=Q.map(a=>A.filter(y=>y&a)),r=C.map(q=>q.length),score=C.map((q,i)=>r[i]+':'+sort(Q.map(v=>q.filter(y=>y&v).length)).join('')),groups={};
 for(let i=0;i<n;i++)(groups[score[i]]??=[]).push(Q[i]);
 let R=Object.keys(groups).sort().map(k=>groups[k]),out='',perm=new Int16Array(1<<n),k=0;
 function go(i,u,g){
   if(!u){
     if(i<R.length){go(i+1,R[i].reduce((a,b)=>a|b,0),g);return}
     let key=String.fromCharCode(...sort(A.map(y=>{let t=0;for(;y;y&=y-1)t|=perm[y&-y];return t})));
     if(!out||key<out)out=key;return;
   }
   for(let y=u;y;y&=y-1){let x=y&-y;perm[x]=g;go(i,u^x,g<<1)}
 }
 go(0,0,1);return out;
}
function run9(rows){
 let mid=[],canonset=new Set();
 for(let A of rows){
   let U=union(A);if(U&(U+1))throw Error("gap");
   let key=canon(A,U);if(canonset.has(key))continue;
   canonset.add(key);mid.push(A);
 }
 return mid;
}

 let {out,stats}=components(),L=[];
 let T=buildT(out,k0,13-k0,A=>{L.push(A);return true;});
 return {L:run9(L),T,stats};
}
// Independent necessary threshold test for connected near components of 8,9 rows.
function nearAudit(k){
 const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
 const bits=x=>{let z=[];for(;x;x&=x-1)z.push(x&-x);return z;};
 function score(a){
    let m=0,y=0;
    for(let i=1;i<16384;i*=2){
       let z=a.filter(x=>x&i),d=z.length,t=0;
       while(z.length){t++;let l=[z.pop()];for(let j=0;j<l.length;j++)
          for(let w=z.length-1;w>=0;w--)if(pc(l[j]&z[w])===4)l.push(...z.splice(w,1));
       }
       m+=d-t+Math.max(0,d+t-8)-Number(d===6&&t===1);
    }
    return m+4*(10-k);
 }
 if(k!==8&&k!==9)throw Error('size');
 const {L,T,stats}=generation(k);
 let status={k,total:L.length,accepted:0,trials:0,greedy:0,exact:0,failed:[],hist:{}};
 function test(a){
    const un=a.reduce((x,v)=>x|v,0),width=un+1;
    if(un&(un+1))throw Error('gap');
    let f=new Uint8Array(width),face=[];
    for(let v of a)for(let j of bits(v)){let w=v^j;if(!f[w]++)face.push(w);}
    let cap=new Uint8Array(width);
    for(let q of face)cap[q]=2+Math.min(2,f[q]>>1);
    for(let v of a)cap[v]=7;
    let Q=face.filter(v=>cap[v]>2);
    let priority=v=>100*f[v]+Q.filter(w=>pc(v&w)===3).length;
    Q.sort((a,b)=>priority(b)-priority(a));
    let H=[...new Set(Q.flatMap(x=>bits(x).map(j=>x^j)))],vtx=H.map(x=>bits(x).map(v=>x^v).concat(face.filter(w=>(w&x)===x),a.filter(w=>(w&x)===x)));
    for(let t of H)for(let v of bits(t))cap[t^v]=6;
    let C=new Uint8Array(width),Y=new Int8Array(H.length),F=Q.map(q=>bits(q).map(v=>H.indexOf(q^v))),W=H.map(t=>Q.map((x,j)=>!(t&~x)?j:-1).filter(i=>i>=0));
    let K=Q.length,R=new Int8Array(K+1),D=new Int8Array(K),required=k-1;
    for(let i=K-1;i>=0;i--)R[i]=R[i+1]+cap[Q[i]]-2;
    let free=new Int8Array(H.length),need=new Int8Array(K);
    function greedy(){
       status.greedy++;
       free.set(Y);need.set(D);let used=0;
       while(true){
          let t=-1,n=0;
          for(let i=0;i<H.length;i++)if(free[i]===1){
             let cnt=0;for(let j of W[i])cnt+=Number(need[j]>0);
             if(cnt>n){n=cnt;t=i;}
          }
          if(t<0){for(let x of need)if(x>0)throw Error("no greedy");return used;}
          used++;free[t]=0;
          for(let j of W[t])need[j]--;
       }
    }
    function repair(left){
       let j=0;while(j<K&&D[j]<=0)j++;
       if(j===K)return true;if(!left)return false;
       for(let i of F[j])if(Y[i]===1){
          Y[i]=0;for(let w of W[i])D[w]--;
          let ok=repair(left-1);
          Y[i]=1;for(let w of W[i])D[w]++;
          if(ok)return true;
       }
       return false;
    }
    function rec(i,assigned){
       status.trials++;
       if(assigned+R[i]<required)return;
       if(R[i]<required&&greedy()+R[i]<required)return;
       if(i===K){
         status.exact++;
         if(!repair(required-1))status.failed.push([a,Array.from(D),H.filter((v,i)=>Y[i]===1)]);
         return;
       }
       let q=Q[i],u=cap[q];
       if(C[q]<=2){cap[q]=2;rec(i+1,assigned);cap[q]=u;}
       for(let h=(u===4?-1:0);h<4;h++){
          let added=[],ok=true;
          for(let j=0;j<4;j++){
             let w=F[i][j],s=h===j?-1:1;
             if(Y[w]!==0){if(Y[w]!==s){ok=false;break;}continue;}
             Y[w]=s;added.push(w);
             if(s===1)for(let v of vtx[w])if(++C[v]>cap[v])ok=false;
          }
          if(ok){D[i]=h<0?2:1;rec(i+1,assigned+D[i]);D[i]=0;}
          for(let w of added){if(Y[w]===1)for(let v of vtx[w])C[v]--;Y[w]=0;}
       }
    }
    rec(0,0);
 }
 for(let a of L){
    let u=pc(a.reduce((x,v)=>x|v,0)),v=status.hist[u]??=[0,0,0];v[0]++;
    let p=score(a);if(p>35)continue;
    v[1]++;if(p<=34)v[2]++;
    status.accepted++;test(a);
 }
 return {status,T,stats};
}
nearAudit;