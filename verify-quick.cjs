'use strict';
const fs=require("node:fs"), path=require("node:path"), vm=require("node:vm");
const root=__dirname, source=n=>fs.readFileSync(path.join(root,n),"utf8"), parse=n=>JSON.parse(source(n));
function same(a,b,id){if(JSON.stringify(a)!==JSON.stringify(b))throw Error(id+": expected and actual transcripts differ");}
const checks=[
 ["PPP v2", "construction/U11PPP.js", "construction/U11PPP.json", []],
 ["P-center 666 universal", "spectral/P666.js", "spectral/P666.json", []],
 ["P-center 666 fixed integer validator", "computational/P666-validator.js", "computational/P666-validator.json", [parse("computational/P666-linked.json").concat(parse("computational/P666-opposite.json"))]],
 ["U11 ThinPrice", "alternative/U11thinPrice.js", "alternative/U11thinPrice.json", []],
 ["BPP e=9", "spectral/pure11-BPP9.js", "spectral/pure11-BPP9.json", []],
 ["Twin 777 parity", "computational/twin777.js", "computational/twin777.json", []]
];
for(const [id,js,json,args] of checks){
 const start=Date.now(), f=vm.runInNewContext(source(js),{}, {filename:js});
 if(typeof f!=="function")throw Error("No callable standalone checker in "+js);
 same(f(...args),parse(json),id);
 console.log("ok  "+id+"  "+((Date.now()-start)/1000).toFixed(3)+"s");
}
{
 let log;vm.runInNewContext(source("structural/z2-direct.js"),{console:{log:x=>{log=x;}}},{filename:"z2-direct.js"});
 same(JSON.parse(log),parse("structural/z2-direct.json"),"z=2 short graph check"); console.log("ok  z=2 short graph check");
}
console.log('Selected exact checks passed. Read the proof DAG and stage replays for complete theorem coverage.');
