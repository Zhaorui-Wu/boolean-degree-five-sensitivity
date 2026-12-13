// K7: actual overlap two, derivative overlap one, doubled positive on two unit-private and two heavy-private labels.
'use strict';
const pop=x=>{let n=0;while(x){x&=x-1;++n}return n};
const bit=(x,j)=>(x>>j)&1, pos=x=>31-Math.clz32(x&-x), arr=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const sum=a=>a.reduce((s,v)=>s+v,0), range=(a,b)=>arr(b-a,i=>a+i);
function positiveLink(m,r,deg,H,n,log,opts={}){
 let s=6-r,V=s+n,rho=(m+1)>>1,neg=7,dbl=(1<<r)-1|((1<<(3-r))-1)<<3,L=pop(H)+n,F=2*L-6+2*rho;
 let n5=3*F-sum(deg)-4*n,n4=n-n5;
 if(L<6||n4<0||n5<0||deg.some(g=>g>F))return;
 log[0]++;
 const NN=1<<V,E=[],EL=arr(V,()=>[]),limit=new Int8Array(NN),min=arr(V,v=>v<s?deg[v]:4),max=arr(V,v=>v<s?deg[v]:5);
 for(let j=1;j<V;j++)for(let i=0;i<j;i++){
   let p=(1<<i)|(1<<j);E.push(p);EL[i].push(p);EL[j].push(p);
   limit[p]=(max[i]<6||max[j]<6)?2:Math.min(max[i],max[j])&~1
 }
 const D=new Int8Array(V),d=new Int8Array(NN),used=new Uint8Array(NN),faces=[];
 function add(t,w){
    if(w>0)faces.push(t);else faces.pop();used[t]=+(w>0);
    for(let u=t;u;u&=u-1){let a=u&-u;D[pos(a)]+=w;d[t^a]+=w}
 }
 function signed(){
    let a=new Int16Array(NN);
    a[0]=-1;
    for(let i=0;i<V;i++)a[1<<i]=i<s?bit(H,i):1;
    for(let p of E)a[p]=-(d[p]>>1)+rho*+(!(p&~neg))-+(!(p&~dbl));
    for(let t of faces)a[t]=1;
    a[neg]-=2*rho;a[dbl]=2;
    for(let b=1;b<NN;b*=2)for(let k=0;k<NN;k+=2*b)for(let j=k;j<k+b;j++)a[j+b]+=a[j];
    for(let v of a)if(Math.abs(v)>2)return false;
    return true
 }
 function walk(fresh){
    log[1]++;
    if(log[1]>(opts.limit||1e9))throw Error('node guard');
    let left=F-faces.length;
    if(!left){
       if(fresh<V)return;
       for(let i=0;i<V;i++)if(D[i]<min[i])return;
       for(let e of E)if(d[e]&1)return;
       log[2]++;
       if(opts.nonbounded||signed()){
          log[3]++;if(opts.keep)opts.keep({m,r,deg:deg.slice(),H,n,dbl,L,F,faces:faces.slice()})
       }
       return
    }
    let needed=4*(V-fresh),closed=0,pick=0,score=-1,z4=0,z5=0,oddTotal=0;
    for(let i=0;i<fresh;i++){
      let odd=0,p=0;
      for(let e of EL[i])if(d[e]&1){odd++;p=e}
      let rem=min[i]-D[i];if(rem>left||D[i]+(odd>>1)>max[i])return;
      if(!odd&&D[i]>0){
          if(D[i]<min[i]&&min[i]-D[i]<3)return;
          if(D[i]+3>max[i]){
             if(D[i]<min[i])return;
             closed|=1<<i;
             if(i>=s){if(D[i]===4)z4++;else z5++}
          }
      }
      if(D[i]===max[i])closed|=1<<i;
      needed+=Math.max(rem,odd>>1);
      if(odd){
         oddTotal+=odd;
         let v=100-5*(max[i]-D[i])+odd+(i>=s?1:0);
         if(v>score){score=v;pick=p}
      }
    }
    if(needed>3*left||oddTotal>6*left||z4>n4||z5>n5)return;
    function next(t,k){
       if(used[t]||t===neg||t===dbl||t&closed)return;
       for(let mask=t;mask;mask&=mask-1){
          let b=mask&-mask;if(d[t^b]>=limit[t^b])return
       }
       add(t,1);walk(k);add(t,-1)
    }
    if(pick){
       for(let x=((1<<Math.min(V,fresh+1))-1)&~(pick|closed);x;x&=x-1){
         let a=x&-x;next(pick|a,fresh+ +(a===(1<<fresh)))
       }
       return
    }
    let need=-1;
    for(let i=0;i<s;i++)if(D[i]<min[i]){need=i;break}
    if(need<0){if(fresh+3<=V)next(7<<fresh,fresh+3);return}
    for(let i=0;i<=fresh&&i<V;i++)if(i!==need)for(let j=i+1;j<V&&j<=fresh+ +(i===fresh);j++)if(j!==need)next((1<<need)|(1<<i)|(1<<j),Math.max(fresh,j+1))
 }
 if(m&1)add(neg,1);
 walk(s)
}
function linkCases(m,r,opts={}){
 const s=6-r,log=[0,0,0,0],samples=[],D=[];
 function walk(i,H){
   if(i===s){
      for(let n=0;n<=12-s;n++){
        let prev=log.slice();
        positiveLink(m,r,D,H,n,log,opts);
        if(log[2]>prev[2]||log[3]>prev[3])samples.push([D.slice(),H,n,...log.slice(1).map((z,j)=>z-prev[j+1])])
      }
      return
   }
   if(i>=3){D[i]=3;walk(i+1,H|(1<<i));return}
   for(let a=0;a<2;a++)for(let b=0;b<2;b++){
      let deg=4*a+b+(m%2?m+1:m)-2*+(i<r);
      if(deg<3&&(deg!==0||m%2))continue;
      if(i>0&&i!==r&&deg<D[i-1])continue;
      D[i]=deg;walk(i+1,H|(a<<i))
   }
 }
 walk(0,0);return {m,r,log,samples}
}

