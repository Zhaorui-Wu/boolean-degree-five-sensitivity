const DS=[
  [0,4,6],[0,5,5],[0,3,3,4],
  [1,3,6],[1,4,5],[1,3,3,3],[2,3,5],[2,4,4],
  [3,3,4],[4,3,3],[4,6],[5,5],[6,4],[7,3]
];

const pop=new Uint8Array(16384);for(let i=1;i<16384;i++)pop[i]=pop[i>>1]+(i&1);
function roles(near,parts,cb){
 const {A}=near;
 const base=[];let V=0,L=0,B=0,H=0;
 for(let x of A){H|=B&x;B|=L&x;L|=V&x;V|=x}
 let poor=0;
 for(let v=1;v<16384;v*=2){
   let idx=A.reduce((s,x,j)=>s|((!!(x&v))<<j),0);base[idx]=(base[idx]||0)|v;
   if(v&(L^B)){let Y=A.filter(x=>x&v);if(pop[Y[0]&Y[1]]!==4)poor|=v;}
 }
 let cycles=[],cnt=[0,0,0,0,0];
 function choose(g,need,fn,j=0,S=0){
   if(!need){fn(S);return}
   if(j===g.length)return;
   choose(g,need,fn,j+1,S);
   for(let r=g[j];r&&need;r&=r-1){
      S|=r&-r;choose(g,--need,fn,j+1,S);
   }
 }
 function step(g,h,v,w,b,r,C){
    let j=parts[h],t=j+3,last=h===parts.length-1;
    let avail=16383^v,old=g.map(x=>x&v).filter(Boolean),z=0,unused=pop[avail];
    let lo=last?Math.max(0,unused-2):0;
    let s1=v^w,s2=w^b,s3=b^r,young=(s1|s2)|(s3&C),medium=((s3&~C)|(poor&s2));
    young&=~medium;
    let wide=2*pop[young]+pop[medium];
    for(let n=0;n<=Math.min(unused,t);n++){
       if(n){z|=avail&-avail;avail&=avail-1}
       if(n<lo||t-n>pop[v])continue;
       let missing=unused-n,limit=missing===0?20:missing===1?14:8;
       choose(old,t-n,R=>{
         let M=R|z,a=wide-2*pop[R&young]-pop[R&medium];
         if(last){
            cnt[0]++;
            if(a+2*Math.max(0,n-(j===3?0:3))+Math.max(0,pop[R&s1]-(j===3?3:Math.max(0,3-n)))>limit)return;
            cnt[1]++;
         }
         let sub=g.map(x=>x&M).filter(Boolean);
         choose(sub,3,T=>{
            let P=M^T,c=a+2*pop[P&z]+pop[P&s1]+(j===3?2*pop[T&z]:0);
            if(last){cnt[2]++;if(c>limit)return;cnt[3]++}
            for(let x of A)if((x&T)===T&&(x&P)||j===3&&pop[x&M]>=4&&pop[x&T]>=2)return;
            if(cycles.length&&pop[cycles.at(-1)[1]]===j){
              let [t,p]=cycles.at(-1);
              for(let x of A){let d=8*(pop[t&x]-pop[T&x])+pop[p&x]-pop[P&x];if(d>0)return;if(d<0)break}
            }
            for(let [t,p] of cycles){
              if((t===T&&(p&P))||(pop[t&T]===2&&(p&T)&&(P&t)))return;
              if(A.length){
                let N=t|p;
                if(pop[T&N]>=2&&(P&N)&&(M&t)||pop[t&M]>=2&&(p&M)&&(N&T))return;
              }
            }
            cycles.push([T,P]);
            let V2=v|M,W2=w|M,B2=b|T|(P&v),H2=r|(P&w)|(j===3?(T&v):T),C2=C|T;
            if(last){cnt[4]++;cb(near,cycles,V2,W2,B2,H2,C2,c,poor);}
            else step(g.flatMap(x=>[x&T,x&P,x&~M]).filter(Boolean),h+1,V2,W2,B2,H2,C2);
            cycles.pop();
         });
       });
    }
 }
 step(base.filter(Boolean),0,V,L,B,H,0);return cnt;
}

