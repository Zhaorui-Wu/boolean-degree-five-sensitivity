(()=>{let FIRST=-1,SAMPLE=1,SEQ=0;let DEF=0;const DS=[];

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

 let W=[],seen=new Set();
 for(let y of near.rep){
   let m=[16383,0,0,0,0,0];
   for(let i=0;i<14;i++)for(let a=1;a<=y.limit[i];a++)m[a]|=1<<i;
   let key=String.fromCharCode(...m);if(!seen.has(key)){seen.add(key);W.push(m)}
 }
 function step(g,h,v,w,b,r,C,ws){
    let blocked=C;
 
    let j=parts[h],t=j+3,last=h===parts.length-1;
    if(j!==3&&j!==4)throw Error("bad");
    let z0=16383;for(let y of ws)z0&=y[6-j];blocked|=z0;
    if(pop[blocked]>11)return;
    let avail=16383^v,old=g.map(x=>x&v).filter(Boolean),z=0,unused=pop[avail];
    let lo=last?unused:0;
    let s1=v^w,s2=w^b,s3=b^r,young=(s1|s2)|(s3&C),medium=((s3&~C)|(poor&s2));
    young&=~medium;
    let wide=2*pop[young]+pop[medium];
    for(let n=0;n<=Math.min(unused,t);n++){
       if(n){z|=avail&-avail;avail&=avail-1}
       if(n<lo||t-n>pop[v]||!h&&FIRST>=0&&FIRST!==n)continue;
       let missing=unused-n,limit=15;
       choose(old,t-n,R=>{
         let M=R|z,a=wide-2*pop[R&young]-pop[R&medium];
         if(last){
            cnt[0]++;
            if(a+2*Math.max(0,n-(j===3?0:3))+Math.max(0,pop[R&s1]-(j===3?3:Math.max(0,3-n)))>limit)return;
            cnt[1]++;
         }
         if(pop[M&~blocked]<3)return;let sub=g.map(x=>x&M&~blocked).filter(Boolean);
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
              if(DEF===2){
                let N=t|p;
                if(pop[T&N]>=2&&(P&N)&&(M&t)||pop[t&M]>=2&&(p&M)&&(N&T))return;
              }
            }
            let newW=[],m=3;
            for(let y of ws){
               if((T&y[6-j])||(P&y[5]))continue;
               let b5=y[5]|(T&y[5-j])|(P&y[4]),l=pop[b5];
               if(l>2)continue;
               m=Math.min(m,l);
               if(!last)newW.push([16383,y[1]|M,y[2]|T|(P&y[1]),y[3]|T|(P&y[2]),y[4]|(T&y[4-j])|(P&y[3]),b5]);
            }
            if(m>2||last&&c>15-5*m)return;
            cycles.push([T,P]);
            let V2=v|M,W2=w|M,B2=b|T|(P&v),H2=r|(P&w)|(j===3?(T&v):T),C2=C|T;
            if(last){cnt[4]++;cb(near,cycles,V2,W2,B2,H2,C2,c,poor);}
            else step(g.flatMap(x=>[x&T,x&P,x&~M]).filter(Boolean),h+1,V2,W2,B2,H2,C2,newW);
            cycles.pop();
         });
       });
    }
 }
 if(!parts.length){if(V===16383)cb(near,[],V,L,B,H,0,0,poor);return cnt}step(base.filter(Boolean),0,V,L,B,H,0,W);return cnt;
}