const perms=A=>A.length?A.flatMap(x=>perms(A.filter(y=>x!==y)).map(B=>[x,...B])):[[]];
const sub=(m,x)=>(m&x)===m, bits=m=>{let w=[];for(;m;m&=m-1)w.push(pos(m));return w};
const permMask=(m,p)=>{let w=0;while(m){w|=1<<p[pos(m)];m&=m-1}return w};

const Dmask=15,dbits=bits(15),pms=arr(16).filter(p=>pop(p)===2),tms=arr(16).filter(p=>pop(p)===3);
const within=(m,s)=>(m&~s)===0;
const cCache=new Map(),rCache=new Map();
function catalog(m,r){
 let k=m*4+r;
 if(!cCache.has(k)){let rows=[],{log}=linkCases(m,r,{keep:s=>rows.push(s)});cCache.set(k,{m,r,log,rows});}
 return cCache.get(k);
}
function project(i,P,m){
 let key=(m*16+P)*4+i;
 if(rCache.has(key))return rCache.get(key);
 const b=1<<i,r=pop(P)-1,s=6-r,S=bits(P^b),U=bits(P^15);
 let seen=new Map(),C=catalog(m,r),full=arr(16).filter(p=>p&b&&p!==15),inner=full.filter(p=>p!==b);
 const sigV=dbits.map(j=>inner.filter(p=>bit(p,j)));
 const extV=dbits.map(j=>full.filter(p=>bit(p,j)));
 for(let p of perms(S))for(let q of perms(U)){
    let map=[...p,...range(4,7-r),...q,...range(7-r,13)];
    if(map.length!==12||new Set(map).size!==12||map.includes(i))throw Error('bad mapping');
    for(let c of C.rows){
       let innerV=new Int8Array(16),out=arr(9,()=>new Int8Array(16));
       for(let k=0;k<3-r;k++)out[k][0]=1;
       function slot(t){return t<16?innerV:out[pos(t&~15)-4];}
       function bump(t,w){
          let mask=permMask(t,map)|b;
          for(let s=mask^b;s;s=(s-1)&(mask^b)){
             if(pop(s&~15)>1)continue;
             let x=s|b;slot(x)[x&15]+=w;
          }
       }
       for(let t of c.faces)if(t!==7)bump(t,1);bump(7,-m);bump(c.dbl,2);
       for(let j of [innerV,...out])for(let t of full){
          let u=pop(t)+(j!==innerV);
          if(u===2){
             if(![0,1,4,5].includes(j[t]))throw Error('bad pair');
             j[t]-=j[t]>=4?2:0;
          }
          if(u===3){if(j[t]&1)throw Error('odd triple');j[t]>>=1;}
       }
       if(innerV[15]!==2)throw Error('missing double');
       function pack(y,indices,use){let v=use?y[0]:0;for(let j of indices)v=v*8+y[j]+3;return v;}
       let codes=out.map(y=>pack(y,full,true));
       let K=pack(innerV,inner,false)+'.'+codes.slice().sort((u,v)=>u-v).join('.');
       if(seen.has(K)){seen.get(K).raw.push([c,map,codes]);continue;}
       let sig=dbits.map(j=>j===i?'':pack(innerV,sigV[j],false)+'.'+out.map(y=>pack(y,extV[j],bit(P,j))).sort((x,y)=>x-y).join('.'));
       seen.set(K,{i,P,m,inner:innerV,out,codes,sig,raw:[[c,map,codes]],id:seen.size});
    }
 }
 let rows=[...seen.values()];rCache.set(key,rows);return rows;
}
function projCase(a,b,m,n){
 let I=arr(a+b),Q=((1<<a)-1)|(a+b===3?8:0),R=15^((1<<a)-1),M=I.map(i=>i<a?project(i,Q,m):project(i,R,n));
 let raw=M.map(v=>v.length);
 while(true){
   let changed=false;
   for(let i of I)for(let j of I)if(i!==j){
      let S=new Set(M[j].map(y=>y.sig[i])),v=M[i].filter(y=>S.has(y.sig[j]));
      if(v.length!==M[i].length){M[i]=v;changed=true;}
   }
   if(!changed)break;
 }
 return {a,b,m,n,I,Q,R,M,raw,trim:M.map(v=>v.length)};
}
function join(U,cb,limit=Infinity){
 let {I,M}=U,seen=0,hit=0,cnt=arr(I.length+1,()=>0),sel=I.map(()=>null);
 let lookup=M.map((v,i)=>I.map(j=>{
   let m=new Map();for(let r of v){let s=r.sig[j];if(!m.has(s))m.set(s,[]);m.get(s).push(r);}return m;
 }));
 function go(A,B){
   if(hit>=limit)return;
   cnt[A.length]++;
   if(!B.length){
     seen++;
     let F=arr(16,p=>{
       if(p===0)return 1;if(pop(p)===1)return -1;if(p===15)return 2;
       let v=sel[pos(p)].inner[p];return pop(p)===2?(v>>1):-v;
     });
     for(let j=1;j<16;j*=2)for(let k=0;k<16;k+=2*j)for(let u=k;u<k+j;u++)F[u+j]+=F[u];
     if(F.some(v=>Math.abs(v)>1))return;
     hit++;if(cb)cb(sel,F);return;
   }
   let best=Infinity,i=-1,V=null;
   for(let j of B){
     if(M[j].length<best){i=j;V=M[j];best=V.length;}
     for(let u of A){
       let w=lookup[j][u].get(sel[u].sig[j]);if(!w)return;
       if(w.length<best){i=j;V=w;best=w.length;}
     }
   }
   outer:for(let y of V){
      for(let u of A)if(y.sig[u]!==sel[u].sig[i])continue outer;
      sel[i]=y;go(A.concat(i),B.filter(j=>j!==i));sel[i]=null;
      if(hit>=limit)return;
   }
 }
 go([],I);
 return {cnt,seen,hit};
}
function columns(u,sel,F,cb){
 const {I,a,b}=u,extra=+(a+b===3),common=I.map(i=>arr(16).filter(t=>bit(t,i)&&(t&((1<<i)-1))&&t!==15));
 const unique=sel.map(r=>r.codes.map((z,i)=>r.codes.indexOf(z)===i?i:-1).filter(i=>i>=0)),choices=[],cur=[];
 function go(j){
   if(j===I.length){
     let s=cur[0][0]+2*cur[a][0];if(extra&&s===3)return;
     let w=new Int8Array(16);w[0]=-1;
     for(let t=1;t<15;t++){
       if(extra&&t===8)continue;
       let x=cur[pos(t)][t];w[t]=pop(t)===1?x>>1:pop(t)===2?-x:x;
     }
     let active=extra?3:1;
     if(extra&&!s&&I.some(i=>cur[i][8|1<<i]))active=2;
     for(let b=1;b<16;b*=2)for(let k=0;k<16;k+=2*b)for(let l=k;l<k+b;l++)w[l+b]+=w[l];
     for(let t=0;t<16;t++){
       let z=F[t]+w[t];if(Math.abs(z)>1)active&=2;
       if(Math.abs(z+bit(t,3))>1)active&=1;
     }
     if(!active)return;
     choices.push({s,active,k:cur.map((x,i)=>sel[i].out.indexOf(x))});return;
   }
   outer:for(let y of unique[j]){
     let x=sel[j].out[y];if(j!==0&&j!==a&&x[0]!==cur[j<a?0:a][0])continue;
     for(let t of common[j])if(x[t]!==cur[pos(t)][t])continue outer;
     cur[j]=x;go(j+1);
   }
 }
 go(0);
 let left=sel.map(r=>r.codes.map((z,i)=>r.codes.indexOf(z)===i?r.codes.filter(v=>v===z).length:0)),rem=[],hits=[0,0],visits=0;
 let by=I.map(i=>arr(9,k=>choices.map((q,j)=>q.k[i]===k?j:-1).filter(j=>j>=0)));
 let ban=new Uint8Array(choices.length);
 function use(d,h){
   visits++;
   if(d===9){hits[h]++;if(cb)cb(rem,h);return;}
   let best=null;
   for(let i of I)for(let k of unique[i])if(left[i][k]){
      let c=[];
      for(let j of by[i][k]){
        let q=choices[j];if(!ban[j]&&!(h&&q.s===3)&&I.every(r=>left[r][q.k[r]]))c.push(j);
      }
      if(!c.length)return;
      if(!best||best.length>c.length)best=c;
   }
   for(let j of best){
     let q=choices[j];for(let i of I)left[i][q.k[i]]--;
     rem.push(q);use(d+1,h+ +(q.s===3));rem.pop();
     for(let i of I)left[i][q.k[i]]++;ban[j]=1;
   }
   for(let j of best)ban[j]=0;
 }
 use(0,0);
 return {hits,visits,choices:choices.length};
}