const profils=[],kinds=['none','one','pet','core','n4','n2','n3','rest']; 
// a sing cost, b ordinary cost1 cubic, c cubic cost3, d double, e triple
for(let a=0;a<=4;a++)for(let c=0;c<=1;c++)for(let e=0;e<=1;e++)for(let b=0;b<=4-a-3*(c+e);b++){
 let d=4-a-b-3*(c+e),unit=3*(b+c)+5*(d+e);
 let slots=[d,e,b,c,a],Z=[];
 for(let t=0;t<8;t++){
   let opt=[];
   for(let p=0;p<=d;p++)for(let u=0;u<=e;u++)for(let l=0;l<=b;l++)for(let r=0;r<=c;r++)for(let s of [0,1,3]){
     if(s>a)continue;
     let B=l+3*r,P=p+3*u,g=B+P+s;
     if(t<7&&!g)continue;
     if(t===0){
       if(g<3||u||!p&&!s&&B===3||r&&B===3&&!p||p===1&&B<=3||p===2&&B<=2||p>=3&&!B)continue;
     }
     if(t===1){
       if(g<2||g===2&&!s||p+u===1&&!B||p===2&&!B&&!s||p===1&&B===1)continue;
     }
     if(t===2||t===3){
       if(g<2||t===3&&B+P<2||!B&&(p+u===1||p===2))continue;
     }
     if(t===4&&g<2)continue;
     if(t===5&&g===1&&!B)continue;
     opt.push([p,u,l,r,s]);
   }
   Z.push(opt);
 }
 profils.push({a,b,c,d,e,slots,unit,Z,key:[a,b,c,d,e].join('')})
}
const fcache=new Map();
function ftest(N,reserve=0){
 let key=N.reduce((s,i)=>16*s+i,reserve);if(fcache.has(key))return fcache.get(key);
 let H=[];
 for(let g of profils){
    let {a,b,c,d,e,unit,Z}=g;if(reserve>a)continue;
    if(N[0]&&(d===2||d===4||d===3&&N[0]>1))continue;
    let budget=[5*d,5*e,3*b,3*c,a-reserve],types=[];
    for(let i=0;i<7;i++)for(let j=0;j<N[i];j++)types.push(i);
    let opts=Z.map(V=>V.filter(h=>!V.some(f=>f!==h&&f.every((x,j)=>x<=h[j]))));
    types.sort((u,v)=>opts[u].length-opts[v].length);
    let memo=new Set();
    function rec(t,s){
       if(t===types.length)return true;
       let key=s.reduce((s,x)=>32*s+x,t);
       if(memo.has(key))return false;memo.add(key);
       for(let V of opts[types[t]])if(V.every((v,j)=>v<=s[j])&&rec(t+1,s.map((x,j)=>x-V[j])))return true;
       return false;
    }
    if(rec(0,budget))H.push(g);
 }
 fcache.set(key,H);return H;
}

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