const profils=[],kinds=['none','one','pet','core','n4','n2','n3','rest']; 
// a sing cost, b ordinary cost1 cubic, c cubic cost3, d double, e triple
for(let a=0;a<=3;a++)for(let c=0;c<=1;c++)for(let e=0;e<=1;e++)for(let b=0;b<=3-a-3*(c+e);b++){
 let d=3-a-b-3*(c+e),unit=3*(b+c)+5*(d+e);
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
       if(g<2||g===2&&!s||p+u===1&&!B||p===2&&!B||p===1&&B===1)continue;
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
 let Hstar=new Set(),limit=Array(14).fill(k?0:0),cnt=0,quota=Math.max(0,k-DEF);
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
 if(DEF===2&&same)throw Error('same');
 for(let h of A.rep){
    status[1]++;
    if(DEF===2&&L.some(t=>h.Hstar.has(t)))continue;
    let fail=false;
    for(let t of h.H){
       for(let [R,P] of J)if(!(t&~(R|P))&&(pop[t&R]===1||t===R)){fail=true;break}
       if(fail)break;
    }
    if(fail)continue;
    status[2]++;
    let overlapping=same||L.some(t=>h.H.includes(t)),req=0,row=Array(14).fill(4);
    for(let v=1,j=0;v<16384;v*=2,j++){
       let rest=Math.max(0,k-DEF)-h.limit[j],max=0;
       for(let [T,R] of J)if(!(T&v)){
          let size=pop[R&~v];rest+=size;
          if(!overlapping)max=Math.max(max,size);
       }
       let s=rest+(max>=3?-4:max===2?-3:max===1?-2:0);if(DEF===2){let W=h.limit[j];for(let [T,R] of J)W+=T&v?pop[R]:+(!!(R&v));s=Math.min(s,5-W);}
       row[j]=s;
       if(s<1&&v&Y[7])req+=(s-1)*(s-2)/2;
       if(s<-1){fail=true;break}
    }
    if(fail||req>3)continue;
    status[3]++;
    let H=ftest(N,req);
    if(!H.length)continue;
    status[4]++;
    let t=++tick,n=t*16;if(n>2147483600)throw Error("stamp");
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
          let s1=l<11?-1:l===Z?3:2,s2=u<11?-1:u===Z?3:2;sum+=s1*s2;
       }else if(l<11){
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
       if(!signedTen(R,A0.slice(0,w),e?11+d:-1,D))return;
       status[6]++;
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
       if(!A.rep)A.rep=A.hits.map(h=>repack(h,k));
       let N=A.A.reduce((s,a)=>s|a,0);
       let W=roles(A,P,(X,C,v,w,b,r,cc,c,q)=>{
          let u=14-pop[v],t=w^b,S=b^r;
          let T=[16383^v,v^w,t&~N,S&cc,t&N&~q,t&q,S&~cc,r],U=T.slice(0,7).map(x=>pop[x]);
          if(u===2&&2*U[1]+2*U[2]+2*U[4]+U[5]>6)return;
          let g=ftest(U);
          if(!g.length)return;
          Z.cnt[5]++;if(++SEQ%SAMPLE)return;
          Z.hist[u]=(Z.hist[u]||0)+1;
          for(let y of g)Z.pp[y.key]=(Z.pp[y.key]||0)+1;
          cb?.(X,C,T,U,g,Z,k,P);
       });
       W.forEach((x,i)=>Z.cnt[i]+=x);
    }
 }
 return tot;
}
function check(R,Q,h,H,L,arr,g){
 let P=arr.slice(0,g.d+g.e),B=arr.slice(P.length);
 if(P.some(d=>R.includes(d)))return 1;
 for(let d of P)for(let x of masks(d)){
    let y=d^x,plus=P.reduce((s,t,j)=>s+((y&~t)?0:j<g.d?2:3),0),minus=R.filter(t=>!(y&~t)).length;
    let c=0;for(let v of masks(y))if(H.includes(y^v)||L.includes(y^v))c++;
    if(plus-minus>4-2*c)return 2;
 }
 for(let t of H.concat(L)){
   if(B.includes(t))continue;
   let plus=P.reduce((s,d,j)=>s+((t&~d)?0:j<g.d?2:3),0),minus=R.filter(d=>!(t&~d)).length;
   if(plus-minus>1)return 3;
 }
 return 0;
}
function singleFull(data,k,parts,delta,cb){
 DEF=delta;
 let hits=[0,0,0,0,0,0],sigs={};
 let step=(A,J,Y,N,H,Z,k,P,h,row,L,Q,req)=>fulljoin(A,J,Y,N,H,Z,k,P,h,row,L,Q,req,(...y)=>allsign(...y,(A,J,Y,g,h,row,R,D,arr,selected,mode)=>{
    let stage=check(R,Q,h,h.H,L,arr,g);
    if(!stage&&forbidNear(R,h.H,arr))stage=4;
    if(!stage&&remote(R,g,arr))stage=5;
    hits[stage]++;
    if(stage===0){
       sigs[g.key]=(sigs[g.key]||0)+1;
       cb?.(R,J,g,h,row,arr,selected,mode);
    }
 }));
 let V=initial({[k]:data},[[k,...parts]],(...v)=>pass(...v,step));
 return {V,hits,sigs};
}

