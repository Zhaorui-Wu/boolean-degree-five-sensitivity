'use strict';
// Full integer check for all-active 666, one marked positive double.
// Input is four explicit multiplier rows, not the generator that proposed them.
function audit666(V){
 const N=4096,H=512,C=19661,mark=[1024,2048,4096],U=7168;
 const wt=Array.from({length:8192},(_,i)=>i?i.toString(2).split('1').length-1:0);
 const chi=(m,x)=>1-2*(wt[m&x]&1);
 const req=(q,z)=>{if(!q)throw Error(z)};
 req(V.length===4,'rows');
 // Outer spectrum: subtract the baseline 1 at singletons, negate cubic coefficients.
 // Keep exact cost and sum. No slot permutation or sorting.
 function layer(P,target){
    let base=10,h=target+21,D=Array(11*h).fill(Infinity);D[base]=0;
    for(let p of P){
       let E=Array(D.length).fill(Infinity);
       for(let i=0;i<D.length;i++)if(D[i]!==Infinity){
          let j=i%h;
          for(let w=-4;w<=5;w++){
             let pos=j+w,k=i+w+h*w*(w-1)/2;
             if(pos<0||pos>=h||k>=D.length)continue;
             E[k]=Math.min(E[k],D[i]+w*p);
          }
       }
       D=E;
    }
    return Array.from({length:11},(_,c)=>D[c*h+base+target]);
 }
 // A negative unit or a single positive double, and a prescribed number of positive units.
 function inner(P,np,nm,nd){
    let d=np+1,a=d*(nm+1),D=Array(a*(nd+1)).fill(Infinity);D[0]=0;
    for(let p of P){
       let E=D.slice();
       for(let i=0;i<D.length;i++)if(D[i]!==Infinity){
          if(i%d<np)E[i+1]=Math.min(E[i+1],D[i]+p);
          if(i%a<a-d)E[i+d]=Math.min(E[i+d],D[i]-p);
          if(i+a<D.length)E[i+a]=Math.min(E[i+a],D[i]+2*p);
       }
       D=E;
    }
    return D.at(-1);
 }
 const truth=(k,u)=>k===0?u===0:k<3?u===1:k<=11?true:k<14?u===0:u===1;
 return V.map((G,index)=>{
    req(G.length===N+H&&G.every(g=>Number.isSafeInteger(g)&&Math.abs(g)<=60000000),'multiplier');
    let s=1+(index&1),linked=index<2;
    let q=[],Y=[];
    for(let y=0;y<8192;y++){
       if(!(y&512))Y.push(y);
       if(wt[y]!==4||!(y&U))continue;
       let yes=linked?mark.every((m,j)=>wt[y&(m|[16,8,2][j])]===1)&&wt[y&5]===1:
                 wt[y&U]===2&&wt[y&5]===1&&wt[y&10]===1;
       if(yes)q.push(y);
    }
    req(q.length===(linked?14:12)&&Y.length===N,'octahedra');
    let fixed=Y.map(y=>q.reduce((sum,w)=>sum+chi(y,w),0)),truthMin=0;
    for(let i=0;i<H;i++){
       let least=Infinity;
       for(let diff=-1;diff<=1;diff++){
          let r=16*diff-fixed[i],cost=8*(C*r-G[i])*r;
          for(let j=i;j<N;j+=H){
             let k=wt[Y[j]],w=Infinity;
             for(let u=0;u<2;u++)for(let v=0;v<2;v++)
                if(truth(k,u)&&truth(k+1,v)&&16*(v-u)===r+fixed[j])
                   w=Math.min(w,-16*(1-u-v)*G[H+j]);
             cost+=w;
          }
          least=Math.min(least,cost);
       }
       truthMin+=least;
    }
    req(Number.isSafeInteger(truthMin),'truth');
    let center=[[],[],[],[],[]],outer=[[],[],[],[],[],[]];
    for(let m=0;m<8192;m++){
       let k=wt[m],w=0;
       if([0,2,4].includes(k)&&m<1024){
          for(let i=0;i<H;i++)w+=8*G[i]*chi(i,m);
          center[k].push(w);
       }else if([1,3,5].includes(k)){
          for(let i=0;i<N;i++)w+=G[H+i]*chi(Y[i],m);
          outer[k].push(k===3?-w:w);
       }
    }
    req(center[2].length===45&&center[4].length===210&&outer[1].length===13&&
        outer[3].length===286&&outer[5].length===1287,'slots');
    let A=layer(outer[1],3-s),B=layer(outer[3],84-2*s),D=layer(outer[5],68-s),cases=[];
    for(let n of [3,4]){
       let cost=13-n,best=Infinity;
       for(let a=0;a<=cost;a++)for(let b=0;b+a<=cost;b++)
          best=Math.min(best,A[a]+B[b]+D[cost-a-b]);
       best+=outer[1].reduce((x,y)=>x+y,0);
       let cen=s*center[0][0]+inner(center[2],0,20+2*s,0)+inner(center[4],34+s+n-q.length,n,1),
           energy=56+6*s+2*n-q.length,
           gap=truthMin+cen+best-N*C*energy;
       req(Number.isSafeInteger(gap)&&gap>0,'failed');
       cases.push({n,cost,energy,center:cen,outer:best,gap});
    }
    return {linked,s,q,truthMin,cases,minimum:Math.min(...cases.map(c=>c.gap))};
 })
}
if(typeof module!=='undefined'&&module.exports)module.exports=audit666;
audit666;