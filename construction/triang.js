function triang(m){
 const I=Array.from({length:m},(_,i)=>i),r=12-m,d=r?4:5,T=[],D=new Int8Array(m),M=Array.from({length:m},()=>new Int8Array(m)),G=Array.from({length:m},()=>[]),done=[],stats=new Int32Array(m+1),cnt=new Int32Array(m+1);
 let seen=new Set(),raw=0;
 function add(i,j,k,s){
   if(s==1)T.push((1<<i)|(1<<j)|(1<<k));else T.pop();
   for(let [a,b,c] of [[i,j,k],[j,k,i],[k,i,j]]){
      D[a]+=s;M[a][b]+=s;M[a][c]+=s;if(s==1)G[a].push([b,c]);else G[a].pop()
   }
 }
 function canon(){
    let keys=[],E=Array.from({length:m*m},()=>[]);for(let a of I)for(let [b,c] of G[a]){E[a*m+b].push(c);E[a*m+c].push(b)}
    for(let a of I)for(let [b,c] of G[a])for(let s=0;s<2;s++){
      let V=[a,b,c];if(s)V=[a,c,b];let F=V.slice(),R=[F],z=0,done=new Set([(1<<a)|(1<<b)|(1<<c)]);
      while(z<R.length){let [x,y,t]=R[z++];for(let [i,j,k] of [[x,y,t],[y,t,x],[t,x,y]]){
        let p=E[i*m+j],h=p[0]==k?p[1]:p[0];
        let t=(1<<i)|(1<<j)|(1<<h);if(!V.includes(h))V.push(h);if(!done.has(t)){R.push([i,j,h]);done.add(t)}
      }}
      if(V.length!=m)throw Error('conn');
      keys.push(T.map(t=>V.reduce((p,v,j)=>p|((t>>v&1)<<j),0)).sort((a,b)=>a-b).join(','))
    }
    return keys.sort()[0]
 }
 function go(v,n,z){
    stats[v]++;if(z>r||v-z>m-r)return;
    if(v==m){if(n!=m||z!=r||T.length!=2*m-4)throw Error("leaf");raw++;let k=canon();if(!seen.has(k)){seen.add(k);done.push(T.slice().sort((a,b)=>a-b))}return}
    if(v>=n)return;
    let h=G[v],a=h[0][0],b=h[0][1],fixed=h.length,adj=Array.from({length:m},()=>[]);
    for(let [i,j] of h){adj[i].push(j);adj[j].push(i)}
    let newE=[],used=(1<<v)|(1<<a)|(1<<b),L=[a,b],known=1;
    function step(k){
       let p=L.at(-1),q=L.at(-2),A=adj[p];
       if(A.length==2&&!A.includes(q))return;
       let req=A.filter(j=>j!=q);
       if(req.length>1)return;
       let B=req.length?req:I.slice(0,Math.min(m,k+1));
       for(let j of B){
          let close=j==a,old=adj[p].includes(j);
          if(close?(L.length<4||L.length>5):((used>>j&1)||L.length>=5))continue;
          if(!old&&(j<v||p<v||M[p][j]>=2||D[p]>=5||D[j]>=5))continue;
          if(old)known++;else newE.push([p,j]);
          if(close){
            if(known==fixed){
               for(let [i,j]of newE)add(v,i,j,1);
               if(D[v]==L.length&&D.every(t=>t<=5)&&M.every(A=>A.every(x=>x<=2)))go(v+1,k,z+(L.length==4));
               for(let h=newE.length-1;h>=0;h--)add(v,...newE[h],-1)
            }
          }else{L.push(j);used|=1<<j;step(Math.max(j+1,k));used^=1<<j;L.pop()}
          if(old)known--;else newE.pop()
       }
    }
    step(n)
 }
 for(let j=1;j<=d;j++)add(0,j,j%d+1,1);
 go(1,d+1,+(d==4));
 return {m,r,stats:Array.from(stats),raw,done}
}

function verifySpheres(){
  let out=[];
  function check(m,T){
    let I=Array.from({length:1<<m},(_,i)=>i),w=I.map(i=>i.toString(2).split('1').length-1);
    let Y=I.filter(i=>w[i]==1),P=I.filter(i=>w[i]==2),E=P.filter(p=>T.some(t=>(p&t)==p));
    if(T.length!=2*m-4||new Set(T).size!=T.length||T.some(t=>w[t]!=3))throw Error('faces');
    if(E.some(p=>T.filter(t=>(p&t)==p).length!=2))throw Error('edges');
    let s=Y.map(y=>4-T.filter(t=>t&y).length);
    if(s.some(a=>a!=-1&&a!=0))throw Error('degrees');
    let D=I.map(i=>1-w[i]+E.filter(p=>(p&i)==p).length-T.filter(t=>(t&i)==t).length);
    if(D.some((d,i)=>Math.abs(d)>2||D[I.length-1-i]!=-d))throw Error('range');
    let z=Array(m+1).fill(0);for(let i of I)if(D[i]==-2)z[w[i]]++;
    return {m,T,s,z}
  }
  for(let m=6;m<=12;m++){
    let R=triang(m);
    if(R.raw!=[1,2,4,2,1,0,1][m-6]||R.done.length!=+(m!=11))throw Error('counts');
    for(let T of R.done)out.push(check(m,T))
  }
  let R=[7,13,25,49,35,22,44,26,52,42];
  out.push(check(12,R.concat(R.map(t=>t<<6))));return out
}