"use strict";
const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i)),idx=x=>31-Math.clz32(x&-x),pc=seq(16384,x=>x?x.toString(2).split('1').length-1:0),V=seq(14,i=>1<<i);
function column(R){
 let C=new Uint16Array(14);
 for(let j=0;j<R.length;j++)for(let x=R[j];x;x&=x-1)C[idx(x)]|=1<<j;
 return C;
}
function feasible(R){
 let C=column(R),cost=0;
 for(let j=0;j<14;j++){
   let n=pc[C[j]];
   if(n<R.length-8)return false;
   if(n>4){cost+=n-4;if(cost>4)return false;}
 }
 return true;
}
function color(C,m){
 let g=new Uint16Array(12);
 for(let i=0;i<14;i++)g[pc[C[i]]]|=1<<i;
 let V=[];for(let i=11;i>=0;i--)if(g[i])V.push(g[i]);
 return V;
}
function norm(R){
 let n=R.length,C=column(R),start=color(C,n),perm=[],min=null,full=(1<<n)-1;
 let opp=new Uint16Array(n);
 for(let j=1;j<n;j++)for(let i=0;i<j;i++){
    let v=(1<<i)|(1<<j),equal=true;
    for(let u=R[i]^R[j];u;u&=u-1){
       let y=C[idx(u)]^v;
       if(!C.includes(y)){equal=false;break;}
       let a=0,b=0;for(let w=R[i]^R[j];w;w&=w-1){if(C[idx(w)]===y)a++;if(C[idx(w)]===(y^v))b++;}
       if(a!==b){equal=false;break;}
    }
    if(equal)opp[j]|=1<<i;
 }
 function rec(M,g){
   if(!M){let s=String.fromCharCode(...perm);if(min===null||s<min)min=s;return;}
   let opt=65535,tie=0;
   for(let t=M;t;t&=t-1){
      let j=idx(t);if(opp[j]&M)continue;
      let v=R[j],x=0,r=0;
      for(let m of g){x|=((1<<pc[v&m])-1)<<r;r+=pc[m];}
      if(x<opt){opt=x;tie=1<<j;}
      else if(x===opt)tie|=1<<j;
   }
   let k=perm.length;
   if(min!==null){let cmp=0;for(let i=0;i<k&&!cmp;i++)cmp=perm[i]-min.charCodeAt(i);if(cmp>0||!cmp&&opt>min.charCodeAt(k))return;}
   perm.push(opt);
   for(let t=tie;t;t&=t-1){
      let j=idx(t),v=R[j],ng=[];
      for(let m of g){if(m&v)ng.push(m&v);if(m&~v)ng.push(m&~v);}
      rec(M^(1<<j),ng);
   }
   perm.pop();
 }
 rec(full,start);return min;
}
function grow(Rs,limit=Infinity){
 let t=Date.now(),M=new Set(),steps=0,valid=0,H={};
 for(let R of Rs){
   let C=column(R),K=0,g=0;
   for(let i=0;i<14;i++)if(C.indexOf(C[i])===i)K|=1<<i;
   let seen=new Set(R);
   for(let r of R)for(let x=r&K;x;x&=x-1)for(let y=K&~r;y;y&=y-1){
      let u=(r^(x&-x))|(y&-y);
      if(seen.has(u))continue;seen.add(u);steps++;
      R.push(u);
      if(feasible(R)){
           valid++;
           let h=norm(R);if(!M.has(h)){
             M.add(h);
             let z=R.length;
             H[z]=(H[z]||0)+1;
           }
      }
      R.pop();if(M.size>limit)return {cut:true,M,H,steps,valid};
   }
 }
 let A=Array.from(M,s=>Array.from(s,c=>c.charCodeAt(0)));
 return {A,H,n:A.length,steps,valid,t:Date.now()-t};
}

