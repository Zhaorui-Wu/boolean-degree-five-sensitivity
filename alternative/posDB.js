'use strict';
const pop=x=>{let n=0;while(x){x&=x-1;++n}return n};
const bit=(x,j)=>(x>>j)&1, pos=x=>31-Math.clz32(x&-x), arr=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
const sum=a=>a.reduce((s,v)=>s+v,0), range=(a,b)=>arr(b-a,i=>a+i);

function markedCases(s,marks,opts={}){
 let M=marks.map(([t,q])=>[t,Math.floor(q/2)]),odd=marks.filter(([t,q])=>q&1).map(([t,q])=>t),allow=arr(s,i=>M.reduce((a,[t,x])=>a-2*bit(t,i)*x,0));
 let R=M.reduce((v,[t,u])=>v-u,0),fixed=new Uint8Array(1<<s);
 for(let [t,q] of marks)fixed[t]=1;
 let log=[0,0,0,0],samples=[],deg=[];
 function cases(i,H){
    if(i===s){
       if(opts.approve&&!opts.approve(deg,H))return;
       for(let n=0;n<=12-s;n++){
         let prev=log.slice();sweep(H,n);
         if(log[2]!==prev[2])samples.push([H,n,deg.slice(),log[2]-prev[2],log[3]-prev[3]])
       }
       return
    }
    for(let x of (opts.special===i?[2,6]:[0,1,4,5])){
       let d=x+allow[i];if(d<0||d>0&&d<3)continue;
       if(!d&&odd.some(t=>bit(t,i)))continue;
       if(opts.twin&&opts.twin[i]!=null&&d<deg[opts.twin[i]])continue;
       deg[i]=d;cases(i+1,H|(+(x>=4)<<i))
    }
 }
 function sweep(H,n){
 let V=s+n,L=pop(H)+n,F=2*L-4+2*R;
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
    for(let p of E)a[p]=-(d[p]>>1)+sum(M.map(([t,u])=>(p&~t)?0:-u));
    for(let t of faces)a[t]=1;
    for(let [t,u] of M)a[t]+=2*u;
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
          log[3]++;if(opts.keep)opts.keep({deg:deg.slice(),H,n,L,F,faces:faces.slice()})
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
       if(used[t]||fixed[t]||t&closed)return;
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
 for(let t of odd) add(t,1);
 walk(s)
}

 cases(0,0);return {log,samples}
}

