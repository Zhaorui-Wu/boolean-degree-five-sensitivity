// P110130: two disjoint derivative negatives -1,-2, sole doubled positive D covering one and three labels.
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
     let s=cur[0][0]+2*cur[a][0];if(s===3)return;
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
function verify(){
 let u=projCase(1,3,1,2),all={},hist={},passed=0,total=0;
 let count=join(u,(R,F)=>{
   let s=sumProfile(u,R);all[s]=(all[s]||0)+1;
   columns(u,R,F,(M,h)=>{if(h)throw Error('bad intersection');hist[s]=(hist[s]||0)+1;total++;if(s<=38)passed++;});
 });
 if(passed)throw Error('surviving budget');
 let catalogs=[...cCache.values()].map(({m,r,log})=>({m,r,log}));
 return {catalogs,raw:u.raw,trim:u.trim,count,all,hist,passed,total};
}
console.log(JSON.stringify(verify()));
