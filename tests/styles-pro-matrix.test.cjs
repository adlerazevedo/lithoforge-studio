'use strict';
// Extended P2 qualification. Run separately from the fast regression suite.
// Every scheduled case is recorded, including construction or audit failures.
const fs=require('node:fs'),A=require('node:assert/strict');
const E=require('../engine-v2.js'),S=require('../styles-pro-engine.js'),L=require('../lighting-engine.js'),B=require('../fabrication.js'),V=require('../styles-pro-sculpture.js');
const presets=Object.keys(S.presets),scales=[[60,80],[80,100],[100,130]];
const base={wall:4,base:3,styleFeature:2,styleSeed:42,styleDepth:2,styleMode:'pro',max:3.2,min:.8,frame:4,border:3,tol:.3,depth:5,hole:15,cableD:8,ledType:'none',family:'square',frameShape:'rect',res:2,resY:2,mu:.85,mapping:'linear',taper:.8,boxDepth:30};
const panel=(w,h)=>E.panel({w,h,n:4,m:4},()=>4);
const families=[...new Set([...Object.keys(L.families),...Object.keys(L.curvedFamilies),'lightbox','sconce',...Object.keys(L.multiFamilies)])];
const rows=[],totals={composition:0,family:0,contour:0};
const scope=process.argv[2]||'all';
A.ok(['all','composition','family','contour'].includes(scope),'Unknown matrix');
A.equal(S.ids.length,28);A.equal(presets.length,3);A.equal(families.length,19);A.equal(Object.keys(L.frameShapes).length,5);
function signature(m){let h=2166136261;for(let v of m.v)for(let x of v)h=Math.imul(h^Math.round(x*1e5),16777619);return h>>>0}
function bounds(m){let lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];for(const v of m.v)for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],v[k]);hi[k]=Math.max(hi[k],v[k]);}return hi.map((v,k)=>v-lo[k]);}
function reconstruct(m){let v=[],f=[],map=new Map();for(let tri of m.triangles())f.push(tri.map(pt=>{let p=pt.map(Math.fround),k=p.join(',');if(!map.has(k)){map.set(k,v.length);v.push(p)}return map.get(k)}));return {v,f}}
function run(group,params,build){
  totals[group]++;
  let row={group,...params,status:'failed',meshes:[]};
  try{
    let result=build(), meshes=result.meshes||result;
    A.ok(Array.isArray(meshes)&&meshes.length>0,'No output mesh');
    for(let m of meshes){let audit=E.audit(m),dimensions=bounds(m);row.meshes.push({name:m.name||'',signature:signature(m),dimensions,...audit});A.ok(dimensions.every(x=>Number.isFinite(x)&&x>0),'Invalid mesh bounds');A.ok(audit.ok,'Topology audit failed: '+(m.name||''));}
    if(result.fit) {row.fit=result.fit;A.ok(result.fit.pass,'Analytical fit report failed');}
    if(result.notes)row.notes=result.notes;
    row.status='passed';
  }catch(e){row.error=String(e.message||e);}
  rows.push(row);
}
if(scope==='all'||scope==='composition') for(let style of S.ids)for(let [w,h] of scales)for(let [i,stylePreset] of presets.entries()){
  let p={...base,w,h,style,stylePreset};
  run('composition',{style,w,h,stylePreset,application:'frame'},()=>[L.frame(p)]);
  run('composition',{style,w,h,stylePreset,application:'base-lid'},()=>L.lamp(p,panel).raw.slice(0,2));
  run('composition',{style,w,h,stylePreset,application:'screen'},()=>[S.mesh(p)]);
  run('composition',{style,w,h,stylePreset,application:'curved-shade'},()=>{let q={...p,family:'cylinder'},plan=L.curvedHDPlan(q);return [reconstruct(L.curvedHDMesh(q,plan,new Float32Array(16).fill(.5),4,4))]});
  run('composition',{style,w,h,stylePreset,application:'independent-ornament'},()=>{let item=V.catalog.filter(x=>x.style===style)[i];A.ok(item,'Missing ornament');return {meshes:[V.build({...p,sculptureId:item.id,sculptureHeight:[4,6,8][i]})],notes:'Independent ornament: reference motif '+item.id+' selected for this matrix case, not a runtime preset or automatic attachment.'}});
}
if(scope==='all'||scope==='family')for(let style of S.ids)for(let family of families){
  let p={...base,w:140,h:130,style,family,stylePreset:'signature'};
  run('family',{style,family,w:p.w,h:p.h},()=>{
    let kit=Object.hasOwn(L.multiFamilies,family)?L.multiBox(p,panel,B.grid):Object.hasOwn(L.curvedFamilies,family)?L.curvedLamp(p,()=>2):['lightbox','sconce'].includes(family)?L.lightBox(p,panel):L.lamp(p,panel);
    return {meshes:kit.raw,fit:L.fitReport(p,kit.q),notes:'Raw parts topology and nominal analytical fit only; no physical mounting or inter-part intersection proof.'};
  });
}
if(scope==='all'||scope==='contour')for(let style of S.ids)for(let frameShape of Object.keys(L.frameShapes)){
  let p={...base,w:100,h:130,style,frameShape,stylePreset:'signature'};
  run('contour',{style,frameShape,w:p.w,h:p.h},()=>[L.frame(p)]);
}
let expected={composition:1260,family:532,contour:140};
for(let group of Object.keys(expected))A.equal(totals[group],scope==='all'||scope===group?expected[group]:0);
let failures=rows.filter(x=>x.status!=='passed');
let report={revision:process.env.GITHUB_SHA||null,scope,expected,totals,passed:rows.length-failures.length,failed:failures.length,limitations:['Topology, positive volume, finite nonzero bounds and nominal fit where reported only.','Not a self-intersection, dimensional tolerance, slicing, optical, structural, electrical, thermal or artistic certification.','Cases may overlap earlier regressions; do not sum them as independent evidence.','Independent ornament mapping is for qualification only.'],rows};
fs.mkdirSync('matrix-results',{recursive:true});fs.writeFileSync('matrix-results/'+scope+'.json',JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({scope,totals,passed:report.passed,failed:report.failed,failures:failures.slice(0,30).map(({group,style,family,application,frameShape,stylePreset,w,h,error})=>({group,style,family,application,frameShape,stylePreset,w,h,error}))},null,2));
if(failures.length)process.exitCode=1;