const permMask=(m,p)=>{let w=0;while(m){w|=1<<p[pos(m)];m&=m-1}return w};
const sub=(m,x)=>!(m&~x),bits=m=>{let out=[];for(;m;m&=m-1)out.push(pos(m));return out};
const popsum=(A,k)=>A.reduce((s,v)=>s+bit(v,k),0);
function model(U=29,V=30,D=15,m=1,n=1){
 const marked=[[U,-m],[D,2]],k=bits(U|V|D).length,N=1<<k,P=arr(N).filter(g=>pop(g)===2),T=arr(N).filter(g=>pop(g)===3),Q=arr(N).filter(g=>pop(g)===4);
 const F=P.concat(T,Q),G=arr(k,i=>1<<i).concat(P,T);
 const intern=arr(k,i=>F.filter(t=>bit(t,i))),ext=arr(k,i=>G.filter(t=>bit(t,i)));
 let role=arr(k,i=>{
   const rest=arr(k).filter(j=>j!==i),S=marked.filter(([t,a])=>bit(t,i)).map(([t,a])=>[rest.reduce((m,j,p)=>m+(bit(t,j)<<p),0),a]);
   return {i,rest,S,pmap:arr(1<<(k-1),t=>permMask(t,rest)|(1<<i))}
 });
 return {U,V,D,m,n,k,N,P,T,Q,F,G,intern,ext,marked,role}
}
function projection(X,i,record,map){
 const {k,N,intern,ext}=X,{pmap,S}=X.role[i],s=k-1;
 const {deg,H,n,F,faces}=record;
 const H0=map?permMask(H|(((1<<n)-1)<<s),map):(H|(((1<<n)-1)<<s));
 const inner=arr(N,()=>0),out=arr(13-k,()=>arr(N,()=>0));
 const A=new Int8Array(4096);
 for(let v of faces)A[map?permMask(v,map):v]=1;
 for(let [t,a] of S)A[t]=a;
 for(let t=0;t<4096;t++)if(pop(t)===3&&A[t]){
    for(let j=t;j;j&=j-1)A[t^(j&-j)]+=A[t]
 }
 for(let t=0;t<4096;t++)if(pop(t)===2&&A[t]){
    for(let j=t;j;j&=j-1)A[j&-j]+=A[t]>>1;
    if(A[t]&1)throw Error('parity');
    A[t]>>=1
 }
 for(let j=0;j<12;j++){
    let v=A[1<<j]-2*bit(H0,j)-(i<2&&j===0?2:0);
    if(v<0||v>3)throw Error('a-b');A[1<<j]=v
 }
 for(let t=1;t<1<<s;t++)if(pop(t)<=3)inner[pmap[t]]=A[t];
 for(let t=0;t<1<<s;t++)if(pop(t)<=2)for(let j=0;j<13-k;j++)out[j][pmap[t]]=A[t|(1<<(s+j))];
 let labels=ext[i].slice();
 let V=out.map(c=>labels.reduce((v,l)=>v*4+c[l],0)).sort((a,b)=>a-b);
 let key=intern[i].map(t=>inner[t]).join(',')+';'+V.join(',');
 let ar=arr(k,j=>{
    if(i===j)return '';
    let S=intern[i].filter(t=>bit(t,j)),T=ext[i].filter(t=>bit(t,j));
    let H=out.map(c=>T.reduce((v,t)=>v*2+c[t],0)).sort((a,b)=>a-b);
    return S.map(t=>inner[t]).join(',')+';'+H.join(',')
 });
 return {i,inner,out,ar,key,record,A}
}
function fromMark(X,i,opts={}){
 const s=X.k-1,marks=X.role[i].S;
 let M=new Map(),pts=0;
 let L=markedCases(s,marks,{special:i<2?0:-1,...opts,keep:rec=>{
   let v=projection(X,i,rec);
   if(M.has(v.key)){let w=M.get(v.key);w.mult++;w.bag.push(v)}
   else{v.mult=1;v.bag=[v];M.set(v.key,v)}
 }});
 return {log:L.log,A:[...M.values()]}
}
function pairsJoin(X,order,all,opts={}){
 let pass=arr(order.length+1,()=>0),R=arr(X.k,()=>null),stop=false,avail=all.map(v=>v?.A);
 function go(i,can){
    pass[i]++;
    if(i===order.length){
       if(opts.hit&&opts.hit(R))stop=true;return
    }
    let x=order[i];
    next:for(let r of can[x]){
       let t=can.slice();
       for(let j=i+1;j<order.length;j++){
          let y=order[j];t[y]=can[y].filter(v=>v.ar[x]===r.ar[y]);
          if(!t[y].length)continue next
       }
       R[x]=r;go(i+1,t);R[x]=null;
       if(stop)return
    }
 }
 go(0,avail);return pass
}

function coreVals(X,R){
 let {k,N,F}=X;
 const a=new Int8Array(N),x=new Int8Array(N);a[0]=1;
 for(let i=0;i<k;i++)a[1<<i]=-1;
 for(let t of F){
   let i=bits(t).find(j=>R[j]);
   if(i===undefined)throw Error('uncovered');
   x[t]=R[i].inner[t];a[t]=pop(t)===2?x[t]>>1:pop(t)===3?-x[t]:x[t]
 }
 for(let h=1;h<N;h*=2)for(let j=0;j<N;j+=h*2)for(let v=j;v<j+h;v++)a[v+h]+=a[v];
 if(a.some(v=>Math.abs(v)>1))return;
 return {a,x}
}

