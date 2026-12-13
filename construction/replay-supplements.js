'use strict';
// Standalone optional cross-check of selected universal joint-price tails, not the full atlas.
const fs=require('fs'),path=require('path');
const names=['active3','tree3','joint','outer','universal','broad','uW','transferAll'];
const code=names.map(n=>fs.readFileSync(path.join(__dirname,n+'.js'),'utf8')).join('\n');
const check=Function(code+'\nreturn ordinarySupplement;')();
const keys=process.argv.slice(2);
if(!keys.length)keys.push('666','766','776','777','866','876','877','887','988');
for(const k of keys)console.log(JSON.stringify([k,check(k)]));
