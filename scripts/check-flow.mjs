import assert from 'node:assert/strict';
import {chromium} from 'playwright';

const base = process.argv[2] || 'http://localhost:3000';
const browser = await chromium.launch({channel:process.env.BROWSER_CHANNEL || 'msedge'});
const context = await browser.newContext({viewport:{width:390,height:844}});
const page = await context.newPage();
let lead;
await context.route('https://www.googletagmanager.com/**', route=>route.abort());
await context.route('**/api/lead', async route=>{
  lead = route.request().postDataJSON();
  await route.fulfill({json:{ok:true}});
});

async function open(route, trigger, source) {
  await page.goto(base+route);
  await page.locator('h1').first().waitFor();
  await page.locator(trigger).first().click();
  const dialog = page.locator('dialog[open]');
  await dialog.waitFor();
  const event = await page.evaluate(()=>window.dataLayer?.findLast(item=>item.event==='quiz_open'));
  assert.equal(event?.source,source,route);
  return dialog;
}

async function submit(dialog, button, payload, eventFields, useCallback) {
  await dialog.locator('input[type=tel]').fill('+380000000000');
  await dialog.getByRole('button',{name:button,exact:true}).click();
  await page.waitForFunction(()=>window.dataLayer?.some(item=>item.event==='generate_lead'));
  const event = await page.evaluate(()=>{
    const leads = window.dataLayer.filter(item=>item.event==='generate_lead');
    const {eventCallback,...fields} = leads[0];
    return {count:leads.length,callback:typeof eventCallback,...fields};
  });
  assert.equal(event.count,1);
  assert.equal(event.callback,'function');
  assert.equal(event.eventTimeout,1500);
  assert.equal(lead?.phone,'+380000000000');
  for(const [key,value] of Object.entries(payload)) assert.equal(lead?.[key],value);
  for(const [key,value] of Object.entries(eventFields)) assert.equal(event[key],value);
  assert.notEqual(new URL(page.url()).pathname,'/dyakuyemo');
  if(useCallback) await page.evaluate(()=>{
    const callback = window.dataLayer.find(item=>item.event==='generate_lead').eventCallback;
    callback();
    callback();
  });
  await page.waitForURL('**/dyakuyemo');
}

try {
  for(const [route,trigger,source] of [
    ['/generatory','.ref-bar [data-quiz]','catalog'],
    ['/montazh','.installation-hero .work-action-secondary','montazh'],
    ['/kontakty','.ref-bar [data-quiz]','kontakty'],
    ['/obiekty','.ref-bar [data-quiz]','obiekty'],
  ]){
    const dialog = await open(route,trigger,source);
    await dialog.getByRole('button',{name:'Закрити',exact:true}).click();
    await dialog.waitFor({state:'hidden'});
  }

  const model = await open('/generatory/dyzelnyi-33-kvt','[data-section=product] [data-quiz]','product');
  await model.locator('.answers button').first().click();
  await model.getByRole('heading',{name:'Потрібен автозапуск (АВР)?'}).waitFor();
  await model.getByRole('button',{name:'Закрити',exact:true}).click();

  const home = await open('/','.home-selection-action','home');
  for(let i=0;i<4;i++) await home.locator('.answers button').first().click();
  await home.locator('.quiz-phone-note').waitFor();
  await submit(home,'Отримати розрахунок',{}, {},true);

  const range = await open('/generatory/10-30-kvt','#range-quiz .range-options button','power-page');
  for(let i=0;i<3;i++) await range.locator('.range-options button').first().click();
  await range.locator('.quiz-phone-note').waitFor();
  await submit(range,'Отримати підбір',{flow:'power-page'},{source:'power-page'},false);

  const service = await open('/servis','.inspection-hero [data-quiz]','service');
  await service.locator('textarea').fill('Контрольна заявка');
  await service.getByRole('button',{name:'Далі',exact:true}).click();
  await service.locator('input[autocomplete=street-address]').fill('Тестова адреса');
  await service.getByRole('button',{name:'Далі',exact:true}).click();
  await submit(service,'Надіслати заявку',{flow:'service',issue:'Контрольна заявка',address:'Тестова адреса'},{source:'service'},true);

  await page.goto(base+'/kontakty');
  await page.waitForFunction(()=>window.hgEngagement);
  await page.evaluate(()=>{
    for(const href of ['tel:1','viber://chat','https://t.me/test','https://wa.me/1']){
      const link = document.createElement('a');
      link.href = href;
      link.addEventListener('click',event=>event.preventDefault());
      document.body.append(link);
      link.click();
      link.remove();
    }
  });
  const events = await page.evaluate(()=>window.dataLayer.map(item=>item.event));
  for(const event of ['click_phone','click_viber','click_telegram','click_whatsapp']) assert.ok(events.includes(event));
  assert.equal(await page.evaluate(()=>sessionStorage.getItem('hg-engaged')),'1');

  const fresh = await browser.newContext();
  const timer = await fresh.newPage();
  await timer.clock.install();
  await timer.goto(base+'/generatory');
  await timer.waitForFunction(()=>window.hgEngagement);
  await timer.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));
  await timer.clock.fastForward(46000);
  assert.equal(await timer.evaluate(()=>window.dataLayer.filter(item=>item.event==='engaged_visitor').length),1);
  await fresh.close();
  console.log('Quiz origins, preset skip, lead callback and fallback, contacts and engagement passed');
}finally{
  await browser.close();
}
