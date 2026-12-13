"use strict";
const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i)),M=seq(64),pc=M.map(x=>x.toString(2).split('1').length-1),by=seq(7,i=>M.filter(x=>pc[x]===i)),inset=(x,y)=>!(x&~y),bits=by[1],Pairs=by[2],Tri=by[3],Four=by[4],nu=[15,51,60],heavy=[3,12,48],inside=M.map(x=>M.filter(y=>inset(y,x))),sub2=M.map(x=>Pairs.filter(y=>inset(y,x))),sub3=M.map(x=>Tri.filter(y=>inset(y,x))),sub4=M.map(x=>Four.filter(y=>inset(y,x))),pQ=Four.filter(q=>!nu.includes(q)),neg=M.map(x=>nu.filter(y=>inset(x,y)).length),trips=M.map(x=>Tri.filter(y=>inset(x,y))),perm=a=>!a.length?[[]]:a.flatMap(i=>perm(a.filter(z=>z!==i)).map(p=>[i,...p]));
let group=[];
for(let v of perm([0,1,2]))for(let k=0;k<8;k++){
 let map=M.map(x=>bits.reduce((s,j,i)=>s|(!(x&j)?0:1<<(v[i>>1]*2+((i&1)^(k>>(i>>1)&1)))),0));
 if(map[15]===15)group.push(map);
}
function coreQs(){
 let A=[];
 for(let u=0;u<4096;u++){
   let F=pQ.filter((q,j)=>u>>j&1),G=[];
   let good=true;for(let g of group){
      let z=F.reduce((s,q)=>s|1<<pQ.indexOf(g[q]),0);
      if(z<u){good=false;break;}if(z===u)G.push(g);
   }
   if(!good)continue;
   let q=M.map(x=>F.filter(y=>inset(x,y)).length-neg[x]- +inset(x,15));
   A.push({u,F,G,q});
 }
 return A;
}
function prepA(){
 let A=[];
 for(let w=0;w<32768;w++){
   let E=Pairs.filter((q,i)=>w>>i&1),n=E.length,s=M.map(x=>E.filter(y=>inset(y,x)).length);
   if(Tri.some(y=>s[y]<1&&!inset(y,15)))continue;
   A.push({w,n,s,E});
 }
 return A;
}
function core(C,A,cb,limit=Infinity){
 let {u,F,G,q}=C,R=F.length,z=new Int8Array(64),N=new Uint8Array(64),B=new Int8Array(64),s0=0,stat=[0,0,0,0,0,0],cut=false;
 let mnT=M.map(x=>Math.ceil(q[x]/2)),tmp=new Int8Array(64),uT=new Int8Array(64);
 let upper=Pairs.map(e=>Math.min(4,5+q[e]>>1));
 let U=Tri.slice().sort((x,y)=>mnT[y]-mnT[x]||neg[y]-neg[x]);
 let ub=M.map(x=>U.filter(y=>inset(y,x)));
 let CF=U.map(t=>[...Four.filter(x=>inset(t,x)),...by[5].filter(x=>inset(t,x)),63]);
 let X=[...Four,...by[5],63],C0=M.map(x=>sub4[x].reduce((s,f)=>s+q[f],0));
 let eF=U.map(t=>Pairs.filter(y=>inset(y,t)));
 let W=M.map(x=>{let s=0;for(let f of ub[x])s+=mnT[f];return s;});
 outer:for(let a of A){
   let {w,n,s,E}=a;
   if(n+R-8<W[63])continue;
   for(let e of Pairs){
      tmp[e]=trips[e].reduce((a,t)=>a+mnT[t],0);
      if(2*tmp[e]>4*s[e]+1+q[e]||tmp[e]>4*s[e]+1)continue outer;
   }
   for(let t of U){
      uT[t]=Math.min(s[t]-1,2-neg[t]);if(uT[t]<mnT[t])continue outer;
   }
   stat[0]++;
   let m=new Int8Array(64),mx=new Int8Array(64),lo=new Int8Array(64),hi=new Int8Array(64);
   for(let x of X){
      m[x]=W[x];mx[x]=ub[x].reduce((p,t)=>p+uT[t],0);
      lo[x]=s[x]+C0[x]-pc[x];hi[x]=lo[x]+2;
      if(m[x]>hi[x]||mx[x]<lo[x])continue outer;
   }
   stat[1]++;
   let H=[];for(let g of G){
     let l=0;for(let e of E)l|=1<<Pairs.indexOf(g[e]);
     if(l<w)continue outer;if(l===w)H.push(g);
   }stat[2]++;
   function rec(k){
     stat[3]++;
     if(k===20){
       stat[4]++;
       check();return;
     }
     let t=U[k],m0=mnT[t],m1=uT[t];
     for(let v=m0;v<=m1;v++){if(v<s[t]-3)continue;
        let p=v-m0,d=m1-v,r=true;z[t]=v;N[t]=2*v-q[t];
        for(let e of eF[k]){
          let y=tmp[e]+=p;if(2*y>4*s[e]+1+q[e]||y>4*s[e]+1)r=false;
        }
        for(let x of CF[k]){
           m[x]+=p;mx[x]-=d;
           if(m[x]>hi[x]||mx[x]<lo[x])r=false;
        }
        if(r)rec(k+1);
        for(let e of eF[k])tmp[e]-=p;
        for(let x of CF[k]){m[x]-=p;mx[x]+=d;}
        if(cut)return;
     }
   }
   function check(){
     for(let g of H){
       for(let t of Tri)if(z[t]!==z[g[t]]){if(z[t]>z[g[t]])return;break;}
     }
     for(let e of Pairs){
        let mx=0;for(let t of trips[e])mx=Math.max(mx,N[t]);
        let ok=0;
        for(let b=0;b<=1;b++){
           let D=4*s[e]+b-tmp[e],K=D-tmp[e]+q[e];
           if(D<mx||K<0||K>D||K*2>D*(D-1))continue;
           ok|=1<<b;
        }
        if(!ok)return;B[e]=ok;
     }
     let p=M.map(x=>1-pc[x]+s[x]-sub3[x].reduce((u,y)=>u+z[y],0)+C0[x]);
     if(p.some(x=>Math.abs(x)>1))throw Error('p');
     stat[5]++;if(cb)cb({C,a,z,N,B,tmp,p});
     if(stat[5]>=limit)cut=true;
   }
   rec(0);if(cut)break;
 }
 return {u,stat,cut};
}

