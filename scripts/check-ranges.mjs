import {chromium} from 'playwright';
import assert from 'node:assert/strict';

const browser=await chromium.launch({channel:'msedge'});
const base=process.argv[2];
const page=await browser.newPage();
try{
 for(const width of [1440,390]){
  await page.setViewportSize({width,height:width===390?844:900});
  await page.goto(base+'/');
  await page.locator('#about a[href="/pro-nas"]').waitFor();
  if(width===390){
   const menu=page.locator('.mobile-menu');
   await menu.locator('summary').click();
   await menu.getByRole('link',{name:'Про нас'}).waitFor();
   await page.mouse.click(10,25);
   assert.equal(await menu.evaluate(node=>node.open),false);
   assert.equal(await page.locator('.promise:visible').count(),4);
   const generator=page.locator('.generator-machine');
   await generator.waitFor();
   await page.waitForFunction(()=>parseFloat(document.querySelector('[data-section=benefits]').style.getPropertyValue('--generator-load'))<.4);
   await generator.evaluate(node=>node.scrollIntoView({block:'center',behavior:'instant'}));
   await page.waitForFunction(()=>parseFloat(document.querySelector('[data-section=benefits]').style.getPropertyValue('--generator-load'))>=.98);
   await page.waitForFunction(()=>getComputedStyle(document.querySelector('.generator-exhaust i')).animationName==='generator-exhaust');
   const angle=await generator.evaluate(node=>node.style.getPropertyValue('--generator-angle'));
   await page.waitForFunction(initial=>document.querySelector('.generator-machine').style.getPropertyValue('--generator-angle')!==initial,angle);
   await page.emulateMedia({reducedMotion:'reduce'});
   await page.waitForFunction(()=>document.querySelector('.generator-machine').style.getPropertyValue('--generator-vibration')==='0px');
   await page.emulateMedia({reducedMotion:'no-preference'});
   await page.locator('[data-section=benefits]').screenshot({path:'.compare/generator-start-390.png',style:'.mobile-bar,.sticky-mobile,.home-root header{visibility:hidden}'});
  }
  const powers=['10-30-kvt','30-50-kvt','50-150-kvt','150-plus-kvt'];
  const cards=page.locator('.home-root a.power-card');
  assert.deepEqual(await cards.evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href'))),powers.map(power=>'/generatory/'+power));
  for(const target of ['img','.power-card-cta','div:last-child > div:first-child']){
   await cards.first().locator(target).first().click();
   await page.waitForURL('**/generatory/10-30-kvt');
   await page.goto(base+'/');
  }
  await page.locator('.hero-stage [href="#zayavka"]').click();
  await page.waitForURL('**#zayavka');
  await page.locator('#zayavka form').waitFor();
  await page.locator('#about a[href="/pro-nas"]').click();
  await page.getByRole('heading',{name:'Про нас',exact:true}).first().waitFor();
  await page.locator('.about-page img').evaluateAll(imgs=>Promise.all(imgs.map(img=>{img.loading='eager';return img.decode()})));
  await page.screenshot({path:'.compare/about-'+width+'.png',fullPage:true});
  await page.goto(base+'/generatory');
  await page.locator('.range-card').last().waitFor();
  assert.equal(await page.locator('footer').getByRole('link',{name:'Підібрати генератор'}).count(),0);
  const links=await page.locator('.range-card').evaluateAll(elements=>elements.map(a=>a.href));
  assert.equal(links.length,4);
  for(const [index,url] of links.entries()){
   await page.goto(url);
   const models=page.locator('.pick-model:has(.model-trigger)');
   assert.equal(await models.count(),5);
   assert.ok((await models.locator('.pick-details small').allTextContents()).every(value=>/ · (США|Іспанія|Велика Британія)$/.test(value)));
   assert.equal(await page.locator(index<2?'.pick-grid > :nth-child(4) a':'.range-full-offer a').getAttribute('href'),'#zayavka');
   assert.equal(await page.locator('footer').getByRole('link',{name:'Підібрати генератор'}).count(),0);
   const kw=await page.locator('[data-kw]').evaluateAll(nodes=>nodes.map(node=>Number(node.dataset.kw)));
   if(index===3){
    const names=await models.locator('.pick-details h3').allTextContents();
    assert.equal(names.indexOf('C220 D5e'),2);
    const otherPower=kw.filter((_,position)=>names[position]!=='C220 D5e');
    assert.deepEqual(otherPower,[...otherPower].sort((a,b)=>a-b));
   }else assert.deepEqual(kw,[...kw].sort((a,b)=>a-b));
   await page.getByRole('heading',{name:'Підберемо обладнання під ваші потреби та прорахуємо монтаж',exact:true}).waitFor();
   const photos=await models.locator('.model-trigger img').evaluateAll(nodes=>nodes.map(node=>({
    height:node.getBoundingClientRect().height,
    fit:getComputedStyle(node).objectFit,
   })));
   assert(photos.every((photo,i)=>photo.fit==='cover'&&(i===4&&index>=2&&width===390||Math.abs(photo.height-photos[0].height)<1)));
   if(index>=2){
    const label=index===2?'50–150 кВт':'150+ кВт';
    await page.getByRole('heading',{name:'Підбір і монтаж дизельних генераторів '+label+' під ключ',exact:true}).waitFor();
    assert.equal(await page.title(),`Дизельні генератори ${label} для бізнесу — підбір і монтаж | Help Generator`);
    assert.equal(await page.locator('meta[name=description]').getAttribute('content'),`Підбір і монтаж дизельних генераторів (ДГУ) ${label} під ключ. 2–3 варіанти з цінами за 1 день. 1 рік гарантії та ТО безкоштовно.`);
    const sections=['.range-intro','.range-selection-scope','.range-installation-scope','.large-range-objects','.pick-grid','.range-full-offer','#zayavka','.ref-extra:has(summary)'];
    const positions=await Promise.all(sections.map(selector=>page.locator(selector).evaluate(node=>node.getBoundingClientRect().top)));
    assert(positions.every((top,position)=>position===0||top>positions[position-1]));
    assert.equal(await page.locator('.range-hero-copy p').count(),2);
    assert.equal(await page.getByRole('heading',{name:'Що входить у монтаж',exact:true}).count(),1);
    assert.equal(await page.locator('.ref-bar').count(),0);
    const photos=page.locator('.large-range-objects figure');
    assert.equal(await photos.count(),4);
    const rowHeights=await photos.evaluateAll(nodes=>nodes.map(node=>node.getBoundingClientRect().top));
    assert.equal(new Set(rowHeights).size,width===390?2:1);
    assert.deepEqual(await photos.locator('figcaption').allTextContents(),['Монтаж для агропідприємства · CAT','Шафа автоматики АВР для цеху','Резерв для торгового об’єкта · Matari т','Монтаж резерву для складу · HIMOINSA']);
    await photos.getByAltText('Шафа автоматики АВР генератора на виробництві').waitFor();
    if(width===390){
     const tiles=await models.evaluateAll(nodes=>nodes.map(node=>({x:node.offsetLeft,y:node.offsetTop,width:node.offsetWidth})));
     assert.equal(tiles[0].y,tiles[1].y);
     assert.equal(tiles[2].y,tiles[3].y);
     assert(tiles[4].y>tiles[3].y&&tiles[4].width>tiles[0].width);
    }
   }
   assert.ok(!(await page.locator('main').innerText()).includes('грн'));
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await models.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(img=>{img.loading='eager';return img.decode()})));
   const modelButton=models.first().getByRole('button',{name:/Детальніше про/});
   const model=(await modelButton.getAttribute('aria-label')).replace('Детальніше про ','');
   await modelButton.click();
   const dialog=page.getByRole('dialog',{name:model});
   await dialog.getByText('Країна бренду',{exact:true}).waitFor();
   assert.ok((await dialog.locator('.model-description p').first().textContent()).includes('кВт.'));
   await dialog.getByText(/Приклади об’єктів/).waitFor();
   await dialog.getByRole('link',{name:'Дізнатися, чи підійде ця модель'}).waitFor();
   if(index===0){
    await dialog.screenshot({path:'.compare/model-dialog-'+width+'.png'});
    await dialog.getByRole('link',{name:'Дізнатися, чи підійде ця модель'}).click();
    await dialog.waitFor({state:'hidden'});
    await page.locator('#zayavka[open] form').waitFor();
    await page.goto(url);
    await page.screenshot({path:'.compare/range-updated-'+width+'.png',fullPage:true});
    await page.locator('.catalog-offer').screenshot({path:'.compare/catalog-offer-'+width+'.png',style:'.ref-head,.ref-bar{visibility:hidden}'});
   }else{
    await page.keyboard.press('Escape');
    await dialog.waitFor({state:'hidden'});
   }
   await page.locator('.catalog-offer [href="#zayavka"]').click();
   if(index>=2){
    await page.waitForURL('**#zayavka');
    await page.locator('#zayavka form').waitFor();
   }else await page.locator('#zayavka[open] form').waitFor();
  }
  for(const path of ['montazh','servis','obiekty','kontakty']){
   await page.goto(base+'/'+path);
   await page.getByRole('heading',{level:1}).waitFor();
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.screenshot({path:'.compare/'+path+'-'+width+'.png',fullPage:true});
  }
  console.log(width,'about, range layouts, photo framing, model order, and lead links passed');
 }
}finally{await browser.close()}
