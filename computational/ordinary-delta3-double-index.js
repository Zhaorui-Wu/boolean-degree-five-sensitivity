"use strict";
function run(){
 let roles={},n=0;
 for(let t=0;t<=3;t++)for(let x=0;t+x<=3;x++)for(let y=x;t+y<=3;y++)for(let z=0;t+z<=3;z++){
   let d=4-t-x-y,r=4-t-x-z,s=4-t-y-z;
   if(Math.min(d,r,s)<0)continue;
   let label=''+t+x+y+z;
   let test=d===4?'tri211':Math.max(r,s)===4?'tri1mixed':Math.max(d,r,s)===3?'privateMix':
       d===2&&t+z>=1?'Dfull':r===2&&t+y>=2||s===2&&t+x>=2?'mixU':'individual';
   (roles[test]??=[]).push(label);n++;
 }
 if(n!==45||roles.individual.join(',')!=='0122,0221,0222,1111,1112,1121,2011,2110,2111,3000')throw Error('gap');
 return {n,roles};
}
if(typeof module!=='undefined'&&module.exports)module.exports=run;
run;