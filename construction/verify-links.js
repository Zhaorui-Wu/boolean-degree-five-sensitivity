'use strict';
// Node/CommonJS. No external modules, files outside this directory, or network.
const fs=require('fs'), path=require('path');
const file=n=>fs.readFileSync(path.join(__dirname,n),'utf8');
const routine=(base,name)=>Function(file(base+'.js')+'\nreturn '+name)();
const mode=process.argv[2]||'all';
if(!['quick','all','ten4','ten5','ten0'].includes(mode))throw Error('Expected quick/all/ten4/ten5/ten0');
if(mode==='all'||mode==='quick'){
 const shapes=routine('triang','verifySpheres')();
 const E=routine('OrdinaryStar','at3')();
 if(JSON.stringify(shapes.slice(0,5))!==JSON.stringify(E.M))throw Error('unmatched shape list');
 const groups=E.roots.map(x=>[x.m,x.count,x.list.length]);
 const proj=routine('projective','verifyProjectivePair')().map(x=>x.gap);
 const arrays=Array.from({length:9},(_,i)=>JSON.parse(file('icoadj'+i+'.json')));
 const ico=routine('icoadj','verifyIcoAdj')(arrays);
 console.log(JSON.stringify({shapes,groups,proj,ico}));
}
for(const [id,name,count] of [['ten4','verifyTenFour',42],['ten5','verifyTenFive',121],['ten0','verifyTenInactive',291]]){
 if(mode!=='all'&&mode!==id)continue;
 const t=routine(id,name)(),a=t.margins;
 if(a.length!==count||!a.every(x=>Number.isSafeInteger(x)&&x>0))throw Error(id+' unsuccessful');
 console.log(JSON.stringify({id,count,min:Math.min(...a),sum:a.reduce((z,x)=>z+x,0),result:t}));
}
