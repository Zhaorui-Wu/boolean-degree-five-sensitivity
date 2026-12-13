
const low=x=>x&-x;
const bits=x=>{let z=[];for(let i=x;i;i&=i-1)z.push(i&-i);return z};
const pop=x=>{let s=0;for(let i=x;i;i&=i-1)s++;return s};
function specs(j){
 const P=(2<<j)-2,V=P|1,edge=bits(P).map((a,i)=>a|(i===j-1?2:a*2)),S=edge.map(e=>e|1),R=V+1;
 let Q=[{key:'0',m:0,X:0,b:0,e:0}];
 for(let m of [-1,2,3]){
   for(let a=0;a<=1;a++)for(let h=0;h+a<=3;h++){
     let p=0;
     if(h===1)p=2;
     else if(h===2&&j>=4)p=10;
     else if(h===3&&j>=6)p=42;
     if(!p&&h||h&&a)continue;
     let X=p|a|(((1<<(3-h-a))-1)*R);
     Q.push({key:[m,a,h].join(':'),m,X,b:0,e:0});
   }
 }
 for(let e of [1,2,R])for(let b of [-3,-2,1,2])Q.push({key:'b'+b+':'+(e===1?'c':e===2?'p':'x'),m:0,X:0,b,e});
 return Q;
}
function pairAux(j,{key,m=0,X=0,b=0,e=0,bb={}},cb){
 const P=(2<<j)-2,V=P|1,edge=bits(P).map((a,i)=>a|(i===j-1?2:a*2)),S=edge.map(e=>e|1),U=V|X|e,N=pop(U^V);
 let total=[0,0,0,0],hist={};
 for(let inactive=0;inactive<=(m===-1||b===-3?N:0);inactive++)for(let L=6;L<=12-j;L++){
   let n=L-(1+N-inactive);
   if(n<0||pop(U)+n>12)continue;
   let Y=((1<<n)*(U+1))-1,B=bits(Y),act=Y&~(P|(((1<<inactive)-1)*(V+1)));
   let target=2*L-4+2*(j+(m===-1)-(m>1)),lo=new Uint8Array(4096),hi=new Uint8Array(4096),cap=new Uint8Array(4096);
   if(j===5&&e===1&&b<0)continue;
   let feasible=true;
   for(let x of B){
      let d=4*!!(x&act)+2*S.filter(t=>t&x).length+2*((m===-1)-(m>1))*!!(x&X);
      let vals=bb[x]!=null?[d-bb[x]]:(j===5&&x===1)?[d]:[d,d+1];
      vals=vals.filter(z=>z===0||z>=3);
      if(!vals.length){feasible=false;break}
      lo[x]=vals[0];hi[x]=vals.at(-1);
   }
   if(!feasible)continue;
   for(let x of B)for(let y of B)if(x<y){
      let p=x|y,z=(Math.min(hi[x],hi[y])&~1);
      if(p&1){
         if(p&P)z=2;
         else z=Math.min(z,4+(m===-1&&!(p&~X)?2:0)-(m>1&&!(p&~X)?2:0));
      }
      cap[p]=edge.includes(p)?2:z;
   }
   let f=[],used=new Uint8Array(4096),deg=new Uint8Array(4096),H=new Uint8Array(4096);
   function push(t,d){
      for(let u=t;u;u&=u-1){let x=u&-u;deg[x]+=d;let p=t^x;
        H[p]+=d;
      }
      if(d>0)f.push(t);else f.pop();used[t]=+(d>0);
   }
   for(let t of S)push(t,1);
   if(m===-1||m===3)push(X,1);
   if(m===2)used[X]=1;
   total[0]++;
   function save(){
      total[2]++;
      let r=f.filter(t=>t&1&&!S.includes(t)&&t!==X).map(t=>t^1),d=0;
      for(let a of r)d|=a;
      let zz=0;for(let x of bits(4095^V)){let w=H[x|1]+(((x&X)&&(X&1))?2*(m>1?1:-1):0);if(!w)zz++}
      let k=[L,zz].join('/');hist[k]=(hist[k]||0)+1;
      cb?.({j,key,m,X,b,e,L,P,V,U,Y,act,neg:S,D:f,r,H});
   }
   function go(A){
      total[1]++;
      let rem=target-f.length,k=0,closed=0,need=4*pop(Y^A),best=-1,forced=0,odd=0,slack=5*pop(Y^A);
      for(let c=A;c;c&=c-1){
         let x=c&-c,u=0,last=0;
         for(let y=A^x;y;y&=y-1){let p=x|(y&-y);if(H[p]&1){u++;if(!last||cap[p]<cap[last])last=p;}}
         odd+=u;
         let g=deg[x],l=lo[x],h=hi[x];
         if(!u){
           if(g>=l){closed|=x;continue}
           if(g+3>h)return;
           if(!forced)forced=x;
           need+=Math.max(3,l-g);slack+=h-g;
         }else{
           let w=Math.max(l-g,u>>1);
           if(g+w>h)return;
           need+=w;slack+=h-g;
           let score=20*(10+g-h)+u;
           if(score>best){best=score;k=last}
         }
      }
      if(need>3*rem||slack<3*rem||odd>6*rem)return;
      if(!rem){if(k||A!==Y)return;save();return}
      let pool=A&~closed,fresh=low(Y^A);
      if(k){
        for(let r=(pool|fresh)&~k;r;r&=r-1){
           let x=r&-r,t=k|x,p=x|low(k),q=t^low(k);
           if(used[t]||deg[x]>=hi[x]||H[p]>=cap[p]||H[q]>=cap[q])continue;
           push(t,1);go(A|x);push(t,-1);
        }
      }else{
         total[3]++;
         if(!forced){
            if(pop(Y^A)<3)return;
            let t=7*fresh;push(t,1);go(A|t);push(t,-1);return;
         }
         let R=(pool&~forced)|fresh;
         for(let u=R;u;u&=u-1){
            let x=low(u),L=(u^x)|(x===fresh?low(Y^(A|x)):0);
            for(let v=L;v;v&=v-1){
               let y=low(v),t=x|y|forced;
               if(used[t]||H[x|forced]>=cap[x|forced]||H[y|forced]>=cap[y|forced]||H[x|y]>=cap[x|y])continue;
               push(t,1);go(A|t);push(t,-1);
            }
         }
      }
   }
   go(U);
 }
 return {key,total,hist};
}



