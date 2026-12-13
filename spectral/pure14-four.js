
const pc=x=>{let v=0;while(x){x&=x-1;v++;}return v;};
function signedO(){
 const est=[],inc=Array(7).fill(0);
 for(let e=0;e<128;e++)if(pc(e)===2){
   for(let i=0;i<7;i++)if(e>>i&1)inc[i]|=1<<est.length;
   est.push(e);
 }
 const out=[],stats=[];
 for(let f=0;f<1<<15;f++){
   let all=f;
   for(let i=0;i<6;i++)if(pc(f&inc[i])&1)all|=1<<15+i;
   const k=pc(all)-8;if(k<0||k>5)continue;
   const n=k>>1,b=k&1;
   function tryG(neg){
      let tag=-100,v=[],x=0;
      for(let i=0;i<7;i++){
        const h=pc(neg&inc[i]),a=(pc(all&inc[i])>>1)-h;
        if(a>2||a< -1)return;
        const t=10*a+h;
        if(t<tag)return;tag=t;
        v.push(a);if(a===2)x|=1<<i;
      }
      if(pc(x)>3) return;
      const G=new Int8Array(128);
      for(let j=0;j<21;j++)G[est[j]]=(all>>j&1)-2*(neg>>j&1);
      out.push({k,n,b,v,x,G,all,neg});stats[k]=(stats[k]||0)+1;
   }
   if(!n)tryG(0);
   else for(let y=all;y;y&=y-1){
     let b=y&-y;
     if(n===1)tryG(b);
     else for(let z=y^b;z;z&=z-1)tryG(b|(z&-z));
   }
 }
 return {stats,out};
}
function canonicalO(){
 const {stats,out}=signedO();
 const good=[],sizes=Array(6).fill(0);
 for(let g of out){
   const {G,v}=g;
   const tag=v.map((a,i)=>10*a+G.reduce((s,x,e)=>s+((x<0)&&(e>>i&1)),0));
   let perm=[0],valid=true,auto=[];
   function visit(j,free){
     if(j===7){
       for(let i=0;i<128;i++)if(G[i]!==G[perm[i]]){
          if(G[i]>G[perm[i]])valid=false;
          return;
       }
       auto.push(perm.slice());return;
     }
     for(let b=free;b&&valid;b&=b-1){
       const u=b&-b,k=31-Math.clz32(u);if(tag[k]!==tag[j])continue;
       for(let m=0;m<1<<j;m++)perm[m|1<<j]=perm[m]|u;
       visit(j+1,free^u);
     }
   }
   visit(0,127);
   if(valid){good.push({...g,auto});sizes[g.k]++;}
 }
 return {stats,sizes,good};
}
function pivotO(cb){
 const {stats,sizes,good}=canonicalO();
 let slots=Array(6).fill(0),aSets=Array(6).fill(0);
 for(let [idx,g] of good.entries()){
   for(let y=g.x;y<128;y++){
     if((g.x&y)!==g.x||pc(y)>3||g.auto.some(P=>P[y]<y))continue;
     const z=3-pc(y),u=(y<<4)|(z===0?0:z===1?1:5);
     slots[g.k]++;
     for(let a=0;a<128;a++){
       if(pc(a)<5||((g.x&~a)!==0))continue;
       let pass=true;
       for(let j=0;j<7;j++)if(!(a>>j&1)&&g.v[j]>=1&&!(y>>j&1))pass=false;
       if(!pass)continue;
       aSets[g.k]++;
       cb({idx,g,u,act:a<<4});
     }
   }
 }
 return {stats,sizes,slots,aSets};
}
function test4(){
 const yr=Array.from({length:11},(_,j)=>1<<j),pairs=[],nodes=[],T=[],slots=Array.from({length:2048},()=>[]),edges=[];
 for(let i=1;i<2048;i++)if(pc(i)===2)pairs.push(i);
 for(let i=1;i<2048;i++)if(pc(i)===3){
    const id=T.length;T.push(i);let E=[],N=[];
    for(let x=i;x;x&=x-1){let b=x&-x;slots[i^b].push(id);slots[b].push(id);E.push(i^b);N.push(b);}
    edges.push(E);nodes.push(N);
 }
 const stat=Array.from({length:6},()=>({calls:0,dfs:0,leaf:0,hits:0})),examples=[];
 const receipt=pivotO(({idx,g,u,act})=>{
  const G=new Int8Array(2048),low=new Int8Array(2048),high=new Int8Array(2048),deg=new Int8Array(2048),d2=new Int8Array(2048),lim=new Int8Array(2048),bits=new Uint8Array(T.length),H=[];
  let l=pc(act)+1,n=2*l-7-g.b;
  if(n<0)return;
  for(let [i,v] of yr.entries()){
    let m=4*!!(act&v)-2*(i<4?-1:g.v[i-4])+!!(u&v);low[v]=Math.max(0,m);high[v]=m+1;
    if(high[v]<0)return;
  }
  for(let e of pairs){
    let m=G[e]=e<16?(-[3,6,12,9].includes(e)):(e&15)?0:g.G[e>>4];
    d2[e]=m-((e&u)===e);
    lim[e]=2*pc(act&e);
    if(d2[e]>lim[e])return;
  }
  const val=stat[g.k];val.calls++;
  function range(){
    const F=new Int16Array(4096);
    F[0]=-1;F[2048]=1;
    for(let [i,v] of yr.entries()){
      F[v]=!!(act&v);F[v|2048]=-(i<4?-1:g.v[i-4]);
    }
    for(let e of pairs){F[e]=-d2[e]/2;F[e|2048]=G[e];}
    F[u]=-1;for(let t of H)F[t]=1;
    for(let i=1;i<4096;i*=2)for(let j=0;j<4096;j+=2*i)for(let p=0;p<i;p++)F[j+i+p]+=F[j+p];
    return F.every(x=>Math.abs(x)<=2);
  }
  function dfs(left){
    if(++val.dfs>1e8)throw Error('bound');
    let min=0,max=0,req=0,open=0,nopen=0,score=-1;
    const count=new Uint8Array(2048);
    for(let e of pairs)if(d2[e]&1){
       const a=e&-e,b=e^a;nopen++;count[a]++;count[b]++;
       const j=deg[a]+deg[b]-high[a]-high[b]+10;
       if(j>score){score=j;open=e;}
    }
    if(nopen>3*left)return;
    for(let v of yr){
      const m=Math.max(low[v]-deg[v],count[v]>>1);
      if(m>left||deg[v]+m>high[v])return;
      min+=m;max+=high[v]-deg[v];if(m)req=v;
    }
    if(3*left<min||3*left>max)return;
    if(!left){
      val.leaf++;if(!range())return;
      val.hits++;examples.push({idx,u,act,Q:H.slice()});return;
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
 });
 return {receipt,stat,examples};
}function join4(z){
 const {good}=canonicalO();
 let groups=[],stats=[];
 for(let r of z.examples){
   const g=good[r.idx];
   const F=new Int8Array(2048),D=new Int8Array(2048);
   F[0]=-1;D[0]=1;
   for(let j=0;j<11;j++){F[1<<j]=r.act>>j&1;D[1<<j]=-(j<4?-1:g.v[j-4]);}
   for(let j=0;j<2048;j++)if(pc(j)===2){
      D[j]=j<16?(-[3,6,9,12].includes(j)):(j&15)?0:g.G[j>>4];
      F[j]=-(D[j]-((r.u&j)===j)+r.Q.filter(t=>(t&j)===j).length)/2;
   }
   for(let t of r.Q)F[t]=1;F[r.u]=-1;
   for(let i=1;i<2048;i*=2)for(let j=0;j<2048;j++)if(i&j){F[j]+=F[i^j];D[j]+=D[i^j];}
   // local symmetry all P dihedral and O automorphism.
   const group=groups[r.idx]??={D,L:new Map()};
   for(let f=0;f<2;f++)for(let a=0;a<4;a++)for(let perm of g.auto){
      let p=[0];for(let j=0;j<4;j++)for(let k=0;k<1<<j;k++)p[k|1<<j]=p[k]|1<<((a+(f?-j:j))&3);
      const map=j=>p[j&15]|perm[j>>4]<<4,u=map(r.u),act=map(r.act),Q=r.Q.map(map).sort((x,y)=>x-y),key=[u,act,...Q].join(',');
      if(!group.L.has(key)){
        let G=new Int8Array(2048);
        for(let j=0;j<2048;j++)G[map(j)]=F[j];
        group.L.set(key,{u,act,Q,F:G});
      }
   }
 }
 let info={},tuples=[];
 const key=(x,y,z,b)=>x+5*y+25*z+125*b+562;
 let valid=new Uint8Array(1125),ok=new Uint8Array(1125);
 for(let f=0;f<256;f++){
    const h=Array.from({length:8},(_,i)=>f>>i&1);
    for(let i=1;i<8;i*=2)for(let j=0;j<8;j++)if(j&i)h[j]-=h[j^i];
    valid[key(h[3],h[5],h[6],h[7])]=1;ok[key(h[3],h[5],0,h[7])]=1;
 }
 for(let [idx,G] of groups.entries())if(G){
   let L=[...G.L.values()],link=Array.from({length:L.length},()=>[]);
   let n=0,m=0;
   for(let [i,t] of L.entries()){
      outer:for(let j=i;j<L.length;j++){
        const u=L[j];
        for(let h=0;h<2048;h++)if(Math.abs(G.D[h])>4||!ok[key(t.F[h],u.F[h],0,G.D[h])])continue outer;
        link[i].push(j);n++;
      }
   }
   for(let [i,t] of L.entries())for(let j of link[i]){
      outer:for(let k of link[j]){
        if(!link[i].includes(k))continue;
        for(let h=0;h<2048;h++)if(!valid[key(t.F[h],L[j].F[h],L[k].F[h],G.D[h])])continue outer;
        m++;if(tuples.length<3)tuples.push([idx,...[i,j,k].map(v=>[L[v].u,L[v].act,L[v].Q])]);
      }
   }
   const h=good[idx].k;
   let p=info[h]??=[0,0,0,0,0,0];p[0]++;p[1]+=L.length;p[2]+=n;p[3]+=m;p[4]+=!!n;p[5]+=!!m;
 }
 return {info,tuples};
}
function main(){
 const z=test4(),joins=join4(z);
 if(joins.tuples.length)throw Error("triple lift");
 return {receipt:z.receipt,stat:z.stat,joins};
}
console.log(JSON.stringify(main()));