function brighten(X,R){
 for(let i=0;i<4;i++){
   let w=R[i];if(w.poly)continue;
   let ex=13-X.k,s=X.k-1;
   let p=new Int8Array(4096),twin=new Int16Array(ex);p[0]=-1;
   for(let k=1;k<4096;k++){
      let d=pop(k);if(d<4)p[k]=d===1?w.A[k]>>1:d===2?-w.A[k]:w.A[k]
   }
   for(let a=1;a<4096;a*=2)for(let j=0;j<4096;j+=2*a)for(let k=j;k<j+a;k++)p[k+a]+=p[k];
   for(let x=0;x<ex;x++)for(let y=0;y<x;y++){
     let a=1<<(s+x),b=1<<(s+y),ok=true;
     for(let u=0;u<4096;u++)if(!(u&(a|b))&&p[u|a]!==p[u|b]){ok=false;break}
     if(ok)twin[x]|=1<<y
   }
   w.poly=p;w.twin=twin
 }
}
function exactFour(X,R,opts,stats){
 let h=65-anchorSum(R);if(h<0)return false;stats[1]++;
 let {k,N}=X,E=13-k,s=k-1,N0=1<<(k-4);
 let M=arr(4,i=>new Int16Array(512)),used=new Int16Array(4),perm=arr(4,i=>new Int8Array(E)),one=new Int8Array(16),ok=false;
 for(let i=0;i<4;i++)for(let u=0;u<N0;u++)M[i][u]=8*u;
 for(let mask=1;mask<16;mask++)one[mask]=(mask^(mask&-mask))>>1;
 let head=new Int8Array(16),v=new Int8Array(16);
 for(let mask=1;mask<16;mask++)head[mask]=pos(mask);
 let L=new Int8Array(512),H=new Int8Array(512);
 function spread(a,b,open){
   for(let u=a;u<b;u++){
      let lo=0,hi=0;
      for(let t=1;t<16;t++){
        let i=head[t],val=v[t^(1<<i)]+R[i].poly[M[i][u]|one[t]];v[t]=val;
        if(val<lo)lo=val;if(val>hi)hi=val;
        if(hi-lo>2)return -1
      }
      let low=-1-lo,top=1-hi,j=pop(u);
      if(!j){if(top<1)return -1;low=top=1}
      else if(j===1){if(low>0||top<0)return -1;low=top=0}
      else if(j===2){if(low>0)return -1;top=Math.min(0,top)}

      if(j===2){
         let fix=0;
         for(let i=0;i<4;i++){
            let a=R[i].A,t=M[i][u];fix+=2*a[t];
            for(let p=i+1;p<4;p++)fix-=a[t|(1<<(p-1))]
         }
         let ext=!!(u&~(N0-1)),a0=top>=-1&&low<=-1&&fix<=(ext?0:1)&&fix+h>=0,a1=top>=0&&low<=0&&fix<=5&&fix+h>=4;
         if(!a0&&!a1)return -1;
         if(!a0)low=0;if(!a1)top=-1
      }
      if(j===3){
         let w=0;
         for(let i=0;i<4;i++)w+=R[i].A[M[i][u]];
         if(w>2||w<0)return -1;open+=w&1;
         if(open>4*h)return -1
      }
      L[u]=low;H[u]=top
   }
   return open
 }

 brighten(X,R);
 for(let i=1;i<4;i++)starOrbits(X,R[i]);
 let initial=spread(0,N0,0);if(initial<0)return false;stats[5]++;
 let valid=arr(4,i=>arr(4,j=>i>j?arr(E,x=>arr(E,y=>grp(X,R,i,j)[x]===grp(X,R,j,i)[y])):null));
 let rows=arr(E,()=>[]),cand=new Int8Array(4),cm=new Int16Array(4);
 function select(i){
    if(i===4){
       let low=collar(R,cm,h);if(low>h)return;
       for(let j=0;j<4;j++)for(let u=0;u<N0;u++)M[j][N0+u]=M[j][u]|cm[j];
       if(spread(N0,2*N0,initial)<0)return;
       rows[cand[0]].push([cand.slice(),low]);return
    }
    test:for(let x=0;x<E;x++){
       for(let j=0;j<i;j++)if(!valid[i][j][x][cand[j]])continue test;
       cand[i]=x;cm[i]=1<<(s+x);select(i+1)
    }
 }
 select(0);
 if(rows.some(r=>!r.length))return false;
 stats[6]++;
 let order=arr(E).sort((x,y)=>rows[x].length-rows[y].length||x-y);
 let sorted=order.map(x=>rows[x]),min=new Int8Array(E+1);
 for(let i=E-1;i>=0;i--)min[i]=min[i+1]+Math.min(...sorted[i].map(r=>r[1]));
 function go(row,open,total){
    if(row===E){
       stats[3]++;
       if(opts.hit&&!opts.hit(R,perm,L,H,M))return;
       ok=true;stats[4]++;return
    }
    stats[7]++;
    let n=N0<<row;
    test:for(let [c,low] of sorted[row]){
       if(low+total+min[row+1]>4*h)continue;
       for(let i=1;i<4;i++){
          let x=c[i];
          if(bit(used[i],x)||bit(R[i].orbits[used[i]],x))continue test;
       }
       for(let t=0;t<row;t++){
          for(let i=1;i<4;i++)for(let j=0;j<i;j++){
             let a=(1<<j)|(1<<(s+c[i]))|(1<<(s+perm[i][t]));
             let b=(1<<(i-1))|(1<<(s+c[j]))|(1<<(s+perm[j][t]));
             if(R[i].A[a]!==R[j].A[b])continue test
          }
       }
       stats[2]++;
       for(let i=0;i<4;i++){
          let a=1<<(s+c[i]);perm[i][row]=c[i];
          for(let u=0;u<n;u++)M[i][u+n]=M[i][u]|a
       }
       let next=spread(n,2*n,open);
       if(next<0)continue;
       for(let i=1;i<4;i++)used[i]|=1<<c[i];
       go(row+1,next,total+low);
       for(let i=1;i<4;i++)used[i]^=1<<c[i];
       if(ok&&!opts.all)return
    }
 }
 go(0,initial,0);return ok
}
function runK(X,all,opts={}){
 let stats=[0,0,0,0,0,0,0,0,0,0],rem=[];
 all=all||[0,1,2,3].map(i=>fromMark(X,i));
 const order=arr(4).sort((i,j)=>all[i].A.length-all[j].A.length);
 let cnt=pairsJoin(X,order,all,{hit:R=>{
    if(X.k===5&&!coreVals(X,R))return false;stats[0]++;
    let sizes=ptrim(X,R);
    stats[8]+=R.slice(0,4).reduce((v,r)=>v*r.bag.length,1);
    stats[9]+=sizes.reduce((v,n)=>v*n,1);
    let S=[];
    function assign(i){
       if(i===4){
          let ok=exactFour(X,S,opts,stats);
          if(ok)rem.push(R.slice(0,4).map((r,j)=>all[j].A.indexOf(r)));
          return ok
       }
       for(let a of R[i].trim){S[i]=a;if(assign(i+1)&&!opts.all)return true}
       return false
    }
    return assign(0)&&opts.first
 }});
 return {cnt,stats,rem,n:all.map(a=>[a.A.length,...a.log])}
}