const lfour=[1,2,4,8,16],lp=Pairs.filter(x=>x<32),lt=Tri.filter(x=>x<32),Cmin=M.slice(0,32);
const maskID=Int32Array.from(M.map(x=>lp.indexOf(x)));
const singleTransforms=group.filter(g=>g[1]===1).map(g=>g);
function loc(x,v){
 let twin=bits.find(y=>y!==v&&heavy.includes(y|v));
 let other=heavy.filter(w=>!(w&v)),a,b,c,d,order;
 let opt=null,best;
 for(let k=0;k<8;k++){
   let Y=other[k&1],Z=other[(k&1)^1],y=Y&-Y,z=Z&-Z;
   let cells=[twin,k&2?Y^y:y,k&2?y:Y^y,k&4?Z^z:z,k&4?z:Z^z];
   let label=Cmin.map(s=>cells.reduce((t,b,j)=>t|(s>>j&1?b:0),v));
   let code=String.fromCharCode(...lfour.map(i=>x.a.s[label[i]]),...lp.map(e=>x.z[label[e]]+1),...lt.map(t=>x.C.q[label[t]]+2));
   if(opt===null||code<opt){opt=code;best={label,cells};}
 }
 return {key:opt,...best};
}
function decodeLocal(key){
 let a=new Int8Array(32),z=new Int8Array(32),q=new Int8Array(32),N=new Int8Array(32),D=new Int8Array(32),J=new Int8Array(32),B=new Int8Array(32),base=new Int8Array(32);
 for(let j=0;j<5;j++)a[lfour[j]]=key.charCodeAt(j);
 for(let j=0;j<10;j++){z[lp[j]]=key.charCodeAt(5+j)-1;q[lt[j]]=key.charCodeAt(15+j)-2;}
 for(let e of lp){N[e]=2*z[e];for(let t of lt)if(inset(e,t))N[e]-=q[t];}
 for(let v of lfour){
    D[v]=4*a[v];for(let e of lp)if(e&v)D[v]-=z[e];
    for(let t of lt)if(t&v)J[v]+=q[t];
    let b=0;
    for(let j=0;j<=1;j++){
       let E=D[v]+j,g=2*E;
       for(let e of lp)if(e&v)g-=N[e];
       if(g<0||g>E*(E-1))continue;
       if(lp.some(e=>e&v&&N[e]>E))continue;
       b|=1<<j;
    }
    if(!b)throw Error('pair');B[v]=b;
 }
 for(let x of Cmin){
   let p=-1;for(let i of lfour)if(x&i)p+=a[i];
   for(let e of sub2[x])p-=z[e];
   for(let t of sub3[x])p+=q[t];
   if(p>2||p< -2)throw Error('d');base[x]=p;
 }
 return {key,a,z,q,N,D,J,B,base};
}
function mapCores(){
 let Q=coreQs(),A=prepA(),ids=new Map(),arms=[],corelist=[];
 for(let C of Q)core(C,A,x=>{
   let links=[];
   for(let v of bits){
      let y=loc(x,v),id=ids.get(y.key);
      if(id===undefined){id=ids.size;ids.set(y.key,id);arms.push(decodeLocal(y.key));}
      links.push({id,cells:y.cells});
   }
   corelist.push({C:x.C.u,a:x.a.w,z:Tri.map(t=>x.z[t]),links});
 });
 return {arms,corelist};
}

