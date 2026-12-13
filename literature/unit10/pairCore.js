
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
function pairAux(j,{key,m,X,b,e},cb){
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
      let vals=x===e?[d-b]:(j===5&&x===1)?[d]:[d,d+1];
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

function verify(){
 let ret={};
 for(let j of [3,4,5])for(let p of specs(j)){
    let {total,hist}=pairAux(j,p);
    ret[j+' '+p.key]=[total,hist];
 }
 return ret;
}
if(typeof module!=='undefined')module.exports=verify;
verify