function sumProfile(u,R){
 let tot=0;
 for(let i of u.I){
   let r=R[i],L=r.out.reduce((a,v)=>a+(v[1<<i]>>1),0);
   for(let j of dbits)if(j!==i)L+=r.inner[(1<<i)|(1<<j)]>>1;
   tot+=2*L-4;
 }
 for(let p of pms){
   let w=R[pos(p)].inner[p];tot-=4*(w>>1)+(w&1);
 }
 for(let t of tms)tot+=2*R[pos(t)].inner[t];
 return tot-2;
}
function balance(u,R,M,s){
 const extra=+(u.I.length===3),J=9+extra,I=u.I;
 const col=M.map(d=>I.map(i=>R[i].out[d.k[i]]));
 let B=[],g=[],A=[],XY=[];
 function add(row,isX){
   let a=0,b=0,t=0,q=0;
   for(let p=1;p<(1<<I.length);p++){
      const z=row[pos(p)][p|(isX?8:0)];
      if(pop(p)===1){a+=z>>1;b+=z&1;}
      else if(pop(p)===2)t+=z;
      else if(pop(p)===3)q+=z;
   }
   A.push(a);B.push(b);g.push(4*a+b-2*t+q);
   if(extra&&!isX){
      let v=0;
      for(let p=1;p<8;p++){
         const z=row[pos(p)][p|8];
         if(pop(p)===1)v+=2*z;
         else if(pop(p)===2)v-=z;
      }
      XY.push(v);
   }
 }
 for(let row of col)add(row,false);
 if(extra)add(I.map(i=>R[i].inner),true);
 const Sc=s+(extra?g[9]:0);
 if(Sc>38)return 1;
 for(let c=1;c<=2;c++){
   let r=36+c-Sc;
   if(r<0)continue;
   const options=A.map((a,i)=>{
      let out=[];
      for(let L=Math.max(6,a);L<=a+J-1;L++){
          let b=2*L-12-B[i],d=2*L-4-g[i];
          if(b<0||b>J-1||d<0||d>r)continue;
          out.push({L,b,d,a:L-a});
      }
      return out;
   });
   if(options.some(x=>x.length===0))continue;
   if(sum(options.map(x=>x[0].d))>4*r||sum(options.map(x=>x.at(-1).d))<4*r)continue;
   if(!extra)return 0;
   for(let x of options[9]){
       // x's incident unanchored quartets and demands on the other nine labels
       let sets=[];
       for(let y=0;y<9;y++){
          let list=[];
          for(let a=0;a<=1;a++)if(bit(M[y].active,a))for(let b=0;b<=1;b++){
             let d=4*a+b-XY[y];if(d<0||d>x.d)continue;
             let fit=options[y].filter(t=>t.d>=d&&t.a>=a&&t.a<=a+8&&t.b>=b&&t.b<=b+8);
             if(fit.length)list.push({a,b,d,lo:fit[0].d,hi:fit.at(-1).d});
          }
          sets.push(list)
       }
       if(sets.some(t=>!t.length))continue;
       sets.sort((a,b)=>a.length-b.length);
       function visit(i,a,b,d,lo,hi){
          if(a<0||a>9-i||b<0||b>9-i||d<0||lo>4*r)return false;
          if(i===9)return !a&&!b&&!d&&hi>=4*r;
          for(let z of sets[i])if(visit(i+1,a-z.a,b-z.b,d-z.d,lo+z.lo,hi+z.hi))return true;
          return false;
       }
       if(visit(0,x.a,x.b,3*x.d,x.d,x.d))return 0;
   }
 }
 return 2;
}