const pcBig=seq(1024,x=>x.toString(2).split('1').length-1),subBits=Cmin.map(x=>lfour.filter(t=>x&t)),pos=x=>31-Math.clz32(x&-x);
function projected(){
 let P=new Map();
 for(let n of [4,5]){
   let arr=lfour.concat(Array(n).fill(0)),seq=[];
   function rec(k,m){
     if(k===n){
        let e=0;
        for(let i=0;i<n;i++)if(seq[i]&&seq[(i+1)%n])e|=1<<maskID[seq[i]|seq[(i+1)%n]];
        let id=m*1024+e;
        if(!P.has(id)){
           let edges=lp.filter((q,i)=>e>>i&1),d=Array.from({length:5},(_,k)=>2*(m>>k&1)-edges.filter(t=>t>>k&1).length);
           let shift=Cmin.map(x=>1-pc[x&m]+edges.filter(t=>inset(t,x)).length);
           P.set(id,{id,m,e,edges,d,shift,lo:n,hi:n});
        }else P.get(id).hi=n;
        return;
     }
     seq[k]=0;rec(k+1,m);
     for(let x of lfour)if(!(m&x)){seq[k]=x;rec(k+1,m|x);}
   }
   rec(0,0);
 }
 return [...P.values()].sort((x,y)=>x.id-y.id);
}
const catalog=projected();
function candidates(S){
 return catalog.filter(r=>!r.edges.some(x=>!S.N[x])&& !subBits[r.m].some(v=> S.D[v]+(S.B[v]>>1)===0)&&!Cmin.some(x=>Math.abs(S.base[x]+r.shift[x])>2));
}
function projection(S,visit,limit=Infinity){
 let {a,z,q,N,D,B,base}=S,choices=candidates(S),P=lp.map(e=>choices.filter(r=>r.edges.includes(e))),empty=choices.filter(r=>!r.e),rem=Int8Array.from(N),H=new Int8Array(32),need=lp.filter(e=>N[e]>0);
 need.sort((x,y)=>P[maskID[x]].length-P[maskID[y]].length);
 let L=lfour.filter(v=>a[v]).length,lo=Cmin.map(t=>D[t]+ +(B[t]===2)),hi=Cmin.map(t=>D[t]+(B[t]>>1)),R=[],nodes=0,steps=0,closed=0,check=0,nhi=0,cut=false;
 let nmin=Math.max(6-L,...lfour.map(x=>lo[x]),...need.map(t=>N[t]));
 function add(r,v){for(let x of subBits[r.m])H[x]+=v;for(let x of r.edges)rem[x]-=v;}
 function rec(t,start,k,s5,m5){
    nodes++;let maxr=k-R.length;
    if(!maxr){
       if(t<need.length&&rem[need[t]])return;
       if(need.some(e=>rem[e]))return;
       let b=0,w=0;
       for(let v of lfour){if(H[v]<lo[v]||H[v]>hi[v])return;if(H[v]>D[v]){w++;b|=v;}}
       let n5=2*(L+k)-12-w;
       if(n5<s5||n5>m5)return;
       closed++;
       if(visit&&visit(R,b,n5))check++;
       if(closed>=limit)cut=true;
       return;
    }
    let deficit=0,sum=0;
    for(let v of lfour){
       if(H[v]>hi[v]||H[v]+maxr<lo[v])return;
       deficit+=Math.max(0,lo[v]-H[v]);
    }
    for(let e of need){if(rem[e]>maxr||rem[e]<0)return;sum+=rem[e];}
    if(deficit>2*maxr+sum||sum>5*maxr)return;
    while(t<need.length&&!rem[need[t]]){t++;start=0;}
    let Y=t===need.length?empty:P[maskID[need[t]]];
    outer:for(let i=start;i<Y.length;i++){
       let r=Y[i];
       for(let v of subBits[r.m])if(H[v]===hi[v])continue outer;
       for(let e of r.edges)if(!rem[e])continue outer;
       steps++;add(r,1);R.push(r);
       rec(t,i,k,s5+ +(r.lo===5),m5+ +(r.hi===5));
       R.pop();add(r,-1);if(cut)return;
    }
 }
 for(let k=nmin;k<=7&&!cut;k++)rec(0,0,k,0,0);
 return {choices:choices.length,nmin,L,nodes,steps,closed,check,cut};
}

