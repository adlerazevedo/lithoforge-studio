'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8'),m=JSON.parse(read('manual-figures.json')),sprite=read('manual-figures.svg'),ids=[...sprite.matchAll(/<symbol id="([^"]+)"/g)].map(x=>x[1]);
assert.equal(m.length,64);assert.equal(m.filter(f=>f.source==='computed').length,32);assert.equal(new Set(ids).size,64);assert.ok(m.every(f=>ids.includes(f.id)&&f.pt&&f.en));
for(let p of ['manual.html','manual-en.html']){let c=read(p),h=[...c.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);assert.equal(new Set(h).size,h.length);assert.equal((c.match(/<section id="/g)||[]).length,12);assert.equal((c.match(/<figure class="tech-figure" id=/g)||[]).length,64);assert.equal((c.match(/data-capture hidden/g)||[]).length,8);for(let x of c.matchAll(/<use href="manual-figures\.svg#([^"]+)"/g))assert.ok(ids.includes(x[1]));for(let x of c.matchAll(/href="#([^"]+)"/g))assert.ok(h.includes(x[1]));}
console.log('OK: 64 original figures, two languages, 12 chapters, cross references and capture slots');

const readingOrders=[];
for(const file of ['manual.html','manual-en.html']){
 const c=read(file),figures=[...c.matchAll(/<figure class="tech-figure" id="fig-([^"]+)"[\s\S]*?<figcaption><strong>(?:Figura|Figure) (\d+)\.<\/strong>/g)];
 assert.equal(figures.length,64);assert.ok(figures.every((f,i)=>Number(f[2])===i+1));readingOrders.push(figures.map(f=>f[1]).join('|'));
 assert.equal((c.match(/class="figure-passage"/g)||[]).length,51);assert.ok(!c.includes('class="figure-grid"'));
 for(const g of c.matchAll(/<div class="figure-passage"><p class="figure-context">([\s\S]*?)<\/p><div class="figure-inline[^"]*">([\s\S]*?)<\/div><\/div>/g)){
  const ids=[...g[2].matchAll(/id="fig-([^"]+)"/g)].map(m=>m[1]);assert.ok(ids.length>=1&&ids.length<=2);assert.ok(ids.every(id=>g[1].includes('href="#fig-'+id+'"')));
 }
 assert.ok(c.includes('data-layout-revision="fabrication-4"'));
}
assert.equal(readingOrders[0],readingOrders[1]);console.log('OK: contextual figure placement, sequential shared numbering, small comparison groups and PDF revision');
