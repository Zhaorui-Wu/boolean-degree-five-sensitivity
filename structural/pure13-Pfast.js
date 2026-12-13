"use strict";
// Standalone P-selector e=6 checker. All masks below are little-endian.
function petalP(){
 const pop=new Uint8Array(16384);
 for(let i=1;i<16384;i++)pop[i]=pop[i&(i-1)]+1;
 const T=[7,56,448],pt=new Int16Array(14),block=new Int16Array(7),hist=[];
 let total=Array(7).fill(0);
 for(let a=0;a<=3;a++)for(let b=a;b<=3;b++)for(let c=b;c<=3&&a+b+c<=5;c++){
    let t=[a,b,c],h=5-a-b-c,E=(1<<a)-1|((1<<b)-1)<<3|((1<<c)-1)<<6|((1<<h)-1)<<9;
    let ledger=[0,0,0,0,0,0,0],I=[],J=[];
    for(let i=0;i<14;i++)(E&(1<<i)?I:J).push(i);
    let order=I.concat(J),loss=new Int8Array(14),need=new Int8Array(14);
    // Only two possible orbits for the exceptional off-core label.
    for(let z of [h?9:-1,h<5?9+h:-1])if(z>=0){
       ledger[0]++;
       let A=Array.from({length:14},(_,i)=>{
          let r=[],core=i<9?1<<(i/3|0):0,marked=!!(E&(1<<i));
          for(let x=1;x<128;x++){
             if((x&core)!==core||pop[x]!==3-marked+(i===z))continue;
             let m=pop[x&7]+(i<9);
             if(m<2*(i!==z)||m>3)continue;
             if(marked&&t.some((p,j)=>p===3&&(x&~core)&(1<<j)))continue;
             r.push(x);
          }
          return r;
       });
       function end(){
         ledger[3]++;
         let R=[];
         for(let j=0;j<3;j++)for(let x=block[j]^T[j];x;x&=x-1)R.push(block[j]^(x&-x));
         R.push(...block.slice(3));
         if(new Set(R.concat(E)).size<14)return;
         ledger[4]++;
         for(let i=0;i<9;i++)if(!(E&(1<<i))&&pop[pt[i]&7]===1){
            let union=0;for(let q of R)if(q&(1<<i))union|=q;
            if(pop[union]<12)throw Error("inconsistent");
         }
         ledger[5]++;
         for(let i=0;i<13;i++)for(let j=0;j<i;j++)if(!(R[i]&R[j])){
            let union=R[i]|R[j];
            if(!R.some((q,k)=>k!==i&&k!==j&&!(q&~union)))return;
         }
         ledger[6]++;
       }
       function go(k,used,m){
         ledger[1]++;
         if(k===5)ledger[2]++;
         if(k===14)return end();
         let i=order[k],forced=0,full=0;
         for(let j=0;j<7;j++){
            let d=(j<3?6:5)-pop[block[j]];
            if(d>14-k)return;
            if(d===14-k)forced|=1<<j;
            if(!d)full|=1<<j;
         }
         next:for(let q of A[i]){
           if(q&full||forced&~q)continue;
           if(k<5)for(let x=0;x<k;x++)if(!(pt[order[x]]&q))continue next;
           let y=(q>>3)&~((1<<used)-1),nextUsed=used+pop[y];
           if(y>>nextUsed)continue;
           let m2=m+pop[q&7]+(i<9);
           if(m2+2*(13-k-(order.indexOf(z)>k))>27)continue;
           let v=(i<9&&!(E&(1<<i))&&pop[q&7]===1);
           need[i]=v;loss[i]=0;
           for(let x=0;x<k;x++){
              let j=order[x],d=pop[pt[j]&q]-1;
              if(d>0){
                 if(v&&(loss[i]+=d)>2)continue next;
                 if(need[j]&&loss[j]+d>2)continue next;
              }
           }
           for(let x=0;x<k;x++){let j=order[x];if(need[j])loss[j]+=Math.max(0,pop[pt[j]&q]-1);}
           pt[i]=q;for(let j=0;j<7;j++)if(q&(1<<j))block[j]|=1<<i;
           go(k+1,nextUsed,m2);
           for(let x=0;x<k;x++){let j=order[x];if(need[j])loss[j]-=Math.max(0,pop[pt[j]&q]-1);}
           for(let j=0;j<7;j++)if(q&(1<<j))block[j]^=1<<i;
         }
       }
       go(0,0,0);
    }
    hist.push([t,ledger]);for(let k=0;k<7;k++)total[k]+=ledger[k];
 }
 if(total[6])throw Error("unresolved");
 return {total,hist};
}