const grids=new Map();
function cycleList(r,k,j){
 let idx=(r.id*8+k)*8+j;if(grids.has(idx))return grids.get(idx);
 let seven=seq(k,i=>1<<(5+i)).filter((x,i)=>i!==j),ans=[];
 const item=new Uint16Array(7);
 function choose(V,at,n){
   if(V.length+(seven.length-at)<n)return;
   if(V.length===n){
     let b=V[0];
     for(let o of perm(V.slice(1))){
        if(o[0]>o[o.length-1])continue;
        let m=0;item.fill(0);
        for(let i=0;i<n;i++){
           let a=i?o[i-1]:b,y=i===n-1?b:o[i];
           if(a<32&&y<32)m|=1<<maskID[a|y];
           if(a>=32)item[pos(a)-5]|=y;
           if(y>=32)item[pos(y)-5]|=a;
        }
        if(m===r.e)ans.push({n,item:item.slice()});
     }
     return;
   }
   for(let i=at;i<seven.length;i++){V.push(seven[i]);choose(V,i+1,n);V.pop();}
 }
 for(let n=r.lo;n<=r.hi;n++)choose([...subBits[r.m]],0,n);
 grids.set(idx,ans);return ans;
}
function testArms(S,visit){
 let {base,a,z,q,N}=S,cid=new Map(),tries=0,complete=0,sat=0,finished=0;
 function valid(r,w){
    let key=r.id*32768+w.id,old=cid.get(key);if(old!==undefined)return old;
    let flag=0;
    for(let u of Cmin){
       if(pc[u]>2||u&~r.m||u&~w.m)continue;
       if(u&&subBits[u].some(y=>!r.d[pos(y)]||!w.d[pos(y)]))continue;
       let ok=true,off=!u;
       for(let x=0;x<32;x++){
          let f=base[x]+r.shift[x]+w.shift[x];
          if(Math.abs(f)>2)off=false;
          if(Math.abs(f-1+pc[x&u])>2)ok=false;
          if(!ok&&!off)break;
       }
       if(ok)flag|=1<<u;if(off)flag|=1<<31;
    }
    cid.set(key,flag);cid.set(w.id*32768+r.id,flag);return flag;
 }
 let X=seq(7,()=>new Int32Array(7)),active=seq(7),order=seq(7,()=>[]),selected=seq(7);
 function check(R,b,n5){
    let k=R.length,A=(1<<k)-1,total=0;
    for(let j=0;j<k;j++){
       for(let i=0;i<j;i++){
          let f=valid(R[i],R[j]);if(!f)return false;
          X[j][i]=X[i][j]=f;
       }
    }
    for(let i=0;i<k;i++){
       let r=R[i],c=cycleList(r,k,i),Z=order[i];Z.length=0;
       outer:for(let w of c){
          if(n5===0&&w.n===5||n5===k&&w.n===4)continue;
          let U=w.item;
          for(let j=0;j<k;j++)if(j!==i){
             let v=U[j],g=X[i][j];
             if(!(g>>(v?v&31:31)&1))continue outer;
          }
          Z.push(w);
       }
       if(!Z.length)return false;
    }
    let good=false;
    function rec(m,h){
       tries++;
       if(!m){
         if(h)return;
         complete++;
         if(bounded(k,R,b)){
            sat++;good=true;
            if(visit)visit(R,b,selected);
         }
         return;
       }
       let num=Infinity,first=-1;
       for(let t=m;t;t&=t-1){
          let i=pos(t),n=0;
          outer:for(let w of order[i]){
             if(!h&&w.n===5||h===pcBig[m]&&w.n===4)continue;
             for(let d=A^m;d;d&=d-1){
               let j=pos(d);if(w.item[j]!==selected[j].item[i])continue outer;
             }
             if(++n>=num)break;
          }
          if(!n)return;if(n<num){num=n;first=i;}
       }
       let i=first;
       outer:for(let w of order[i]){
          if(!h&&w.n===5||h===pcBig[m]&&w.n===4)continue;
          for(let d=A^m;d;d&=d-1){
             let j=pos(d);if(w.item[j]!==selected[j].item[i])continue outer;
          }
          selected[i]=w;rec(m^(1<<i),h- +(w.n===5));
       }
    }
    rec(A,n5);return good;
 }
 const tab=new Int8Array(4096),prem=seq(7,()=>new Int8Array(32));
 function bounded(k,R,b){
    let m=1<<k;
    for(let x=0;x<32;x++)tab[x]=base[x];
    for(let i=0;i<k;i++){
       let shift=R[i].shift,W=1<<i,w=W<<5;
       for(let t=0;t<W;t++){
          for(let x=0;x<32;x++)prem[i][x]=shift[x];
          let n=0;
          for(let a=t;a;a&=a-1){
             let j=pos(a),z=selected[i].item[j];
             if(!z)continue;
             n+=pcBig[t&(z>>5)];
             for(let x=0;x<32;x++)prem[i][x]+=pc[x&z]-1;
          }
          for(let x=0;x<32;x++){
             let d=tab[x|(t<<5)]+prem[i][x]+(n>>1);if(d>2||d< -2)return false;tab[x|(t<<5)|w]=d;
          }
       }
    }
    return true;
 }
 let summary=projection(S,check);
 return {summary,tries,complete,sat};
}

