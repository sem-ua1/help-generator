import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {chromium,devices} from 'playwright';

const base=process.argv[2]||'http://localhost:3000';
const screenshotDir=process.env.LEAD_SCREENSHOTS;
const paths=['/','/generatory','/generatory/10-30-kvt','/generatory/30-50-kvt','/generatory/50-150-kvt','/generatory/150-plus-kvt','/montazh','/servis','/generatory/dyzelnyi-33-kvt','/obiekty','/pro-nas','/kontakty','/polityka-konfidentsiinosti'];
const ranges=['10-30-kvt','30-50-kvt','50-150-kvt','150-plus-kvt'];
const large='/generatory/150-plus-kvt';

const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'});
try{
  const context=await browser.newContext({...devices['iPhone SE'],viewport:{width:375,height:812}});
  const page=await context.newPage();
  await context.route('https://www.googletagmanager.com/**',route=>route.abort());

  const redirect=await context.request.get(base+'/generatory?quiz=1',{maxRedirects:0});
  assert.equal(redirect.status(),301);
  const target=new URL(redirect.headers().location,base);
  assert.equal(target.pathname+target.search+target.hash,'/generatory#zayavka');

  for(const path of paths){
    assert.equal((await page.goto(base+path)).status(),200,path);
    await page.locator('h1').first().waitFor();
    assert.equal(await page.locator('#zayavka form').count(),1,path);
    assert.equal(await page.locator('form.lead-form').count(),path===large?2:1,path);
    await page.locator('form.lead-form').first().getByText(/1 рік ТО безкоштовно/).waitFor();
    assert.equal(await page.locator('[data-quiz],a[href*="?quiz="],dialog.quiz-modal').count(),0,path);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,path);
    assert.doesNotMatch(await page.locator('body').innerText(),/\d[\d\s]*\s*грн(?![\p{L}\p{N}])|орієнтовну вартість/iu,path);
    assert.equal(await page.locator('footer').first().locator('a[href="tel:+380954438982"]').count(),1,path);
    if(path==='/'||path==='/generatory'){
      const cards=page.locator(path==='/'?'.power-card':'.range-card');
      assert.deepEqual(await cards.evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href'))),ranges.map(slug=>'/generatory/'+slug));
      const boxes=await cards.evaluateAll(nodes=>nodes.map(node=>{
        const {left,right,top,bottom}=node.getBoundingClientRect();
        return {left,right,top,bottom};
      }));
      assert(boxes.every(box=>box.left>=0&&box.right<=375),path);
      assert.equal(boxes[0].top,boxes[1].top,path);
      assert.equal(boxes[2].top,boxes[3].top,path);
      assert.equal(boxes[0].left,boxes[2].left,path);
      assert(boxes[3].bottom-boxes[0].top<=400,path);
    }
    if(path===large){
      const ids=await page.locator('form [name=power]').evaluateAll(nodes=>nodes.map(node=>node.value));
      assert.deepEqual(ids,['150+ кВт','150+ кВт']);
      const top=selector=>page.locator(selector).first().evaluate(el=>el.getBoundingClientRect().top);
      const positions=await Promise.all(['h1','#zayavka','.installation-mobile-scope','.large-range-objects','.pick-grid','.ref-extra:has(summary)','#zayavka-pislya-faq'].map(top));
      assert.deepEqual(positions,[...positions].sort((a,b)=>a-b));
      await page.locator('.model-trigger').first().click();
      await page.locator('dialog[open] [href="#zayavka"]').click();
      await page.waitForURL('**#zayavka');
      assert.equal(new URL(page.url()).hash,'#zayavka');
      assert.equal(await page.locator('dialog[open]').count(),0);
    }
    if(screenshotDir&&(path==='/'||path===large)){
      await mkdir(screenshotDir,{recursive:true});
      await page.evaluate(async ()=>{
        await document.fonts.ready;
        const images=[...document.querySelectorAll('img')].filter(img=>img.getClientRects().length);
        await Promise.all(images.map(img=>{img.loading='eager';return img.decode().catch(()=>{});}));
        scrollTo(0,0);
      });
      await page.screenshot({path:screenshotDir+(path==='/'?'/mobile-home.png':'/mobile-150-plus.png'),fullPage:true,animations:'disabled',scale:'css'});
    }
  }

  await page.goto(base+large);
  const form=page.locator('#zayavka form');
  await form.locator('[name=name]').fill('Тестова заявка');
  await form.locator('[name=phone]').fill('095000000');
  await form.locator('[name=object]').selectOption('Виробництво або склад');
  await form.locator('[name=comment]').fill('Перевірка монтажу');
  await form.getByRole('button',{name:'Отримати розрахунок'}).click();
  await form.getByRole('alert').getByText('Введіть 9 цифр після +380.').waitFor();
  await form.locator('[name=phone]').fill('0950000000');
  const sent=page.waitForResponse(response=>response.url().endsWith('/api/lead'));
  await form.getByRole('button',{name:'Отримати розрахунок'}).click();
  const response=await sent;
  assert.equal(response.status(),200);
  assert.equal((await response.json()).mode,'dry-run');
  const payload=response.request().postDataJSON();
  assert.deepEqual({...payload,attribution:undefined},{
    name:'Тестова заявка',phone:'+380950000000',power:'150+ кВт',object:'Виробництво або склад',
    comment:'Перевірка монтажу',page:base+large,website:'',flow:'lead-form',attribution:undefined,
  });
  const emitted=await page.waitForFunction(()=>window.dataLayer?.find(item=>item.event==='generate_lead'));
  const analytics=await emitted.evaluate(item=>({power:item.power,source:item.source,timeout:item.eventTimeout,callback:typeof item.eventCallback}));
  assert.deepEqual(analytics,{power:'150+ кВт',source:'power-page',timeout:1500,callback:'function'});
  await page.waitForURL('**/dyakuyemo');

  const trapped=await context.request.post(base+'/api/lead',{data:{...payload,website:'bot'}});
  assert.deepEqual(await trapped.json(),{ok:true});
  const badName=await context.request.post(base+'/api/lead',{data:{...payload,name:' '}});
  assert.equal(badName.status(),422);
  const externalPage=await context.request.post(base+'/api/lead',{data:{...payload,page:'https://example.com/'}});
  assert.equal(externalPage.status(),422);

  console.log('13 routes, 301, mobile grids, lead fields, dry-run, honeypot, analytics and redirect passed.');
}finally{
  await browser.close();
}
