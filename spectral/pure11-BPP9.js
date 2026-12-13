'use strict';
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const first=x=>31-Math.clz32(x&-x);
const arr=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i));
function trees(r){
 let T=[[0]];for(let n=1;n<r;n++){
   let M=new Map();
   for(let A of T)for(let j=0;j<n;j++){
     let B=[...A,1<<j];B[j]|=1<<n;
     function code(i,p){
        let a=[];for(let t=B[i]&~(1<<p);t;t&=t-1)a.push(code(first(t),i));return '('+a.sort().join('')+')'
     }
     let v=arr(n+1,i=>code(i,30)).sort()[0];
     M.set(v,B);
   }
   T=[...M.values()]
 }return T
}
function options(T){
 let n=T.length,L=[],E=[];
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if((T[i]>>j)&1){E.push([i,j])};
 for(let m=1;m<(1<<n)-1;m++){
   let d=pop(m),t=d,w=0;
   for(let k=0;k<E.length;k++){
      let [i,j]=E[k];if(!(m>>i&1))continue;
      if(m>>j&1){if(i<j)t--}else w|=1<<k
   }
   L.push({w,d,t,m,width:pop(w)});
 }
 return L;
}

function profiles(){
 let keys=new Set(),counts={},stats=[0,0,0];
 function stage(z,a,c,b,M,V){
   let y=a+c,L=30-y+z+b-M,types=[];
   for(let [w,k]of [[3,z],[5,a],[6,c],[4,3-y],[1,5-z-a],[2,5-z-c],[0,1+y+z-b]])
     for(let i=0;i<k;i++)types.push(w);
   if(types.length!==14-b)throw Error('type');
   let F=[];
   V.forEach((R,j)=>{for(let t=R;t;t&=t-1){let i=first(t);F[i]=(F[i]||0)|(1<<j)}});
   let J=[0,...new Set(F)],cap=J.map(m=>F.filter(q=>q===m).length);
   let base=[8,6,6,3,4,3,3],low=[4,3,3,2,3,2,2];
   let H=types.map(w=>{
     let A=[];
     for(let d=low[w];d<base[w]+L;d++)for(let t=1;t<=d;t++){
       let q=d+t-base[w];if(q<0||q>L)continue;
       if(!w&&(d===4&&t!==4||d===5&&t<3))continue;
       for(let i=0;i<J.length;i++){
         let m=J[i],du=d-pop(m),tu=t-!!m;
         if(du<0||tu<+(du>0)||tu>du)continue;
         A.push({w,d,t,q,i,m,du,tu});
       }
     }
     return A;
   });
   let R=[],vis=0;
   function go(i,start,d,l,h){
     stats[0]++;
     if(d<0||l<0||h>types.length-i)return;
     if(i===types.length){
       if(d||l||h)return;
       stats[1]++;vis++;
       let A=[...Array(b).fill(61)];
       for(let X of R)if(X.du)A.push(X.du*10+X.tu);
       keys.add([11-V.length,...A.sort((x,y)=>x-y)].join(' '));
       return
     }
     next:for(let k=start;k<H[i].length;k++){
       let X=H[i][k];if(X.q>l||X.i&&!cap[X.i])continue;
       for(let Y of R){
          let w=X.w&Y.w;
          if((w===1||w===2)&&!(X.m&Y.m)&&(!X.du||!Y.du))continue next;
       }
       R.push(X);
       if(X.i)cap[X.i]--;
       go(i+1,types[i]===types[i+1]?k:0,d-X.d,l-X.q,h-!!X.i);
       if(X.i)cap[X.i]++;
       R.pop();
     }
   }
   go(0,0,55-6*b,L,F.length);
   if(vis)counts[[z,a,c,b,M,V[V.length-1]].join(':')]=vis;
 }
 for(let z of [3,4])for(let a=0;a<=5-z;a++)for(let c=a;c+a<=3&&c<=5-z;c++){
    let y=a+c;
    for(let b=7+y-z;b<=Math.min(2+z,1+y+z);b++)for(let M=37;M<=30-y+z+b;M++)
      for(let V of [[31,47],[31,47,87],[31,47,55]])stage(z,a,c,b,M,V);
 }
 stats[2]=keys.size;
 return {stats,counts,keys:[...keys].sort()}
}
function board(B,S){
 let n=B.length,R=new Map();
 for(let p of B)for(let x=p;x;x&=x-1){
   let q=p^(x&-x);R.set(q,(R.get(q)||0)+1);
 }
 let Q=[];for(let [q,k] of R)if(k>=2){if(k>3)throw Error('mult');Q.push(q)}
 let F=Q.map(q=>{let W=[];for(let x=q;x;x&=x-1)W.push(q^(x&-x));return W});
 let H=new Int8Array(1<<14),I=new Int16Array(1<<14);
 if(Q.length>14)throw Error('width');
 F.forEach((W,j)=>W.forEach(t=>I[t]|=1<<j));
 function can(m,d){
   if(!m)return true;
   if(d<=0)return false;
   if(pop(m)<=d)return true;
   let j=first(m);
   for(let t of F[j])if(H[t]===1&&(I[t]&m)!==(1<<j)&&can(m&~I[t],d-1))return true;
   return can(m^(1<<j),d-1)
 }
 function rec(i,m){
   S[0]++;
   let f=Q.length-i;
   if(pop(m)+f<n-1)return;
   if(n-2>=f&&can(m,n-2-f)){S[1]++;return}
   if(!f){S[2]++;return}
   avoid:for(let x of F[i]){
      if(H[x]===1)continue;
      for(let t of F[i])if(t!==x&&H[t]===-1)continue avoid;
      let touched=[];
      for(let t of F[i])if(!H[t]){H[t]=t===x?-1:1;touched.push(t)}
      rec(i+1,m|(1<<i));
      for(let t of touched)H[t]=0;
   }
   rec(i+1,m);
 }
 rec(0,0);
}
function table(T){
 let n=T.length,E=2*(n-1),L=arr(E,()=>[]),cache=[];
 for(let z of options(T))for(let u=z.w;u;u&=u-1)L[first(u)].push(z);
 for(let X of L)X.sort((a,b)=>a.width-b.width);
 return function candidates(m){
   let C=cache[m];if(C)return C;
   C=[];for(let x of L[first(m)])if((x.w&m)===x.w)C.push(x);
   cache[m]=C;return C;
 }
}
function check(T,candidates,profile,cb){
 let n=T.length,A=profile,N=A.length,excess=A.reduce((s,a)=>s+(a/10|0)-a%10,0)-4*(n-1);
 if(A.some(x=>(x/10|0)>=n))throw Error('universal column');
 let sum=A.reduce((s,a)=>s+(a/10|0),0);if(sum!==5*n)throw Error('area');
 let W=arr(n,()=>[]),cap=new Int8Array(n*10),path=new Int16Array(N),role=new Int16Array(N);
 for(let q of A)if(!cap[q]++){W[q/10|0].push(q)}
 let s=[0,0,0,0,0];
 function link(m,X){
    let t=0;for(;m;){
      t++;
      let R=m&-m;m^=R;
      while(R){let h=X[first(R)]&m;m^=h;R=(R&(R-1))|h}
    }
    return t;
 }
 function leaf(){
   s[1]++;
   let B=arr(n,()=>0);
   for(let i=0;i<N;i++)for(let k=path[i];k;k&=k-1)B[first(k)]|=1<<i;
   if(B.some(x=>pop(x)!==5))throw Error('row sum');
   if(new Set(B).size<n)return;
   s[2]++;
   let X=arr(n,()=>0),M=new Map();
   for(let i=0;i<n;i++)for(let j=0;j<i;j++){
      let p=B[i]&B[j];if(pop(p)!==4)continue;
      X[i]|=1<<j;X[j]|=1<<i;M.set(p,(M.get(p)||0)|(1<<i)|(1<<j));
   }
   for(let i=0;i<N;i++)if(link(path[i],X)!==role[i]%10)return;
   s[3]++;
   let K=0;for(let m of M.values())K+=Math.min(2,pop(m)>>1);
   if(K<n-1)return;
   s[4]++;
   cb(B,X,M,K);
 }
 function dfs(mask,i,left,g){
   s[0]++;
   if(i===N){if(!mask)leaf();return}
   if(!mask)return;
   let C=candidates(mask);
   for(let j=0;j<C.length;j++){
     let z=C[j];if(z.width>left+1)break;
     let U=W[z.d];
     for(let k=0;k<U.length;k++){
       let q=U[k];if(!cap[q])continue;
       let c=z.t-q%10;if(c<0||c>g)continue;
       cap[q]--;path[i]=z.m;role[i]=q;
       dfs(mask^z.w,i+1,left+1-z.width,g-c);
       cap[q]++;
     }
   }
 }
 dfs((1<<(2*(n-1)))-1,0,2*(n-1)-N,excess);return s;
}
function solve(){
 let projection=profiles(),P=projection.keys,summary=[];
 for(let r=8;r<=9;r++){
   let A=P.map(x=>x.split(' ').map(Number)).filter(v=>v[0]===r).map(v=>v.slice(1)),S=arr(5,()=>0),T=trees(r),work=[0,0,0];
   let K={};
   for(let G of T){
      let F=table(G);
      for(let V of A){
        let z=check(G,F,V,(B,X,M,k)=>{
           let w=[...M.values()].map(m=>pop(m)).sort().join('');
           K[w]=(K[w]||0)+1;board(B,work);if(work[2])throw Error("local survivor")
        });
        z.forEach((v,i)=>S[i]+=v)
      }
   }
   summary.push({r,trees:T.length,profiles:A.length,S,K,work})
 }
 return {projection,summary}
}
if(typeof module!=="undefined")module.exports=solve;
solve