const bits=masks,pc=x=>pop[x],union=A=>A.reduce((x,y)=>x|y,0);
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
      cb(A.concat(C),images);return;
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



function prepare(R){
 DEF=1;
 return R.map(({A,hits})=>{
   let rep=[];
   for(let h of hits){
      let v=repack(h,A.length);let cap=v.limit.reduce((s,t)=>s+(t>4?(t-4)*(t-3)/2:0),0);
      if(cap<=2)rep.push(v);
   }
   return {A,rep};
 }).filter(r=>r.rep.length);
}
function combine(data,k,l,P,cb){
 let A=prepare(data[k]),B=prepare(data[l]),s=[A.length,B.length,0,0,0,0],U=16383,Fresh=P.reduce((s,j)=>s+j+3,0);
 let hits=[0,0,0,0,0,0],sigs={},need=[];
 for(let a of A)for(let b of B){
    let X=union(a.A),Y=union(b.A);if(pc(X)+pc(Y)+Fresh<14)continue;
    overlay(a.A,b.A,false,(R,g)=>{
       if(pc(union(R))+Fresh<14)return;
       s[2]++;
       const tr=t=>{let q=0;for(let u=t;u;u&=u-1)q|=g[bit(u&-u)];return q};
       let rep=[];
       for(let h of b.rep){
          let H=h.H.map(tr),Q=h.Q.map(tr),star=[...h.Hstar].map(tr);
          let W=Array(14).fill(0);
          for(let v of bits(Y))W[bit(g[bit(v)])]=h.limit[bit(v)];
          for(let h0 of a.rep){
             s[3]++;
             let limit=W.map((x,i)=>x+h0.limit[i]),cap=limit.reduce((s,t)=>s+(t>4?(t-4)*(t-3)/2:0),0);
             if(cap>2)continue;
             if(star.some(t=>h0.Hstar.has(t)))continue;
             s[4]++;
             let m=[...new Set(H.concat(h0.H))],q=Q.concat(h0.Q);
             if(q.some(v=>m.filter(t=>!(t&~v)).length>3))continue;
             rep.push({H:m,Q:q,K:q.length,Hstar:new Set(star.concat([...h0.Hstar])),limit});
          }
       }
       if(!rep.length)return;
       s[5]++;need.push({A:R,rep});
       if(need.length>=500)flush();
    },pc(X)+pc(Y)+Fresh-14);
 }
 function flush(){
   let r=singleFull(need,k+l,P,2,cb);
   for(let i=0;i<hits.length;i++)hits[i]+=r.hits[i];
   for(let y in r.sigs)sigs[y]=(sigs[y]||0)+r.sigs[y];
   need=[];
 }
 if(need.length)flush();
 return {s,hits,sigs};
}

