'use strict';

const pc=x=>{let v=0;while(x){x&=x-1;v++;}return v;};

function graphs(){
 const rows=[];
 for(let beta=0;beta<=1;beta++)for(let x=0;x<=3;x++){
   let z=1+x-beta,d=Array.from({length:8},(_,j)=>j<z?0:j<8-x?2:4),D=d.slice(),orbit=new Set(),g=[],order=[];
   for(let j=0;j<8;j++)for(let k=j+1;k<8;k++)order.push((1<<j)|(1<<k));
   let bits=new Int32Array(256);order.forEach((e,i)=>bits[e]=1<<i);
   function act(cb){let p=[0];
      function go(j,s){
        if(j===8){let k=g.reduce((t,e)=>t|bits[p[e]],0);cb(k,p);return;}
        for(let v=s;v;v&=v-1){
          let u=v&-v,q=31-Math.clz32(u);if(D[j]!==D[q])continue;
          for(let m=0;m<(1<<j);m++)p[m|1<<j]=p[m]|u;
          go(j+1,s^u);
        }
      }
      go(0,255);
   }
   function take(j,l){
      if(j===8){
        let h=g.reduce((t,e)=>t|bits[e],0);if(orbit.has(h))return;
        let sym=[];act((k,p)=>{orbit.add(k);if(k===h)sym.push(p.slice());});
        rows.push({pos:g.slice(),d:D.map(a=>a/2),beta,x:X,z:Z,sym});return;
      }
      if(!d[j]){take(j+1,j+2);return;}
      for(let k=l;k<8;k++)if(d[k]){
        d[j]--;d[k]--;g.push((1<<j)|(1<<k));
        take(j,k+1);g.pop();d[j]++;d[k]++;
      }
   }
   const X=x?256-(1<<(8-x)):0,Z=(1<<z)-1;
   take(0,1);
 }
 return rows;
}
const A=Array.from({length:2048},(_,i)=>i),V=A.filter(v=>pc(v)===1),E=A.filter(e=>pc(e)===2),P=1792,O=255;
function group(g){
 let sy=[];
 for(let q of g.sym)for(let u of [1,2,4])for(let v of [1,2,4])if(u!==v){
    let w=7^u^v,pp=[0,u,v,u|v,w,u|w,v|w,7];
    sy.push(A.map(i=>q[i&255]|pp[i>>8]<<8));
 }
 return sy;
}
function solver({pos,d,beta,x,z},sym){
 const yr=Array.from({length:11},(_,j)=>1<<j),pairs=[],nodes=[],T=[],slots=Array.from({length:2048},()=>[]),edges=[];
 for(let i=1;i<2048;i++)if(pc(i)===2)pairs.push(i);
 for(let i=1;i<2048;i++)if(pc(i)===3){
    const id=T.length;T.push(i);let E=[],N=[];
    for(let x=i;x;x&=x-1){let b=x&-x;slots[i^b].push(id);slots[b].push(id);E.push(i^b);N.push(b);}
    edges.push(E);nodes.push(N);
 }
 const val={calls:0,dfs:0,leaf:0,hits:0},examples=new Map();
 const gg=new Int8Array(2048);
 for(let e of pos)gg[e]=1;
 for (let e of [768,1280,1536])gg[e]=-1;
 function solve(u,act){
  const G=new Int8Array(2048),low=new Int8Array(2048),high=new Int8Array(2048),deg=new Int8Array(2048),d2=new Int8Array(2048),lim=new Int8Array(2048),bits=new Uint8Array(T.length),H=[];
  let l=pc(act)+1,n=2*l-7-beta;
  if(n<0)return;
  for(let [i,v] of yr.entries()){
    let m=4*!!(act&v)-2*(i>=8?-1:d[i])+!!(u&v);low[v]=Math.max(0,m);high[v]=m+1;
    if(high[v]<0)return;
  }
  for(let e of pairs){
    let m=G[e]=gg[e];
    d2[e]=m-((e&u)===e);
    lim[e]=2*pc(act&e);
    if(d2[e]>lim[e])return;
  }
  val.calls++;
  function range(){
    const F=new Int16Array(4096);
    F[0]=-1;F[2048]=1;
    for(let [i,v] of yr.entries()){
      F[v]=!!(act&v);F[v|2048]=-(i>=8?-1:d[i]);
    }
    for(let e of pairs){F[e]=-d2[e]/2;F[e|2048]=G[e];}
    F[u]=-1;for(let t of H)F[t]=1;
    for(let i=1;i<4096;i*=2)for(let j=0;j<4096;j+=2*i)for(let p=0;p<i;p++)F[j+i+p]+=F[j+p];
    return F.every(x=>Math.abs(x)<=2);
  }
  const count=new Uint8Array(2048);
  function dfs(left){
    if(++val.dfs>1e8)throw Error('bound');
    let min=0,max=0,req=0,open=0,nopen=0,score=-100;
    count.fill(0);
    for(let e of pairs)if(d2[e]&1){
       const a=e&-e,b=e^a;nopen++;count[a]++;count[b]++;
       const j=deg[a]+deg[b]-high[a]-high[b]+10;
       if(j>score){score=j;open=e;}
    }
    if(nopen>3*left)return;
    for(let v of yr){
      let m=Math.max(low[v]-deg[v],count[v]>>1);
      if(!count[v]&&m>0)m=Math.max(m,3);
      if(m>left||deg[v]+m>high[v])return;
      min+=m;max+=high[v]-deg[v];if(m)req=v;
    }
    if(3*left<min||3*left>max)return;
    if(!left){
      val.leaf++;if(!range())return;
      val.hits++;for(let p of sym){let row=[p[u],p[act],...H.map(x=>p[x]).sort((a,b)=>a-b)];examples.set(row.join(),row);}return;
    }
    if(!open&&left<4)return;
    if(!open&&!req)req=0;
    const choice=open?slots[open]:req?slots[req]:T.keys();
    outer:for(let j of choice){
       if(bits[j]||T[j]===u)continue;
       for(let e of edges[j])if(d2[e]>=lim[e])continue outer;
       for(let v of nodes[j])if(deg[v]>=high[v])continue outer;
       bits[j]=1;H.push(T[j]);
       for(let e of edges[j])++d2[e];
       for(let v of nodes[j])++deg[v];
       dfs(left-1);
       for(let v of nodes[j])--deg[v];
       for(let e of edges[j])--d2[e];
       H.pop();bits[j]=0;
    }
  }
  dfs(n);
 }
 for(let R of T)if((R&x)===x&&pc(R&1792)<=1&&!sym.some(p=>p[R]<R)){
   let mask=((R&255)|z)&~x;
   for(let f=mask;;f=(f-1)&mask){
    let act=255^f;
    if(pc(act)>=5)solve(R,act);
    if(!f)break;
   }
 }
 return {val,examples:[...examples.values()]};
}
const Y=A.map(v=>pc(v)),tri=A.filter(t=>Y[t]===3),quad=A.filter(t=>Y[t]===4),of1=A.map(m=>V.filter(v=>v&m)),of2=A.map(m=>E.filter(e=>(e&m)===e)),of3=A.map(m=>tri.filter(t=>(t&m)===t));
const valid=new Uint8Array(1125),proj=new Uint8Array(1125),one=new Uint8Array(1125),two=new Uint8Array(1125),pro1=new Uint8Array(1125),pro2=new Uint8Array(1125);
const key=(x,y,z,b)=>x+5*y+25*z+125*b+562;
for(let f=0;f<256;f++){
   const h=Array.from({length:8},(_,i)=>f>>i&1),bits=h[1]+2*h[2]+4*h[4];
   for(let i=1;i<8;i*=2)for(let j=0;j<8;j++)if(j&i)h[j]-=h[j^i];
   let i=key(h[3],h[5],h[6],h[7]),j=key(h[3],h[5],0,h[7]);
   valid[i]=1;proj[j]=1;
   if(h[0]===1){
     two[i]|=1<<bits;pro2[j]|=1<<(bits&1);
     if(bits===7){one[i]=1;pro1[j]=1;}
   }
}
function setup(g,rows){
 let {pos,W}=g;
 let G=new Int8Array(2048);for(let e of [768,1280,1536])G[e]=-1;for(let e of pos)G[e]=1;
 let D=new Int8Array(2048);D[0]=1;for(let i of V)D[i]=i<=255?-g.d[31-Math.clz32(i)]:1;for(let e of E)D[e]=G[e];
 function transform(F){for(let i=1;i<2048;i*=2)for(let j=0;j<2048;j++)if(j&i)F[j]+=F[j^i];}
 transform(D);
 function item([u,act,...Q],idx){
   let C=new Int8Array(2048),F=new Int8Array(2048);
   for(let [r,s] of (u?[[u,-1]]:[]).concat(Q.map(t=>[t,1]))){
      for(let x of of1[r])C[x]+=s;for(let e of of2[r])C[e]+=s;C[r]=s;F[r]=s;
   }
   F[0]=-1;for(let x of V)F[x]=!!(act&x);for(let e of E){if((G[e]+C[e])&1)throw Error("odd");F[e]=-(G[e]+C[e])/2;}
   transform(F);
   if(F.some((x,i)=>Math.abs(x)>2||Math.abs(x+D[i])>2))return null;
   let adj=new Int16Array(2048);
   for(let t of [u,...Q])for(let v of of1[t])adj[t^v]|=v;
   return {u,act,Q,idx,C,F,adj};
 }
 let dark=rows.map(item),lights=[];
 if(dark.some(x=>!x))throw Error("dark");
 let F0=A.map(i=>Y[i]===1?pro1:Y[i]===2?pro2:proj),F1=A.map(i=>Y[i]===1?one:Y[i]===2?two:valid);
 function pair(a,b){
   for(let i of A)if(!F0[i][key(a.F[i],b.F[i],0,D[i])])return false;
   return true;
 }
 function triple(a,b,c){
   for(let i of A)if(!F1[i][key(a.F[i],b.F[i],c.F[i],D[i])])return false;
   return true;
 }
 return {dark,lights,G,D,pair,triple};
}
function representatives(rows,perm){
 let map=new Map(rows.map((r,j)=>[r.join(),j]));
 let seen=new Set(),keep=[];
 for(let [j,row] of rows.entries())if(!seen.has(j)){
   keep.push(j);
   let [u,a,...t]=row;
   for(let p of perm){let k=map.get([p[u],p[a],...t.map(x=>p[x]).sort((x,y)=>x-y)].join());if(k===undefined)throw Error("missing");seen.add(k);}
 }
 return keep;
}
function early(a,b,G,D){
 let min=0,max=0;
 for(let i of V)if(!pro1[key(a.F[i],b.F[i],0,D[i])])return false;
 for(let e of E){
   let f=pro2[key(a.F[e],b.F[e],0,D[e])];if(!f)return false;
   let s=Y[a.adj[e]^b.adj[e]]>>1,n=G[e]+a.C[e]+b.C[e];
   if(n+s>5||n+s>1&&!(f&2)||!s&&n===3)return false;
   if(n+s>1||!(f&1))min++;
   if(f&2)max++;
 }
 return min<=50-Y[a.act]-Y[b.act]&&max>=49-Y[a.act]-Y[b.act];
}
const M=2048;
const vertices=A.map(m=>V.filter(y=>y&m)),edges=A.map(m=>E.filter(e=>!(e&~m))),tris=A.map(m=>tri.filter(e=>!(e&~m)));
function choices(u,m,c,a,lo,hi,cb){
 let W=m^u,J=vertices[W],D=new Int8Array(M),E=new Int8Array(M),seen=new Uint8Array(M),F=[],base=c[u],forced=0,banned=0,op0=0,ac0=0;
 for(let e of edges[W]){E[e]=c[e|u];if(E[e]>2||E[e]<0)return;if(E[e]===1)op0++;}
 for(let j of J){
    D[j]=c[j|u];if(D[j]<0||D[j]>5)return;
    if(D[j])ac0|=j;
    if(lo[j|u]===0)forced|=j;
    if(hi[j|u]<0)banned|=j;
 }
 if((ac0|forced)&banned)return;
 function dfs(ac,op,init){
   let used=ac|forced,full=W&~banned,avail=2*(a[u]+Y[full])-4-base-F.length,def=0,opts=full;
   if(avail<0||op>3*avail)return;
   for(let x of vertices[used])def+=Math.max(0,4-D[x]);
   if(def>3*avail)return;
   for(let x of vertices[ac]){
      let d=D[x],n=0;for(let y of J)if(x!==y&&E[x|y]===1)n++;
      if(d>5||n>2*(5-d)||!n&&d<4)return;
      if(!n||d===5)opts&=~x;
   }
   if(!op){
      let deg=Y[ac]+a[u];
      if(deg>=6&&2*deg-4===base+F.length&&!(forced&~ac))cb(W,F,E,ac);
      if(Y[full&~ac]>=6&&avail>=8)for(let t of tris[full&~ac])step(t,t);
      return;
   }
   let q=0,choices=0,small=20;
   for(let e of edges[W])if(E[e]===1){
      let x=e&-e,y=e^x,g=0;
      if(e&~opts)return;
      for(let z of vertices[opts&~e])if((e|z)>=init&&!seen[e|z]&&E[x|z]<2&&E[y|z]<2)g|=z;
      if(!g)return;
      if(Y[g]<small){q=e;choices=g;small=Y[g];}
   }
   for(let z of vertices[choices])step(q|z,init);
   function step(t,first){
      F.push(t);seen[t]=1;for(let j of vertices[t])D[j]++;
      let h=op;for(let e of edges[t])h+=E[e]++===1?-1:1;
      dfs(ac|t,h,first);
      for(let e of edges[t])E[e]--;for(let j of vertices[t])D[j]--;seen[t]=0;F.pop();
   }
 }
 dfs(ac0,op0,0);
}
const baseQuads=A.map(m=>quad.filter(q=>(q&m)===q));
function tail(c0,rows,lower,upper,stats,m,r,need,qtotal){
 let c=c0.slice(),seen=new Uint8Array(2048),cap=new Int8Array(2048),alo=new Int8Array(2048),ahi=new Int8Array(2048),count=new Uint8Array(2048),dmin=new Int8Array(2048),dmax=new Int8Array(2048),sumcount=new Uint8Array(2048),qf=new Int8Array(2048),chosen=[];
 let lives=[],neg=[],V=vertices[m],E=edges[m],tri=tris[m],quad=baseQuads[m],Qof={};for(let t of tri)Qof[t]=V.filter(v=>!(v&t)).map(v=>v|t);
 for(let q of neg){
    qf[q]=-1;seen[q]=1;
    for(let x of of1[q])c[x]--;for(let x of of2[q])c[x]--;for(let x of of3[q])c[x]--;
 }
  function check(){
    stats.leaves++;
    let f=new Int8Array(2048);
    f[0]=1;for(let v of V)f[v]=-1;
    for(let e of E)f[e]=c[e]>=4?1:0;
    for(let t of tri)f[t]=-c[t]/2;
    for(let q of quad)f[q]=qf[q];
    for(let k=1;k<2048;k*=2)for(let j=0;j<2048;j++)if(j&k)f[j]+=f[j^k];
    if(A.every(x=>(x&~m)||f[x]>=lower[x]&&f[x]<=upper[x])){
      stats.hits++;
      lives.push({neg,chosen:chosen.slice()});
    }
 }
 function rec(left){
    if(++stats.nodes>stats.limit)throw Error('limit');
    let odd=0,most=0,at=0,min=0,max=0,mind=0,carry=0,rowmin=0;
    for(let e of E)count[e]=0;
    for(let v of V)sumcount[v]=0;
    for(let t of tri)if(c[t]&1){odd++;for(let e of of2[t])count[e]++;for(let v of of1[t])sumcount[v]++;}
    if(odd>4*left)return;
    for(let v of V)dmin[v]=dmax[v]=rows[v];
    for(let e of E){
       let o=count[e]>>1,n=c[e],lo=lower[e]+1,hi=upper[e]+1;
       let dl=n+o;if(dl>4*hi+1)return;
       if(dl>1)lo=1;
       if(lo>hi)return;
       if(!o&&n!==4*lo&&n!==4*lo+1){dl=n+3;if(dl>4*hi+1)return;if(dl>1)lo=1;if(lo>hi)return;}
       let m=Math.max(dl,4*lo)-n,M=4*hi+1-n;
       if(!o&&M<3)M=0;
       if(m>M||m>left)return;
       
       min+=lo;max+=hi;mind+=m;carry+=M;
       let x=e&-e,y=e^x;
       dmin[x]+=lo;dmin[y]+=lo;dmax[x]+=hi;dmax[y]+=hi;
       cap[e]=M;alo[e]=lo;ahi[e]=hi;
    }
    if(min>need||max<need||mind>6*left||carry<6*left)return;
    for(let v of V){
       let l=Math.max(2*Math.max(6,dmin[v])-4-c[v],Math.ceil(sumcount[v]/3),0),h=Math.min(2*dmax[v]-4-c[v],left);
       if((l+c[v])&1)l++;
       if(l>h)return;
       rowmin+=l;cap[v]=h;
    }
    if(rowmin>4*left)return;
    for(let t of tri){
       let n=0,m=0;for(let e of of2[t]){n+=alo[e];m+=ahi[e];}
       let req=2*(n-2-upper[t])-c[t],lim=2*(m-2-lower[t])-c[t];
       if(req>left||lim<0)return;
       cap[t]=lim;
    }
    if(!left){check();return;}
    if(!odd&&left<5)return;
    let best=999,br=0;
    if(odd){
      for(let t of tri)if(c[t]&1){
         let h=0;
         next:for(let q of Qof[t]){
           if(seen[q])continue;
           for(let x of of1[q])if(!cap[x])continue next;
           for(let e of of2[q])if(!cap[e])continue next;
           for(let y of of3[q])if(!cap[y])continue next;
           if(++h>=best)break;
         }
         if(!h)return;if(h<best){best=h;br=t;}
      }
    }
    let not=[];
    outer:for(let q of (br?Qof[br]:quad)){
       if(seen[q])continue;
       for(let x of of1[q])if(!cap[x])continue outer;
       for(let e of of2[q])if(!cap[e])continue outer;
       for(let y of of3[q])if(!cap[y])continue outer;
       not.push(q);
    }
    for(let q of not){
        qf[q]=1;seen[q]=1;chosen.push(q);
        for(let x of of1[q])c[x]++;for(let x of of2[q])c[x]++;for(let x of of3[q])c[x]++;
        rec(left-1);
        for(let x of of1[q])c[x]--;for(let x of of2[q])c[x]--;for(let x of of3[q])c[x]--;
        qf[q]=0;chosen.pop();
    }
    for(let q of not)seen[q]=0;
 }
 rec(qtotal);
 return lives;
}

