// Extract the supplied static designs once; only trusted project markup becomes a template.
const fs=require('node:fs'), {load}=require('cheerio');
const read=name=>load(fs.readFileSync(name,'utf8'));
const c=read('design/catalog.html'), p=read('design/product.html'), h=read('content/home-template.html');
const cs=c('body>div').children(), ps=p('body>div').children();
const urls={'Головна':'/','Генератори':'/generatory','Монтаж і АВР':'/montazh','Сервіс':'/servis','Сервіс і ТО':'/servis',"Об'єкти":'/obiekty','Про нас':'/#about','Контакти':'/kontakty','10–30 кВт':'/generatory/10-30-kvt','30–50 кВт':'/generatory/30-50-kvt','50–150 кВт':'/generatory/50-150-kvt','150+ кВт':'/generatory/150-plus-kvt','Подзвонити інженеру':'tel:+380977087558','Весь каталог →':'/generatory','Замовити монтаж →':'/montazh','Viber':'viber://chat?number=%2B380977087558','Telegram':'https://t.me/+380977087558','WhatsApp':'https://wa.me/380977087558'};
function prepare(dom){dom('a[href="#"]').each((_,e)=>{const a=dom(e),t=a.text().trim()||a.attr('aria-label');if(urls[t])a.attr('href',urls[t]);else if(/Розрахувати|Підібрати|Залишити заявку/.test(t))a.attr({'href':'?quiz=1','data-quiz':''});else if(t?.includes('097'))a.attr('href','tel:+380977087558');else a.removeAttr('href')});dom('img[src="./generator.svg"]').attr('src','/images/generator.svg')}
prepare(c);prepare(p);prepare(h);
h('a[href*="quiz=1"]').attr('data-quiz','');
const header=h('header').first().clone();header.find('.mobile-tools').remove();
const footer=h('footer').first().clone();footer.find('p').first().text(c('footer p').first().text());
for(const node of [header,footer])node.removeAttr('data-section');
const cta=h('[data-section=cta]').first().clone().removeAttr('data-section');
const card=cs.eq(2).children().first().children().first().clone();
card.find('img').wrap('<a href="/generatory/MODEL"></a>');card.find('div').filter((_,e)=>c(e).text()==='Дизельний генератор 22 кВт').last().wrapInner('<a href="/generatory/MODEL"></a>');
const html=(dom,node)=>dom.html(node);
const data={header:h.html(header),footer:h.html(footer),cta:h.html(cta),steps:h.html(h('[data-section=steps]')).replace(/src="\.\//g,'src="/'),hero:c.html(cs.eq(0).children().last()),card:c.html(card),banner:c.html(cs.eq(2).children().first().children().eq(3)),why:c.html(cs.eq(3)),productCrumb:p.html(ps.eq(1)),productHero:p.html(ps.eq(2)),productSpecs:p.html(ps.eq(3))};
fs.writeFileSync('content/templates.json',JSON.stringify(data,null,2));

