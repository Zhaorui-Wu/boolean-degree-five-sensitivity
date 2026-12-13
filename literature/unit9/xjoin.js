'use strict';
// Nine unit negatives; disconnected selected X with connected actual four-overlap graph.

function supportGraphs(K,B,cb,stop=9) {
 let stats=[];
 for(let k=2;k<=K;k++)for(let n1=0;n1<=k;n1++)for(let n2=0;n1+n2<=k;n2++)for(let n3=0;n1+n2+n3<=k;n3++){
    let n4=k-n1-n2-n3,p=n1+2*n2+n3,e=2*k-n1-p/2;
    if(n1>2||e%1!==0||e<k-1)continue;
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
   if(count>6)return [0,0];
   bundles.push({mask:a|L,int:a,count});
 }
 let req=order.map(i=>bundles.filter(b=>b.mask>>i&1).map(b=>b.mask));
 let A=Array(k).fill(0),omit=Array(k).fill(0);
 A[order[0]]=31;
 function go(d,used,U){
    calls++;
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
const sortd=A=>A.sort((a,b)=>b-a);
const hist=A=>{let h={};for(let a of A)h[a]=(h[a]||0)+1;return h};
const canon=A=>{
  const V=bits(union(A)), n=A.length;
  // columns labelled by incidence with supports, repeated when identical
  const C=V.map(v=>sum(A.map((e,i)=>v&e?1<<i:0)));
  // sort rows by pairwise intersection histogram and their column counts
  const R=A.map((e,i)=>sort(A.map(f=>pc(e&f))).join("")+":"+sort(C.filter(x=>x&(1<<i)).map(pc)).join(""));
  const U=[...R].sort();
  let best;
  function rec(i,m,H) {
    if(i===n) {
      let t=String.fromCharCode(...sort(H.map(x=>x+32)));
      if(best===undefined||t<best)best=t;
      return;
    }
    const seen=[];
    for(let j=0;j<n;++j) if(!(m>>j&1)&&R[j]===U[i]) {
      // twin supports: transposition preserves the multiset of columns
      if(seen.some(k=>C.every((x,l)=>!((x>>j^x>>k)&1)||C.includes(x^(1<<j)^(1<<k))&&C.filter(y=>y===x).length===C.filter(y=>y===(x^(1<<j)^(1<<k))).length))) continue;
      seen.push(j);
      rec(i+1,m|(1<<j),H.map((v,l)=>v|((C[l]>>j&1)<<i)));
    }
  }
  rec(0,0,V.map(()=>0));
  return best;
};

function quick(A){
 let cols=bits(union(A)).map(v=>sum(A.map((s,i)=>(s&v)?1<<i:0)));
 let score=A.map((s,i)=>sort(A.map(t=>pc(s&t))).join('')+sort(cols.filter(v=>v>>i&1).map(pc)).join('')),P=A.map((s,i)=>i).sort((i,j)=>score[i]<score[j]?-1:score[i]===score[j]?i-j:1);
 let a=cols.map(v=>P.reduce((s,i,j)=>s|((v>>i&1)<<j),0));return String.fromCharCode(...sort(a));
}
function smallD0(A) {
 let U=union(A),u=14-pc(U),m=bits(U).map(v=>sum(A.map(x=>+(!!(x&v))))),n1=m.filter(x=>x===1).length,n2=m.filter(x=>x===2).length;
 if(u>5)return false;
 if(u>=4&&3*u+2*n1+n2>15)return false;
 return true;
}
function stageY(k=9,full=true){
 let out={},stats={},lim=full?9:k;
 supportGraphs(lim,0,(D,G,p,e)=>{
   if(D.length>k)return;
   let z=Ypart(D,G);
   for(let a of z){
     let ix=[D.length,a.value].join(''),H=out[ix]??=new Map(),ss=stats[ix]??={cases:0,raw:0,dd:0};
     ss.cases++;
     Yembed(D,G,a,(A,o,U,b)=>{
       ss.raw++;if(D.length===9&&!smallD0(A))return;ss.dd++;
       let key=quick(A);if(!H.has(key))H.set(key,A.slice());
     });
   }
 });
 for(let [id,M] of Object.entries(out)){
   let C=new Map();
   for(let A of M.values()){let key=canon(A);if(!C.has(key))C.set(key,A);}
   out[id]=[...C.values()];stats[id].weak=M.size;stats[id].full=C.size;
 }
 out['10']=[[31]];return {out,stats};
}

function board(A,lower=8,forced=[],empty=[],cb,md=25){
 let M=new Map(),H=new Int8Array(16384),cap=new Int8Array(16384).fill(2),cnt=new Int8Array(16384),vis=0,los=0,win=0,scores=0;
 for(let x of A)for(let i of bits(x))M.set(x^i,(M.get(x^i)||0)+1);
 let Z=new Map();for(let q of forced)Z.set(q,(Z.get(q)||0)+1);
 for(let [q,v] of M)cap[q]=Math.min(4,2+(v>>1));
 let Q=[...M.keys()].filter(q=>cap[q]>2),covMap=new Map(Q.map(x=>[x,Q.reduce((s,q)=>s+(pc(x&q)===3),0)])),cov=x=>covMap.get(x);
 Q.sort((x,y)=> (+Z.has(y)-+Z.has(x))*1000+100*(cap[y]-cap[x])+cov(y)-cov(x));
 let F=Q.map(q=>bits(q).map(x=>x^q)),T=[...new Set(F.flat())],at={},w={},s={},D={},all=union(A),Hmax=0;
 for(let t of T){
  at[t]=bits(all&~t).map(x=>t|x);w[t]=bits(t).map(x=>t^x);
  s[t]=A.filter(x=>(t&x)===t);D[t]=Q.reduce((m,q,i)=>m|(((q&t)===t)<<i),0);
 }
 for(let t of empty)H[t]=-1;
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
  let threshold=lower-rem[i];
  if(threshold>0){
    scores++;
    if(hit(dem,x2,0,threshold-1))return;
  }
  if(i===B){
    los++;
    best=10;W.fill(0);let eight=hit(dem,x2,0,8,true);
    if(eight){
      let cost=0;
      for(let w of W){let z=Math.max(0,w-28+md);cost+=z*(z+1)/2;}
      if(cost>5)return;
    }
    win++;
    if(cb)cb(A,eight?8:9,T.filter(t=>H[t]===1),T.filter(t=>H[t]===-1),Q.filter((q,j)=>dem>>j&1),W.slice(),choices.slice());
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
}
function testStages(rows) {
 let vis=0,scores=0,los=0,win=0,boards=0,contact={};
 for(let A of rows) {
    boards++;
    const z=board(A,8);
    vis+=z.vis;scores+=z.scores;los+=z.los;win+=z.win;
    contact[z.los]=(contact[z.los]||0)+1;
    if(z.win)throw Error("open board "+A);
 }
 return {boards,vis,scores,los,win,contact};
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
function overlay(A,B,needTouch,cb){
 let U=union(A),W=union(B),ca=blocks(A,16383),cb2=blocks(B,W).sort((x,y)=>pc(y)-pc(x)),images=new Int32Array(14);
 function go(k,occ){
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
const designs=[[88,10],[77,21],[66,32],[65,33],[66,33],[55,43],[54,44],[55,44],[55,33,10],[44,44,10],[44,33,21],[33,33,32],[33,33,33]];
function connectedJoin(out,doCanon=true){
 let stats=[],prior=new Map();
 for(let P of designs){
    let a=P[0],patterns=[P];if(P.length===3&&P[1]!==P[2])patterns.push([a,P[2],P[1]]);
    let H=new Map(),raw=0,sur=0,trial=0;
    for(let V of patterns){
       let L=out[a];
       for(let j=1;j<V.length;j++){
          let next=new Map();
          for(let B of out[V[j]])for(let A of L)overlay(A,B,true,R=>{
             if(j===V.length-1){
               raw++;if(!smallD0(R))return;sur++;
               let id=quick(R);if(!H.has(id))H.set(id,R);
             }else{trial++;next.set(quick(R),R)}
          });
          L=[...next.values()];
       }
    }
    let unique=0;
    for(let A of H.values()){
       let key=doCanon?canon(A):quick(A);if(!prior.has(key)){prior.set(key,A);unique++}
    }
    stats.push({P,trial,raw,sur,pre:H.size,unique})
 }
 return {stats,rows:[...prior.values()]};
}

function verify() {
 const {out}=stageY(8,false), {stats,rows}=connectedJoin(out);
 return {joins:stats,all:testStages(rows)};
}
if(typeof module!=="undefined"&&module.exports)module.exports=verify;
verify;