const cubePair=(F,act)=>{
  // F = array [triple mask incl core1 bit or not, signed weight], act includes k0=1 and exterior where true.
  let B=new Int16Array(2048),C=new Int16Array(2048);
  B[0]=-1;C[0]=1;
  for(let x of bits(act))if(x>1)B[x>>1]=1;
  for(let [t,s] of F){
     let r=t>>1;if(t&1){C[r]=s;for(let x of bits(r))C[r^x]-=s}
     else B[r]=s;
     for(let x of bits(t)){let q=t^x;if(!(q&1))B[q>>1]-=s}
  }
  for(let x=0;x<2048;x++){if(pop(x)===2)B[x]/=2;if(pop(x)===1)C[x]/=2}
  for(let i=1;i<2048;i*=2)for(let j=0;j<2048;j+=2*i)for(let x=j;x<j+i;x++){B[x+i]+=B[x];C[x+i]+=C[x];}
  return {B,C};
};
const cubeAllow=(()=>{
 let A=new Uint8Array(4608);
 for(let m=0;m<256;m++){
    let b=Array.from({length:8},(_,j)=>m>>j&1);
    for(let i=1;i<8;i*=2)for(let j=0;j<8;j+=2*i)for(let x=j;x<j+i;x++)b[x+i]-=b[x];
    let key=(b[3]+2)+8*(b[5]+2)+64*(b[6]+2)+512*(b[7]+4);
    A[key]=1;
 }
 return A;
})();
function compatiblePair(a,b){
 for(let i=0;i<2048;i++)if(a.C[i]!==b.C[i]||Math.abs(a.B[i])>2||Math.abs(b.B[i])>2||Math.abs(a.B[i]-b.B[i])>2||Math.abs(a.B[i]+b.B[i]+a.C[i])>2)return false;
 return true;
}
function cube(a,b,c){
 for(let i=0;i<2048;i++){
    let p=a.B[i],q=b.B[i],r=c.B[i],v=a.C[i];
    if(v!==b.C[i]||v!==c.C[i]||Math.max(Math.abs(p),Math.abs(q),Math.abs(r))>2||Math.abs(v)>4)return false;
    if(!cubeAllow[p+2+8*(q+2)+64*(r+2)+512*(v+4)])return false;
 }
 return true;
}
function cleanTemplates(S){
 let R=S.r,W=0,C=0;
 if(R.length!==7||S.X&1||S.j!==3)return [];
 for(let e of R)W|=e;
 if(pop(W)!==7)return [];
 let o=(4095^S.V)^W;
 if(!(o&~S.act))return [];
 for(let x of bits(W))if(S.H[x|1]!==2)return [];
 outer:for(let e of R){
   let [a,b]=bits(e);
   for(let c of bits(W^e))if(R.includes(a|c)&&R.includes(b|c)){
      C=e|c;break outer;
   }
 }
 if(!C)return [];
 let faces=S.neg.map(t=>[t,-1]);
 for(let e of R){
     faces.push([e|1,1]);
     if(!(e&C))faces.push([e|o,1]);
 }
 let out=[];
 for(let a of bits(C))for(let b of bits(C^a)){
    let map=[a,b,C^a^b];
    let f=faces.slice();
    for(let i=0;i<3;i++){
      let p=2<<i;
      f.push([(S.P^p)|map[i],1],[p|(C^map[i]),1]);
    }
    out.push(cubePair(f,4095^S.P));
 }
 return out;
}
function checkAux(spec){
 let z=[0,0,0,0,0],n=0,sample=[];
 pairAux(3,spec,S=>{
   z[0]++;
   let links=cleanTemplates(S);
   if(!links.length)return;
   z[1]++;
   let M=cubePair(S.D.map(t=>[t,S.neg.includes(t)?-1:t===S.X?S.m:1]).concat(S.m===2?[[S.X,2]]:[]),S.act);
   for(let a of links)if(compatiblePair(M,a)){
      z[2]++;
      for(let b of links)if(compatiblePair(a,b)){
        z[3]++;
        if(cube(a,b,M)){z[4]++;if(sample.length===0)sample.push(S.D.slice());}
      }
   }
 });
 return [spec,z,sample];
}

function cases(j=3){
 let p=specs(3).filter(x=>x.m===-1&&!(x.X&1));
 for(let nP=0;nP<=3;nP++)for(let nX=0;nX<=4-nP;nX++)for(let u=0;u<=nP;u++)for(let v=0;v<=nX;v++){
    let bb={},e=((1<<nX)-1)*16;
    for(let i=0;i<nP;i++)bb[2<<i]=i<u?-2:1;
    for(let i=0;i<nX;i++)bb[16<<i]=i<v?-2:1;
    p.push({key:'bb'+[nP,nX,u,v].join(''),e,bb,m:0,X:0,b:0})
 }
 return p;
}
function verify(){
 let Z={};
 for(let p of cases()){
    let [,z,s]=checkAux(p);let key=p.key;
    if(s.length&&!['bb0202','bb3111'].includes(p.key))throw Error('unaccounted survivor');
    let H=Z[key]??=z.map(x=>0);
    z.forEach((v,i)=>H[i]+=v);
 }
 return Z;
}
if(typeof module!=='undefined')module.exports=verify;
verify