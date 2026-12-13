'use strict';
const LithoViewAppearance=(()=>{
 const key='lithoforge.viewer.appearance.v1';
 const defaults=Object.freeze({theme:'light',mode:'inspection',color:'#d7e1eb',light:1});
 const translations={
 pt:['Aparência 3D','Fundo','Claro','Escuro','Cor da malha','Inspeção clara','Materiais originais','Personalizada','Cor personalizada','Iluminação','Restaurar visualização','Somente visualização; não altera a fabricação.'],
 en:['3D appearance','Background','Light','Dark','Mesh color','Light inspection','Original materials','Custom','Custom color','Lighting','Reset view appearance','Preview only; manufacturing is unchanged.'],
 zh:['3D 外观','背景','浅色','深色','网格颜色','浅色检查','原始材料','自定义','自定义颜色','光照','重置外观','仅预览；不改变制造数据。'],
 ja:['3D 外観','背景','ライト','ダーク','メッシュ色','明るい検査表示','元の材質','カスタム','カスタム色','照明','外観をリセット','プレビューのみ。製造データは変更しません。'],
 hi:['3D रूप','पृष्ठभूमि','हल्का','गहरा','मेश का रंग','हल्का निरीक्षण','मूल सामग्री','कस्टम','कस्टम रंग','प्रकाश','दृश्य रीसेट करें','केवल पूर्वावलोकन; निर्माण डेटा अपरिवर्तित।'],
 de:['3D-Darstellung','Hintergrund','Hell','Dunkel','Netzfarbe','Helle Prüfung','Originalmaterialien','Benutzerdefiniert','Eigene Farbe','Beleuchtung','Darstellung zurücksetzen','Nur Vorschau; Fertigungsdaten bleiben unverändert.'],
 ru:['Вид 3D','Фон','Светлый','Тёмный','Цвет сетки','Светлый осмотр','Исходные материалы','Свой цвет','Настраиваемый цвет','Освещение','Сброс вида','Только просмотр; данные изготовления не меняются.'],
 fr:['Aspect 3D','Fond','Clair','Sombre','Couleur du maillage','Inspection claire','Matériaux d’origine','Personnalisée','Couleur personnalisée','Éclairage','Réinitialiser l’aspect','Aperçu uniquement ; fabrication inchangée.'],
 es:['Aspecto 3D','Fondo','Claro','Oscuro','Color de malla','Inspección clara','Materiales originales','Personalizado','Color personalizado','Iluminación','Restablecer aspecto','Solo visualización; no cambia la fabricación.']};
 function normalize(p={}){if(!p||typeof p!=='object')p={};return{theme:['light','dark'].includes(p.theme)?p.theme:defaults.theme,mode:['inspection','material','custom'].includes(p.mode)?p.mode:defaults.mode,color:typeof p.color==='string'&&/^#[0-9a-f]{6}$/i.test(p.color)?p.color.toLowerCase():defaults.color,light:typeof p.light==='number'&&Number.isFinite(p.light)?Math.max(.65,Math.min(1.35,p.light)):1}}
 function load(){try{return normalize(JSON.parse(localStorage.getItem(key)))}catch{return normalize()}}
 function save(p){try{localStorage.setItem(key,JSON.stringify(normalize(p)))}catch{}}
 function background(p){return p.theme==='dark'?'#101925':'#eef2f6'}
 function foreground(p){return p.theme==='dark'?'#c5d3e3':'#35465a'}
 const palette={White:[225,232,237],Cyan:[25,200,225],Magenta:[225,35,170],Yellow:[230,210,30],Black:[60,65,75]};
 function rgb(hex){return [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))}
 function meshColor(p,material,isCMYK=false){
  if(p.mode==='custom')return rgb(p.color);
  if(p.mode==='material'||isCMYK)return (palette[material]||palette.White).slice();
  return material==='Black'?[191,207,223]:[219,226,234];
 }
 // Coordinates in a common screen-space scale, with screen y increasing down.
 function shade(a,b,c,p){let u=b.map((x,i)=>x-a[i]),v=c.map((x,i)=>x-a[i]),n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],len=Math.hypot(...n)||1;let sign=n[2]>0?-1:1;let dot=Math.max(0,sign*(n[0]*-.38+n[1]*-.51+n[2]*-.77)/len);return Math.min(1.13,.58+.52*dot*p.light)}
 function faceColor(color,factor){return 'rgb('+color.map(x=>Math.max(0,Math.min(255,Math.round(x*factor)))).join(',')+')'}
 function mount(root,onChange,language){let p=load(),t=translations[language]||translations.en;root.dataset.noTranslate='';root.className='view-appearance';let d=document.createElement('details'),s=document.createElement('summary'),fields=document.createElement('div');s.textContent=t[0];fields.className='appearance-fields';d.append(s,fields);root.append(d);
 function field(label,el){let l=document.createElement('label');l.textContent=label;l.append(el);fields.append(l);return el}
 function select(id,label,items){let e=document.createElement('select');e.id=id;for(let [value,name] of items)e.add(new Option(name,value));return field(label,e)}
 const theme=select('viewTheme',t[1],[['light',t[2]],['dark',t[3]]]),mode=select('viewColorMode',t[4],[['inspection',t[5]],['material',t[6]],['custom',t[7]]]),color=document.createElement('input'),light=document.createElement('input'),reset=document.createElement('button'),note=document.createElement('small');
 color.type='color';color.id='viewMeshColor';field(t[8],color);light.type='range';light.id='viewLighting';light.min='.65';light.max='1.35';light.step='.05';field(t[9],light);reset.type='button';reset.id='viewAppearanceReset';reset.textContent=t[10];fields.append(reset);note.textContent=t[11];fields.append(note);
 function sync(){theme.value=p.theme;mode.value=p.mode;color.value=p.color;light.value=String(p.light);color.disabled=p.mode!=='custom';root.dataset.theme=p.theme}
 function update(next){p=normalize(next);sync();save(p);onChange(p)}
 theme.onchange=()=>update({...p,theme:theme.value});mode.onchange=()=>update({...p,mode:mode.value});color.oninput=()=>update({...p,color:color.value});light.oninput=()=>update({...p,light:Number(light.value)});reset.onclick=()=>update(defaults);sync();return p;
 }
 return{defaults,normalize,load,save,background,foreground,meshColor,shade,faceColor,mount};
})();
if(typeof module!=='undefined')module.exports=LithoViewAppearance;
