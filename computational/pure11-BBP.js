'use strict';
// All Johnson-connected families of four 5-sets in [8], including the first five.
function local4(){
  function pop(x){let n=0;for(;x;x&=x-1)++n;return n;}
  const rows=Array.from({length:256},(_,i)=>i).filter(i=>pop(i)===5);
  function components(a){
    let t=0,b=a.slice();
    while(b.length){
      const q=[b.pop()];t++;
      for(let i=0;i<q.length;i++)for(let j=b.length-1;j>=0;j--)
        if(pop(q[i]&b[j])===4)q.push(...b.splice(j,1));
    }
    return t;
  }
  let all=0,connected=0,groups={};
  for(let i=1;i<rows.length;i++)for(let j=i+1;j<rows.length;j++)for(let k=j+1;k<rows.length;k++){
    let a=[rows[0],rows[i],rows[j],rows[k]];all++;
    if(components(a)!==1)continue;
    connected++;
    let M=0,r=0;
    for(let y=1;y<256;y*=2){
      let b=a.filter(x=>x&y),t=components(b);
      M+=b.length-t;
      if(b.length===3&&t===1)r++;
    }
    if(r>=4+(M-12))throw Error('counterexample '+a);
    let key=M+':'+r;
    groups[key]=(groups[key]||0)+1;
  }
  return {all,connected,groups};
}
local4;