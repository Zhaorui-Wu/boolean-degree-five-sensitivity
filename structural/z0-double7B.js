
"use strict";
// Node: node z0-double7B.js [421|331] [lo] [hi] [tail]
// Default all rows reconstructed. 'tail' only replays the terminal stage,
// and is not a replacement for the full primary enumeration.
function summarize(fs,p,lo=0,hi=100000,tail=false){
 const file=s=>fs.readFileSync(s,'utf8');
 const records=file('u7T'+p+'-parts.ndjson').split('\n').filter(Boolean).map(JSON.parse);
 const source=file('u7T'+p+'.js')+'\n'+file('u7parity.js');
 let {prefix,piece,run,extension,terminalCheck}=new Function('receive',source+'\n'+terminalCheckToString()+
    ';return {prefix,piece,run,extension,terminalCheck};')(null);
 let R=prefix(p),k=0;
 const step=p==='421'?80:40;
 let totals={p,roots:R.length,rows:0,systems:0,partial:0,terminal:0,open:0,tails:{},examples:[]};
 for(let a of records){
   if(a.p!==p||a.lo!==k||a.hi!==Math.min(a.lo+step,R.length))throw Error('boundary');
   k=a.hi;
   if(a.lo<lo||a.lo>=hi)continue;
   totals.rows++;totals.systems+=a.z;totals.partial+=a.partial;
   totals.terminal+=(a.term.Pall||0)+(a.term.Ball||0)+(a.term.Sall||0);
   if(!tail){
      let b=piece(p,R,a.lo,a.hi);
      if(JSON.stringify(b)!==JSON.stringify(a))throw Error('primary mismatch '+a.lo);
   }
   if(!a.opens)continue;
   let count=0;
   // The examples field records the first survivor per positive prefix
   // until eight prefixes. An unfilled field lists all positive prefixes.
   let I=a.examples.length<8?a.examples.map(t=>t[0]):Array.from({length:a.hi-a.lo},(_,i)=>a.lo+i);
   for(let i of I){
      if(i<a.lo||i>=a.hi)throw Error('prefix outside shard');
      let U=extension(R[i],p);
      let z=run(p,{list:U,p,max:a.opens+1});
      if(z.examples.length!==z.opens)throw Error('truncated');
      count+=z.opens;
      for(let e of z.examples){
        let t=terminalCheck(p,...e);
        totals.tails[t]=(totals.tails[t]||0)+1;
        if(t==='open'){totals.open++;totals.examples.push(e);}
      }
   }
   if(count!==a.opens)throw Error('terminal mismatch');
 }
 if(k!==R.length)throw Error('missing rows');
 return totals;
}
function terminalCheckToString(){
 return function terminalCheck(part,N,p,X){
   const A=N[7],B=N[8],Q=[...moments(N.slice(0,7))].filter(([q,n])=>n>=2);
   if(part==='421'){
     let C=optionMemo(N.slice(0,4)),W=N[4]&N[5];
     if(p==='S'||pc(A&B)>=4||sub(W,A)===sub(W,B))return 'open';
     if(C.Q.some(q=>sub(q,A)||sub(q,B)))return 'open';
     if(C.D[C.D.length-1]!==3||!C.count)return 'open';
     if(C.capAll&(A|B))return 'mark-touch';
     return 'open';
   }
   let a=parityBound(N,p,X,A,B,Q);if(a)return a;
   for(let v of bits(X)){
     let M=N.filter(t=>v&t);if(M.length!==2)continue;
     let [x,y]=M,n=pc(x&y),e=X^v,h=+(x===A)+ +(y===A||y===B);
     if(p==='B'&&!h&&n===1&&!(e&(x|y)))return 'B1100';
     if(p==='P'&&h===1&&n===2&&pc(e&x&y)===1&&pc(e&x&~y)===2&&pc(e&y&~x)===1)return 'P12121';
   }
   return 'open';
 }.toString();
}
if(typeof require==='function'&&typeof process!=='undefined'){
 const fs=require('fs'),[p,lo,hi,tail]=process.argv.slice(2);
 let r=(p?[p]:['421','331']).map(k=>summarize(fs,k,+lo||0,+hi||1e5,tail==='tail'));
 console.log(JSON.stringify(r));
 if(r.some(t=>t.open))throw Error('survivor');
}
