const fs=require('fs');
function readGlb(p){
  const b=fs.readFileSync(p);
  const len=b.readUInt32LE(12);
  const json=JSON.parse(b.slice(20,20+len).toString('utf8'));
  return json;
}
const files={
 mayor:'public/assets/outfits/Outfit_Mayor_Tuxedo/Outfit_Mayor_Tuxedo.glb',
 hoodie:'public/assets/outfits/Outfit_Street_Hoodie_Green/Outfit_Street_Hoodie_Green.glb',
};
for(const [k,p] of Object.entries(files)){
  const j=readGlb(p);
  let minY=1e9,maxY=-1e9,minX=1e9,maxX=-1e9;
  for(const m of j.meshes||[]){
    for(const pr of m.primitives||[]){
      const a=j.accessors[pr.attributes.POSITION];
      if(a.min&&a.max){minY=Math.min(minY,a.min[1]);maxY=Math.max(maxY,a.max[1]);minX=Math.min(minX,a.min[0]);maxX=Math.max(maxX,a.max[0]);}
    }
  }
  const nodes=(j.nodes||[]).filter(n=>n.scale||n.matrix).map(n=>({name:n.name,scale:n.scale,matrix:n.matrix?'yes':undefined}));
  console.log(k,'meshY',minY.toFixed(2),maxY.toFixed(2),'X',minX.toFixed(2),maxX.toFixed(2));
  console.log('  scaledNodes',JSON.stringify(nodes).slice(0,400));
}