function packStars(K,lo=0,hi=K.length){
 let t=Date.now(),out=[],tot=[0,0,0,0,0,0,0];
 for(let ix=lo;ix<hi;ix++){
    let S=decodeLocal(K[ix]),L=[];
    let r=testArms(S,(R,b,links)=>{
       let V=new Set();
       for(let i=0;i<R.length;i++){
         let u=1<<(i+5);for(let e of R[i].edges)V.add(e|u);
         for(let j=0;j<i;j++){
           let v=1<<(j+5),d=links[i].item[j];
           for(let x=d;x;x&=x-1)V.add(u|v|(x&-x));
         }
       }
       let F=[...V].sort((x,y)=>x-y);
       let active=lfour.reduce((a,v)=>a+S.a[v],0)+R.length;
       let q=lt.reduce((s,f)=>s+S.q[f],0);
       if(F.length+q!==2*active-4)throw Error('Fcount');
       for(let i of lfour){
          let D=F.filter(f=>f&i).length+lt.reduce((s,f)=>s+(f&i?S.q[f]:0),0);
          if(D!==4*S.a[i]+ +(!!(b&i)))throw Error('degree');
       }
       for(let e of lp)if(F.filter(f=>inset(e,f)).length!==S.N[e])throw Error('marked N');
       for(let i=0;i<R.length;i++){
          let u=1<<(i+5);if(F.filter(f=>f&u).length!==links[i].n)throw Error('exterior');
       }
       L.push([b,...F]);
    });
    if(r.summary.cut||L.length!==r.sat)throw Error('cut');
    let q=[r.summary.nodes,r.summary.closed,r.summary.check,r.tries,r.complete,r.sat,+!!r.sat];
    for(let i=0;i<7;i++)tot[i]+=q[i];
    out.push({L,q});
 }
 return {lo,hi,out,tot,elapsed:Date.now()-t};
}
function unpack(r){return r.flatMap(x=>x.out).map(y=>y.L);}

