import {chromium,devices} from 'playwright';
import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';

const base=process.argv[2]||'http://127.0.0.1:3103';
const dest='.compare/power-quiz';
const paths=['10-30-kvt','30-50-kvt','50-150-kvt','150-plus-kvt'];
const browser=await chromium.launch({channel:'msedge'});
await mkdir(dest,{recursive:true});
try {
  for(const width of [390,1440]){
    const context=await browser.newContext(width===390?{...devices['iPhone SE'],viewport:{width,height:844}}:{viewport:{width,height:900}});
    const page=await context.newPage();
    const canonical=(slug)=>'https://help-generator.com.ua/generatory/'+slug;
    await page.goto(base+'/generatory/50-150-kvt?p=100');
    assert.match(await page.locator('h1').innerText(),/100 кВт/);
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),canonical('50-150-kvt'));
    await page.goto(base+'/generatory/50-150-kvt?p=999');
    assert.match(await page.locator('h1').innerText(),/50–150 кВт/);
    await page.goto(base+'/generatory/10-30-kvt?p=100');
    assert.match(await page.locator('h1').innerText(),/10–30 кВт/);

    let received=0;
    await page.route('**/api/lead',async route=>{
      const payload=route.request().postDataJSON();
      assert.equal(payload.website,'test','Only honeypot submissions can leave the browser');
      received++;
      await route.continue();
    });

    async function finish(quiz,source,model){
      await quiz.getByRole('button',{name:'Склад',exact:true}).click();
      await quiz.getByLabel('Світло й каси').check();
      await quiz.getByLabel('Холодильне обладнання').check();
      await quiz.getByRole('button',{name:'Далі',exact:true}).click();
      if(!model){
        await quiz.getByRole('button',{name:'Не знаю — підберіть'}).click();
      }
      await quiz.getByRole('button',{name:'Генератор + монтаж з АВР',exact:true}).click();
      await quiz.locator('[name=name]').fill('Тестовий квіз');
      await quiz.locator('[name=phone]').fill('0950000000');
      await quiz.getByRole('radio',{name:'Telegram'}).check();
      await quiz.locator('[name=website]').evaluate(input=>{input.value='test'});
      const lead=page.waitForResponse(response=>response.url().endsWith('/api/lead'));
      await quiz.getByRole('button',{name:'Отримати варіанти'}).click();
      const response=await lead;
      assert.deepEqual(await response.json(),{ok:true});
      const data=response.request().postDataJSON();
      assert.equal(data.model,model);
      assert.equal(data.quiz_source,source);
      assert.deepEqual(data.loads,['Світло й каси','Холодильне обладнання']);
      await quiz.getByRole('heading',{name:/Попередньо вам підходять/}).waitFor();
      assert.equal(await quiz.locator('.quiz-recommendations li').count(),3);
      assert.ok(!page.url().includes('/dyakuyemo'));
      const events=await page.evaluate(()=>window.dataLayer.filter(event=>['quiz_start','quiz_step','generate_lead'].includes(event.event)));
      assert.ok(events.some(e=>e.event==='quiz_start'&&e.quiz_source===source));
      assert.deepEqual([...new Set(events.filter(e=>e.event==='quiz_step'&&e.quiz_source===source).map(e=>e.step))],model?[1,2,4,5]:[1,2,3,4,5]);
      assert.ok(events.some(e=>e.event==='generate_lead'&&e.lead_source==='quiz'&&e.quiz_source===source&&e.need==='повний'&&e.object_type==='Склад'&&e.eventTimeout===1500));
    }

    for(const slug of paths){
      await page.goto(base+'/generatory/'+slug);
      const hero=page.locator('#power-hero');
      assert.equal(await hero.locator('.power-featured li').count(),3);
      const bounds=await hero.boundingBox();
      if(width===390)assert.ok(bounds.y+bounds.height<=844,JSON.stringify(bounds));
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await page.screenshot({path:dest+'/'+slug+'-hero-'+width+'.png'});
      await hero.getByRole('button',{name:'Підібрати генератор за 2 хв'}).click();
      const modal=page.locator('.power-quiz-modal[open]');
      await modal.getByRole('heading',{name:'Що за об’єкт?'}).waitFor();
      await page.screenshot({path:dest+'/'+slug+'-quiz-'+width+'.png'});
      await finish(modal,'hero');
      await page.screenshot({path:dest+'/'+slug+'-result-'+width+'.png'});
      await page.keyboard.press('Escape');
      await modal.waitFor({state:'hidden'});
      const card=page.locator('#modeli .model-card').first();
      const model=await card.locator('.model-title-trigger').innerText();
      if(slug===paths[0]){
        await card.getByRole('button',{name:'Ціна під ключ',exact:true}).click();
        await finish(modal,'card',model);
      }
    }

    await page.goto(base+'/generatory');
    const html=await (await context.request.get(base+'/generatory')).body();
    assert.ok(html.length<150000,html.length);
    assert.equal(await page.locator('.power-ranges .range-card').count(),4);
    await page.screenshot({path:dest+'/catalog-'+width+'.png'});
    await page.locator('#modeli').scrollIntoViewIfNeeded();
    await page.waitForFunction(()=>document.querySelectorAll('#modeli .model-card').length===12);
    await page.getByRole('button',{name:'Показати ще моделі'}).click();
    await page.waitForFunction(()=>document.querySelectorAll('#modeli .model-card').length===24);
    if(width===390){
      const sticky=page.locator('.power-sticky');
      await sticky.waitFor();
      await sticky.getByRole('button',{name:'Підібрати за 2 хв'}).click();
      await page.locator('.power-quiz-modal[open]').getByRole('heading',{name:'Що за об’єкт?'}).waitFor();
    }
    await page.goto(base+'/generatory/50-150-kvt');
    const inline=page.locator('.power-inline-quiz');
    await inline.getByRole('button',{name:'СТО',exact:true}).click();
    assert.ok(await page.evaluate(()=>window.dataLayer.some(e=>e.event==='quiz_start'&&e.quiz_source==='inline')));
    await inline.getByRole('button',{name:/Назад/}).click();
    assert.equal(await inline.getByRole('button',{name:'СТО',exact:true}).getAttribute('aria-pressed'),'true');
    assert.equal(received,5);
    console.log(width,'passed; /generatory HTML bytes',html.length);
    await context.close();
  }
} finally {await browser.close()}
