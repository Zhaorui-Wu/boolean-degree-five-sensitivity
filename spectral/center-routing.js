// Pure routing check; no giant search is called or certified by this script.
// Input convention: derivative quartets on 13 labels, bit 0 through bit 12.
(function route(){
  const pop=x=>{let k=0;for(;x;x&=x-1)k++;return k};
  const quartets=Array.from({length:8192},(_,i)=>i).filter(i=>pop(i)===4);
  function ck(p,n){if(!p)throw new Error("routing "+n)}
  function role(R,D){
    let [a,b,c]=R, t=pop(a&b&c);
    let arr=[pop(a&b)-t,pop(a&c)-t,pop(b&c)-t];
    if(!D)arr.sort();else if(arr[0]>arr[1])[arr[0],arr[1]]=[arr[1],arr[0]];
    return t+arr.join("");
  }
  const small=[
    [[15,113,402],'111','C/U0111-v2','0111'],
    [[15,23,27],'111','S/connected2111','2111'],
    [[15,23,39],'111','C/tri3000','3000'],
    [[23,15,43],'111','S/U2011','2011'],
    [[39,27,29],'111','S/T1112 (111)','1112'],
    [[39,89,30],'111','S/U0122','0122'],
    [[39,75,29],'111','C/U1111','1111'],
    [[15,51,60],'111','C/U0222','0222'],
    [[39,89,30],'211','S/T0122 (211)','0122'],
    [[39,89,30],'112','S/T0122 (112)','0221'],
    [[15,51,60],'211','C/D0222','0222'],
    [[39,75,29],'112','C/D1111-hist','1111'],
    [[39,27,29],'211','S/T1112 (211)','1112'],
    [[39,27,29],'112','S/T1112 (112)','1121'],
    [[23,15,43],'211','S/T2011 (211)','2011'],
    [[23,15,43],'121','S/T2011 (121)','2110'],
    [[15,23,27],'211','S/connected2111mix (one double)','2111'],
    [[15,23,39],'112','C/D3000','3000']
  ];
  const single={};
  for(let [r,m,name,key] of small){
     ck(new Set(r).size===3&&r.every(i=>quartets.includes(i)),name);
     let a=m.indexOf('2'),c=a<0?'U':'D';
     if(a>=0)r=[r[a],...r.filter((v,i)=>i!==a)];
     ck(key===role(r,a>=0)&&!single[c+key],name+' '+key);
     single[c+key]=name;
  }
  const dispatch=(R,D)=>{
    let key=role(R,D);
    const pp=R.map((a,i)=>pop(a&~(R[(i+1)%3]|R[(i+2)%3]))),
          gg=R.map((a,i)=>pop(R[(i+1)%3]&R[(i+2)%3]));
    if(pp.includes(4))return !D?'L/tri/tri111':pp[0]===4?'L/tri/tri211':'L/tri/tri1mixed';
    if(pp.includes(3))return D?'S/privateMix':'S/private3';
    if(D&&pp[0]===2&&gg[0]>=1)return 'S/Dfull+Dnull';
    if(pp.some((p,i)=>p===2&&(!D||i!==0)&&gg[i]>=2))return D?'C/mixU-v3':'C/twoU-v2';
    const name=single[(D?'D':'U')+key];ck(name,key);return name;
  };
  let low={};for(let d=0;d<=3;d++)for(let i=1;i<=3;i++)for(let j=i;j<=3;j++){
     let m=i+''+j;
     let name=d===0?'L/disjoint/dual0':d===1?'L/overlap1/dual1':d===2?
       'S/overlap3deriv'+(m==='11'||m==='12'?'Units':m==='13'?'13':'Rest'):
       'S/overlap4deriv'+(j===3?'3':'');
     (low[name]??=[]).push((d+1)+':'+m);
  }
  let out={pairs:low};
  for(let D=0;D<=1;D++){
    // Exhaust every placement modulo label relabeling only, before sorting row roles.
    let edges=0, rows={}, first=15, R={};
    for(let t=0;t<=3;t++){
       let second=(1<<t)-1|(((1<<(4-t))-1)<<4);
       ck(pop(first&second)===t&&pop(second)===4,'second');
       for(let third of quartets)if(first!==third&&second!==third){
          let q=[first,second,third],k=role(q,D),f=dispatch(q,D);
          ck(!R[k]||R[k]===f,'ambiguous '+k);R[k]=f;edges++;
       }
    }
    for(let k of Object.keys(R).sort())(rows[R[k]]??=[]).push(k);
    ck(edges===2852&&Object.keys(R).length===(D?45:25),'count');
    for(let c in single)if(c[0]===(D?'D':'U'))ck(R[c.slice(1)]===single[c],c);
    out[D?'D':'U']={placements:edges,classes:Object.keys(R).length,rows};
  }
  return out;
})()
