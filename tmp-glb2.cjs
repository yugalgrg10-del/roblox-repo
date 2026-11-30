const fs=require('fs');
function readGlb(p){const b=fs.readFileSync(p);const len=b.readUInt32LE(12);return JSON.parse(b.slice(20,20+len).toString('utf8'));}
const j=readGlb('public/assets/outfits/Outfit_Mayor_Tuxedo/Outfit_Mayor_Tuxedo.glb');
console.log('nodes',j.nodes.length,'meshes',j.meshes.length,'scenes',JSON.stringify(j.scenes));
j.nodes.forEach((n,i)=>{ if(n.mesh!==undefined||n.children) console.log(i,n.name,'mesh',n.mesh,'t',n.translation,'s',n.scale,'children',n.children&&n.children.length); });