function residual9(stats,opts={}){
 const all=arr(512),P=all.filter(u=>pop(u)===2),T=all.filter(u=>pop(u)===3),Q=all.filter(u=>pop(u)===4);
 const qp=arr(512,u=>P.filter(e=>sub(e,u))),qt=arr(512,u=>T.filter(t=>sub(t,u))),on=arr(512,u=>Q.filter(x=>sub(u,x)));
 const pc=arr(512,pop),E=arr(9,i=>P.filter(e=>bit(e,i))),F=arr(9,i=>Q.filter(q=>bit(q,i)));
 const fixedA=new Int8Array(9),fixedQ=new Int8Array(9),z=new Int8Array(512),pair=new Int8Array(512),w=new Int8Array(512),a=new Int8Array(512),cand=new Uint8Array(512),used=new Uint8Array(512);
 return function hit(R,perm,L,H,M){
    stats[0]++;let q0=0,p0=0;
    fixedA.fill(0);fixedQ.fill(0);pair.fill(0);w.fill(0);z.fill(0);used.fill(0);cand.fill(0);a.fill(0);
    z[0]=1;for(let i=0;i<9;i++)z[1<<i]=-1;
    for(let i=0;i<4;i++){
       let A=R[i].A,ext=M[i];
       for(let j=i+1;j<4;j++)p0+=A[1<<(j-1)]>>1;
       for(let j=0;j<9;j++){let x=A[ext[1<<j]]>>1;p0+=x;fixedA[j]+=x}
       for(let t of T)w[t]+=A[ext[t]];
       for(let b=0;b<8;b++)if(!(b&((1<<i)-1)))for(let u of all)if(pc[u]+pc[b]===3){
          let x=A[ext[u]|b];if(!x)continue;q0+=x;
          for(let v=u;v;v&=v-1)fixedQ[pos(v)]+=x;
          for(let e of qp[u])pair[e]+=x;
       }
    }
    let open=0;
    for(let t of T){if(w[t]>2||w[t]<0)return false;open+=w[t]===1}
    let max=65-q0,min=0;
    if(max<0||open>4*max)return false;
    for(let e of P){if(pair[e]>5||pair[e]>1&&H[e]<0)return false}
    for(let u of Q)cand[u]=+qt[u].every(t=>w[t]<2);
    stats[1]++;
    let ok=false;
    function check(h){
       stats[3]++;
       let p=p0;
       for(let e of P){
          let x=pair[e];if(x<0||x>5||(x&2))return;
          let y=x>>2;
          if(y-1<L[e]||y-1>H[e])return;
          a[e]=y;z[e]=y;p+=y
       }
       if(p!==q0+h+13)return;
       for(let j=0;j<9;j++){
          let l=fixedA[j],q=fixedQ[j];
          for(let e of E[j])l+=a[e];
          for(let e of F[j])q+=used[e];
          if(l<6||q!==2*l-4)return
       }
       stats[4]++;
       let v=z.slice();
       for(let t of T)v[t]=-(w[t]>>1);
       for(let x of Q)v[x]=used[x];
       for(let h=1;h<512;h*=2)for(let j=0;j<512;j+=2*h)for(let u=j;u<j+h;u++)v[u+h]+=v[u];
       for(let u=0;u<512;u++)if(v[u]<L[u]||v[u]>H[u])return;
       stats[5]++;ok=true;
       if(opts.keep)opts.keep(R,perm,M,Q.filter(u=>used[u]),v)
    }
    function walk(h,o,cut){
       stats[2]++;
       if(o>4*(max-h))return;
       if(!o){
          if(h>=min)check(h);
          if(max-h<5)return
       }
       let best=null,lim=10;
       if(o)for(let t of T)if(w[t]===1){
          let d=[];
          for(let u of on[t])if(u>=cut&&cand[u]&&!used[u]&&qt[u].every(y=>w[y]<2)&&qp[u].every(e=>pair[e]<5))d.push(u);
          if(d.length<lim){best=d;lim=d.length;if(!lim)return}
       }
       for(let u of best||Q)if(u>=cut&&cand[u]&&!used[u]&&qt[u].every(y=>w[y]<2)&&qp[u].every(e=>pair[e]<5)){
          let c=o;
          for(let y of qt[u])c+=1-2*w[y]++;
          for(let e of qp[u])pair[e]++;
          used[u]=1;
          walk(h+1,c,o?cut:u+1);
          used[u]=0;
          for(let e of qp[u])pair[e]--;
          for(let y of qt[u])w[y]--;
          if(ok&&!opts.all)return
       }
    }
    walk(0,open,0);return ok
 }
}