const E9=arr(512).filter(x=>pop(x)===2),FID=Object.fromEntries(E9.map((x,i)=>[x,2**i]));
function variants(r){
 if(r.var)return r.var;
 let z=new Map();
 for(let [c,map,codes] of r.raw){
   let L=c.faces.filter(t=>t!==7).map(t=>permMask(t,map)).filter(t=>pop(t>>4)>=2);
   let Y=bits(L.reduce((s,v)=>s|v,0)>>4),M=arr(9,()=>-1);
   function go(k,used){
     if(k===Y.length){
       let V=L.map(t=>((t&15)<<9)|permMask(t>>4,M)).sort((a,b)=>a-b);
       let key=String.fromCharCode(...V);
       if(!z.has(key))z.set(key,V);return;
     }
     let y=Y[k];
     for(let j=0;j<9;j++)if(!bit(used,j)&&codes[y]===r.codes[j]){
        M[y]=j;go(k+1,used|(1<<j));
     }
   }
   go(0,0);
 }
 return r.var=[...z.values()];
}
const tid=(()=>{let k=0,U=new Int8Array(512);for(let v=0;v<512;v++)if(pop(v)===3)U[v]=k++;return U;})();
function label(r,M,i){
 let used=0,map=[];
 for(let c of r.codes){
   let k=M.findIndex((x,k)=>!bit(used,k)&&r.codes[x.k[i]]===c);
   if(k<0)throw Error('missing tie');used|=1<<k;map.push(k);
 }
 return variants(r).map(L=>{
   let rows=[0,0,0,0],q=[];
   for(let f of L){let t=permMask(f&511,map),x=f>>9;if(x)rows[pos(x)]+=FID[t];else q.push(t);}
   let T=[0,0,0];for(let t of q){let j=tid[t];T[j>>5]|=1<<(j&31);}
   return {rows,q,T};
 });
}
function joinV(u,R,M,cb,cap=Infinity){
 let {I}=u,L=R.map((r,i)=>label(r,M,i)),n=Infinity;
 while(true){
   let c=sum(L.map(v=>v.length));if(c===n)break;n=c;
   for(let i of I)for(let j of I)if(i!==j){
      let Z=new Set(L[j].map(y=>y.rows[i]));L[i]=L[i].filter(y=>Z.has(y.rows[j]));
      if(!L[i].length)return 0;
   }
 }
 let order=I.slice().sort((i,j)=>L[i].length-L[j].length),sel=I.map(i=>null),count=0;
 function go(k){
   if(k===I.length){count++;if(cb)cb(sel);return;}
   let i=order[k];
   next:for(let row of L[i]){
      for(let l=0;l<k;l++){let j=order[l];if(row.rows[j]!==sel[j].rows[i])continue next;}
      sel[i]=row;go(k+1);if(count>=cap)return;
   }
 }
 go(0);
 return count;
}
const pc13=arr(8192,pop),L13=arr(8192),pp13=L13.filter(t=>pc13[t]===2),tt13=L13.filter(t=>pc13[t]===3);
const info=[3,4].map(k=>{
 let C=(1<<k)-1,W=8191^C,X=arr(C+1),Z=L13.filter(y=>!(y&C)),P=Z.filter(y=>pc13[y]===2);
 return {k,C,W,X,Z,P,V:Z.filter(y=>pc13[y]===1),S:pp13.filter(t=>t&C),T:tt13.filter(t=>t&C)};
});
function material(u,R,M,G){
 const {Q,R:Z,I,m,n}=u;
 let U=Q,B=Z;
 M.forEach(({s},j)=>{if(s&1)U|=16<<j;if(s&2)B|=16<<j;});
 if(pop(U)!==4||pop(B)!==4)throw Error('side');
 let L=new Map([[U,-m],[B,-n],[15,2]]);
 function add(t,v=1){if(L.has(t)&&L.get(t)!==v)throw Error('sign conflict');L.set(t,v);}
 M.forEach((y,j)=>{
   for(let t of tms){let i=pos(t),v=R[i].out[y.k[i]][t];if(v)add(t|(16<<j),v);}
 });
 for(let i of I){
   for(let j=i+1;j<4;j++){
     let v=G[i].rows[j];
     for(let h=0;v;h++,v=Math.floor(v/2))if(v%2)add((E9[h]<<4)|(1<<i)|(1<<j));
   }
   for(let t of G[i].q)add((1<<i)|(t<<4));
 }
 return {L,U,B};
}
function parity(g,U,B,D,s){
  let rem=38-s,n=0,counts=new Int8Array(8192),J=g.W;
  for(let t of tt13)if(!(t&g.C)){
     if(D[t]>2&&!sub(t,U)&&!sub(t,B))return false;
     if(!(D[t]&1))continue;
     if(++n>4*rem)return false;
     for(let k=t;k;k&=k-1){let v=k&-k;counts[v]++;counts[t^v]++}
  }
  let mass=0;
  for(let p of g.P){
    let dirty=sub(p,U)||sub(p,B),a=D[p]+(counts[p]>>1);
    if(a>5)return false;
    let w=a<=0?0:a<=1&&dirty?1:a<=4?4:5;
    let d=w-D[p];if(d>rem)return false;mass+=d;
  }
  if(mass>6*rem)return false;
  mass=0;
  for(let y of g.V){
     let v=Math.max(Math.ceil(counts[y]/3),8-D[y]);
     if((D[y]+v)&1)v++;
     if(v>rem)return false;mass+=v;
  }
  return mass<=4*rem;
}
function screen(u,R,M,G,stats,cb){
 stats[0]++;
 const g=info[u.I.length-3],{C,W,X,Z,P,V,S,T}=g;
 let {L,U,B}=material(u,R,M,G),s=0;
 for(let [q,w] of L)s+=w;
 if(s>38)return;stats[1]++;
 const D=new Int16Array(8192),A=new Int16Array(8192);
 for(let [q,w] of L){
    A[q]=w;
    for(let t=(q-1)&q;t;t=(t-1)&q)D[t]+=w;
 }
 if(!parity(g,U,B,D,s))return;stats[7]++;
 let active=0;
 for(let x of S){
   let v=D[x];if(v!==0&&v!==1&&v!==4&&v!==5)throw Error('signed incidence');
   active+=A[x]=+(v>=4);
 }
 for(let t of T){if(D[t]&1)throw Error('odd');A[t]=-D[t]/2;}
 for(let j=1;j<=C;j*=2)A[j]=-1;
 let r0=50-active,r1=r0+1;
 if(s===38)r0++;
 if(r0>P.length||r1<0)return;
 stats[2]++;
 let p=new Int8Array(8192),n=0,z=0;
 for(let e of P){
   let c=D[e],dirty=sub(e,U)||sub(e,B);
   if(c>5)return;
   if(c>1||c&&!dirty){n++;p[e]=2;}else p[e]=3;
 }
 if(n>r1)return;stats[3]++;
 // First transform through private variables; retain no purely exterior terms.
 for(let j=1;j<=C;j*=2)for(let b=0;b<8192;b+=2*j)for(let i=b;i<b+j;i++)A[i+j]+=A[i];
 for(let x of X)if(Math.abs(A[x]+1)>1)throw Error('core');
 for(let y of V)for(let x of X)if(Math.abs(A[x]+A[x|y])>1)return;
 stats[4]++;
 for(let e of P){
   let i=e&-e,j=e^i,y=p[e];
   for(let x of X){
     let v=A[x]+A[x|i]+A[x|j]+A[x|e];
     if(v<0||v>2)y&=2;if(v< -1||v>1)y&=1;
     if(!y)return;
   }
   if(y===2&&p[e]===3)n++;if(y===1)z++;p[e]=y;
 }
 if(n>r1||P.length-z<r0)return;
 stats[5]++;
 for(let j=C+1;j<8192;j*=2)for(let b=0;b<8192;b+=2*j)for(let i=b;i<b+j;i++)A[i+j]+=A[i];
 let lo=new Int8Array(8192),hi=new Int8Array(8192);
 for(let y of Z){
   let l=0,h=0;
   for(let x of X){let v=A[x|y];if(v<l)l=v;if(v>h)h=v;}
   if(h-l>2)return;
   lo[y]=-1-l;hi[y]=1-h;
 }
 stats[6]++;if(cb)cb({u,g,L,U,B,D,lo,hi,p,s,r0,r1});
}

