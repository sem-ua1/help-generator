import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'msedge'});
try{
 const page=await browser.newPage();
 for(const width of [390,1440]){
  await page.setViewportSize({width,height:width===390?844:900});
  for(const [name,route] of [['home','/'],['installation','/montazh'],['service','/servis']]){
   const response=await page.goto(process.argv[2]+route);assert.equal(response.status(),200);
   await page.evaluate(()=>document.fonts.ready);
   assert.ok(await page.locator('header .hg-logo img').first().evaluate(img=>img.complete&&img.naturalWidth>0));
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+name);
   if(width===390){
    const header=page.locator(name==='home'?'header':'.ref-head').first();
    await page.evaluate(()=>scrollTo(0,600));await page.waitForTimeout(500);assert.ok((await header.boundingBox()).y < -40,'hide '+name);
    await page.evaluate(()=>scrollBy(0,-120));await page.waitForTimeout(450);assert.ok(Math.abs((await header.boundingBox()).y)<2,'show '+name);
    await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(300);
   }
   await page.screenshot({path:'.compare/review-'+name+'-'+width+'.png'});
   if(name==='installation'){
    if(width===390){
     const place=page.locator('.installation-places summary').filter({hasText:'Вулиця'});
     await place.click();
     assert.equal(await place.evaluate(el=>el.closest('details').open),true);
    }else{
     await page.locator('.installation-places-desktop').getByRole('heading',{name:'Вулиця',exact:true}).waitFor();
    }
    await page.locator('.installation-hero').getByRole('link',{name:'Замовити монтаж',exact:true}).click();
    await page.locator('#zayavka[open]').waitFor();
    await page.keyboard.press('Escape');
    await page.locator('.work-steps').scrollIntoViewIfNeeded();
    await page.locator('.work-steps').screenshot({path:'.compare/review-steps-'+width+'.png'});
   }
   if(name==='home'&&width===390){await page.locator('.generator-machine').scrollIntoViewIfNeeded();await page.waitForTimeout(1200);await page.locator('[data-section=benefits]').screenshot({path:'.compare/review-generator-390.png'})}
   console.log(width,name,'OK');
  }
 }
}finally{await browser.close()}