function start(a,b,G,D){
 let c=new Int8Array(2048),lo=new Int8Array(2048),hi=new Int8Array(2048),ac=new Int8Array(2048);
 for(let x of A){let p=a.F[x],q=b.F[x],f=p+q+D[x];lo[x]=-1-Math.min(0,p,q,f);hi[x]=1-Math.max(0,p,q,f);}
 for(let t of tri)c[t]=a.C[t]+b.C[t];
 for(let e of E){
   c[e]=G[e]+a.C[e]+b.C[e];
   hi[e]=Math.min(hi[e],0);lo[e]=Math.max(lo[e],-1);
 }
 for(let v of V){
   c[v]=-2*D[v]+2+a.C[v]+b.C[v];ac[v]=!!(v&a.act)+!!(v&b.act);
 }
 return {ac,c,lo,hi};
}

function step(a,b,G,D,limit=1e8){
 let stats={limit,roots:0,calls:0,tries:0,pass:0,tail:0,nodes:0,leaves:0,hits:0};
 let {ac,c,lo,hi}=start(a,b,G,D);
 function go(m,need,qtotal,lo,hi,seen){
   if(++stats.calls>stats.limit)throw Error("limit");
   if(qtotal<0||need<0)return;
   let required=seen,open=0,rem=m&~(P|a.u|b.u),best=0,wt=0;
   for(let t of tris[m])open+=c[t]&1;
   if(open>4*qtotal)return;
   for(let e of edges[m]){
      let n=c[e],o=0,l=1+lo[e],h=1+hi[e];
      for(let j of vertices[m&~e])o+=c[e|j]&1;
      if(n+(o>>1)>4*h+1||n<4*l-qtotal||!o&&n<4*l&&qtotal<3)required|=e;
      if(!o&&n+(o>>1)<=4*h+1&&n!==0&&n!==1&&n!==4&&n!==5&&n+3>4*h+1)required|=e;
   }
   if(required)return;
   rem&=~required;
   if(!rem){
     for(let r of [0]){
        stats.tail++;
        let h=tail(c,ac,lo,hi,stats,m,r,need,qtotal);
        if(h.length)throw Error("live "+JSON.stringify(h[0]));
     }
     return;
   }
   for(let u of vertices[rem]){
      let d=c[u];
      if(!best||d>wt){best=u;wt=d;}
   }
   let u=best;
   choices(u,m,c,ac,lo,hi,(W,F,J,H)=>{
      stats.tries++;
      if(F.length>qtotal||Y[H]>need)return;
      let t=new Int8Array(M);t[0]=-1;
      for(let y of vertices[H])t[y]=1;
      for(let e of edges[W])if(J[e])t[e]=-1;
      for(let z of F)t[z]=1;
      for(let x of vertices[W])for(let y=W^x;;y=(y-1)&(W^x)){
         t[y|x]+=t[y];if(!y)break;
      }
      let low=new Int8Array(M),high=new Int8Array(M);
      for(let x=W;;x=(x-1)&W){
         low[x]=Math.max(lo[x],lo[x|u]-t[x]);
         high[x]=Math.min(hi[x],hi[x|u]-t[x]);
         if(low[x]>high[x])return;
         if(!x)break;
      }
      stats.pass++;
      for(let j of vertices[H])ac[j]++;
      for(let q of F){for(let e of edges[q])c[e]++;for(let v of vertices[q])c[v]++;c[q]++;}
      go(W,need-Y[H],qtotal-F.length,low,high,required);
      for(let q of F){for(let e of edges[q])c[e]--;for(let v of vertices[q])c[v]--;c[q]--;}
      for(let j of vertices[H])ac[j]--;
   });
   
 }
 try{for(let k of [1,2])go(2047,48+k-Y[a.act]-Y[b.act],44+(G.reduce((x,y)=>x+y,0)-4)+k-2*(Y[a.act]+Y[b.act]),lo,hi,0);}
 catch(x){if(x.message!=='limit')throw x;stats.cut=1;}
 if(stats.cut)throw Error("limit");delete stats.limit;delete stats.roots;return stats;
}