function orientSingle(i,cells,L){
 let b=L[0],out={i,b:0,faces:[],sig:[]};
 for(let j=0;j<5;j++)if(b>>j&1)out.b|=cells[j];
 for(let j=1;j<L.length;j++){
   let f=L[j],t=(f&~31)<<1;
   for(let x=f&31;x;x&=x-1)t|=cells[pos(x)];
   out.faces.push(t|1<<i);
 }
 for(let k=0;k<6;k++)if(k!==i){
   let labels=new Int8Array(7),adj=new Uint8Array(7);
   for(let t of out.faces)if(t>>k&1){
     let u=t>>6;
     if(u&(u-1)){
       let a=pos(u),b=pos(u&(u-1));adj[a]|=1<<b;adj[b]|=1<<a;
     }else labels[pos(u)]|=(t&63)^(1<<i)^(1<<k);
   }
   let code=[out.b>>k&1],comp=[];
   for(let m=127;m;){
      let d=m&-m,seen=0,V=[];
      while(d){let j=pos(d);seen|=1<<j;d=(d|adj[j])&~seen;if(labels[j])V.push(labels[j]);}
      m^=seen;if(V.length>2)throw Error('path');
      if(V[1]<V[0])V.reverse();
      comp.push((pcBig[seen]*64+(V[0]||0))*64+(V[1]||0));
   }
   comp.sort((a,b)=>a-b);
   out.sig[k]=String.fromCharCode(...code,...comp);
 }
 return out;
}
function arcRoot(core,pack,vis){
 for(let c of core.links)if(!pack[c.id].length)return null;
 let R=core.links.map(({id,cells},i)=>pack[id].map(L=>orientSingle(i,cells,L)));
 if(vis)vis[0]++;
 let changed=true;
 while(changed){
   changed=false;
   for(let i=0;i<6;i++)for(let j=0;j<6;j++)if(i!==j){
      let h=new Set(R[i].map(x=>x.sig[j])),V=R[j].filter(x=>h.has(x.sig[i]));
      if(!V.length)return null;
      if(V.length<R[j].length){R[j]=V;changed=true;}
   }
 }
 return R;
}
function grouping(R){
 return R.map(r=>{
    let groups=new Map();
    for(let w of r){
      let K=0,act=0;
      for(let f of w.faces){let p=f>>6;act|=p;K+=pcBig[p]-1;}
      let A=pcBig[act],t=JSON.stringify([w.sig,K,A]);
      if(!groups.has(t))groups.set(t,{A,K,sig:w.sig,S:[]});
      groups.get(t).S.push(w);
    }
    return [...groups.values()];
 });
}
function groupTuples(c,R,cb){
 let V=grouping(R),A=popcount(c.a),J=popcount(c.C),N3=2*c.z.reduce((a,b)=>a+b,0)-4*(J-4);
 function popcount(x){let n=0;while(x){x&=x-1;n++;}return n;}
 let nodes=0,full=0,pass=0,comb=0,stack=seq(6);
 function rec(mask,K,M,T){
   nodes++;
   if(!mask){
      if(K&1)throw Error('parity');
      let N0=41-(K>>1),E=50-M;
      full++;
      if(N0< -1||E< -1||E>21)return;
      pass++;comb+=T;
      if(cb)cb(stack.slice(),N0,E);return;
   }
   let best=-1,opt=null;
   for(let t=mask;t;t&=t-1){
     let i=pos(t),r=[];
     outer:for(let w of V[i]){
        for(let q=63^mask;q;q&=q-1){
           let j=pos(q);if(w.sig[j]!==stack[j].sig[i])continue outer;
        }
        r.push(w);
     }
     if(!r.length)return;
     if(!opt||r.length<opt.length){best=i;opt=r;}
   }
   for(let g of opt){
      stack[best]=g;
      rec(mask^(1<<best),K+g.K,M+g.A,T*g.S.length);
   }
 }
 rec(63,2*(J+N3),A,1);
 return {nodes,full,pass,comb};
}
const pe=perm([0,1,2,3,4,5,6]),m7=pe.map(v=>{
 let u=new Uint8Array(128);for(let i=1;i<128;i++)u[i]=u[i&(i-1)]|(1<<v[pos(i)]);return u;
}),emasks=seq(127,i=>i+1).sort((x,y)=>pcBig[x]-pcBig[y]);
function initSingle(core,w){
 if(w.ready)return;
 let i=w.i,b=1<<i,di=new Int8Array(8192),flags=seq(6,()=>new Int16Array(7)),positive=new Uint8Array(8192);
 di[0]=-1;
 for(let j=0;j<15;j++)if(Pairs[j]&b)di[Pairs[j]^b]=core.a>>j&1;
 for(let j=0;j<20;j++)if(Tri[j]&b)di[Tri[j]^b]=-core.z[j];
 for(let f of nu)if(f&b)di[f^b]=f===15?-2:-1;
 for(let j=0;j<12;j++)if(core.C>>j&1&&pQ[j]&b)di[pQ[j]^b]=1;
 for(let f of w.faces){
    let q=f^b;di[q]=1;
    for(let z=q;z;z&=z-1){
       let x=z&-z,e=q^x;
       if(x>=64)di[x]=1;
       if(e>=64){di[e]=-1;positive[e]=1;}
       if(x<64)for(let y=e>>6;y;y&=y-1){let u=pos(y);flags[pos(x)][u]|=e^(64<<u);}
    }
 }
 for(let k=1;k<8192;k*=2)if(k!==b)for(let s=0;s<8192;s+=k+k)for(let t=s;t<s+k;t++)di[t+k]+=di[t];
 if(di.some(x=>x>2||x< -2))throw Error('signed');
 w.di=di;w.flags=flags;w.positive=positive;w.ready=true;
}
function relation(core,v,w,all=false){
 let i=v.i,j=w.i;
 if(v.sig[j]!==w.sig[i])return [];
 initSingle(core,v);initSingle(core,w);
 let H=v.flags[j],G=w.flags[i],x=v.di,y=w.di,J=1<<j,S=63^(1<<i)^J,U=inside[S],r=[];
 let maps=0;
 let cache=new Int8Array(16384);
 next:for(let h=0;h<5040;h++){
   let f=m7[h],p=pe[h];
   for(let a=0;a<7;a++){
     let z=H[a];if((z&63|f[z>>6]<<6)!==G[p[a]])continue next;
   }
   maps++;
   for(let a of emasks){
      let key=(a<<7)|f[a],g=cache[key];if(g<0)continue next;if(g)continue;cache[key]=-1;let b=a<<6,c=f[a]<<6,s=pcBig[a];
      for(let z of U){
         let A=b|z,B=c|z,d=x[A],e=y[B],t=e+x[A|J];
         let h=s+pc[z],l=Math.min(0,d,e,t),r=Math.max(0,d,e,t);
         if(r-l>2||h===1&&(r>1||l< -1)||h===2&&(l< -1||r>1&&(v.positive[A]||w.positive[B])))continue next;
      }
      cache[key]=1;
   }
   r.push(h);if(!all)break;
 }
 r.tested=maps;return r;
}
function visitBundles(c,V,callback){
 return groupTuples(c,V,S=>{
    let A=[];
    function join(i){
       if(i===6){callback(A.slice());return;}
       for(let t of S[i].S){A.push(t);join(i+1);A.pop();}
    }
    join(0);
 });
}
function localJoin(c,pack,callback,vis){
 let R=arcRoot(c,pack,vis);if(!R)return null;
 let id=0;for(let G of R)for(let r of G)r.id=id++;
 if(id>=32768)throw Error("identifier overflow");
 let cache=new Map(),checks=0,maps=0,hits=0,raw=0,alive=0;
 let res=visitBundles(c,R,S=>{
    raw++;
    let pairs=[];
    for(let i=0;i<6;i++)for(let j=0;j<i;j++){
       let v=S[i],w=S[j],key=v.id*32768+w.id;
       if(cache.has(key)){if(!cache.get(key))return;continue;}
       pairs.push({v,w,key,n:v.sig[j].length});
    }
    pairs.sort((a,b)=>a.n-b.n);
    for(let {v,w,key}of pairs){
       checks++;
       let r=relation(c,v,w,false);maps+=r.tested||0;
       cache.set(key,!!r.length);if(!r.length)return;hits++;
    }
    alive++;if(callback)callback(S);
 });
 if(raw!==res.comb)throw Error('raw');
 return {raw,alive,checks,maps,hits,full:res.full,pass:res.pass};
}