function audit(U,V,m,n){
 let S=arr(6,()=>0);let R=runK(model(U,V,15,m,n),null,{all:true,hit:residual9(S)});
 if(S[0]!==R.stats[3]||R.stats[4]!==0||S[5]!==0||R.rem.length)throw Error("survivor or inconsistent tally");
 return {U,V,m,n,star:R.n,join:R.cnt,spread:R.stats,completion:S}
}

function anchorSum(R){
  let q=0;
  for(let i=0;i<4;i++){
      let W=R[i];
      if(W.totalq===undefined){
          let n=0;for(let t=1;t<4096;t++)if(pop(t)===3&&!(t&((1<<i)-1)))n+=W.A[t];
          W.totalq=n
      }
      q+=W.totalq
  }
  return q
}
function collar(R,u,h){
  let r=0,b=0,q=0;
  for(let i=0;i<4;i++){
    let a=R[i].A,t=u[i],w=a[t];r+=w>>1;b+=w&1;
    q+=2*(w&2)+(w&1); 
    for(let j=i+1;j<4;j++){
      q-=2*a[t|(1<<(j-1))];
      for(let l=j+1;l<4;l++)q+=a[t|(1<<(j-1))|(1<<(l-1))]
    }
  }
  let low=0;
  while(low<=h){
     let g=q+low,L=2+(g>>1)-r;
     if(!(g&1)&&g>=8&&g<=20&&L>=0&&L<=8&&g>=8+b&&g<=8+b+L)return low;
     low++
  }
  return h+1
}
function grp(X,R,i,j){
 let w=R[i],s=X.k-1,E=13-X.k;
 if(!w.grp)w.grp=[];
 if(w.grp[j])return w.grp[j];
 let mask=1<<(j>i?j-1:j),keys=X.ext[i].filter(t=>bit(t,j)),code=w.out.map(C=>keys.reduce((a,t)=>2*a+C[t],0));
 let c=arr(E,x=>{
    let v=mask|(1<<(s+x)),vals=[];
    for(let y=0;y<E;y++)if(y!==x&&w.A[v|(1<<(s+y))])vals.push(code[y]);
    return code[x]+':'+vals.sort((a,b)=>a-b).join(',')
 });
 w.grp[j]=c;return c
}

