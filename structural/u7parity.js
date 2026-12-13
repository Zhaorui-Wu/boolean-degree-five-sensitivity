
function forcedTriple(N,p,X){
 let P=p==='P'?X:0,known=forced(N,P),all=N.concat(known),D=new Map();
 for(let i=0;i<all.length;i++){
   let t=all[i],w=i<N.length?-weight(i):t===P?2:1;
   for(let u of subs(t,3)){
    let a=D.get(u)||[0,0];
    a[0]+=w;if(w%2)a[1]^=t^u;
    D.set(u,a);
   }
 }
 let no=new Set();
 for(let [t,[x,r]] of D){
   let b=+(p==='B'&&X===t);
   let m=x+pc(r)/2+ +(pc(r)===2&&all.includes(t|r));
   if(m>5+b)return null;
   if(m>1+b)no.add(t);
 }
 return no;
}
function parityBound(N,p,X,A,B,Q){
 let no=forcedTriple(N,p,X);if(!no)return 'triple';
 let M=board(N,p,X,Q);if(!M)return 'forced';
 let {h,limit}=M;
 let la=0,lb=0,Y=[];
 for(let [q,n] of Q){
   let a=sub(q,A),b=sub(q,B),f=F(q).filter(t=>!no.has(t));
   if(a&&!b&&limit(q)>=4&&f.length===4)la|=q;
   if(b&&!a&&limit(q)>=4&&f.length===4)lb|=q;
   if(!a&&!b&&limit(q)>=3&&f.length>=3)Y.push(f.length===3?f:[]);
 }
 h=Math.min(h,4+ +!!la+ +!!lb);
 if(h+Y.length<8)return 'less';
 function cover(V){
    if(!V.length)return 0;
    let score=100;
    for(let t of V[0])score=Math.min(score,1+cover(V.filter(e=>!e.includes(t))));
    return score;
 }
 let F1=Y.filter(a=>a.length);
 return h+Y.length-F1.length+cover(F1)<8?'parity':'';
}