const bad4=new Int32Array(16384),abs3=new Int32Array(16384),seen3=new Int32Array(16384),cnt4=new Int32Array(16384),d2=new Int32Array(16384);
let tick=0;
function masks(n){let z=[];for(let x=n;x;x&=x-1)z.push(x&-x);return z}
function pass(A,J,Y,N,profiles,Z,k,P,cb){
 let status=Z.board??=[0,0,0,0,0,0,0,0],U=[];status[0]++;
 let Q=[],L=[],full=0,W=0,same=false;
 // signal set of full cycle mandatory H triples, any repeated
 let h0=++tick;
 for(let [T,R] of J){
    let V=T|R;
    full|=V;
    W|=T;
    for(let x=R;x;x&=x-1){
       let v=x&-x;Q.push(T|v);
       for(let i=T;i;i&=i-1){
         let t=(T^(i&-i))|v;
         if(seen3[t]===h0)same=true;
         seen3[t]=h0;L.push(t);
       }
    }
 }
 if(k&&same)throw Error('same');
 for(let h of A.rep){
    status[1]++;
    if(L.some(t=>h.Hstar.has(t)))continue;
    let fail=false;
    for(let t of h.H){
       for(let [R,P] of J)if(!(t&~(R|P))&&(pop[t&R]===1||t===R)){fail=true;break}
       if(fail)break;
    }
    if(fail)continue;
    status[2]++;
    let overlapping=same||L.some(t=>h.H.includes(t)),req=0,row=Array(14).fill(4);
    for(let v=1,j=0;v<16384;v*=2,j++){
       let rest=Math.max(0,k-1)-h.limit[j],max=0;
       for(let [T,R] of J)if(!(T&v)){
          let size=pop[R&~v];rest+=size;
          if(!overlapping)max=Math.max(max,size);
       }
       let s=rest+(max>=3?-4:max===2?-3:max===1?-2:0);row[j]=s;
       if(s<1&&v&Y[7])req+=(s-1)*(s-2)/2;
       if(s<-1){fail=true;break}
    }
    if(fail||req>4)continue;
    status[3]++;
    let H=ftest(N,req);
    if(!H.length)continue;
    status[4]++;
    let t=++tick,n=t*16;
    for(let q of Q)bad4[q]=t;
    for(let q of h.Q)bad4[q]=t;
    for(let q of h.Q)for(let x=q;x;x&=x-1)if(!h.H.includes(q^(x&-x)))abs3[q^(x&-x)]=t;
    for(let [R,P] of J)abs3[R]=t;
    const forced=h.H.concat(L);
    for(let y of forced){
       if(abs3[y]===t){fail=true;break}
       if(seen3[y]===t)continue;
       seen3[y]=t;
       for(let x=y;x;x&=x-1){
          let e=y^(x&-x),z=d2[e]<n?n+1:d2[e]+1;
          if(z>n+6){fail=true;break}
          d2[e]=z;
       }
       if(fail)break;
       for(let x=16383^y;x;x&=x-1){
          let q=y|(x&-x),z=cnt4[q]<n?n+1:cnt4[q]+1;
          if(z>n+2&&bad4[q]!==t){fail=true;break}
          cnt4[q]=z;
       }
       if(fail)break;
    }
    if(fail)continue;
    status[5]++;
    if(!same&&!overlapping){
       for(let m of A.A){
          let z=0;for(let x of forced)if(!(x&~m))z++;
          if(z>7){fail=true;break}
       }
    }
    if(fail)continue;
    status[6]++;
    let hist=Z.pp3??={};
    for(let y of H)hist[y.key]=(hist[y.key]||0)+1;
    cb?.(A,J,Y,N,H,Z,k,P,h,row,L,Q,req)
 }
}

const Fcache=new Map();
function cycles(T,P){
 let k=16384*T+P;if(Fcache.has(k))return Fcache.get(k);
 let first=P&-P,U=[first],out=[];
 function rec(Q){
   if(!Q){
      if(U[1]>U.at(-1))return;
      out.push(U.map((v,i)=>v|T|U[(i+1)%U.length]));return;
   }
   for(let y=Q;y;y&=y-1){let x=y&-y;U.push(x);rec(Q^x);U.pop()}
 }
 rec(P^first);Fcache.set(k,out);return out;
}
function negPairs(A,forbid){
 for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)if(!(A[i]&A[j])){
    let m=A[i]|A[j],f=0,u=0;
    inner:for(let y of A)if(!(y&~m)){
       let z=y^m;if(A.includes(z)){f++;continue}
       for(let q of forbid)if(!(q&~z))continue inner;
       u++;
    }
    if(6*u<f)return false;
 }
 return true;
}
function fulljoin(A,J,Y,N,H,Z,k,P,h,row,L,Q,req,cb){
 let status=Z.join??=[0,0,0,0,0,0,0],n=J.length,R=A.A.slice(),ok=false,D=Q.concat(h.Q.filter(q=>A.A.filter(x=>!(q&~x)).length===2));
 status[0]++;
 function rec(d){
   if(d===n){
      status[1]++;
      if(!negPairs(R,D))return;
      status[2]++;
      if(!ok)status[3]++;ok=true;
      let hist=Z.pp4??={};
      for(let y of H)hist[y.key]=(hist[y.key]||0)+1;
      cb?.(A,J,Y,N,H,Z,k,P,h,row,R,D);
      return;
   }
   let [T,S]=J[d];
   next:for(let B of cycles(T,S)){
      for(let x of B)for(let y of R)if(pop[x&y]>=4)continue next;
      R.push(...B);rec(d+1);R.length-=B.length;
   }
 }
 rec(0);
}