function test7(a,b,m,n,cb=null,sym=true,limit=Infinity){
 let u=projCase(a,b,m,n),all={},hist={},passed=0,total=0,stages=[0,0,0,0],stats=arr(8,()=>0),odd=0,vmax=0,hits=0,lifts=0;
 let col=universe(u,sym),canon=0;
 let count=join(u,(R,F)=>{
   if(!col.canonical(R))return;canon++;
   let s=sumProfile(u,R);all[s]=(all[s]||0)+1;
   let g=0;if(a+b===3){
      for(let p=1;p<8;p++){
         let z=R[pos(p)].inner[p|8];
         if(pop(p)===1)g+=4*(z>>1)+(z&1);else if(pop(p)===2)g-=2*z;else g+=z;
      }
   }
   if(s+g>38)return;
   stages[0]++;
   col.match(R,F,s,(M)=>{
       hist[s]=(hist[s]||0)+1;total++;
       let v=balance(u,R,M,s);
       stages[1+v]++;
       if(!v){
         passed++;
         let c=joinV(u,R,M,G=>{
           let count=0;
           for(let j=0;j<3;j++)count+=pop(G[0].T[j]^G[1].T[j]^G[2].T[j]^G[3].T[j]);
           if(count>4*(38-s)){odd++;return;}
           screen(u,R,M,G,stats,cb)
         });
         if(c)hits++;
         vmax=Math.max(vmax,c);lifts+=c;
       }
   });
 },limit);
 let catalogs=[...cCache.values()].map(({m,r,log})=>({m,r,log}));
 return {a,b,m,n,catalogs,canon,report:col.report(),raw:u.raw,trim:u.trim,count,all,hist,passed,total,stages,stats,odd,vmax,hits,lifts};
}