function plans(){
 let D=[[],[{B:[31]}]];
 for(let i=2;i<=7;i++)D[i]=grow(D[i-1].map(x=>x.B)).A.map(B=>({B}));
 return {D};
}
function secondary(D,p,h){
 let k=p.length,V=[],counts=[],blocks=[],size=0;
 for(let [j,[m,i]]of p.entries()){
    let B=D[m][i].B,C=column(B),x={};
    for(let u=0;u<14;u++){
       let d=pc[C[u]],n=d?pc[B.reduce((a,v,t)=>a|(C[u]>>t&1?v:0),0)]-1:0;
       if(!d)continue;
       let e=0;for(let a=1;a<m;a++)for(let b=0;b<a;b++)if((C[u]>>a&1)&&(C[u]>>b&1)&&pc[B[a]&B[b]]===4)e++;let lbl=[d,n,e],L=x[lbl];
       if(L===undefined){L=x[lbl]=size++;V.push({j,d,n,e});counts.push(0);}
       counts[L]++;
    }
    blocks.push(Object.values(x));
 }
 let id=size++;counts.push(5);blocks.push([id]);
 let choices=[],choice=[],by=seq(size,()=>[]);
 function rec(j,d,t){
    if(j===k){
       for(let v=0;v<=1;v++){
          let u=d+v,match=!v&&((u===4&&choice.some(x=>V[x].e>0))||(u===5&&choice.reduce((a,b)=>a+V[b].e,0)>=3));
          if(u<4||u>8||(match&&t<14-h))continue;
          let I=choice.slice();if(v)I.push(id);
          let r={I,d:u,e:u-4,ix:choices.length,w:choice.reduce((z,x)=>z|1<<V[x].j,0),limit:match?h:15};
          choices.push(r);for(let x of I)by[x].push(r);
       }
       return;
    }
    rec(j+1,d,t);
    for(let i of blocks[j]){
        let r=V[i];if(d+r.d>8)continue;
        choice.push(i);rec(j+1,d+r.d,t+r.n);choice.pop();
    }
 }
 rec(0,0,0);
 let seen=new Map(),calls=0;
 function cover(n,ex){
    calls++;
    if(!n)return !counts.some(Boolean)&&ex===0;
    let key=String.fromCharCode(n,ex,...counts),I=-1,min=1e9;
    if(seen.has(key))return seen.get(key);
    for(let k=0;k<size;k++)if(counts[k]&&by[k].length<min){min=by[k].length;I=k;}
    if(I<0)return false;
    next:for(let q of by[I]){
       if(q.e>ex)continue;
       for(let b of q.I)if(!counts[b])continue next;
       for(let b of q.I)counts[b]--;
       let success=cover(n-1,ex-q.e);
       for(let b of q.I)counts[b]++;if(success){seen.set(key,true);return true;}
    }
    seen.set(key,false);return false;
 }
 let L=[],used=[],hist={nodes:0,filled:0,sample:[]};
 function go(n,ex,prev,lo){
    hist.nodes++;
    
    for(let i=0;i<L.length;i++)if(L[i].limit!==15){
       let t=0;for(let x=L[i].w;x;x&=x-1)for(let a of blocks[idx(x)])t+=counts[a];
       if(n-t+used[i]>=L[i].limit)return;
    }
    if(!cover(n,ex))return;
    if(!n){
       hist.filled++;if(hist.sample.length<1)hist.sample.push(L.map(i=>i.I));return;
    }
    let I=-1,min=1e9;for(let k=0;k<size;k++)if(counts[k]&&by[k].length<min){min=by[k].length;I=k;}
    next:for(let q of by[I]){
       if(q.e>ex||I===prev&&q.ix<lo)continue;
       for(let b of q.I)if(!counts[b])continue next;
       let miss=0;
       for(let j=0;j<L.length;j++)if(!(q.w&L[j].w)){
          if(++miss>=q.limit||used[j]+1>=L[j].limit)continue next;
       }
       for(let j=0;j<L.length;j++)if(!(q.w&L[j].w))used[j]++;
       for(let b of q.I)counts[b]--;
       L.push(q);used.push(miss);go(n-1,ex-q.e,I,q.ix);used.pop();L.pop();
       for(let b of q.I)counts[b]++;
       for(let j=0;j<L.length;j++)if(!(q.w&L[j].w))used[j]--;
    }
 }
 go(14,4,-1,0);
 return {hist,calls,V,size};
}
function capacity(B){
 let r=new Map();for(let s of B)for(let x=s;x;x&=x-1){let q=s^(x&-x);r.set(q,(r.get(q)||0)+1);}
 return [...r].filter(([q,n])=>n>=2).map(([q,n])=>({q,c:Math.min(2,n>>1)}));
}
function cap(Q){return Q.reduce((n,y)=>n+y.c,0);}
function review(p,D,H,h){
 let raw=p.reduce((a,[m,i])=>a+cap(capacity(D[m][i].B)),0);
 if(raw<7)return null;H[1]++;
 let q=secondary(D,p,h);H[2]+=q.calls;if(q.hist.nodes===1)return null;H[3]++;
 return {p:p.slice(),raw,calls:q.calls,hist:q.hist};
}
function run(h=3){
 let {D}=plans(),p=[],rows=[],H={};
 function gen(n,m){
   if(!n){
      if(p.length<5)return;
      let key=p.map(v=>v[0]).join(''),u=H[key]??=[0,0,0,0];u[0]++;
      let r=review(p,D,u,h);if(r)rows.push(r);return;
   }
   for(let k=Math.min(n,m);k>=1;k--)for(let j=k===m&&p.length?p[p.length-1][1]:0;j<D[k].length;j++){
      p.push([k,j]);gen(n-k,k);p.pop();
   }
 }
 gen(11,7);
 return {roots:D.map(L=>L.length),H,rows};
}
if(typeof module!=='undefined'&&module.exports)module.exports=run;
run;