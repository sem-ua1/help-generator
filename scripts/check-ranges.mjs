import {chromium} from 'playwright';
import assert from 'node:assert/strict';

const browser=await chromium.launch({channel:'msedge'});
const base=process.argv[2];
const page=await browser.newPage();
const object='Готель чи ресторан';
const primary=['Склад або виробництво','Магазин або кафе','Медзаклад або офіс'];
const objects=[...primary,'Приватний будинок',object,'Ферма або елеватор','Інший об’єкт'];

async function verifySingleColumn(quiz){
 const positions=await quiz.locator('.range-options button').evaluateAll(buttons=>buttons.map(button=>{
  const {left,top}=button.getBoundingClientRect();return [left,top];
 }));
 assert.ok(positions.length>1);
 assert.ok(positions.every(([left,top],i)=>left===positions[0][0]&&(!i||top>positions[i-1][1])));
}

async function finishQuiz(quiz,model,answered=false){
 if(!answered){
 const first=quiz.getByRole('heading',{name:'З яким об’єктом працюємо?'});
 await first.waitFor();
 assert.deepEqual(await quiz.locator('.range-options button').allTextContents(),objects);
 await quiz.getByRole('button',{name:object,exact:true}).click();
 }
 await quiz.getByRole('button',{name:'Весь об’єкт',exact:true}).waitFor();
 await verifySingleColumn(quiz);
 await quiz.getByRole('button',{name:'Весь об’єкт',exact:true}).click();
 await verifySingleColumn(quiz);
 await quiz.getByRole('button',{name:'Так',exact:true}).click();
 await verifySingleColumn(quiz);
 await quiz.getByRole('button',{name:'Дизель',exact:true}).click();
 await quiz.getByRole('heading',{name:/Залиште номер — передамо ваші відповіді інженеру/}).waitFor();
 assert.equal(await quiz.locator('input').count(),1);
 assert.equal(await quiz.locator('input').inputValue(),'+380');
 await quiz.locator('input').fill('0990000000');
 let lead;
 await page.route('**/api/lead',async route=>{
  lead=route.request().postDataJSON();
  await route.fulfill({json:{ok:true}});
 });
 await quiz.getByRole('button',{name:'Отримати підбір',exact:true}).click();
 await page.waitForURL('**/dyakuyemo');
 assert.equal(lead.flow,'power-page');
 assert.equal(lead.model,model);
 assert.equal(lead.object,object);
 assert.equal(lead.phone,'+380990000000');
 await page.unroute('**/api/lead');
}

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
  await page.getByRole('link',{name:/Почати підбір/}).click();
  const homeQuiz=page.getByRole('dialog',{name:'З яким об’єктом працюємо?'});
  await homeQuiz.waitFor();
  assert.deepEqual(await homeQuiz.locator('.answers button').allTextContents(),objects);
  await homeQuiz.getByRole('button',{name:'Ферма або елеватор'}).click();
  await page.getByRole('dialog').getByRole('heading',{name:'Яка потужність потрібна?'}).waitFor();
  await page.keyboard.press('Escape');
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
   assert.equal(await page.locator('.pick-grid > :nth-child(4)').getAttribute('id'),'range-quiz');
   assert.deepEqual(await page.locator('#range-quiz .range-options button:visible').allTextContents(),primary);
   assert.equal(await page.locator('footer').getByRole('link',{name:'Підібрати генератор'}).count(),0);
   assert.ok(await page.locator('#range-quiz').evaluate(card=>Math.abs(card.getBoundingClientRect().width-card.querySelector('.pick-count').getBoundingClientRect().width)<=4.1));
   const kw=await page.locator('[data-kw]').evaluateAll(nodes=>nodes.map(node=>Number(node.dataset.kw)));
   assert.deepEqual(kw,[...kw].sort((a,b)=>a-b));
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
   await dialog.getByRole('button',{name:'Дізнатися, чи підійде ця модель'}).waitFor();
   if(index===0){
    await dialog.screenshot({path:'.compare/model-dialog-'+width+'.png'});
    await dialog.getByRole('button',{name:'Дізнатися, чи підійде ця модель'}).click();
    await finishQuiz(page.getByRole('dialog',{name:/Розрахувати під ключ/}),model);
    await page.goto(url);
    await page.screenshot({path:'.compare/range-updated-'+width+'.png',fullPage:true});
    await page.locator('#range-quiz').screenshot({path:'.compare/catalog-offer-'+width+'.png',style:'.ref-head,.ref-bar{visibility:hidden}'});
   }else{
    await page.keyboard.press('Escape');
    await dialog.waitFor({state:'hidden'});
   }
   await page.locator('#range-quiz summary').click();
   assert.deepEqual(await page.locator('#range-quiz .range-options button:visible').allTextContents(),objects);
   await page.locator('#range-quiz').getByRole('button',{name:object,exact:true}).click();
   await finishQuiz(page.getByRole('dialog',{name:/Розрахувати під ключ/}),undefined,true);
  }
  await page.goto(base+'/montazh');
  await page.locator('.installation-hero').getByRole('button',{name:'Підібрати генератор'}).click();
  const selection=page.getByRole('dialog',{name:'З яким об’єктом працюємо?'});
  await selection.getByRole('button',{name:object,exact:true}).click();
  const generatorQuiz=page.getByRole('dialog');
  await generatorQuiz.getByRole('button',{name:'10–30 кВт',exact:true}).click();
  await generatorQuiz.getByRole('button',{name:'Так',exact:true}).click();
  await generatorQuiz.getByRole('heading',{name:'Якому паливу віддаєте перевагу?'}).waitFor();
  await page.keyboard.press('Escape');
  await page.locator('.installation-hero').getByRole('button',{name:'Замовити монтаж'}).click();
  const mounting=page.getByRole('dialog',{name:'Заявка на монтаж'});
  assert.equal(await mounting.locator('input').count(),1);
  assert.equal(await mounting.locator('input').inputValue(),'+380');
  await mounting.locator('input').fill('0990000000');
  await page.route('**/api/lead',async route=>{
   const lead=route.request().postDataJSON();
   assert.equal(lead.flow,'mounting');
   assert.equal(lead.phone,'+380990000000');
   await route.fulfill({json:{ok:true}});
  });
  await mounting.getByRole('button',{name:'Надіслати заявку'}).click();
  await page.waitForURL('**/dyakuyemo');
  await page.unroute('**/api/lead');
  await page.goto(base+'/servis');
  await page.locator('.inspection-hero button').click();
  const service=page.getByRole('dialog',{name:'Заявка на сервіс'});
  await service.getByLabel('Що потрібно перевірити або обслужити?').fill('Потрібне планове ТО');
  await service.getByRole('button',{name:'Далі'}).click();
  await service.getByLabel('Де знаходиться генератор?').fill('Ужгород, тестова адреса');
  await service.getByRole('button',{name:'Далі'}).click();
  await service.getByLabel('Ваш номер телефону').fill('0990000000');
  await page.route('**/api/lead',async route=>{
   const lead=route.request().postDataJSON();
   assert.equal(lead.flow,'service');
   assert.equal(lead.issue,'Потрібне планове ТО');
   assert.equal(lead.address,'Ужгород, тестова адреса');
   assert.equal(lead.phone,'+380990000000');
   await route.fulfill({json:{ok:true}});
  });
  await service.getByRole('button',{name:'Надіслати заявку'}).click();
  await page.waitForURL('**/dyakuyemo');
  await page.unroute('**/api/lead');
  for(const path of ['montazh','servis','obiekty','kontakty']){
   await page.goto(base+'/'+path);
   await page.getByRole('heading',{level:1}).waitFor();
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.screenshot({path:'.compare/'+path+'-'+width+'.png',fullPage:true});
  }
  console.log(width,'about, range photos, sorted models, and model/end-of-page quizzes passed');
 }
}finally{await browser.close()}
