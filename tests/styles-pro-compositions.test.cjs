'use strict';
const A=require('node:assert/strict'),G=require('../styles-pro-compositions.js'),E=require('../engine-v2.js');
let list=G.entries(),count=0,parts=0;
A.equal(list.length,420);A.equal(new Set(list.map(x=>x.id)).size,420);
for(let item of list){let r=G.build(item);A.ok(r.meshes.every(m=>E.audit(m).ok),item.id);count++;parts+=r.meshes.length;}
A.equal(count,420);A.equal(parts,504);console.log('OK: 420 actual composition views, 504 topology-verified meshes');
