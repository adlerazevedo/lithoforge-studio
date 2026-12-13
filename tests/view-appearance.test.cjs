'use strict';
const A=require('node:assert/strict'),V=require('../view-appearance.js');
A.deepEqual(V.normalize(null),V.defaults);
A.deepEqual(V.normalize({theme:'bad',mode:'bad',color:'red',light:Infinity}),V.defaults);
A.equal(V.normalize({light:20}).light,1.35);
A.equal(V.background(V.defaults),'#eef2f6');
A.equal(V.background(V.normalize({theme:'dark'})),'#101925');
A.deepEqual(V.meshColor(V.defaults,'Black',true),[60,65,75]);
A.deepEqual(V.meshColor(V.defaults,'Black'),[191,207,223]);
A.deepEqual(V.meshColor(V.normalize({mode:'custom',color:'#E2A65B'}),'White'),[226,166,91]);
A.deepEqual(V.meshColor(V.normalize({mode:'material'}),'Cyan'),[25,200,225]);
for(let l of [.65,1,1.35])for(let n of [[1,0,0],[0,1,0],[0,0,1]]){
 let a=V.shade([0,0,0],n,[1,2,3],{light:l});A.ok(Number.isFinite(a)&&a>=.58&&a<=1.13);
}
A.equal(V.faceColor([255,0,100],1.13),'rgb(255,0,113)');
console.log('OK: appearance defaults, validation, CMYK preservation, custom colors and lighting');