const encodePerm=p=>p.reduce((a,b)=>a*8+b,0),mcode=new Map(pe.map((p,i)=>[encodePerm(p),i])),invU=pe.map(p=>{let u=[];for(let j=0;j<7;j++)u[p[j]]=j;return u;}),invId=invU.map(q=>mcode.get(encodePerm(q)));
function compose(l,r){let id=0,p=pe[l],q=pe[r];for(let i=0;i<7;i++)id=8*id+p[q[i]];return mcode.get(id);}
function closure(c,pack,visit,vis){
 let cache=new Map(),cnt=0,tot=0,max=0,widest=0,sum=0;
 function lookup(v,w){
   let k=v.id*32768+w.id;
   if(cache.has(k))return cache.get(k);
   let r=relation(c,v,w,true);
   if(!r.length)throw Error('empty pair');
   cnt++;tot+=r.length;max=Math.max(max,r.length);
   cache.set(k,r);cache.set(w.id*32768+v.id,r.map(x=>invId[x]));return r;
 }
 let phase=localJoin(c,pack,S=>{
    let g=seq(6,i=>seq(6,j=>i===j?[0]:lookup(S[i],S[j])));
    let weights=g.map(r=>r.reduce((n,t)=>n*t.length,1)),best=Math.min(...weights),anchor=weights.indexOf(best);
    widest=Math.max(widest,best);sum+=best;
    if(visit)visit(c,S,g,anchor);
 },vis);
 if(!phase)return null;
 return {...phase,cnt,tot,max,widest,sum};
}

function autoRed(r){
 if(r.red)return;
 let V=r.faces,m=new Set(V),aut=[];
 outer:for(let i=0;i<5040;i++){
    let q=m7[i];for(let e of V)if(!m.has((e&63)|(q[e>>6]<<6)))continue outer;
    aut.push(i);
 }
 let red=new Int16Array(5040);red.fill(-1);
 for(let i=0;i<5040;i++)if(red[i]<0){
   for(let z of aut)red[compose(z,i)]=i;
 }
 r.red=red;r.aut=aut.length;
}
function trim(d,w){
 if(d.trimmed)return d.trimmed;
 autoRed(w);let a=[],seen=new Set();
 for(let i of d){
   let j=w.red[i];if(!seen.has(j)){a.push(i);seen.add(j);}
 }
 d.trimmed=a;return a;
}
function testperm(r,m,n){
 if(!r.allowed)r.allowed=new Set(r);
 return r.allowed.has(compose(n,invId[m]));
}
function multijoin(c,S,g,anchor,stat,limit,visit,guard){
 let G=seq(6,j=>j===anchor?[0]:trim(g[anchor][j],S[j]));
 let hist=stat.nodes,tried=stat.tried,pass=stat.pass,k=0,order=new Int8Array(6),sel=new Int16Array(6);
 let W=Array.from({length:7},()=>[]),union=Array.from({length:7},()=>[]);
 function rec(U,stack,n){
   hist[n]++;if(hist[n]>=limit)throw Error('cut'+n);
   if(!U){
      if(visit)visit(c,S,sel,order);return;
   }
   let b=-1,best=10000;
   for(let t=U;t;t&=t-1){let j=pos(t);if(stack[j].length<best){b=j;best=stack[j].length;}}
   order[n]=b;let rem=U^(1<<b),y=W[n];
   outer:for(let m of stack[b]){
      sel[b]=m;tried[n]++;
      for(let t=rem;t;t&=t-1){
         let j=pos(t),arr=stack[j];
         if(b===anchor){y[j]=arr;continue;}
         let r=g[b][j],a=[];
         for(let k of arr)if(testperm(r,m,k))a.push(k);
         if(!a.length)continue outer;y[j]=a;
      }
      if(n>=2&&guard&&!guard(c,S,sel,order,n+1))continue;
      pass[n]++;rec(rem,y,n+1);
   }
 }
 order[0]=anchor;sel[anchor]=0;rec(63^(1<<anchor),G,1);
}
function runJoint(c,pack,limit=Infinity,visit,guard,vis){
 let stat={nodes:seq(7,i=>0),tried:seq(7,i=>0),pass:seq(7,i=>0)};
 let phase=closure(c,pack,(c,S,g,anchor)=>multijoin(c,S,g,anchor,stat,limit,visit,guard),vis);
 if(!phase)return null;
 return {phase,stat};
}

