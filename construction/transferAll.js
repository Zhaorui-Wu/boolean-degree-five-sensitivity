function ordinarySupplement(k,lo=0,hi=10000){
 let T=[],B=(j,s,S)=>{if(j>=lo&&j<hi)T.push(broadStage(k,j,s,S))},U=(j,s,S,params)=>{if(j>=lo&&j<hi)T.push(universalStage(k,j,s,S,params))}
 if(k=="666")for(let j of [0,1])for(let s of [1,2])B(j,s,120)
 else if(k=="766"||k=="866"||k=="988"){
   let J=k=="766"?[0,1]:k=="866"?[0,1,2]:[650,1288,1626,1692]
   for(let j of J)for(let s of [1,2])U(j,s,200)
 }
 else if(k=="776"){B(1,1,240);B(1,2,240);B(5,1,120);B(6,1,120)}
 else if(k=="777"){
   U(15,1,420);U(17,1,420)
   if(lo<=23&&23<hi)T.push(broadStage(k,23,1,150,.125))
   if(lo<=27&&27<hi)T.push(universalW())
 }
 else if(k=="887")for(let j of [144,183,243,271])U(j,1,200)
 else if(k=="876"){
   U(2,1,120);U(2,2,120);U(9,1,180);U(11,2,440)
   U(6,1,260);U(6,2,420);U(11,1,260,{ww:6,steps:14,chk:7});U(13,1,420)
 }
 else if(k=="877"){
   U(37,1,340);U(37,2,120);U(43,2,420);U(47,1,420);U(49,1,420);U(38,1,420)
 }
 else throw Error("signature")
 return T
}