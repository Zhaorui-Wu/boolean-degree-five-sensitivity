function checkFive(){
 let stats={};
 const pc=x=>{let c=0;while(x){x&=x-1;c++;}return c;};
 const E=[];for(let i=0;i<5;i++)for(let j=0;j<i;j++)E.push(1<<i|1<<j);
 const D=Array.from({length:5},(_,i)=>E.reduce((m,e,k)=>m|((e>>i&1)<<k),0));
 let F=Array.from({length:1024},(_,i)=>D.every(m=>pc(i&m)<=2));
 for(let G=0;G<1024;G++)if(pc(G)<=8){
   let R=[],c=11;
   for(let z=G;;z=(z-1)&G){
    if(F[G^z]){
      if(pc(z)<c){c=pc(z);R=[];}
      if(pc(z)===c)R.push(z);
    }
    if(!z)break;
   }
   let H=D.filter(x=>pc(x&G)===4);
   if(c>3||c===3&&!H.length)throw Error("unexpected shape");
   if(c<3)continue;
   for(let x of H){
      let singles=pc(R.reduce((s,z)=>s|(x&z),0)), P=0;
      for(let y=x;y;y=(y-1)&x)if(pc(y)===2&&R.some(z=>(z&y)===y))P++;
      if(singles<3||H.length===1&&P<4)throw Error("insufficient deletions");
      let k=[pc(G),H.length,singles,P].join(',');stats[k]=(stats[k]||0)+1;
   }
 }
 return stats;
}
console.log(JSON.stringify(checkFive()));