import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {chromium,devices} from 'playwright';

const base=process.argv[2]||'http://localhost:3000';
const screenshotDir=process.env.LEAD_SCREENSHOTS;
const modelPaths=[12,16,22,33,44,60,80,100,150,200,300,400].map(kw=>'/generatory/dyzelnyi-'+kw+'-kvt');
const paths=['/','/generatory','/generatory/10-30-kvt','/generatory/30-50-kvt','/generatory/50-150-kvt','/generatory/150-plus-kvt','/montazh','/servis',...modelPaths];
const unchanged=['/obiekty','/pro-nas','/kontakty','/polityka-konfidentsiinosti'];
const ranges=paths.slice(2,6);
const project=['name','phone','object','page','website'];
const catalog=['name','phone','power','object','page','website'];
const service=['name','phone','power','comment','page','website'];
const expectedFields=path=>path==='/servis'?service:path==='/generatory'?catalog:project;
const popupTrigger=path=>path==='/montazh'?'.installation-hero [href="#zayavka"]':
  path==='/servis'?'.service-calculation a':
  modelPaths.includes(path)?'[data-section="product"] [href="#zayavka"]':
  '.range-intro [href="#zayavka"]';

const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'});
try{
  const viewportSizes=[[390,844],[1440,900]];
  for(const [width,height] of viewportSizes){
    const context=await browser.newContext(width===390?{...devices['iPhone SE'],viewport:{width,height}}:{viewport:{width,height}});
    const page=await context.newPage();
    await context.route('https://www.googletagmanager.com/**',route=>route.abort());

    if(width===390){
      const redirect=await context.request.get(base+'/generatory?quiz=1',{maxRedirects:0});
      assert.equal(redirect.status(),301);
      const target=new URL(redirect.headers().location,base);
      assert.equal(target.pathname+target.search+target.hash,'/generatory#zayavka');
      await page.goto(base+'/generatory?quiz=1');
      await page.locator('#zayavka[open]').waitFor();
    }

    for(const path of [...paths,...unchanged]){
      assert.equal((await page.goto(base+path)).status(),200,path);
      await page.locator('h1').first().waitFor();
      assert.equal(await page.locator('#zayavka form').count(),1,path);
      assert.equal(await page.locator('form.lead-form').count(),1,path);
      assert.equal(await page.locator('[data-quiz],a[href*="?quiz="],dialog.quiz-modal').count(),0,path);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,path);
      assert.doesNotMatch(await page.locator('body').innerText(),/\d[\d\s]*\s*грн(?![\p{L}\p{N}])/iu,path);
      assert.equal(await page.locator('footer').first().locator('a[href="tel:+380954438982"]').count(),1,path);

      if(path==='/'||path==='/generatory'){
        const cards=page.locator(path==='/'?'.power-card':'.range-card');
        assert.deepEqual(await cards.evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href'))),ranges);
        const boxes=await cards.evaluateAll(nodes=>nodes.map(node=>{
          const {left,right,top,bottom}=node.getBoundingClientRect();
          return {left,right,top,bottom};
        }));
        assert(boxes.every(box=>box.left>=0&&box.right<=width),path);
        if(width===390){
          assert.equal(boxes[0].top,boxes[1].top,path);
          assert.equal(boxes[2].top,boxes[3].top,path);
          assert.equal(boxes[0].left,boxes[2].left,path);
        }else assert(boxes.every(box=>box.top===boxes[0].top),path);
      }

      if(!paths.includes(path))continue;
      if(width===390){
        const bar=page.locator(path==='/'?'.home-mobile-action':'.ref-bar');
        const panel=await bar.boundingBox();
        const cta=await bar.locator('[href="#zayavka"]').boundingBox();
        const callLink=bar.locator('a[href^="tel:"]');
        const call=await callLink.count()?await callLink.boundingBox():null;
        assert(panel&&cta&&cta.x>=16&&cta.x+cta.width<=width-16&&Math.abs(panel.y+panel.height-height)<2,path);
        if(call)assert(cta.x+cta.width<call.x,path);
      }

      if(screenshotDir){
        await mkdir(screenshotDir,{recursive:true});
        await page.evaluate(async ()=>{
          await document.fonts.ready;
          const images=[...document.querySelectorAll('img')].filter(img=>img.getClientRects().length);
          await Promise.all(images.map(img=>{img.loading='eager';return img.decode().catch(()=>{});}));
          scrollTo(0,0);
        });
        const slug=path.slice(1).replaceAll('/','-')||'home';
        await page.screenshot({path:screenshotDir+'/'+slug+'-'+width+'.png',fullPage:true,animations:'disabled',scale:'css'});
      }

      const form=page.locator('#zayavka form');
      assert.deepEqual(await form.locator('[name]').evaluateAll(nodes=>nodes.map(node=>node.name)),expectedFields(path),path);
      assert.doesNotMatch(await form.textContent(),/\*/,path);
      if(path==='/'){
        const order=await page.locator('.home-root > [data-section]').evaluateAll(nodes=>nodes.map(node=>node.dataset.section));
        assert.deepEqual(order,['cta','why','about']);
      }else{
        if(path==='/montazh'){
          const order=await page.locator('.work-page > :is(.work-hero, .installation-locations, .service-choice, .work-steps, .company-why, .avr, .existing-generator, .company-about, .ref-extra)').evaluateAll(nodes=>nodes.map(node=>node.querySelector('h1,h2')?.textContent));
          assert.deepEqual(order,[
            'Монтаж генераторів для бізнесу під ключ','Де ставимо','Генератор уже є?','Як ми працюємо',
            'Чому Help Generator','Що таке АВР простими словами','Вже є генератор?','Про нас','Поширені запитання',
          ]);
          assert.equal(await page.locator('.existing-choice').isVisible(),width===1440);
        }
        const dialog=page.locator('#zayavka');
        const trigger=page.locator(popupTrigger(path)).first();
        await trigger.click();
        await form.waitFor();
        const [formBox,submit]=await Promise.all([form.boundingBox(),form.locator('button[type=submit]').boundingBox()]);
        assert(submit.x>=formBox.x-1&&submit.x+submit.width<=formBox.x+formBox.width+1,path);
        if(screenshotDir&&['/generatory',ranges[0],'/montazh','/servis'].includes(path)){
          await page.screenshot({path:screenshotDir+'/'+path.slice(1).replaceAll('/','-')+'-popup-'+width+'.png',animations:'disabled',scale:'css'});
        }
        await dialog.getByRole('button',{name:'Закрити форму'}).click();
        await dialog.waitFor({state:'hidden'});
        if(ranges.includes(path)){
          await page.locator('.catalog-offer a').click();
          await form.waitFor();
          await page.keyboard.press('Escape');
          await dialog.waitFor({state:'hidden'});
        }
        if(path==='/servis'){
          await page.locator('.service-diagnosis a').click();
          await form.waitFor();
          await page.mouse.click(3,3);
          await dialog.waitFor({state:'hidden'});
        }
        if(width===1440)continue;
        await trigger.click();
      }

      if(width===1440||(modelPaths.includes(path)&&!path.endsWith('dyzelnyi-33-kvt')))continue;
      async function submit(trap){
        await form.waitFor();
        await form.locator('[name=name]').fill('Тестова заявка');
        await form.locator('[name=phone]').fill('0950000000');
        if(expectedFields(path).includes('power'))await form.locator('[name=power]').selectOption('150+ кВт');
        if(expectedFields(path).includes('object'))await form.locator('[name=object]').selectOption('Виробництво або склад');
        if(expectedFields(path).includes('comment'))await form.locator('[name=comment]').fill('Перевірка сервісу');
        if(trap)await form.locator('[name=website]').evaluate(input=>{input.value='test'});
        const pending=page.waitForResponse(response=>response.url().endsWith('/api/lead'));
        await form.locator('button[type=submit]').click();
        const response=await pending;
        assert.equal(response.status(),200,path);
        assert.deepEqual(await response.json(),trap?{ok:true}:{ok:true,mode:'dry-run'},path);
        const payload=response.request().postDataJSON();
        assert.equal(payload.page,base+path);
        assert.equal(payload.phone,'+380950000000');
        assert.equal(payload.website,trap?'test':'');
        const emitted=await page.waitForFunction(()=>window.dataLayer?.find(item=>item.event==='generate_lead'));
        const analytics=await emitted.evaluate(item=>({power:item.power,source:item.source,timeout:item.eventTimeout,callback:typeof item.eventCallback}));
        const source=path==='/servis'?'service':path==='/montazh'?'mounting':ranges.includes(path)?'power-page':undefined;
        assert.equal(analytics.source,source,path);
        assert.equal(analytics.timeout,1500,path);
        assert.equal(analytics.callback,'function',path);
        if(path===ranges.at(-1))assert.equal(analytics.power,'150+ кВт');
        if(trap)await emitted.evaluate(item=>item.eventCallback()).catch(()=>{});
        await page.waitForURL('**/dyakuyemo');
        return payload;
      }

      await submit(true);
      await page.goto(base+path);
      if(path!=='/')await page.locator(popupTrigger(path)).first().click();
      const payload=await submit(false);
      if(path==='/'){
        const badName=await context.request.post(base+'/api/lead',{data:{...payload,name:' '}});
        assert.equal(badName.status(),422);
        const externalPage=await context.request.post(base+'/api/lead',{data:{...payload,page:'https://example.com/'}});
        assert.equal(externalPage.status(),422);

        await page.goto(base);
        const clickEvents=await page.evaluate(()=>{
          for(const url of ['tel:+380950218607','viber://chat?number=380950218607','https://t.me/+380950218607','https://wa.me/380950218607']){
            const link=document.querySelector('footer a[href="'+url+'"]')||document.createElement('a');
            link.href=url;
            if(!link.isConnected)document.body.append(link);
            link.addEventListener('click',event=>event.preventDefault(),{once:true});
            link.click();
          }
          return window.dataLayer.filter(event=>event.event.startsWith('click_')).map(event=>event.event);
        });
        assert.deepEqual(clickEvents,['click_phone','click_viber','click_telegram','click_whatsapp']);
      }
    }
    await context.close();
    console.log(width,'routes, layouts, lead fields and dialog controls passed');
  }
  console.log('301, all form variants, dry-run, honeypot, analytics and redirect passed.');
}finally{
  await browser.close();
}
