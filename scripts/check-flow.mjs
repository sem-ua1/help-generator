import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {chromium,devices} from 'playwright';

const base=process.argv[2]||'http://localhost:3000';
const screenshotDir=process.env.LEAD_SCREENSHOTS;
const screenshotPaths=process.env.LEAD_SCREENSHOT_PATHS?.split(',');
const formScreens=process.env.FORM_REVIEW_SCREENSHOTS;
const skipSubmissions=process.env.LEAD_NO_SUBMIT==='1';
const modelPaths=[12,16,22,33,44,60,80,100,150,200,300,400].map(kw=>'/generatory/dyzelnyi-'+kw+'-kvt');
const paths=['/','/montazh','/servis',...modelPaths];
const unchanged=['/obiekty','/pro-nas','/kontakty','/polityka-konfidentsiinosti'];
const ranges=['/generatory/10-30-kvt','/generatory/30-50-kvt','/generatory/50-150-kvt','/generatory/150-plus-kvt'];
const project=['name','phone','object','need_selection','page','website'];
const service=['name','phone','comment','page','website'];
const expectedFields=path=>path==='/servis'||ranges.includes(path)?service:
  path==='/'||path==='/montazh'?project:[...project.slice(0,4),'comment',...project.slice(4)];
const popupTrigger=path=>path==='/servis'?'.service-calculation a':
  modelPaths.includes(path)?'[data-section="product"] [href="#zayavka"]':
  '.range-intro [href="#zayavka"]';

