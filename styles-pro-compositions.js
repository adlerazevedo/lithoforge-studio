'use strict';
const LithoCompositionGallery=(()=>{
 const apps=['frame','base-lid','screen','curved-shade','independent-ornament'];
 function deps(){return typeof module!=='undefined'?{E:require('./engine-v2.js'),S:require('./styles-pro-engine.js'),L:require('./lighting-engine.js'),V:require('./styles-pro-sculpture.js')}:{E:LithoEngine,S:LithoStylesPro,L:LithoLighting,V:LithoSculpture}}
 function entries(){let {S}=deps();return S.ids.flatMap(style=>Object.keys(S.presets).flatMap((preset,index)=>apps.map(application=>({id:style+'-'+preset+'-'+application,style,preset,index,application}))))}
 function build(item){let{E,S,L,V}=deps(),p={w:60,h:80,wall:4,base:3,styleFeature:2,styleSeed:42,styleDepth:2,styleMode:'pro',max:3.2,min:.8,frame:4,border:3,tol:.3,depth:5,hole:15,cableD:8,ledType:'none',family:'square',frameShape:'rect',res:2,resY:2,mu:.85,mapping:'linear',taper:.8,boxDepth:30,style:item.style,stylePreset:item.preset},meshes=[],note='';
 let panel=(w,h)=>E.panel({w,h,n:4,m:4},()=>4);
 switch(item.application){
 case 'frame':meshes=[L.frame(p)];break;
 case 'base-lid':{let a=L.lamp(p,panel).raw.slice(0,2);let xmax=Math.max(...a[0].v.map(v=>v[0])),xmin=Math.min(...a[1].v.map(v=>v[0]));meshes=[a[0],E.translate(a[1],xmax-xmin+8,0,0)];break;}
 case 'screen':meshes=[S.mesh(p)];break;
 case 'curved-shade':meshes=[L.curvedLamp({...p,family:'cylinder'},()=>2).raw[2]];note='Uniform reference thickness; no photograph.';break;
 case 'independent-ornament':{let motif=V.catalog.filter(x=>x.style===item.style)[item.index];if(!motif)throw Error('Missing reference motif');meshes=[V.build({...p,sculptureId:motif.id,sculptureHeight:[4,6,8][item.index]})];note='Reference motif '+motif.id+'; this is a catalogue selection, not a runtime composition preset.';break;}
 default:throw Error('Unknown application');
 }
 return{meshes,note,parameters:p};
 }
 return{entries,build};
})();
if(typeof module!=='undefined')module.exports=LithoCompositionGallery;