// Feasibility screen for the ordinary residual quartets and the remaining p intervals.
function ending({u,g,L,U,B,D,lo,hi,p,s,r0,r1},stats){
 const {C,W,Z,P,V}=g, T=Z.filter(w=>pc13[w]===3), K=Z.filter(w=>pc13[w]===4);
 const S=(A,y)=>A.filter(c=>sub(c,y)), Sup=(A,y)=>A.filter(c=>sub(y,c));
 let n=0,lower=[],upper=[],rows=[],ix=new Int32Array(8192),bx=new Int32Array(8192);
 function add(l,h){let j=n++;lower.push(l);upper.push(h);return j;}
 for(let e of P){
    ix[e]=add(+(p[e]===2),+(p[e]!==1));bx[e]=add(0,1);
 }
 for(let t of T){
    let dirty=sub(t,U)||sub(t,B);
    ix[t]=add(dirty?Math.ceil(D[t]/2):0,dirty?Math.floor((D[t]+V.length-3)/2):1);
 }
 for(let q of K)ix[q]=add(0,1);
 function row(w,l,h=l){rows.push([w,l,h]);}
 function term(A,k=1){return A.map(t=>[ix[t],k]);}
 row(term(K),37-s,38-s);
 row(term(P),r0,r1);
 row(term(P).concat(term(K,-1)),r1-38+s);
 for(let y of V){
    let a=0;
    for(let i of u.I)a+=+(D[y|(1<<i)]>=4);
    row(term(Sup(K,y)).concat(term(Sup(P,y),-2)),2*a-4-D[y]);
 }
 for(let e of P){
    row([...term(Sup(K,e)),[ix[e],-4],[bx[e],-1]],-D[e]);
    let t=0;
    for(let i of u.I)t+=D[e|(1<<i)]/2;
    row([...term(Sup(T,e)),[ix[e],-4],[bx[e],-1]],-t);
    if(!sub(e,U)&&!sub(e,B))row([[bx[e],1],[ix[e],-1]],-1,0);
 }
 for(let t of T)row([...term(Sup(K,t)),[ix[t],-2]],-D[t]);
 for(let w of Z)if(pc13[w]>=2)row(term(S(P,w)).concat(term(S(T,w),-1),term(S(K,w))),lo[w]-1+pc13[w],hi[w]-1+pc13[w]);
 let iter=0;
 function bound(){
    for(let j=0;j<n;j++)if(lower[j]>upper[j])return false;
    let changed=true;
    while(changed){
       changed=false;iter++;
       for(let [w,l,h] of rows){
          let min=0,max=0;
          for(let [j,k] of w){min+=k*(k>0?lower[j]:upper[j]);max+=k*(k>0?upper[j]:lower[j]);}
          if(min>h||max<l)return false;
          for(let [j,k] of w){
             let a=lower[j],b=upper[j];
             if(k>0){a=Math.max(a,b+Math.ceil((l-max)/k));b=Math.min(b,lower[j]+Math.floor((h-min)/k));}
             else {a=Math.max(a,b+Math.ceil((h-min)/k));b=Math.min(b,lower[j]+Math.floor((l-max)/k));}
             if(a>b)return false;
             if(a>lower[j]||b<upper[j]){changed=true;lower[j]=a;upper[j]=b;}
          }
       }
    }
    return true;
 }
 let ok=bound();stats.runs++;
 if(ok){
    stats.propagated++;
    stats.widths.push([s,r0,r1,...[P,T,K].map(R=>R.filter(t=>lower[ix[t]]<upper[ix[t]]).length)]);
    const order=[...P.map(e=>ix[e]),...K.map(e=>ix[e]),...P.map(e=>bx[e]),...T.map(e=>ix[e])];
    function visit(depth){
       if(++stats.nodes>1000000)throw Error('node guard');
       stats.deepest=Math.max(depth,stats.deepest);
       let j=order.find(j=>lower[j]<upper[j]);
       if(j===undefined){stats.survive++;return;}
       let a=lower,b=upper;
       for(let v=a[j];v<=b[j];v++){
          lower=a.slice();upper=b.slice();lower[j]=upper[j]=v;
          if(bound())visit(depth+1);
       }
       lower=a;upper=b;
    }
    visit(0);
 }
 stats.rounds+=iter;
}