const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'});
if(formScreens) await mkdir(formScreens,{recursive:true});
try{
  const viewportSizes=[[390,844],[1440,900]];
  for(const [width,height] of viewportSizes){
    const context=await browser.newContext(width===390?{...devices['iPhone SE'],viewport:{width,height}}:{viewport:{width,height}});
    const page=await context.newPage();
    await context.route('https://www.googletagmanager.com/**',route=>route.abort());
    let blockedSubmissions=0;
    if(skipSubmissions)await context.route('**/api/lead',route=>{
      blockedSubmissions++;
      return route.abort();
    });

    if(width===390){
      const redirect=await context.request.get(base+'/generatory?quiz=1',{maxRedirects:0});
      assert.equal(redirect.status(),301);
      const target=new URL(redirect.headers().location,base);
      assert.equal(target.pathname+target.search+target.hash,'/generatory#zayavka');
      await page.goto(base+'/generatory?quiz=1');
      await page.locator('#zayavka[open]').getByRole('heading',{name:'Що за об’єкт?'}).waitFor();
    }

    for(const path of [...paths,...unchanged]){
      assert.equal((await page.goto(base+path)).status(),200,path);
      await page.locator('h1').first().waitFor();
      assert.equal(await page.locator('#zayavka form').count(),1,path);
      assert.equal(await page.locator('form.lead-form').count(),path==='/'||path==='/generatory'||ranges.includes(path)?2:1,path);
      assert.equal(await page.locator('[data-quiz],a[href*="?quiz="],dialog.quiz-modal').count(),0,path);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,path);
      if(!ranges.includes(path))assert.doesNotMatch(await page.locator('body').innerText(),/\d[\d\s]*\s*грн(?![\p{L}\p{N}])/iu,path);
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

      const slug=path.slice(1).replaceAll('/','-')||'home';
      const inlineRange=ranges.includes(path);
      const hasSticky=path!=='/servis'&&!inlineRange;
      const form=page.locator('#zayavka form');
      const dialogId=path==='/'?'zayavka-existing':'zayavka';
      const dialog=page.locator('dialog#'+dialogId);
      const popupForm=dialog.locator('form');
      const assertForm=async activeForm=>{
        assert.deepEqual(await activeForm.locator('[name]').evaluateAll(nodes=>nodes.map(node=>node.name)),expectedFields(path),path);
        const section=activeForm.locator('..');
        const homeInline=(path==='/'||path==='/montazh')&&await section.getAttribute('id')==='zayavka';
        await section.getByRole('heading',{name:'Залиште заявку',exact:true}).waitFor();
        await section.getByText('або зв’яжіться з нашим спеціалістом напряму',{exact:true}).waitFor();
        if(expectedFields(path).includes('object')){
          const [name,phone,object,selection,submit]=await Promise.all(
            ['.lead-name','.lead-phone','.lead-object','.lead-selection','.lead-button'].map(selector=>activeForm.locator(selector).boundingBox())
          );
          assert(selection.y>object.y,path);
          if(width===1440){
            assert(Math.abs(name.x-phone.x)<1&&phone.y>name.y&&submit.y>phone.y,path);
            if(homeInline){
              const center=(await activeForm.boundingBox());
              assert(Math.abs(submit.x+submit.width/2-center.x-center.width/2)<1,path);
            }else assert(Math.abs(name.x-submit.x)<1,path);
            assert(object.x>name.x&&Math.abs(object.y-name.y)<1&&Math.abs(object.x-selection.x)<1,path);
          }
        }
        const privacy=activeForm.locator('.privacy-notice');
        assert.equal(await privacy.evaluate(node=>getComputedStyle(node).fontSize),'12px',path);
        assert.equal(await privacy.locator('a').getAttribute('href'),'/polityka-konfidentsiinosti',path);
        assert.doesNotMatch(await activeForm.textContent(),/Інженер зв’яжеться та дасть|\*/,path);
        const card=section.locator('.lead-contact-card');
        await card.getByText('Головний інженер',{exact:true}).waitFor();
        await card.getByText('20+ років у сфері',{exact:true}).waitFor();
        if(homeInline&&width===1440){
          const [identity,actions]=await Promise.all([card.locator('p').boundingBox(),card.locator('.lead-contact-actions').boundingBox()]);
          assert(Math.abs(actions.x-identity.x-identity.width-20)<1,path);
        }
        const links=card.getByRole('link');
        assert.deepEqual(await links.evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href'))),[
          'tel:+380950218607','viber://chat?number=%2B380950218607','https://t.me/Vitala8620',
        ],path);
        await links.evaluateAll(nodes=>nodes.forEach(node=>node.addEventListener('click',event=>event.preventDefault(),{once:true})));
        const initial=await page.evaluate(()=>window.dataLayer?.length??0);
        for(const link of await links.all())await link.click();
        const names=await page.evaluate(from=>window.dataLayer.slice(from).map(event=>event.event).filter(name=>name.startsWith('click_')),initial);
        assert.deepEqual(names,['click_phone','click_viber','click_telegram'],path);
        if(inlineRange||path==='/montazh'){
          const whatsapp=page.locator('footer a[href^="https://wa.me/"]');
          await whatsapp.evaluate(node=>node.addEventListener('click',event=>event.preventDefault(),{once:true}));
          await whatsapp.click();
          assert.equal(await page.evaluate(()=>window.dataLayer.at(-1).event),'click_whatsapp',path);
        }
      };
      if(path==='/'||path==='/montazh'||inlineRange||!paths.includes(path)){
        await assertForm(form);
        if(formScreens)await form.locator('..').screenshot({path:formScreens+'/'+slug+'-form-'+width+'.png',animations:'disabled',scale:'css'});
      }
      if(!paths.includes(path))continue;
      if(!hasSticky)assert.equal(await page.locator('.ref-bar').count(),0);
      if(width===390&&hasSticky){
        const bar=page.locator(path==='/'?'.home-mobile-action':'.ref-bar');
        const panel=await bar.boundingBox();
        const cta=await bar.locator('[href="#zayavka"]').boundingBox();
        const callLink=bar.locator('a[href^="tel:"]');
        const call=await callLink.count()?await callLink.boundingBox():null;
        assert(panel&&cta&&cta.x>=16&&cta.x+cta.width<=width-16&&Math.abs(panel.y+panel.height-height)<2,path);
        if(call)assert(cta.x+cta.width<call.x,path);
      }

      if(screenshotDir&&(!screenshotPaths||screenshotPaths.includes(path))){
        await mkdir(screenshotDir,{recursive:true});
        await page.evaluate(async ()=>{
          await document.fonts.ready;
          const images=[...document.querySelectorAll('img')].filter(img=>img.getClientRects().length);
          await Promise.all(images.map(img=>{img.loading='eager';return img.decode().catch(()=>{});}));
          scrollTo(0,0);
        });
        await page.screenshot({path:screenshotDir+'/'+slug+'-'+width+'.png',fullPage:true,animations:'disabled',scale:'css'});
      }

      const allTriggers=path==='/montazh'||inlineRange?[]:await page.locator('a[href="#'+dialogId+'"]:visible').all();
      for(const [index,button] of allTriggers.entries()){
        await button.click();
        await popupForm.waitFor();
        const [formBox,submit]=await Promise.all([popupForm.boundingBox(),popupForm.locator('button[type=submit]').boundingBox()]);
        assert(submit.x>=formBox.x-1&&submit.x+submit.width<=formBox.x+formBox.width+1,path);
        if(index===0){
          await assertForm(popupForm);
          if(formScreens)await dialog.screenshot({path:formScreens+'/'+slug+'-popup-'+width+'.png',animations:'disabled',scale:'css'});
        }
        await dialog.getByRole('button',{name:'Закрити форму'}).click();
        await dialog.waitFor({state:'hidden'});
      }
      if(path==='/'){
        const order=await page.locator('.home-root > [data-section]').evaluateAll(nodes=>nodes.map(node=>node.dataset.section));
        assert.deepEqual(order,['cta','why','about']);
        const titleColors=await page.locator('.intro h1 span').evaluateAll(nodes=>nodes.map(node=>getComputedStyle(node).color));
        assert.deepEqual(titleColors,['rgb(255, 255, 255)','rgb(255, 255, 255)','rgb(255, 255, 255)']);
        assert.deepEqual(await popupForm.locator('[name]').evaluateAll(nodes=>nodes.map(node=>node.name)),project);
        await page.evaluate(()=>new Promise(resolve=>{
          scrollTo(0,0);
          requestAnimationFrame(()=>requestAnimationFrame(resolve));
        }));
        await page.waitForFunction(()=>Math.abs(document.querySelector('.home-root header').getBoundingClientRect().top)<2);
        await page.evaluate(()=>scrollTo(0,600));
        await page.waitForFunction(mobile=>{
          const header=document.querySelector('.home-root header').getBoundingClientRect();
          return scrollY>=590&&(mobile?header.bottom<=0:Math.abs(header.top)<2);
        },width===390);
        await page.evaluate(()=>scrollBy(0,-150));
        await page.waitForFunction(()=>Math.abs(document.querySelector('.home-root header').getBoundingClientRect().top)<2);
      }else{
        if(path==='/generatory'){
          await page.getByText('Підберемо генератор та проведемо монтаж',{exact:true}).waitFor();
          await page.locator('.range-hero-copy .catalog-hero-promise').getByText('Надаємо 1 рік ТО безкоштовно',{exact:true}).waitFor();
          if(formScreens)await page.locator('.range-intro').screenshot({path:formScreens+'/generatory-hero-'+width+'.png',animations:'disabled',scale:'css'});
          await page.locator('.selection-index').getByText(/110\+ моделей/).waitFor();
          await page.locator('.range-card').first().getByText('HIMOINSA HSY-20 T5 · Іспанія',{exact:true}).waitFor();
        }
        if(path==='/montazh'){
          assert.equal((await page.locator('.installation-hero h1').innerText()).replace(/\s+/g,' '),'Монтаж генераторів для бізнесу під ключ');
          await page.getByText('1 рік гарантії та ТО безкоштовно',{exact:false}).first().waitFor();
          const order=await page.locator('.work-page > :is(.work-hero,.installation-desktop-scope,.installation-locations,.service-choice,.work-steps,.company-why,.installation-lead,.company-about,.ref-extra):visible').evaluateAll(nodes=>nodes.map(node=>[...node.querySelectorAll('h1,h2')].find(heading=>heading.getClientRects().length)?.innerText.replace(/\s+/g,' ')));
          assert.deepEqual(order,width===390?[
            'Монтаж генераторів для бізнесу під ключ','Що входить у монтаж','Вже є генератор?','Де ставимо','Потрібен генератор?','Як ми працюємо',
            'Чому Help Generator','Залиште заявку','Про нас','Поширені запитання',
          ]:[
            'Монтаж генераторів для бізнесу під ключ','Що входить у монтаж','Де ставимо','Генератор уже є?','Як ми працюємо',
            'Чому Help Generator','Залиште заявку','Про нас','Поширені запитання',
          ]);
          assert.equal(await page.locator('.existing-choice').isVisible(),width===1440);
          assert.equal(await page.locator('.installation-existing').isVisible(),width===390);
          const needed=page.locator('.generator-selection-action');
          assert.equal(await needed.evaluate(node=>getComputedStyle(node).backgroundColor),'rgb(5, 53, 104)');
          await needed.hover();
          assert.equal(await needed.evaluate(node=>getComputedStyle(node).backgroundColor),'rgb(1, 26, 51)');
        }
        if(path!=='/montazh'&&!inlineRange){
          const trigger=page.locator(popupTrigger(path)).first();
          await trigger.click();
          await form.waitFor();
          await dialog.getByRole('button',{name:'Закрити форму'}).click();
          await dialog.waitFor({state:'hidden'});
          if(path==='/servis'){
            await page.locator('.service-diagnosis a').click();
            await form.waitFor();
            await page.mouse.click(3,3);
            await dialog.waitFor({state:'hidden'});
          }
          if(width===1440||skipSubmissions)continue;
          await trigger.click();
        }
      }

      if(path==='/'||path==='/montazh'){
        const why=page.locator('.company-why');
        assert.equal(await why.locator('li').count(),3);
        const photo=why.locator('.company-photo');
        await photo.evaluate(async img=>{img.loading='eager';await img.decode()});
        if(width===390){
          const [imageBox,listBox]=await Promise.all([photo.boundingBox(),why.locator('ul').boundingBox()]);
          assert(imageBox.height>80&&imageBox.y+imageBox.height<=listBox.y);
          if(formScreens)await why.screenshot({path:formScreens+'/'+slug+'-why-390.png',animations:'disabled',scale:'css'});
        }
      }
      if(skipSubmissions||width===1440||(modelPaths.includes(path)&&!path.endsWith('dyzelnyi-33-kvt')))continue;
      async function submit(trap,activeForm=form,checked=trap,expectedModel,expectedSource){
        await activeForm.waitFor();
        await activeForm.locator('[name=name]').fill('Тестова заявка');
        await activeForm.locator('[name=phone]').fill('0950000000');
        if(expectedFields(path).includes('object'))await activeForm.locator('[name=object]').selectOption('Виробництво або склад');
        if(expectedFields(path).includes('need_selection')&&checked)await activeForm.getByRole('checkbox').check();
        const comment=activeForm.locator('[name=comment]');
        if(await comment.count()){
          assert.equal(await comment.getAttribute('required'),null,path);
          if(!trap)await comment.fill('Тестовий коментар');
        }
        if(trap)await activeForm.locator('[name=website]').evaluate(input=>{input.value='test'});
        const pending=page.waitForResponse(response=>response.url().endsWith('/api/lead'));
        await activeForm.locator('button[type=submit]').click();
        const response=await pending;
        assert.equal(response.status(),200,path);
        assert.deepEqual(await response.json(),trap?{ok:true}:{ok:true,mode:'dry-run'},path);
        const payload=response.request().postDataJSON();
        assert.equal(payload.page,base+path);
        assert.equal(payload.phone,'+380950000000');
        assert.equal(payload.website,trap?'test':'');
        const selection=path==='/servis'?undefined:checked&&!inlineRange?'yes':'no';
        assert.equal(payload.need_selection,selection,path);
        assert.equal(payload.model,expectedModel,path);
        assert.equal(payload.source,expectedSource,path);
        assert.equal(payload.comment,await comment.count()?(trap?'':'Тестовий коментар'):undefined,path);
        const emitted=await page.waitForFunction(()=>window.dataLayer?.find(item=>item.event==='generate_lead'));
        const analytics=await emitted.evaluate(item=>({power:item.power,source:item.source,model:item.model,needSelection:item.need_selection,timeout:item.eventTimeout,callback:typeof item.eventCallback}));
        const source=expectedSource||(path==='/servis'?'service':path==='/montazh'?'mounting':ranges.includes(path)?'power-page':undefined);
        assert.equal(analytics.source,source,path);
        assert.equal(analytics.timeout,1500,path);
        assert.equal(analytics.callback,'function',path);
        assert.equal(analytics.needSelection,selection,path);
        assert.equal(analytics.model,expectedModel,path);
        if(path===ranges.at(-1))assert.equal(analytics.power,'150+ кВт');
        if(trap)await emitted.evaluate(item=>item.eventCallback()).catch(()=>{});
        await page.waitForURL('**/dyakuyemo');
        return payload;
      }

      await submit(true);
      await page.goto(base+path);
      if(path!=='/'&&path!=='/montazh'&&!inlineRange)await page.locator(popupTrigger(path)).first().click();
      let model;
      let activeForm=form;
      if(inlineRange){
        const card=page.locator('.pick-grid .pick-model').first();
        model=await card.locator('.model-title-trigger').innerText();
        await card.locator('.model-title-trigger').click();
        await card.locator('dialog[open] .model-calculation').click();
        activeForm=page.locator('#catalog-calculation[open] form');
      }
      const payload=await submit(false,activeForm,false,model);
      if(inlineRange){
        const invalid=await context.request.post(base+'/api/lead',{data:{...payload,model:'Unknown model'}});
        assert.equal(invalid.status(),422);
        await page.goto(base+path);
        await page.locator('.catalog-offer:visible a').click();
        await submit(false,page.locator('#catalog-calculation[open] form'),false,undefined,'banner');
      }
      if(path==='/'){
        for(const [trap,checked] of [[true,false],[false,true]]){
          await page.goto(base);
          await page.locator('.existing-generator [href="#zayavka-existing"]').click();
          await submit(trap,popupForm,checked);
        }
        const badName=await context.request.post(base+'/api/lead',{data:{...payload,name:' '}});
        assert.equal(badName.status(),422);
        const externalPage=await context.request.post(base+'/api/lead',{data:{...payload,page:'https://example.com/'}});
        assert.equal(externalPage.status(),422);

        await page.goto(base,{waitUntil:'networkidle'});
        const clickEvents=await page.evaluate(()=>{
          for(const url of ['tel:+380950218607','viber://chat?number=380950218607','https://t.me/Vitala8620','https://wa.me/380950218607']){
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
    assert.equal(blockedSubmissions,0);
    await context.close();
    console.log(width,'routes, layouts, lead fields and dialog controls passed');
  }
  console.log(skipSubmissions?'301, field layout and contact tracking passed. Zero submission requests.':'301, all form variants, dry-run, honeypot, analytics and redirect passed.');
}finally{
  await browser.close();
}