function pairsOf(examples,sy){
 let id=new Map(examples.map((x,i)=>[x.join(),i])),ind=examples.map(()=>-1),src=[],fix=[];
 function image(i,p){
    let [u,a,...Q]=examples[i],j=id.get([p[u],p[a],...Q.map(t=>p[t]).sort((a,b)=>a-b)].join());
    if(j===undefined)throw Error("missing");
    return j;
 }
 for(let i=0;i<examples.length;i++)if(ind[i]<0){
   let fs=[];for(let p of sy){let j=image(i,p);ind[j]=i;if(i===j)fs.push(p);}
   src.push(i);fix.push(fs);
 }
 return src.map((i,q)=>{
   let seen=new Set(),to=[];
   for(let j=0;j<examples.length;j++)if(ind[j]>=i&&!seen.has(j)){
      to.push(j);for(let p of fix[q])seen.add(image(j,p));
   }
   return [i,to];
 });
}
function analyze(g,from=0,until=1e4,cb){
 let sy=group(g),{val,examples}=solver(g,sy),pairs=pairsOf(examples,sy);
 let {dark,G,D,pair}=setup(g,examples),rows=[];
 for(let ix=from;ix<Math.min(pairs.length,until);ix++){
    let [i,to]=pairs[ix],a=dark[i],rec={ix,i,raw:to.length,early:0,match:0,calls:0,tries:0,pass:0,tail:0,nodes:0,leaves:0,hits:0};
    for(let j of to){
       let b=dark[j];
       if(!early(a,b,G,D))continue;
       rec.early++;
       if(!pair(a,b))continue;
       rec.match++;
       let h=step(a,b,G,D);
       for(let k in h)rec[k]+=h[k];
    }
    rows.push(rec);if(cb)cb(rec);
 }
 return {pos:g.pos,val,sy:sy.length,labeled:examples.length,first:pairs.length,rows};
}
function main(i,from,until,cb){
 let gs=graphs();
 if(i!==undefined)return analyze(gs[i],from,until,cb);
 return gs.map(g=>analyze(g));
}
if(typeof module!=='undefined'&&module.exports)module.exports=main;
if(typeof process!=='undefined'&&process.argv&&typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(main(...process.argv.slice(2,5).map(Number))));
main;