function forbidNear(R,H,A){
 let h={};
 for(let n of R)for(let i of masks(n))for(let j of masks(n^(i&-i)))if(i<j){
    let t=n^i^j;
    h[t]=(h[t]||0)+1;
 }
 for(let u in h)if(h[u]===4){
   let T=+u,W=R.filter(x=>(x&T)===T);
   if(H.includes(T))continue;
   let P=union(W)^T;
   if(pop[P]!==4||masks(P).some(x=>W.filter(n=>n&x).length!==2))continue;
   if(masks(P).filter(v=>masks(T).every(x=>H.includes((T^x)|v))).length<3)continue;
   if(masks(T).some(x=>R.concat(A).some(n=>!W.includes(n)&&!(T&~x&~n))))continue;
   return true;
 }
 return false;
}
function remote(R,g,arr){
 if(g.d!==2||g.b!==1)return false;
 let x=(arr[0]|arr[1])&arr[2];
 return pop[x]===1&&R.filter(n=>n&x).length===1&&arr[0]&x&&arr[1]&x;
}function localBoard(A,lower=A.length-1,cut=A.length+2,cb){
 const pc=x=>pop[x];let M=new Map(),H=new Int8Array(16384),cap=new Int8Array(16384).fill(2),cnt=new Int8Array(16384),vis=0,los=0,win=0,scores=0;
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
 let Hstar=new Set(),U=new Uint8Array(14),W=new Uint8Array(14),selected=[],best=0,c0=0,choices=[],least=9;
 function hit(y,g,k,stop,all=false){
  if(!y){
    if(k<best){best=k;choices=selected.slice();}
    if(all)for(let t of selected)Hstar.add(t);if(all)for(let j=0;j<14;j++)if(U[j]>W[j])W[j]=U[j];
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
    best=10;Hstar.clear();W.fill(0);let eight=hit(dem,x2,0,lower,true);
    win++;
    if(cb)cb(A,eight?lower:lower+1,pc(dem)+pc(x2),T.filter(t=>H[t]===1),T.filter(t=>H[t]===-1),Q.filter((q,j)=>dem>>j&1),W.slice(),new Set(Hstar));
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
function loose(A,k){
 let rep=[];
 localBoard(A,k-2,k-2,(a,d,K,H,T,Q,W,Hstar)=>{
   if(d!==k-2)return;
   let limit=Array.from(W),cap=limit.reduce((s,t)=>s+(t>4?(t-4)*(t-3)/2:0),0);
   if(cap>2)return;
   rep.push({K,Q,H,limit,Hstar});
 });
 return {A,rep};
}const sort=A=>A.sort((a,b)=>a-b);function canon(A,U){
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
}function grow(L,k){
 let M=new Map(),stats=[0,0,0,0],ld=new Uint8Array(16384),adj=new Uint16Array(9),V=(1<<k)-1;
 function keep(R){
   adj.fill(0);
   for(let i=0;i<k;i++)for(let j=0;j<i;j++)if(pc(R[i]&R[j])===4){adj[i]|=1<<j;adj[j]|=1<<i}
   const score=i=>100*pc(adj[i])+R.reduce((s,v)=>s+pc(R[i]&v),0);
   let max=score(k-1);
   for(let j=0;j<k-1;j++)if(score(j)<max){
     let u=V^(1<<j),b=u&-u,w=0;
     while(b!==w){
        w=b;for(let m=w;m;m&=m-1)b|=adj[31-Math.clz32(m&-m)]&u;
     }
     if(b===u)return false;
   }
   return true;
 }
 for(let A of L){
    let U=union(A),V=U|(U+1),W=new Set();
    for(let S of A)for(let i of bits(S))for(let j of bits(V^S)){
       let B=S^i^j;if(W.has(B)||A.includes(B))continue;W.add(B);
       if(pc(U|B)<k)continue;
       stats[0]++;
       let R=A.concat(B);if(!keep(R))continue;stats[1]++;
       let key=canon(R,U|B);
       if(!M.has(key))M.set(key,R);
    }
 }
 stats[2]=M.size;
 return {L:[...M.values()],stats};
}
function growAll(n){
 let L=[[31]],stats=[];
 for(let k=2;k<=n;k++){let r=grow(L,k);L=r.L;stats.push(r.stats);}
 return {L,stats};
}
function verify(D,k,l,j){let samples=[],v=combine(D,k,l,[j],(R,J,g,h,row,A)=>{if(samples.length<10)samples.push([R,g.key,J,h.H,row,A.slice()])});return {v,samples}}
if(typeof module!=="undefined")module.exports=verify;return verify;
})()