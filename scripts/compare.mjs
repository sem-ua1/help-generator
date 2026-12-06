import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright';
import {PNG} from 'pngjs';
import pixelmatch from 'pixelmatch';
const base=process.argv[2]||'http://localhost:3000';
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',headless:true});
const dir='.compare';await fs.mkdir(dir,{recursive:true});
const manifest={catalog:{route:'/generatory',sections:{header:'header',hero:'body>div>section:first-child>div:last-child',filters:'body>div>section:nth-child(2)',models:'body>div>section:nth-child(3)',prices:'body>div>section:nth-child(4)',cta:'body>div>section:nth-child(5)',footer:'footer'}},product:{route:'/generatory/dyzelnyi-33-kvt',sections:{header:'header',breadcrumbs:'body>div>section:nth-child(2)',product:'body>div>section:nth-child(3)',specs:'body>div>section:nth-child(4)',related:'body>div>section:nth-child(5)',cta:'body>div>section:nth-child(6)',footer:'footer'}}};
const rows=[];
async function visit(page,url){await page.goto(url,{waitUntil:'load'});await page.evaluate(()=>document.fonts.ready);await page.evaluate(()=>Promise.all([...document.images].map(img=>{img.loading='eager';return img.decode().catch(()=>{})})))}
try{
const page=await browser.newPage({viewport:{width:1440,height:900}}),reference=await browser.newPage({viewport:{width:1440,height:900}});
for(const [name,{route,sections}] of Object.entries(manifest)){
 await visit(page,base+route);await visit(reference,pathToFileURL(path.resolve('design',name+'.html')).href);
 await reference.screenshot({path:dir+"/"+name+"-reference-1440.png",fullPage:true});
 for(const [section,selector] of Object.entries(sections)){
 const [a,b]=await Promise.all([reference.locator(selector).first().screenshot(),page.locator('[data-section="'+section+'"]').first().screenshot()]);
 const [ref,site]=[a,b].map(x=>PNG.sync.read(x)),width=Math.max(ref.width,site.width),height=Math.max(ref.height,site.height);
 const pad=src=>{const out=new PNG({width,height,fill:true});PNG.bitblt(src,out,0,0,src.width,src.height,0,0);return out};
 const left=pad(ref),right=pad(site),diff=new PNG({width,height});
 const pixels=pixelmatch(left.data,right.data,diff.data,width,height,{threshold:.1});
 const strip=new PNG({width:width*3,height});[left,right,diff].forEach((img,i)=>PNG.bitblt(img,strip,0,0,width,height,width*i,0));
 await fs.writeFile(dir+'/'+name+'-'+section+'.png',PNG.sync.write(strip));
 rows.push({page:name,section,diff:+(100*pixels/(width*height)).toFixed(2),heightDelta:site.height-ref.height});
 }}
await fs.writeFile(dir+'/compare.json',JSON.stringify(rows,null,2));console.table(rows);
const paths=['/generatory','/montazh','/servis','/obiekty','/kontakty',...['10-20-kvt','20-50-kvt','50-150-kvt','150-plus-kvt',...[12,16,22,33,44,60,80,100,150,200,300,400].map(k=>'dyzelnyi-'+k+'-kvt')].map(s=>'/generatory/'+s)];
for(const width of [1440,390]){await page.setViewportSize({width,height:width===390?844:900});for(const url of paths){await visit(page,base+url);const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth);if(overflow)throw Error('Horizontal overflow '+width+' '+url);await page.screenshot({path:dir+'/'+url.slice(1).replaceAll('/','-')+'-'+width+'.png',fullPage:true})}}
if(rows.some(r=>r.diff>8||Math.abs(r.heightDelta)>16))throw Error("Section exceeds comparison tolerance");
}finally{await browser.close()}

