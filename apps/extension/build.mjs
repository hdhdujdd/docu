import fs from "node:fs"; import path from "node:path";
const out="dist";fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
for(const f of ["manifest.json","background.js","sidepanel.html","sidepanel.js","style.css"])fs.copyFileSync(f,path.join(out,f));
fs.cpSync("icons",path.join(out,"icons"),{recursive:true});console.log("KnowledgeX extension built in apps/extension/dist");