const bit=x=>31-Math.clz32(x),V=masks(16383),ids=V.map(bit);
function dirtier(T,P,neg,arr,g,ass){
 let a=0,ind=0,low=0,clean=0,L=pop[P],Dids=g.d+g.e;
 for(let x of masks(T)){
    let e=T^x,[u,v]=masks(e),z=ass[bit(u)]&ass[bit(v)];
    let r=neg.filter(y=>!(e&~y)&&!(T===(T&y)&&P&y)),h=r.length+pop[z];
    if(L===3&&!r.length&&!(z&~((1<<g.d)-1))){
       let total=0;
       for(let y=z;y;y&=y-1)total+=pop[arr[bit(y&-y)]&P];
       if(total&&total!==3)return false;
    }
    if(L===5){
      if(h<2)return false;
      continue;
    }
    if(h>1){a++;continue}
    if(!h){
       if(L===4)return false;
       clean|=x;
       continue;
    }
    if(r.length){
       let w=r[0];
       if(L===4){if(w&x||pop[w&P]>1)return false;if(!(w&P))a++}
       else if(!(w&x))a++;
    }else{
       let j=bit(z),w=arr[j],t=!!(w&x),s=!!(w&P);
       if(j<Dids){
          if(j>=g.d||s||L===4&&!t)return false;
          if(L===3&&t)a++;
       }else if(j<Dids+g.b){
          if(L===4||s||t)return false;
          ind++;
       }else if(!t)return false;
    }
 }
 if(L===5)return true;
 if(!a||clean&&ind)return false;
 if(pop[clean]===2){
    let v=T^clean,d=neg.filter(n=>n&v).length-3+pop[ass[bit(v)]];
    if(d<2)return false;
    let u=neg.filter(n=>n&v).length-3+arr.reduce((s,q,i)=>s+(q&v&&i>=Dids?(i<Dids+g.b?1:3):0),0);
    if(u<3)return false;
    let n=neg.filter(q=>!(clean&~q)).length-3,B=arr.filter(q=>!(clean&~q));
    if(n+B.length<2)return false;
    if(!n&&!g.c&&B.every(q=>pop[q]===3)){
       let p=B.filter(q=>q&P).length;
       if(!(B.length===2&&p===0||B.length===4&&p===3))return false;
    }
 }
 return true;
}
function signedTen(R,P,Z,forbid){
 let M=R.concat(P),m=M.length;
 for(let i=0;i<m;i++)for(let j=0;j<i;j++)if(!(M[i]&M[j])){
    let D=M[i]|M[j],sum=0;
    loop:for(let l=0;l<m;l++)if(!(M[l]&~D)){
       let w=D^M[l],u=M.indexOf(w);
       if(u>=0){
          let s1=l<10?-1:l===Z?3:2,s2=u<10?-1:u===Z?3:2;sum+=s1*s2;
       }else if(l<10){
          for(let q of forbid)if(!(q&~w))continue loop;
          sum-=2;
       }
    }
    if(sum>0)return false;
 }
 return true;
}
const optcache=new Map();
function noEdge(T,P,neg,arr,H){
 if(pop[P]!==3)return false;
 let all=neg.concat(arr), clean=0, extra=[];
 for(let x of masks(T)){
   let e=T^x,w=all.filter(t=>!(e&~t)&&!(neg.includes(t)&&(T&t)===T&&(P&t)));
   if(!w.length)clean=e;
   else if(w.length===1&&neg.includes(w[0])&&!(w[0]&(x|P)))extra.push(w[0]^e);
   else return false;
 }
 if(!clean||extra.length!==2||extra[0]!==extra[1])return false;
 let v=T^clean,X=extra[0];
 for(let y of masks(X)){
    let t=v|(X^y);
    if(!H.includes(t)||neg.filter(q=>!(t&~q)).length!==2||arr.some(q=>!(t&~q)))return false;
 }
 return true;
}
function capTest(J,R,arr,g){
 if(J.some(([T,P])=>pop[J.reduce((s,[u,x])=>s|(u===T?x:0),0)]>=6))return false;
 if(g.b||g.c||g.e||g.d<3)return true;
 for(let a=0;a<arr.length;a++)for(let b=0;b<a;b++)for(let c=0;c<b;c++){
   let N=arr[a]&arr[b]&arr[c];
   for(let i of masks(N))for(let j of masks(N&(i-1)))for(let k of masks(N&(j-1))){
      let t=i|j|k;
      if(!R.some(q=>!(t&~q)))return false;
   }
 }
 for(let a=0;a<arr.length;a++)for(let b=0;b<a;b++){
   let M=arr[a]&arr[b];if(pop[M]!==3)continue;
   let K=arr[a]^arr[b];
   for(let w of masks(M)){
      let e=M^w;
      if(R.some(q=>!(e&~q))||arr.filter(q=>!(e&~q)).length!==2)continue;
      for(let v of masks(K)){
         let F=e|(K^v);
         if(R.includes(F)||arr.includes(F))return false;
         for(let u of masks(F))for(let x of masks((F^u)&(u-1))){
             let t=F^u^x;
             if(R.some(q=>!(t&~q)))continue;
             if(arr.filter(q=>!(t&~q)).length>=2)return false;
         }
      }
   }
 }
 return true;
}
function opts(g,t,r){
 let key=g.key+':'+t+':'+Math.min(1,r),Z=optcache.get(key);
 if(Z)return Z;
 let {a,b,c,d,e}=g,U=[];
 let pm=(1<<d)-1,pt=e<<d,bm=((1<<b)-1)<<(d+e),bt=c<<(d+e+b);
 for(let x=0;x<=pm+pt+bm+bt;x++){
    let v=9;
    for(let [p,u,l,h,s] of g.Z[t]){
       if(pop[x&pm]!==p||pop[x&pt]!==u||pop[x&bm]!==l||pop[x&bt]!==h)continue;
       if(r===0&&!s||r<0&&s<3)continue;
       if(t===1&&p===2&&!l&&!h)continue;
       v=Math.min(v,s);
    }
    if(v<=4)U.push({x,s:v,c:pop[x]+v});
 }
 optcache.set(key,U);return U;
}
function place(A,J,Y,N,g,Z,k,P,h,row,R,D,cb){
 let status=(Z.sign??={})[g.key]??=[0,0,0,0,0,0,0,0,0];
 status[0]++;
 let {a,b,c,d,e}=g,w=d+e,u=w+b+c,M=(1<<u)-1,pm=(1<<d)-1,pt=e<<d,bm=((1<<b)-1)<<w,bt=c<<(w+b);
 let mode=V.map(x=>Y.findIndex(t=>t&x)),dom=ids.map(i=>opts(g,mode[i],row[i]));
 if(dom.some(h=>!h.length))return;
 const need=dom.map(q=>Math.min(...q.map(z=>z.c))),total=5*w+3*(b+c)+a;
 if(need.reduce((s,n)=>s+n,0)>total)return;
 status[1]++;
 const adj=V.map(x=>R.reduce((s,q)=>q&x?s|q:s,0)),pr=V.map(x=>R.slice(k).filter(q=>q&x));
 let core=0,targets=ids.map(i=>[]),lim=0;
 for(let [T,F] of J){
    core|=T;let j=pop[F];
    for(let x of masks(T)){
       let f=T^x,y=f&-f,z=f^y,S=R.filter(q=>!(f&~q)&&!(T===(T&q)&&F&q));
       let r=0,strict=0;
       if(j===5)r=Math.max(0,2-S.length);
       if(j===4){
          if(!S.length){r=1;strict=1}
          if(S.length===1&&((S[0]&x)||pop[S[0]&F]>=2))r=1;
       }
       if(!r)continue;
       targets[bit(y)].push({i:bit(z),x,r,strict});targets[bit(z)].push({i:bit(y),x,r,strict});
       lim+=r;
       if(r>u)return;
    }
 }
 if(lim>3*u*J.length)return;
 const order=ids.slice().sort((i,j)=>targets[j].length-targets[i].length||dom[i].length-dom[j].length||+(!!(V[j]&core))-+(!!(V[i]&core))||i-j);
 let prev=order.map((i,a)=>order.slice(0,a).filter(j=>!(adj[i]&V[j])));
 let suffix=Array(15).fill(0);for(let h=13;h>=0;h--)suffix[h]=suffix[h+1]+need[order[h]];
 let selected=new Uint8Array(14),A0=Array(u).fill(0),rem=Array(u).fill(3);for(let l=0;l<w;l++)rem[l]=5;
 let n=Array(14).fill(0),loMask=new Uint8Array(14),incl=new Uint8Array(u);
 let visits=0,full=0,max=0;
 function rec(ix,bud,sing,used){
    visits++;
    if(ix===14){
       full++;
       if(new Set(A0).size!==A0.length)return;
       status[4]++;
       for(let [T,F] of J)if(!dirtier(T,F,R,A0,g,selected)||noEdge(T,F,R,A0,h.H))return;
       status[5]++;
       if(!signedTen(R,A0.slice(0,w),e?10+d:-1,D))return;
       status[6]++;
       if(!capTest(J,R,A0,g))return;status[8]++;
       cb?.(A,J,Y,g,h,row,R,D,A0,selected,mode);
       return;
    }
    let i=order[ix],v=V[i],needbit=loMask[i],ban=0,eq=0;
    for(let l=0;l<u;l++){
       if(rem[l]===14-ix)needbit|=1<<l;
       if(!rem[l])ban|=1<<l;
       if((l>0&&l<d||l>w&&l<w+b)&&A0[l]===A0[l-1])eq|=1<<l;
    }
    if(needbit&ban)return;
    next:for(let {x,s,c:cost} of dom[i]){
       if((x&ban)||(needbit&~x)||(eq&x&~(x<<1))||s>sing||bud-cost<suffix[ix+1])continue;
       let inc=[],ext=[];
       for(let u=targets[i],j=0;j<u.length;j++){
           let {i:b,x:k,r,strict}=u[j],y=V[b]&used?x&selected[b]:x;
           if(pop[y]<r)continue next;
           if(strict&&pop[y]===1){
              if(!(y&(pm|bt)))continue next;
              if(used&k){if(!(selected[bit(k)]&y))continue next;}
              else ext.push([bit(k),y]);
           }
       }
       for(let j of prev[ix]){
          let z=x&selected[j],q=pop[z&pm],p=pop[z&bm];
          if(!z)continue;
          if(!(z&(bm|bt|pt))&&(q&1))continue next;
          if(z===pt&&pt)continue next;
          if(!(z&(bt|pt))&&q===1&&p===1){
             let d=bit(z&pm),b=bit(z&bm);
             if(A0[b]&~A0[d])continue next;
             inc.push([b,z&pm]);
          }
       }
       for(let y=x&bm;y;y&=y-1)if(incl[bit(y&-y)]&~x)continue next;
       for(let y=x&(pm|pt);y;y&=y-1){
          let l=bit(y&-y),val=A0[l]|v;
          for(let q of pr[i])if(pop[q&val]>=4)continue next;
          for(let q of D)if(!(q&~val))continue next;
       }
       for(let y=x;y;y&=y-1){let l=bit(y&-y);A0[l]|=v;rem[l]--}
       selected[i]=x;
       let restore=ext.length?loMask.slice():null,r2=inc.length?incl.slice():null;
       for(let [v,y] of ext)loMask[v]|=y;
       for(let [v,y] of inc)incl[v]|=y;
       rec(ix+1,bud-cost,sing-s,used|v);
       if(restore)loMask=restore;if(r2)incl=r2;
       for(let y=x;y;y&=y-1){let l=bit(y&-y);A0[l]^=v;rem[l]++}
    }
 }
 rec(0,total,a,0);status[2]+=visits;status[3]+=full;status[7]=Math.max(status[7],visits);
}
function allsign(A,J,Y,N,H,Z,k,P,h,row,R,D,cb){
 for(let g of H)place(A,J,Y,N,g,Z,k,P,h,row,R,D,cb)
}

