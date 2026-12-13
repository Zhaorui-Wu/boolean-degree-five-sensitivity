"use strict";
// Run: node z2-direct.js. Uses unrestricted Markstrom-Talbot n=13 counts as external premises.
// Graphs on thirteen labels use bits 0..12.
  const changes = [[[82,146,274,530],[19,50]],[[1030,1034,1282,1538],[1027,3074]],[[1030,1034,1282,1538,7168],[1027,3074,5122]],[[69,133],[]],[[69,1029],[]],[[69,73],[]],[[69,137],[]],[[69,1033],[]],[[69,81],[]],[[69,145],[]],[[69,273],[]],[[69,1281],[]],[[69,74],[]],[[69,138],[]],[[69,1034],[]],[[69,146],[]],[[69,274],[]],[[69,1282],[]],[[69,1104],[]],[[69,1168],[]],[[69,7168],[]],[[1029,2053],[]],[[1029,1033],[]],[[1029,2057],[]],[[1029,1281],[]],[[1029,2305],[]],[[1029,1034],[]],[[1029,2058],[]],[[1029,1282],[]],[[1029,2306],[]],[[1029,1104],[]],[[1029,2128],[]],[[1029,7168],[]],[[69],[]],[[1029],[]],[[7168],[]],[[],[]]];
  const assert = (p,s) => { if (!p) throw new Error(s); };
  const V = Array.from({length:13}, (_,i)=>1<<i);
  const T = [], Q = [], E = [];
  for (let t=1; t<8192; ++t) {
    const n = V.filter(v=>t&v).length;
    if (n===2) E.push(t);
    if (n===3) T.push(t);
    if (n===4) Q.push(t);
  }
  const bits = t=>V.filter(v=>t&v), faces = t=>bits(t).map(v=>v^t);
  const base = T.filter(t=>{
    const a = [...new Set(bits(t).map(v=>Math.min(5,V.indexOf(v)>>1)))];
    if(a.length===1) return true;
    if(a.length!==3) return false;
    const [i,j,k]=a;
    const adjacent = d=>d===1||d===4;
    return k===5 ? adjacent(j-i) : [j-i,k-j,k-i].filter(adjacent).length===1;
  });
  assert(base.length===101,"base size");
  const reps=changes.map(([minus,plus])=>new Set(base.filter(t=>!minus.includes(t)).concat(plus)));

reps.unshift(new Set([7,14,28,19,25,52,50,42,41,37,104,112,81,76,69,140,224,193,164,162,137,131,296,292,448,392,386,324,273,262,400,577,672,648,832,800,584,545,536,784,530,518,578,1792,1284,1216,1096,1027,1664,1057,1288,1156,1072,1048,1034,1538,1281,1168,3584,2568,2368,2312,2066,2058,2178,3088,3073,2592,2320,2144,2057,2053,2180,3136,2068,2564,2114,6400,6145,5376,4228,6146,6656,5136,4672,4480,4192,4129,4113,4102,5184,5122,4736,4624,4384,4225,4164,4130,4116]));

function isokey(H,n){
 const d=new Int16Array(1<<n),V=Array.from({length:n},(_,i)=>1<<i);
 for(let t of H){
   d[t]=1;
   for(let b=t;b;b&=b-1){let x=b&-b;d[x]++;d[t^x]++;}
 }
 let a=[];
 for(let i=0;i<n;i++)for(let j=0;j<i;j++){
   let x=V[i],y=V[j],m=x|y,L=[],U=[];
   for(let k of V)if(!(m&k)){
    let p=d[x|k],q=d[y|k];
    L.push(33+d[k]*500+p*32+q*2+d[m|k]);U.push(33+d[k]*500+q*32+p*2+d[m|k]);
   }
   L.sort((x,y)=>x-y);U.sort((x,y)=>x-y);let A=String.fromCharCode(33+d[x],33+d[y],33+d[m],...L),B=String.fromCharCode(33+d[y],33+d[x],33+d[m],...U);a.push(A<B?A:B);
 }
 return a.sort().join('');
}



function direct() {
 const keys=new Set(),hist={},after=[100,100,100,100];
 let marks=0;
 for(let G of reps){
  assert([...G].every(t=>T.includes(t)),"malformed");
  assert(Q.every(q=>faces(q).filter(t=>G.has(t)).length<=2),"not free");
  keys.add(isokey(G,13));hist[G.size]=(hist[G.size]||0)+1;
  for(let ab of E){
   let [a,b]=bits(ab);
   if([...G].some(t=>(t&ab)===ab))continue;
   ++marks;
   let L=E.filter(e=>!(e&ab)&&G.has(a|e)&&G.has(b|e));
   for(let X=8191^ab;;X=(X-1)&(8191^ab)){
    let k=bits(X).length;
    if(k<=3)after[k]=Math.min(after[k],L.filter(e=>!(e&X)).length);
    if(!X)break;
   }
  }
 }
 assert(keys.size===38&&reps.length===38&&hist[99]===34&&hist[100]===3&&hist[101]===1,"class count");
 assert(after[3]>1,"not excluded");
 return {hist,marks,after};
}
console.log(JSON.stringify(direct()));