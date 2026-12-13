// Append after AP.js and Pfirm.js. k is "777", "876" or "877".
// Default scans all raw placements, plus supports at exceptional "777"/27.
// A half-open [lo,hi) permits small disjoint replays; if hi omitted take all.
function verifyAP(k,lo=0,hi=Infinity,opts={}) {
  if(!["777","876","877"].includes(k))throw Error("signature");
  const A=ap(),P=[...A.L.list(...k.split('').map(Number))];hi=Math.min(hi,P.length);
  if(lo<0||lo>=hi)throw Error("range");
  const primary=[],deep=[],firm=[],reject=[];
  for(let j=lo;j<hi;j++){
    if(!A.F.project(P[j])){reject.push(j);continue;}
    for(let s of [1,2])for(let n of [3,4]){
       let z=A.row(k,j,s,n);
       primary.push(z);if(!z.left.length)continue;
       if(k!=="777"||j!==27)throw Error("unresolved "+[k,j,s,n]);
       if(s===1&&n===4){
          if(!opts.primary)for(let u of [15,39,45,99,102]){
             let t=firm777(u,{limit:16000});
             if(t.fail||!t.count||t.nodes!==2*t.leaves-1||t.low<=0)throw Error("unresolved firm "+u);
             firm.push(t);
          }
       }else{
          let t=A.row(k,j,s,n,{S:160,chk:8});
          if(t.left.length)throw Error("unresolved deep "+[k,j,s,n]);
          deep.push(t);
       }
    }
  }
  return {k,lo,hi,reject,primary,deep,firm};
}
// Compact pilot of the exceptional sign/count pairs, with optional skip
// of the final firm777 tree using {primary:true}.