// Four private D labels. Precompute possible single columns once.
function universe(u,useSym=true){
 const {I,M,a,b,m,n}=u,full=I.map(i=>arr(16).filter(t=>bit(t,i)&&(t&((1<<i)-1))&&t!==15));
 if(a+b!==4)throw Error('anchors');
 const G=perms(I).filter(p=>I.every(i=>(i<a)===(p[i]<a)));
 const moved=G.map(p=>{let inv=[];p.forEach((j,i)=>inv[j]=i);return {p,inv,x:arr(16,t=>permMask(t,inv))}});
 function key(r,A){
   let cv=w=>String.fromCharCode(...A.x.map(t=>w[t]+3));
   return cv(r.inner)+r.out.map(cv).sort().join('');
 }
 let next=0,sets=I.map(i=>{
    let map=new Map(),recs=[];
    for(let r of M[i]){
       r.keys=moved.map(A=>key(r,A));r.us=[];
       for(let y=0;y<9;y++){
          let c=r.codes[y];
          if(!map.has(c)){map.set(c,next);recs.push({id:next++,x:r.out[y]});}
          r.us.push(map.get(c));
       }
       r.dist=[...new Set(r.us)];
    }
    return recs;
 });
 function canonical(R){
   if(!useSym)return true;
   for(let k=1;k<moved.length;k++){
     let A=moved[k];
     for(let i=0;i<4;i++){
        let c=R[i].keys[0],d=R[A.inv[i]].keys[k];
        if(d<c)return false;if(d>c)break;
     }
   }
   return true;
 }
 let choices=[],cur=[],ids=[];
 function prepare(j){
    if(j===I.length){
       let s=cur[0][0]+2*cur[a][0],w=new Int8Array(16);w[0]=-1;
       let A=0,B=0,g=0;
       for(let t=1;t<15;t++){
          let q=cur[pos(t)][t],size=pop(t);
          if(size===1){A+=q>>1;B+=q&1;g+=4*(q>>1)+(q&1);w[t]=q>>1;}
          else if(size===2){g-=2*q;w[t]=-q;}
          else {g+=q;w[t]=q;}
       }
       let L=Math.max(A,Math.ceil((12+B)/2),Math.ceil((g+4)/2)),H=Math.min(A+8,Math.floor((20+B)/2));
       if(L>H)return;
       let low=2*L-4-g,high=2*H-4-g;
       for(let b=1;b<16;b*=2)for(let k=0;k<16;k+=2*b)for(let i=k;i<k+b;i++)w[i+b]+=w[i];
       choices.push({s,w,low,high,k:ids.slice(),id:choices.length});
       return;
    }
    outer:for(let {id,x} of sets[j]){
       if(j!==0&&j!==a&&x[0]!==cur[j<a?0:a][0])continue;
       for(let t of full[j])if(x[t]!==cur[pos(t)][t])continue outer;
       cur[j]=x;ids[j]=id;prepare(j+1);
    }
 }
 prepare(0);
 let profiles=new Map();
 function allowed(F){
    let key=String.fromCharCode(...F.map(z=>z+2));if(profiles.has(key))return profiles.get(key);
    let L=arr(next+1,()=>[]);
    for(let q of choices){
       if(F.some((f,j)=>Math.abs(f+q.w[j])>1))continue;
       if(q.s===3)L[next].push(q);
       else for(let i of q.k)L[i].push(q);
    }
    for(let d of L)d.sort((x,y)=>x.low-y.low);
    profiles.set(key,L);return L;
 }
 let demand=new Int8Array(next),slot=new Int8Array(next),ban=new Int8Array(choices.length);
 let hits=0,visits=0,profilesUsed=0;
 function match(R,F,S,cb){
    let r=38-S,L=allowed(F),distinct=[],chosen=[];
    demand.fill(0);
    for(let row of R){
       for(let v of row.us)demand[v]++;
       for(let v of row.dist){
          slot[v]=row.us.indexOf(v);distinct.push(v);
       }
    }
    function feasible(q){
       let k=q.k;
       return demand[k[0]]&&demand[k[1]]&&demand[k[2]]&&demand[k[3]];
    }
    function go(t,low,high){
       visits++;
       if(low>4*r)return;
       if(t===9){
          if(high<4*(r-1))return;
          let M=chosen.map(q=>({s:q.s,k:q.k.map(j=>slot[j]),active:1}));
          hits++;cb(M);return;
       }
       let best=null,w=Infinity;
       for(let i of distinct)if(demand[i]){
          let temp=[];
          for(let q of L[i]){
             if(q.low>r)break;
             if(!ban[q.id]&&feasible(q)){temp.push(q);if(temp.length>=w)break;}
          }
          if(!temp.length)return;
          if(temp.length<w){best=temp;w=temp.length;}
       }
       for(let q of best){
          for(let j of q.k)demand[j]--;
          chosen.push(q);go(t+1,low+q.low,high+Math.min(r,q.high));chosen.pop();
          for(let j of q.k)demand[j]++;ban[q.id]=1;
       }
       for(let q of best)ban[q.id]=0;
    }
    for(let q of L[next]){
       if(q.low>r)break;
       if(!feasible(q))continue;
       for(let j of q.k)demand[j]--;
       chosen.push(q);go(1,q.low,Math.min(r,q.high));chosen.pop();
       for(let j of q.k)demand[j]++;
    }
 }
 return {match,canonical,report:()=>[sets.map(z=>z.length),choices.length,profiles.size,hits,visits]};
}


function verify22(){
 cCache.clear();rCache.clear();
 let tail={runs:0,rounds:0,propagated:0,nodes:0,deepest:0,survive:0,widths:[]};
 let z=test7(2,2,1,2,x=>ending(x,tail),true);
 return {actualOverlap:2,derivativeOverlap:1,D_common_unit_double:[0,2,2],...z,tail};
}
if(typeof process!=='undefined')console.log(JSON.stringify(verify22()));