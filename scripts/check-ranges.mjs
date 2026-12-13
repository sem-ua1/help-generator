import {chromium} from 'playwright';
import assert from 'node:assert/strict';

const browser=await chromium.launch({channel:'msedge'});
const base=process.argv[2];
const page=await browser.newPage({hasTouch:true});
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
   const models=page.locator('.pick-grid .pick-model');
   assert.equal(await models.count(),6);
   assert.equal(await models.locator('h3').count(),6);
   assert.ok((await models.locator('.pick-details small').allTextContents()).every(value=>/ · (США|Іспанія|Велика Британія)$/.test(value)));
   assert.equal(await page.locator('.range-full-offer a').getAttribute('href'),'#catalog-calculation');
   assert.equal(await page.locator('footer').getByRole('link',{name:'Підібрати генератор'}).count(),0);
   const kw=await models.locator('[data-kw]').evaluateAll(nodes=>nodes.map(node=>Number(node.dataset.kw)));
   const bounds=[10,30,50,150,Infinity];
   assert(kw.every(value=>value>=bounds[index]&&value<bounds[index+1]));
   if(index===3)assert.equal((await models.locator('h3').allTextContents()).indexOf('Cummins C220 D5e'),2);
   else assert.deepEqual(kw,[...kw].sort((a,b)=>a-b));
   const photos=await models.locator('.model-trigger img').evaluateAll(nodes=>nodes.map(node=>({
    height:node.getBoundingClientRect().height,
    fit:getComputedStyle(node).objectFit,
   })));
   assert(photos.every(photo=>photo.fit==='cover'&&Math.abs(photo.height-photos[0].height)<1));
   const label=['10–30 кВт','30–50 кВт','50–150 кВт','150+ кВт'][index];
   assert.deepEqual(await page.locator('h1').allTextContents(),['Підбір і монтаж дизельних генераторів '+label+' під ключ']);
   assert.equal(await page.title(),`Дизельні генератори ${label} для бізнесу — підбір і монтаж | Help Generator`);
   assert.equal(await page.locator('meta[name=description]').getAttribute('content'),`Підбір і монтаж дизельних генераторів (ДГУ) ${label} під ключ. 2–3 варіанти з цінами за 1 день. 1 рік гарантії та ТО безкоштовно.`);
   const sections=['.range-intro','.range-timeline','.range-installation-catalog','.pick-grid','.range-full-offer','.large-range-objects','#zayavka','.ref-extra:has(summary)'];
   const positions=await Promise.all(sections.map(selector=>page.locator(selector).evaluate(node=>node.getBoundingClientRect().top)));
   assert(positions.every((top,position)=>position===0||top>positions[position-1]));
   await page.getByRole('heading',{name:'Моделі з нашого каталогу',exact:true}).waitFor();
   assert.equal(await page.locator('.range-selection-scope,.range-installation-scope,.installation-locations,.range-value,.range-process,.ref-bar').count(),0);
   const timeline=page.locator('.range-timeline');
   assert.equal(await timeline.locator('details,p,button').count(),0);
   assert.deepEqual(await timeline.locator('.timeline-label').allTextContents(),['Відправляєте заявку','Прораховуємо навантаження','Надаємо 2–3 варіанти з цінами','Проводимо підключення','Проводимо тести під навантаженням','Безкоштовний сервіс та ТО']);
   const positionsOfNodes=await timeline.locator('.timeline-node').evaluateAll(nodes=>nodes.map(node=>node.getBoundingClientRect()));
   assert(positionsOfNodes.every(node=>width===390?node.left===positionsOfNodes[0].left:node.top===positionsOfNodes[0].top));
   const captions=page.locator('.large-range-objects figcaption');
   const expectedCaptions=['Резерв для агропідприємства · CAT ~400 кВт','Шафа автоматики АВР для виробництва','Резерв для торгового об’єкта · Matari 30 кВт','Резерв для складу · HIMOINSA 24 кВт'];
   assert.deepEqual(await captions.allTextContents(),expectedCaptions);
   assert(await captions.evaluateAll(nodes=>nodes.every(node=>node.scrollHeight<=node.clientHeight&&node.scrollWidth<=node.clientWidth)));
   await page.getByAltText('Шафа автоматики АВР генератора на виробництві').waitFor();
   const tiles=await models.evaluateAll(nodes=>nodes.map(node=>node.getBoundingClientRect().top));
   const columns=width===390?2:3;
   assert.equal(new Set(tiles).size,6/columns);
   assert(tiles.every((top,position)=>top===tiles[Math.floor(position/columns)*columns]));
   const buttons=models.locator('.model-calculation');
   const dimensions=await buttons.evaluateAll(nodes=>nodes.map(node=>({
    height:node.getBoundingClientRect().height,
    fits:node.scrollWidth<=node.clientWidth&&node.scrollHeight<=node.clientHeight,
   })));
   assert(dimensions.every((size,position)=>size.fits&&size.height===dimensions[Math.floor(position/columns)*columns].height));
   assert(await page.locator('.range-catalog-intro').evaluate((node,maxLines)=>
    node.getBoundingClientRect().height<=parseFloat(getComputedStyle(node).lineHeight)*maxLines+.1,width===390?3:1));
   assert.ok(!(await page.locator('main').innerText()).includes('грн'));
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await models.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(img=>{img.loading='eager';return img.decode()})));
   const popup=page.locator('#catalog-calculation');
   for(const card of await models.all()){
    const model=await card.locator('h3').innerText();
    await card.locator('.model-trigger').click();
    const dialog=page.getByRole('dialog',{name:model});
    assert.ok((await dialog.locator('.model-technical-note').innerText()).length>12);
    await dialog.getByRole('link',{name:/Провести персоналізований підбір/}).click();
    await dialog.waitFor({state:'hidden'});
    await popup.waitFor();
    assert.equal(await popup.locator('input[name=model]').inputValue(),model);
    await page.keyboard.press('Escape');
    await popup.waitFor({state:'hidden'});
    await card.locator('.model-calculation').click();
    await popup.waitFor();
    assert.equal(await popup.locator('input[name=model]').inputValue(),model);
    assert(await popup.locator('input[name=name]').evaluate(node=>node===document.activeElement));
    assert.equal(await page.evaluate(()=>getComputedStyle(document.body).overflow),'hidden');
    await popup.getByRole('button',{name:'Закрити форму'}).click();
   }
   await page.locator('.range-full-offer a').click();
   await popup.waitFor();
   assert.equal(await popup.locator('input[name=model]').count(),0);
   assert.equal(await popup.locator('input[name=source]').inputValue(),'banner');
   await page.mouse.click(3,3);
   await popup.waitFor({state:'hidden'});
  }
  for(const path of ['montazh','servis','obiekty','kontakty']){
   await page.goto(base+'/'+path);
   await page.getByRole('heading',{level:1}).waitFor();
   if(path==='montazh'){
    assert.equal(await page.locator('h2').filter({hasText:/^Що входить у монтаж$/}).count(),1);
    await page.getByRole('heading',{name:'Проводимо підключення',exact:true}).waitFor();
   }
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.screenshot({path:'.compare/'+path+'-'+width+'.png',fullPage:true});
  }
  console.log(width,'about, range layouts, photo framing, model order, and lead links passed');
 }
}finally{await browser.close()}
