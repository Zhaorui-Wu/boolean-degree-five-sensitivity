'use strict';
// Read-only by default; --write-manifest writes the package checksum list.
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),crypto=require("node:crypto"),Module=require("node:module");
const base=__dirname;
function walk(dir){
 const out=[];for(const x of fs.readdirSync(dir,{withFileTypes:true})){
    if(dir===base && x.name===".git")continue;
    if(x.isSymbolicLink())throw Error("Unexpected symlink in proof package: "+x.name);
    const p=path.join(dir,x.name);if(x.isDirectory())out.push(...walk(p));else if(x.isFile())out.push(p);
 }return out;
}
const all=walk(base).map(p=>path.relative(base,p).split(path.sep).join("/")).filter(p=>p!=="FILE-MANIFEST.sha256").sort();
const have=new Set(all), errs=[], importWarnings=[], hashes=[];let js=0,json=0,ndjson=0,bytes=0;
for(const n of all){
 const p=path.join(base,...n.split("/")), b=fs.readFileSync(p),s=b.toString("utf8");
 bytes+=b.length;hashes.push(crypto.createHash("sha256").update(b).digest("hex")+"  "+n);
 if(/\/agent_notes\/|BEGIN (?:OPENSSH|RSA) PRIVATE KEY|\bsk-or-v1-[0-9a-z]{15}/i.test(s))errs.push(n+": private path or credential marker");
 try{
  if(/\.(?:c?js)$/i.test(n)){js++;const executable=s.replace(/^\uFEFF/, "").replace(/^#![^\r\n]*/, "");new vm.Script(Module.wrap(executable),{filename:n});
   for(const x of s.matchAll(/\brequire\s*\(\s*["'](\.{1,2}\/[^"']+)["']\s*\)/g)){
    const rel=path.posix.normalize(path.posix.join(path.posix.dirname(n),x[1]));
    if(![rel,rel+".js",rel+".cjs",rel+".json",rel+"/index.js"].some(v=>have.has(v)))importWarnings.push(n+" → "+x[1]);
   }
  }else if(/\.json$/i.test(n)){json++;JSON.parse(s);}
  else if(/\.ndjson$/i.test(n)){ndjson++;for(const [i,l] of s.split(/\r?\n/).entries())if(l.trim())try{JSON.parse(l)}catch(e){throw Error("line "+(i+1)+": "+e.message);}}
 }catch(e){errs.push(n+": "+e.message);}
}
const needed=[
"README.md","proof/audit-notes.md","spectral/check-two-light.cjs","literature/unit11/nearClean.js","literature/unit11/nearClean.json","structural/z0-double6-relaxed.cjs","proof/overview.md","check.cjs","VERIFY.md","proof/global-proof-final-root.md","structural/upstream.md","structural/REPLAY.md","proof/ordinary-universal-atlas-root.md","proof/P-atcenter-universal-atlas-root.md",
"construction/OrdinaryStar.js","construction/U11PPP.md","construction/U11PPP.js","construction/U11PPP.json","spectral/P666.js","spectral/P666.json","computational/P666-validator.js","computational/P666-linked.json","computational/P666-opposite.json",
"literature/unit11/elevenunits.md","literature/unit11/U11-short.md","literature/unit11/replay-U11.cjs","literature/unit11/large10-terminal.md","alternative/MANIFEST.md","alternative/U11thinPrice.js"
];
for(const n of needed)if(!have.has(n))errs.push("Missing entry: "+n);
const stats={files:all.length,bytes,js,json,ndjson,errors:errs,staticImportsNeedingAttention:[...new Set(importWarnings)].sort()};
console.log(JSON.stringify(stats,null,2));
if(errs.length || importWarnings.length)process.exitCode=1;
else if(process.argv.includes("--write-manifest"))fs.writeFileSync(path.join(base,"FILE-MANIFEST.sha256"),hashes.join("\n")+"\n","utf8");
else {
 const expected=new Set(fs.readFileSync(path.join(base,"FILE-MANIFEST.sha256"),"utf8").trimEnd().split(/\r?\n/));
 const actual=new Set(hashes);
 const diff=[...hashes.filter(h=>!expected.has(h)), ...[...expected].filter(h=>!actual.has(h))];
 if(diff.length){
    console.error("Manifest mismatch (changed, missing or extra files):",diff.slice(0,10));
    process.exitCode=1;
 }else console.log("SHA-256 verified:",hashes.length,"files");
}
