'use strict';
// Removable decorative carrier for a measured, horizontal, non-hot surface.
// Never modifies a lamp, optical panel, electrical interface or the source ornament.
const LithoOrnamentMount=(()=>{
 function deps(){return typeof module!=='undefined'?{V:require('./styles-pro-sculpture.js'),B:require('./fabrication.js'),E:require('./engine-v2.js')}:{V:LithoSculpture,B:LithoFabrication,E:LithoEngine}}
 function bounds(m){let lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];for(let v of m.v)for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],v[k]);hi[k]=Math.max(hi[k],v[k]);}return{lo,hi,d:hi.map((v,k)=>v-lo[k])}}
 const swept=new Set(['arch','horseshoe','lancet','ogive','volute','scroll','whiplash','stem','branch','helix','pipe','rope','wave','quietwave','freecurve','trace','techline','meander','vein','interlace']);
 function supports(item){return !!item&&!swept.has(item.form)}
 function build(p){const{V,B,E}=deps();let ornament=V.build(p),a=bounds(ornament),c=Number(p.tol??.3),wall=Number(p.wall??3),plate=Number(p.base??2),glue=.2;
 if(![c,wall,plate].every(Number.isFinite)||c<.15||c>.8||wall<2||wall>6||plate<1.5||plate>4)throw Error('Carrier: clearance 0.15–0.8 mm, wall 2–6 mm, plate 1.5–4 mm');
 if(ornament.meta.method==='elliptic sweep')throw Error('Carrier requires a flat-backed relief or loft; swept ornaments need a custom cradle.');
 const lip=Math.max(1.5,wall*.6),edge=lip+c+2,hw=a.d[0]/2+edge,hh=a.d[1]/2+2,slotX=hw+c,outer=slotX+wall,end=hh+c+wall,front=-hh-c,bed=wall,roof=bed+c+plate+c;
 if(2*outer>250||end-front>250)throw Error('Carrier envelope exceeds 250 mm; reduce motif size');
 const xs=[-outer,-slotX,-slotX+lip,slotX-lip,slotX,outer],ys=[front,hh+c,end],zs=[0,bed,roof,roof+wall];
 let holder=B.grid(xs,ys,zs,(i,j,k)=>k===0||j===1||i===0||i===4||k===2&&(i===1||i===3),'Ornament slide holder');
 let backing=B.grid([-hw,hw],[-hh,hh],[0,plate],()=>true,'Ornament carrier plate');
 ornament=E.translate(ornament,-(a.lo[0]+a.hi[0])/2,-(a.lo[1]+a.hi[1])/2,-a.lo[2]);
 const assembled=[holder,E.translate(backing,0,0,bed+c),E.translate(ornament,0,0,bed+c+plate+glue)];
 const meta={motif:ornament.meta.id,method:ornament.meta.method,clearance:c,plateWidth:2*hw,plateLength:2*hh,plateThickness:plate,holderWidth:2*outer,holderLength:end-front,holderHeight:roof+wall,nominalAdhesiveGap:glue,sideCapture:lip-c,artworkSideMargin:edge-lip+c,withdrawalLock:false,orientation:'horizontal, ornament facing upward; flat measured support only',scope:'Separate decorative slide-in kit. Flat-backed ornament requires separately selected and tested adhesive; holder requires external attachment. No withdrawal lock, no automatic lamp placement, no structural/thermal/electrical certification. Never use overhead or vertically.'};
 return{raw:[holder,backing,ornament],assembled,meta};
 }
 return{build,bounds,supports};
})();
if(typeof module!=='undefined')module.exports=LithoOrnamentMount;
