'use strict';
// Local support profiles of connected families of size at most four.
function profiles(R, near) {
  let k=R.length,N=R.reduce((x,y)=>x|y,0),M=Object.create(null);
  for(let r of R)for(let m=r;m;m&=m-1){let q=r^(m&-m);M[q]=(M[q]||0)+1}
  let K=Object.values(M).reduce((s,w)=>s+Math.floor(w/2),0);
  if(K>=k-1){
    let roles=[];
    for(let m=N;m;m&=m-1) {
      let v=m&-m,B=R.filter(r=>r&v),d=B.length,t=0;
      while(B.length){
        t++;let C=[B.pop()];
        for(let j=0;j<C.length;j++)B=B.filter(r=>{let q=r&C[j];for(let h=0;h<3;h++)q&=q-1;if(q){C.push(r);return false}return true})
      }
      roles.push(100*d+10*t+(k===2&&d===2?1:0));
    }
    near[k].add(roles.sort((a,b)=>a-b).join(','));
  }
  if(k<4)for(let r of R)for(let m=r;m;m&=m-1)for(let p=1;p<=N+1;p*=2)if(!(r&p)){
    let E=(r^(m&-m))|p;
    if(!R.includes(E))profiles([...R,E],near)
  }
}
function verify(){
let near=[0,new Set(),new Set(),new Set(),new Set()];
profiles([31],near);
for(let k=1;k<=4;k++)near[k]=Array.from(near[k],s=>s.split(',').map(Number));
let ledger=[];
const deg=r=>Math.floor(r/100),cnt=r=>Math.floor(r/10)%10;
function run(G,roles,u,a,b,c){
 let z=a+b+c,k=G.length,M=roles.flat().reduce((s,v)=>s+deg(v)-cnt(v),0);
 let types=[];for(let [w,n] of [[3,a],[5,b],[6,c],[7,u],[1,5-u-a-b],[2,5-u-a-c],[4,5-u-b-c],[0,z+2*u-1]])for(let i=0;i<n;i++)types.push(w);
 if(types.length!==14)throw Error('invalid');
 let lim=[8,6,6,3+(a+u<=2),6,3+(b+u<=2),3+(c+u<=2),2];
 let budget=110-types.reduce((s,w)=>s+lim[w],0)-M;
 if(budget<0)return;
 let exact=G.reduce((s,n)=>s+(n<0?-n:n-1),0)===9;
 let R=roles.map(L=>[0,...new Set(L)]),mult=roles.map((L,i)=>R[i].map(w=>L.filter(z=>z===w).length));
 let opt=Array.from({length:8},()=>[]),need=[];
 function enumerate(i,d,t,h,bits,core,full){
   if(i===k){
      if(exact&&h>4)return;
      for(let w=0;w<8;w++){
         let loss=d+t-lim[w];if(loss<0||loss>budget)continue;
         if(!w&&(d<4||d===4&&t!==4||d===5&&t<3))continue;
         if((w===1||w===2||w===4)&&(d<3||core&&d<4))continue;
         if((w===3||w===5||w===6)&&d<2)continue;
         if((w===3||w===5||w===6)&&t===1&&full&&d<=3)continue;
         if(w===7&&!d)continue;
         opt[w].push({d,t,h,bits,core,loss,r:need.slice()});
      }
      return
   }
   R[i].forEach((v,z)=>{
      need[i]=z;
      enumerate(i+1,d+deg(v),t+cnt(v),h+v%10,bits|(v?1<<i:0),core||(G[i]<0&&deg(v)===-G[i]),full||(G[i]<0&&!!v))
   });
 }
 enumerate(0,0,0,0,0,false,false);
 let L=[],stats=[0,0,0,0,0],last=[];
 for(let p of [1,2,4])last[p]=types.reduce((s,w,i)=>w&p?i:s,-1);
 function visit(v,start,s){
   stats[0]++;if(v===z+u)stats[1]++;if(v===15-z-2*u)stats[2]++;
   if(v===14){
     if(s||mult.some(X=>X.some(n=>n)))return;
     stats[3]++;
     for(let i=0;i<k;i++)if(Math.abs(G[i])>=3){
     let use=X=>deg(R[i][X.r[i]]);
     for(let group of [3,5,6]){
       let tight=0,tips=0;
       L.forEach((x,j)=>{
         if(types[j]===group&&x.d===2&&x.t===1&&use(x)===2)tight++;
         if(use(x)===1&&[1,2,4].includes(types[j]&group))tips++;
       });
       if(tight>=2&&tips&&tight+tips>3)return
     }
   }
     stats[4]++;
     return;
   }
   let w=types[v],O=opt[w];
   outer:for(let e=start;e<O.length;e++){
      let r=O[e];if(r.loss>s)continue;
      for(let i=0;i<k;i++)if(r.r[i]&&!mult[i][r.r[i]])continue outer;
      for(let i=0;i<v;i++){
         let m=w&types[i];
         if((m===1||m===2||m===4)&&!(r.bits&L[i].bits))continue outer;
      }
      for(let p of [1,2,4])if(v===last[p]){
         let P=[...L.filter((x,i)=>types[i]&p),r];
         for(let i=0;i<k;i++){
            let V=P.map(r=>deg(R[i][r.r[i]])),num=c=>V.filter(w=>w===c).length;
            if(G[i]===1&&num(1)===5)continue outer;
            if(G[i]===2&&num(2)===4&&num(1))continue outer;
            if(G[i]===-3&&num(3)+Math.min(2,num(2))>=4)continue outer;
            if(G[i]===-4&&num(4)===3&&num(2))continue outer;
         }
      }
      L.push(r);for(let i=0;i<k;i++)if(r.r[i])mult[i][r.r[i]]--;
      visit(v+1,w===types[v+1]?e:0,s-r.loss);
      for(let i=0;i<k;i++)if(r.r[i])mult[i][r.r[i]]++;
      L.pop()
   }
 }
 visit(0,0,budget);
 ledger.push([G,[u,a,b,c],M,budget,stats]);
}
for(let G of [[-3,-3,-3,1,1],[-3,-3,-3,2],[-3,-3,-4,1],[-3,-3,3,2],[-3,-3,4,1],[-3,-4,2,2],[-3,-4,3,1],[-4,-4,2,1]]){
 function add(T){
   if(T.length===G.length){
     for(let u=0;u<=4;u++)for(let a=0;a+u<=4;a++)
     for(let b=a;b+u<=4;b++)for(let c=b;c+u<=4&&b+c+u<=5;c++)if(a+b+c+2*u>=1)run(G,T,u,a,b,c);
     return
   }
   let k=G[T.length];if(k<0)add([...T,[...Array(3).fill(-101*k+10),...Array(-k).fill(211)]]);
   else for(let L of near[k])add([...T,L])
 }
 add([])
}
return {near,ledger}
}
if(typeof module!=='undefined')module.exports=verify;
verify