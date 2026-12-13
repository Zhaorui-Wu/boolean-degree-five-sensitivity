function outerDP(){
 const profiles=Array.from({length:15},()=>[])
 function rec(j,c,pos,neg){
    if(!j){profiles[c].push([pos,neg]);return}
    let w=j*(j+1)/2
    for(let p=0;c+p*w<=14;p++)for(let n=0;c+(p+n)*w<=14;n++)
       rec(j-1,c+(p+n)*w,pos.concat(Array(p).fill(j+1)),neg.concat(Array(n).fill(j)))
 }
 rec(4,0,[],[])
 function costs(Z,d){
    let best=Array(15).fill(Infinity),N=Z.length
    for(let c=0;c<=14;c++)for(let [pos,neg] of profiles[c]){
       let v=0,b=d,i=0,h=N
       if(pos.length+neg.length>N)continue
       for(let k of pos){v+=k*Z[i++];b-=k}
       for(let k of neg){v-=k*Z[--h];b+=k}
       if(b<0||i+b>h)continue
       for(let j=0;j<b;j++)v+=Z[i+j]
       if(!Number.isSafeInteger(v))throw Error("cost")
       if(v<best[c])best[c]=v
    }
    return best
 }
 function table(S,T,Q){
    if(S.length!=13||T.length!=286||Q.length!=1287)throw Error("sizes")
    for(let A of [S,T,Q])for(let i=0;i<A.length;i++)
       if(!Number.isSafeInteger(A[i])||Math.abs(A[i])>4096e9||i>0&&A[i-1]>A[i])throw Error("price order/range")
    let C=[[],[],[]],B=S.reduce((s,t)=>s+t,0),U=T.slice().reverse().map(x=>-x)
    for(let s=1;s<=2;s++){
       let a=costs(S,3-s),b=costs(U,84-2*s),c=costs(Q,68-s)
       for(let n=0;n<=5;n++){
          let v=Infinity
          for(let i=0;i<=14-n;i++)for(let j=0;j+i<=14-n;j++)v=Math.min(v,B+a[i]+b[j]+c[14-n-i-j])
          if(!Number.isSafeInteger(v))throw Error("full cost")
          C[s][n]=v
       }
    }
    return C
 }
 return {table,profiles,costs}
}
const broad877=outerDP();