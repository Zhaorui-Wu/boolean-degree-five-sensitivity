// One negative unit, two doubled positives. Cases requiring a search only.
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


function verify(){
 let ledger=[];
 for(let h=0;h<=2;h++){
   let C=[];
   let {log}=linkCases(1,h,{keep:c=>C.push(c)});
   let placements=0,fresh=0,passing=0;
   for(let c of C){
     let O=c.faces.filter(t=>t!==7);
     // J is the doubled marked triangle in this link, U=J outside the negative.
     let J=c.dbl,U=J&~7;
     for(let b=h;b<3;b++){
       placements++;
       if(O.some(f=>(f&U)&&pop(f&J)>=2))continue;
       fresh++;
       if(O.some(f=>(f&U)&&(f&(1<<b))))continue;
       passing++;
     }
   }
   ledger.push({h,log,placements,fresh,passing});
   if(passing)throw Error("surviving case");
 }
 return ledger;
}
console.log(JSON.stringify(verify()));