function initial(near,parts=DS,cb=(...v)=>pass(...v,(...x)=>fulljoin(...x,allsign))){
 let tot={};
 for(let [k,...P] of parts){
    let Z=tot[[k,...P]]={cnt:[0,0,0,0,0,0],hist:{},pp:{}};
    for(let A of k?near[k]:[{A:[],hits:[[0,[],[]]]}]){
       A.rep=A.hits.map(h=>repack(h,k));
       let N=A.A.reduce((s,a)=>s|a,0);
       let W=roles(A,P,(X,C,v,w,b,r,cc,c,q)=>{
          let u=14-pop[v],t=w^b,S=b^r;
          let T=[16383^v,v^w,t&~N,S&cc,t&N&~q,t&q,S&~cc,r],U=T.slice(0,7).map(x=>pop[x]);
          if(u===2&&2*U[1]+2*U[2]+2*U[4]+U[5]>6)return;
          let g=ftest(U);
          if(!g.length)return;
          Z.cnt[5]++;
          Z.hist[u]=(Z.hist[u]||0)+1;
          for(let y of g)Z.pp[y.key]=(Z.pp[y.key]||0)+1;
          cb?.(X,C,T,U,g,Z,k,P);
       });
       W.forEach((x,i)=>Z.cnt[i]+=x);
    }
 }
 return tot;
}
initial
function verify(near,P=[4,3,3]){
 if(!["3,3,4","4,3,3"].includes(P.join(",")))throw Error("scope");
 let cb=(...v)=>pass(...v,(...x)=>fulljoin(...x,(...y)=>allsign(...y,()=>{throw Error('survivor')})));
 return initial(near,[P],cb)[P];
}
if(typeof module!=='undefined')module.exports=verify;
verify