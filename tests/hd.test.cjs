'use strict';
const assert=require('node:assert/strict');
const H=require('../hd-engine.js');
const {Worker}=require('node:worker_threads');
const p={w:100,h:100,res:.1,shape:'rect',min:.8,max:3.2,frame:4,border:3,edge:'solid',inset:true,mapping:'linear',mu:.85,upright:false};
const l=new Float32Array([0,.3,.7,1]);
const q=H.plan(p);
assert.equal(q.n,1000);assert.equal(q.m,1000);assert.equal(q.front,1002001);assert.equal(q.tri,2012000);assert.equal(q.bytes,100600084);
assert.equal(H.plan({...p,res:.05}).front,4004001);
assert.throws(()=>H.plan({...p,w:250,h:250,res:.05}),/nenhuma redução/);
assert.ok(Math.abs(H.bilinear(l,2,2,.5,.5)-.5)<1e-7);
assert.equal(H.thickness(p,1,0),4);
assert.ok(Math.abs(H.thickness(p,1,10)-.8)<1e-7);
assert.ok(Math.abs(H.thickness({...p,bevel:2},1,4)-2.4)<1e-7);
assert.throws(()=>H.write({...p,min:4},l,2,2,()=>{}));
function full(p){let bytes=0,header=0,blocks=0;let r=H.write(p,l,2,2,b=>{if(blocks++===0)header=new DataView(b.buffer,b.byteOffset,b.byteLength).getUint32(80,true);bytes+=b.byteLength});assert.equal(bytes,r.bytes);assert.equal(header,r.tri);assert.ok(r.minArea>0);assert.ok(r.volume>0);return r}
assert.deepEqual(full(p).dims,[100,100,4]);
function topology(shape,upright=false){let parts=[],r=H.write({...p,w:20,h:20,res:1,shape,upright},l,2,2,b=>parts.push(Buffer.from(b)));let b=Buffer.concat(parts),d=new DataView(b.buffer,b.byteOffset,b.length),verts=new Map(),edges=new Map();let id=0;for(let k=0;k<r.tri;k++){let off=84+50*k+12,v=[];for(let i=0;i<3;i++){let a=[];for(let j=0;j<3;j++)a.push(d.getFloat32(off+(i*3+j)*4,true));let s=a.join(',');if(!verts.has(s))verts.set(s,id++);v.push(verts.get(s))}for(let i=0;i<3;i++){let a=v[i],c=v[(i+1)%3],key=Math.min(a,c)+':'+Math.max(a,c),e=edges.get(key)||[0,0];e[0]++;e[1]+=a<c?1:-1;edges.set(key,e)}}for(let e of edges.values())assert.deepEqual(e,[2,0],shape);assert.ok(r.volume>0);assert.ok(r.minArea>0)}
for(let shape of H.shapes)topology(shape);topology('rect',true);
async function workerTest(){const worker=new Worker("const {parentPort}=require('node:worker_threads');let onmessage;const postMessage=(d,t)=>parentPort.postMessage(d,t);"+H.workerCode()+";parentPort.on('message',data=>onmessage({data}));",{eval:true});let bytes=0;try{const result=await new Promise((resolve,reject)=>{worker.on('error',reject);worker.on('message',d=>{if(d.error)reject(Error(d.error));if(d.chunk)bytes+=d.chunk.byteLength;if(d.result)resolve(d.result)});worker.postMessage({p,l:l.slice(),nx:2,ny:2})});assert.equal(bytes,q.bytes);assert.equal(result.tri,q.tri)}finally{await worker.terminate()}}
workerTest().then(()=>console.log('OK: 100x100 mm / 0.1 mm, 2,012,000 triangles, six shapes + upright topology, 0.05 planning, bevel, real worker transfers')).catch(e=>{console.error(e);process.exitCode=1});