function fullCheck(c,S,sel,order,R){
 let Q=new Set(pQ.filter((x,i)=>c.C>>i&1)),d=new Int8Array(64),L=new Int8Array(128),H=new Int8Array(128),tally=new Uint8Array(128);
 for(let i=0;i<6;i++)for(let f of S[i].faces)Q.add((f&63)|(m7[invId[sel[i]]][f>>6]<<6));
 for(let i=0;i<6;i++){
   let O=0;
   for(let f of Q)if((f>>6)&&(f>>i&1))O++;
   if(O!==S[i].faces.length)throw Error('glue');
 }
 R.complete++;
 for(let f of Q){
    let u=f>>6;
    for(let t=u;t;t=(t-1)&u)tally[t]++;
 }
 for(let y=0;y<128;y++){
   let s=pcBig[y];
   if(s===1&&(tally[y]>20))return;
   if(s===2&&tally[y]>5)return;
   if(s===3&&tally[y]>2)return;
 }
 R.tally++;
 for(let y=0;y<128;y++){
   let lo=-1,hi=1,w=pcBig[y];
   if(!w)lo=1;
   if(w===1)hi=lo=0;
   if(w===2){hi=0;if(tally[y])lo=0;}
   for(let x=1;x<64;x++){
      let i=pos(x),z=x&(x-1),g=d[x]=d[z]+S[i].di[z|(m7[sel[i]][y]<<6)];
      lo=Math.max(lo,-1-g);hi=Math.min(hi,1-g);
      if(lo>hi)return;
   }
   L[y]=lo;H[y]=hi;
 }
 R.bounds++;
 if(R.hook)R.hook(c,Q,tally,L,H);
}

function finish(C,pack,start=0,stop=C.length){
 let R={complete:0,tally:0,bounds:0,residue:[],remaining:0};
 let coreIndex;
 R.hook=(c,Q,tally,L,H)=>{
    let odd=[];for(let t=0;t<128;t++)if(pcBig[t]===3&&tally[t]&1)odd.push(t);
    let X=[...Q].sort((x,y)=>x-y);R.residue.push({coreIndex,odd,X});
    if(!odd.length&&Q.size<41&&42-Q.size<5)return;
    R.remaining++;
 };
 let vis=[0],t=Date.now(),f=[],counts={};
 for(coreIndex=start;coreIndex<stop;coreIndex++){
    let w=runJoint(C[coreIndex],pack,Infinity,(c,S,sel,order)=>fullCheck(c,S,sel,order,R),null,vis);
    if(w){
       if(w.stat.nodes[6])f.push([coreIndex,w.stat.nodes[6]]);
       counts.cores=(counts.cores||0)+1;
       for(let k of ['full','pass','raw','alive','checks','hits','maps','cnt','tot'])counts[k]=(counts[k]||0)+w.phase[k];
       for(let k of ['nodes','tried','pass'])for(let j=1;j<=6;j++){
          let u=k+j;counts[u]=(counts[u]||0)+w.stat[k][j];
       }
    }
 }
 delete R.hook;
 return {start,stop,live:vis[0],counts,f,R};
}
function fnv1a(s){
 let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);
 return (h>>>0).toString(16).padStart(8,'0');
}
function run(){
 let {arms,corelist}=mapCores(),keys=arms.map(x=>x.key),blocks=[],P=[],tot=seq(7,()=>0);
 for(let i=0;i<keys.length;i+=100){
    let r=packStars(keys,i,Math.min(i+100,keys.length));
    P.push(...r.out.map(z=>z.L));
    for(let j=0;j<7;j++)tot[j]+=r.tot[j];
    blocks.push({lo:r.lo,hi:r.hi,tot:r.tot,hash:fnv1a(JSON.stringify(r.out))});
 }
 let result=finish(corelist,P);
 return {q:coreQs().length,a:prepA().length,c:corelist.length,k:keys.length,proj:catalog.length,
     hash:fnv1a(JSON.stringify(corelist)),pack:fnv1a(JSON.stringify(P)),blocks,tot,result};
}
if(typeof module!=='undefined'&&module.exports)module.exports=run;
run;