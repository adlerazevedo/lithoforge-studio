'use strict';
const A=require('node:assert/strict'),E=require('../engine-v2.js'),B=require('../fabrication.js'),V=require('../styles-pro-sculpture.js'),M=require('../ornament-mount.js');
let valid=0,rejected=0;
for(let [w,h,sculptureHeight,tol] of [[25,30,4,.15],[40,50,6,.3],[80,100,12,.8]])for(let item of V.catalog){
 let p={w,h,sculptureHeight,tol,style:item.style,sculptureId:item.id,wall:3,base:2};
 if(!M.supports(item)){A.throws(()=>M.build(p),/flat-backed/);rejected++;continue}
 let r=M.build(p);A.equal(r.raw.length,3);A.ok(r.raw.every(m=>E.audit(m).ok),item.id);
 let contact=B.assemblyAudit(r.assembled,100000);A.ok(contact.complete&&!contact.candidates.length,item.id);
 let b=M.bounds(r.assembled[1]),a=M.bounds(r.assembled[2]);A.ok(Math.abs(a.lo[2]-b.hi[2]-.2)<1e-8);
 A.ok(r.meta.sideCapture>0&&r.meta.artworkSideMargin>0&&!r.meta.withdrawalLock);valid++;
}
A.equal(valid,267);A.equal(rejected,69);
A.throws(()=>M.build({style:'minimal',w:40,h:50,tol:0,wall:3,base:2}),/clearance/);
console.log('OK: 267 carrier kits at 3 scales; 801 topology audits, 267 bounded contact audits, 69 explicit sweep rejections');
