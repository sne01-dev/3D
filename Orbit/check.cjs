const fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),crypto=require('crypto')
let files=[]
function walk(dir){for(let f of fs.readdirSync(dir)){let p=path.join(dir,f);if(fs.statSync(p).isDirectory())walk(p);else if(p.endsWith('.glb'))files.push(p)}}
for(let c of ['Characters','Nature','Space'])walk(path.join(__dirname,c))
assert.equal(files.length,450)
let hashes=new Set()
for(let file of files){
 let b=fs.readFileSync(file),u=i=>b.readUInt32LE(i)
 hashes.add(crypto.createHash('sha256').update(b).digest('hex'))
 assert.equal(u(0),0x46546c67);assert.equal(u(4),2);assert.equal(u(8),b.length)
 let o=JSON.parse(b.subarray(20,20+u(12)).toString()),start=28+u(12)
 assert.equal(o.buffers[0].byteLength,b.length-start)
 for(let a of o.accessors){
  let v=o.bufferViews[a.bufferView],n=a.count*({VEC3:3,SCALAR:1,VEC4:4}[a.type])
  assert(v.byteOffset+v.byteLength<=b.length-start)
  assert.equal(v.byteLength,n*(a.componentType===5126?4:2))
  if(a.componentType===5126)for(let k=0;k<n;k++)assert(Number.isFinite(b.readFloatLE(start+v.byteOffset+4*k)))
 }
 for(let m of o.meshes)for(let p of m.primitives){
  let a=o.accessors[p.indices],v=o.bufferViews[a.bufferView],n=o.accessors[p.attributes.POSITION].count
  for(let k=0;k<a.count;k++)assert(b.readUInt16LE(start+v.byteOffset+k*2)<n)
 }
 let visited=new Set()
 function visit(i){assert(!visited.has(i));visited.add(i);let n=o.nodes[i];if(n.mesh!=null)assert(o.meshes[n.mesh]);if(n.scale)assert(n.scale.every(x=>x>0));for(let k of n.children||[])visit(k)}
 visit(0);assert.equal(visited.size,o.nodes.length)
 if(file.includes('Characters'))for(let ch of o.animations[0].channels)assert(o.nodes[ch.target.node])
}
console.log(files.length,'checked,',hashes.size,'unique')