function canon45(X,i,r){
 if(r.canon!==undefined)return r.canon;
 let s=X.k-1,E=13-X.k,C=r.out.map(c=>X.ext[i].reduce((v,k)=>v*4+c[k],0));
 let sorted=C.slice().sort((a,b)=>a-b),map=arr(12),best=null;
 let faces=r.record.faces.filter(t=>pop(t>>s)>=2);
 function go(j,used){
    if(j===E){
       let key=String.fromCharCode(...faces.map(t=>permMask(t,map)).sort((a,b)=>a-b));
       if(best===null||key<best)best=key;return
    }
    for(let p=0;p<E;p++)if(!bit(used,p)&&sorted[p]===C[j]){
       map[s+j]=s+p;go(j+1,used|(1<<p))
    }
 }
 go(0,0);
 if(best===null)throw Error('canon');
 return r.canon=best
}
function ptrim(X,R){
 let out=[];
 for(let i=0;i<4;i++){
    let r=R[i];
    if(!r.trim){
       let m=new Map();
       for(let t of r.bag)m.set(canon45(X,i,t),t);
       r.trim=[...m.values()]
    }
    out.push(r.trim.length)
 }
 return out
}


function starOrbits(X,w){
 if(w.orbits)return w.orbits;
 let E=13-X.k,s=X.k-1,N=1<<E;
 let code=w.out.map(c=>X.ext[w.i].reduce((a,t)=>4*a+c[t],0));
 let map=arr(12),faces=w.record.faces.filter(t=>pop(t>>s)>=2);
 let skip=new Int16Array(N),tested=0;
 function go(j,used,fix,less){
    if(j===E){
       if(!less)return;
       for(let v of faces)if(w.A[permMask(v,map)]!==1)return;
       for(let m=fix;;m=(m-1)&fix){
          skip[m]|=less;if(!m)break
       }
       tested++;return
    }
    for(let x=0;x<E;x++)if(!bit(used,x)&&code[x]===code[j]){
       map[s+j]=s+x;
       go(j+1,used|(1<<x),fix|(+(x===j)<<j),less|(+(x<j)<<j))
    }
 }
 go(0,0,0,0);w.orbits=skip;w.auto=tested+1;return skip
}

const tests=[[30,0,1,0],[30,0,2,0],[60,0,1,0],[60,0,2,0]];
console.log(JSON.stringify(tests.map(t=>audit(...t))));
