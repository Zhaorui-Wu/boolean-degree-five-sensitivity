'use strict';
// PPP: replacing the upstream cost bound for the nine-row component.
// The parameters and ordinary losses are as in U11PPP.md.
const atoms=()=>{
let A=[];for(let u=0;u<=4;u++)for(let r=4-u;r>=0;r--)for(let s=r;s>=0;s--)for(let t=s;t>=0;t--){
let x=5-u-r-s,y=5-u-r-t,z=5-u-s-t,o=14-(x+y+z+r+s+t+u);
if(Math.min(x,y,z,o)<0)continue;
let pp=[r,s,t].reduce((a,b)=>a+(b+u>=3?b:0),0);
A.push([o,u,r,s,t,x,y,z,pp])}
return A};
function occ(y,g,extra=()=>{}) {
 let [o,u,r,s,t,a,b,c,z]=y;
 let Y=[[7,u],[3,r],[5,s],[6,t],[1,a],[2,b],[4,c],[0,o]],opt={};
 let max= o+z-4-g;
 if(max<0)return 0;
 let count=0,V=[];
 for(let [p,n] of Y){
 let L=opt[p]=[],ty=p===0?0:p===7?4:p===1||p===2||p===4?1:n+u<3?2:3;
 for(let h=0;h<=2;h++)for(let d=0;d<=9;d++)for(let k=0;k<=Math.floor(d/2);k++){
 if(!!k!==!!d)continue;
 let D=d+h,T=k+h,loss=D+T-[7,6,4,3,2][ty];
 if(!D||!ty&&(D<5||D===5&&T<3)||ty===1&&D<4||ty>=2&&ty<4&&D<2||loss<0||loss>max)continue;
 L.push({h,d,k,l:loss,p,ty})
 }
 }
 let C=Y.flatMap(([p,n])=>Array(n).fill(p));
 function step(i,m,A,B,D,K,L){
 if(A<0||B<0||D<0||K<0||L>max||K>Math.floor(D/2)||A>(14-i)*2)return;
 if(i===C.length){
  if(A+D+K)return;
  count++;extra(V);return
 }
 let p=C[i];
 for(let j=m;j<opt[p].length;j++){let w=opt[p][j];if(w.l+L>max)continue;V.push(w);
 step(i+1,C[i+1]===p?j:0,A-w.h,B-+(w.h===2),D-w.d,K-w.k,L+w.l);
 V.pop()
 }
 }
 step(0,0,10,3,45,13-g,0);return count
}
function orient(V){
 let L=[],P=[0,0,0];
 for(let i=0;i<14;i++)for(let k=0;k<3;k++)if(V[i].p&1<<k)P[k]|=1<<i;
 let u=P[0]&P[1]&P[2],Z=V.reduce((a,x,i)=>a|(!x.d?1<<i:0),0);
 function pc(x){let n=0;for(;x;x&=x-1)n++;return n}
 function step(i,A,B){
 if(pc(A)>5||pc(B)>5)return;
 if(i===14){
 if(P.includes(A)||P.includes(B)||pc(A&B)>=4)return;
 for(let j=0;j<14;j++)if(!V[j].d){
   let x=1<<j,N=((x&A?A:0)|(x&B?B:0))^x;
   for(let k=0;k<14;k++)if(k!==j&&pc(V[j].p&V[k].p)===1&&!(N&1<<k))return;
 }
 if(pc(u)>=3)for(let t=u;t;t=t-1&u)if(pc(t)===3&&(t&Z)&&(t&~A)&&(t&~B))return;
 L.push({A,B,P,u});return;
 }
 let h=V[i].h,k=1<<i;
 if(!h)step(i+1,A,B);
 else if(h===2)step(i+1,A|k,B|k);
 else{step(i+1,A|k,B);if(A!==B)step(i+1,A,B|k)}
 }
 step(0,0,0);return L
}
function check(){
 let out=[];
 for(let g=2;g<=6;++g){
   let profiles=0,placement=[];
   for(let y of atoms())profiles+=occ(y,g,V=>{
      for(let {u,A,B,P} of orient(V)){
        let T=V.filter(x=>x.p===7);
        if(T.length!==3||T.some(x=>x.h!==1||x.d!==0)||((u&~A)!==0&&(u&~B)!==0))throw Error("not excluded by parity");
        placement.push({y,A,B,P,roles:V.map(x=>[x.d,x.k,x.h])});
      }
   });
   out.push({g,profiles,placement});
 }
 return out;
}
if(typeof module!=="undefined")module.exports=check;
check