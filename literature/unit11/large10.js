(()=>{
function supportGraphs(K,B,cb,stop=9) {
 let stats=[];
 for(let k=2;k<=K;k++)for(let n1=0;n1<=k;n1++)for(let n2=0;n1+n2<=k;n2++)for(let n3=0;n1+n2+n3<=k;n3++){
    let n4=k-n1-n2-n3,p=n1+2*n2+n3,e=2*k-n1-p/2;
    if(e>k+6||n1>2||e%1!==0||e<k-1)continue;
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
    if(popx[U]+k-d<k+1)return;calls++;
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
    if(u&&!all)return true;if(!cost&&!all)return false;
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
 supportGraphs(10,0,(D,G,p,e)=>{
   let k=D.length;
   for(let z of Ypart(D,G)){
      let code=k*100+z.value,H=out[code]??=new Map(),s=stats[code]??={graphs:0,r:0,p:0,keys:0,by:{}};
      s.graphs++;
      
      let [r,n]=Yembed(D,G,z,(A,o,U)=>{if(k===10&&pc(U)===11&&bits(U).filter(x=>A.filter(t=>t&x).length<4).length>3)return;
         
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
function fit10(A){
 let t=pc(union(A));
 if(t<11)return false;
 let w=bits(union(A)).map(i=>A.filter(a=>a&i).length),n=w.filter(v=>v===1).length;
 if(n>(t-9)+(t-11))return false;
 if(t===11&&w.filter(v=>v<4).length>3)return false;
 return true;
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
    if(i===14){if(D[0]===D[1]||key==='003'&&(D[0]===D[2]||D[1]===D[2]))return false;if(cb)return cb(D.slice(),records,sig);return true;}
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
}function candidates(A,cb){
 if(!fit10(A))return;
 let U=union(A),E=16383^U,v=pc(U),h=5-pc(E),m1=0,m2=0,m3=0,p2=0;
 for(let x of A){
   m3|=m2&x;m2|=m1&x;m1|=x;
 }
 for(let x of bits(m2^m3)){
    let V=A.filter(a=>a&x);if(pc(V[0]&V[1])===4)p2|=x;
 }
 let W=m1^m2,G=0;for(let x of A)G|=x&m3;
 let have=false;
 function go(q,n,mask){
   if(!n){
      let B=mask|E;if(A.some(a=>pc(a&B)>=4))return;
      let R=A.concat(B),[z,P]=low11(R);
      if(z[0]>=3)P=P.filter(k=>k==='012'||k==='0002');
      if(!P.length)return;
      let Q=P.filter(k=>signed11(R,k));if(!Q.length)return;
      have=true;cb?.(B,z,Q);return;
   }
   for(let r=q;r;r&=r-1)go(r&(r-1),n-1,mask|(r&-r));
 }
 go(U,h,0);return have;
}

function verify(){
 let {stats,out}=components(),H={},buckets=[],boards=0,vis=0;
 let ledger=buildT(out,10,3,A=>{
    let pos=[];
    if(!candidates(A,(B,W,Q)=>{H[Q]=(H[Q]||0)+1;pos.push([B,W,Q])}))return false;
    boards++;let h=board(A,9,9);vis+=h.vis;
    if(h.win)for(let [B,W,Q] of pos){let A11=A.concat(B),f=[];
       for(let key of Q){
          if(key!=="003")throw Error("unhandled");
          signed11(A11,key,D=>{f.push(D);return false});
       }
       buckets.push([A,B,h.win,W,Q,f]);
    }
    return true;
 });
 return {stats,ledger,H,boards,vis,buckets};
}
if(typeof module!=="undefined")module.exports=verify;
return verify;
})()