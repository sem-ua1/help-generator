import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.argv[2]||'http://localhost:3000';
const b=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge'});const p=await b.newPage({viewport:{width:390,height:844}});
try{
 for(const [route,source] of [['/','home'],['/generatory','catalog'],['/generatory/20-50-kvt','power-page'],['/generatory/dyzelnyi-33-kvt','product'],['/montazh','montazh'],['/servis','servis'],['/kontakty','kontakty'],['/obiekty','obiekty']]){
 await p.goto(base+route);await p.locator('h1').first().waitFor();
 if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) console.warn(route,await p.locator('body *').evaluateAll(es=>es.filter(e=>e.getBoundingClientRect().right>innerWidth+1).slice(0,8).map(e=>[e.tagName,e.className,e.textContent.slice(0,40)])));
 const btn=source==='home'?p.locator('.intro .actions a').first():source==='catalog'?p.locator('article[data-model] [data-quiz]').first():p.locator('[data-quiz]:visible').first();await btn.click();
 await p.locator('dialog[open]').waitFor();const event=await p.evaluate(()=>window.dataLayer?.findLast(e=>e.event==='quiz_open'));assert.equal(event.source,source);
 if(source==='catalog'||source==='product'){assert.ok(event.power.endsWith('кВт'));await p.locator('.answers button').first().click();await p.getByRole('heading',{name:'Потрібен автозапуск (АВР)?'}).waitFor()}
 await p.getByLabel('Закрити').click();
 }
 await p.goto(base+'/generatory');await p.getByText('Показати ще',{exact:true}).click();assert.equal(await p.locator('[data-model]').count(),12);
 await p.getByLabel('Виконання',{exact:true}).selectOption('контейнер');assert.ok(new URL(p.url()).searchParams.has('enclosure'));await p.reload();assert.equal(await p.getByLabel('Виконання',{exact:true}).inputValue(),'контейнер');
 await p.evaluate(()=>{for(const href of ['tel:1','viber://chat','https://t.me/test','https://wa.me/1']){const a=document.createElement('a');a.href=href;a.addEventListener('click',e=>e.preventDefault());document.body.append(a);a.click();a.remove()}});
 const events=await p.evaluate(()=>window.dataLayer.map(e=>e.event));for(const e of ['click_phone','click_viber','click_telegram','click_whatsapp'])assert.ok(events.includes(e));assert.equal(await p.evaluate(()=>sessionStorage.getItem('hg-engaged')),'1');
 await p.goto(base+'/generatory/dyzelnyi-33-kvt');await p.locator('[data-section="product"] [data-quiz]').click();
 for(let i=0;i<3;i++)await p.locator('.answers button').first().click();
 await p.locator('input[type=tel]').fill('+380000000000');
 let lead;
 await p.route('**/api/lead',async route=>{lead=route.request().postDataJSON();await route.fulfill({json:{ok:true}})});
 await p.evaluate(()=>{const push=window.dataLayer.push.bind(window.dataLayer);window.dataLayer.push=(...args)=>{if(args.some(v=>v.event==='generate_lead'))sessionStorage.setItem('test-lead','ok');return push(...args)}});
 await p.getByRole('button',{name:'Отримати розрахунок'}).click();await p.waitForURL('**/dyakuyemo');assert.equal(lead.power,'33 кВт');assert.equal(await p.evaluate(()=>sessionStorage.getItem('test-lead')),'ok');
 const fresh=await b.newContext();const timer=await fresh.newPage();await timer.clock.install();
 await timer.goto(base+'/generatory');await timer.waitForFunction(()=>window.hgEngagement);await timer.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight));await timer.clock.fastForward(46000);
 assert.equal(await timer.evaluate(()=>window.dataLayer.filter(e=>e.event==='engaged_visitor').length),1);
 await timer.goto(base+'/kontakty');await timer.waitForFunction(()=>window.hgEngagement);assert.equal(await timer.evaluate(()=>(window.dataLayer||[]).filter(e=>e.event==='engaged_visitor').length),0);await fresh.close();
 console.log('Quiz origins, preset skip, filter persistence, contacts and engagement passed');
}finally{await b.close()}

