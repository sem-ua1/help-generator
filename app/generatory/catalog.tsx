import {Fragment} from 'react';
import Image from 'next/image';
import {Frame} from '../ref';
import {InstallationScope} from '../montazh/installation-scope';
import {ObjectGallery} from '../obiekty/object-gallery';
import {bands,bandLabels,bandOf,isInstallationBand} from '../../content/models';
import selection from '../../content/selection.json';
import {generatorDetails,manufacturerCountries} from '../../content/generator-profiles';
import {ranges} from '../../content/site';
import {catalogModelCount} from '../../content/catalog';
import {CatalogOffer} from './catalog-offer';
import {ModelCard} from './model-card';
import {LeadForm} from '../lead-form';
import './range.css';

const coverNames=['C17 D5','G45QS','HSF-110 T5','DE220E0'];
const sortedSelection=[...selection].sort((a,b)=>a.kw-b.kw);
const covers=coverNames.map(name=>selection.find(model=>model.name===name)!);
const firstCatalogCover=selection.find(model=>model.brand==='HIMOINSA'&&model.name==='HSY-20 T5')!;
const largeRangeCover='/images/ranges/cat-150-plus-original.webp';

function GeneratorPhoto({model,cover=false,compact=false}:{model:(typeof selection)[number];cover?:boolean;compact?:boolean}){
  return <div className={!cover&&model.studioPhoto?'generator-photo generator-photo--studio':'generator-photo'}>
    <Image src={model.image} alt={model.brand+' '+model.name} fill sizes={cover?'(max-width: 900px) 45vw, 22vw':compact?'(max-width: 1000px) 45vw, 30vw':'(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 30vw'}/>
  </div>;
}

export default function Catalog({band='',title='Підберемо ідеальний генератор під ваш об’єкт',children}:{band?:string;title?:string;children?:React.ReactNode}){
  const index=bands.findIndex(value=>value===band);
  const large=band==='150-plus-kvt';
  const installationRange=isInstallationBand(band);
  const defaultPower=index<0?undefined:large?'150+ кВт':index===2?'50–150 кВт':'до 50 кВт';
  const examples=sortedSelection.filter(model=>model.use&&bandOf(model.kw)===index);
  const cumminsPosition=examples.findIndex(model=>model.name==='C220 D5e');
  if(cumminsPosition>=0){
    const [cummins]=examples.splice(cumminsPosition,1);
    examples.splice(2,0,cummins);
  }
  return <Frame hideFooterCta hideSticky={installationRange} showCta={false} popup={installationRange?undefined:{fields:'project',defaultPower}}><div className="range-page">
    <section className={'range-intro range-photo-intro'+(installationRange?' range-installation-hero':'')}>
      <Image className="range-hero-image" src={large?largeRangeCover:(covers[index]||covers[1]).image} alt="" fill sizes="100vw" preload/>
      <div className="range-hero-copy">
        <nav aria-label="Хлібні крихти"><a href="/">Головна</a> / <a href="/generatory">Генератори</a>{band&&' / '+bandLabels[index]}</nav>
        <h1>{installationRange?'Підбір і монтаж дизельних генераторів '+bandLabels[index]+' під ключ':title}</h1>
        {installationRange&&<>
          <p className="catalog-hero-promise">1 рік гарантії та ТО безкоштовно</p>
          <p className="installation-hero-estimate">2–3 варіанти з цінами за 1 день</p>
        </>}
        {index<0&&<p>Підберемо генератор та проведемо монтаж</p>}
        <a className="lead-button range-hero-action" href="#zayavka" aria-haspopup={installationRange?undefined:'dialog'}>Отримати розрахунок</a>
        {index<0&&<p className="catalog-hero-promise">Надаємо 1 рік ТО безкоштовно</p>}
      </div>
    </section>
    {installationRange&&<>
      <section className="range-body range-selection-scope">
        <h2>Що входить у підбір</h2>
        <p>Підбираємо дизельні генераторні установки (ДГУ) під ваш об’єкт.</p>
        <ul>
          <li>Розбираємо, що має працювати під час відключення.</li>
          <li>Рахуємо навантаження й пускові струми.</li>
          <li>Пропонуємо 2–3 моделі з цінами.</li>
          <li>Погоджуємо, чи потрібен АВР.</li>
        </ul>
      </section>
      <InstallationScope unified/>
      <section className="ref-extra objects-page large-range-objects">
        <h2>Фото наших об’єктів</h2>
        <p className="objects-proof">500+ реалізованих об’єктів</p>
        <ObjectGallery compact/>
      </section>
    </>}
    {index<0?<section className="range-body"><h2>Оберіть потужність</h2>
      <div className="range-grid">{bands.map((slug,i)=>{
        const cover=i===0?firstCatalogCover:covers[i];
        return <a className="range-card" key={slug} href={'/generatory/'+slug}>
          {i===3?<div className="generator-photo">
            <Image src={largeRangeCover} alt="Промисловий генератор CAT" fill sizes="(max-width: 900px) 45vw, 22vw"/>
          </div>:<GeneratorPhoto model={cover} cover/>}
          <div className="range-card-details"><h3>{bandLabels[i]}</h3><p>{ranges[i].uses}</p>
            <small className="range-cover-caption">{i===3?'Caterpillar · США':cover.brand+' '+cover.name+' · '+manufacturerCountries[cover.brand]}</small>
            <span>Переглянути →</span>
          </div>
        </a>;
      })}</div>
      <details className="selection-index"><summary>Каталог підбору · {catalogModelCount} моделей</summary>
        <ul>{sortedSelection.map(m=><li key={m.brand+m.name}>{m.brand} {m.name} · {manufacturerCountries[m.brand]} · {m.kw.toLocaleString('uk-UA')} кВт</li>)}</ul>
      </details>
      <p className="selection-summary">У каталозі підбору {catalogModelCount} моделей провідних брендів. Проконсультуємо, підберемо генератор під ваш об’єкт і додатково прорахуємо монтаж.</p>
    </section>:<>
      <section className={'range-body'+(installationRange?' range-installation-catalog':'')}>
        <div className="range-value">
          <h2>Підберемо обладнання під <em>ваші</em> потреби та прорахуємо монтаж</h2>
          <ul><li>Потужність за роботою вашого обладнання</li><li>Запас для запуску двигунів і компресорів</li><li>Комплектація під ваш щит і місце монтажу</li></ul>
        </div>
        {installationRange&&<h3 className="range-mobile-models-title">Декілька моделей з нашого каталогу</h3>}
        <div className="pick-grid">{examples.map((m,i)=><Fragment key={m.brand+m.name}>
          {!installationRange&&i===3&&<CatalogOffer/>}
          <ModelCard compact={installationRange} model={m.brand+' '+m.name} examples={m.examples} manufacturer={m.brand} country={manufacturerCountries[m.brand]} kw={m.kw} gas={m.fuel==='газ'} detail={generatorDetails[m.name]} photo={<GeneratorPhoto model={m}/>}>
            <GeneratorPhoto model={m} compact={installationRange}/>
            <div className="pick-details">
              <small>{m.brand} · {manufacturerCountries[m.brand]}</small><h3>{m.name}</h3>
              <p className="model-spec" data-kw={m.kw}>{installationRange?<><span className="model-rating">{m.kw.toLocaleString('uk-UA')} кВт</span><span className="model-fuel">{m.fuel==='газ'?'Трифазний газовий генератор.':'Трифазний дизельний генератор.'}</span></>:<>Номінальна потужність — {m.kw.toLocaleString('uk-UA')} кВт.<br/>{m.fuel==='газ'?'Трифазний газовий генератор.':'Трифазний дизельний генератор.'}</>}</p>
              <span className="model-more">Детальніше <span aria-hidden="true">→</span></span>
            </div>
          </ModelCard>
        </Fragment>)}</div>
        {installationRange&&<div className="range-full-offer"><CatalogOffer/></div>}
      </section>
      {installationRange?<div className="range-body installation-lead"><LeadForm fields="contact" defaultPower={defaultPower} compact/></div>:<section className="range-body range-process">
        <h2>Як проходить підбір генератора</h2>
        <ol>
          <li><h3>З’ясовуємо задачі</h3><p>Питаємо, які процеси мають працювати під час відключення та які прилади потрібні для них.</p></li>
          <li><h3>Рахуємо навантаження</h3><p>Звіряємо споживання, одночасну роботу й пускові струми, щоб не закладати зайві кіловати.</p></li>
          <li><h3>Пропонуємо комплектацію</h3><p>Підбираємо модель, пояснюємо вартість обладнання й монтажу та погоджуємо, чи потрібен АВР.</p></li>
        </ol>
      </section>}
      {children}
    </>}
  </div></Frame>;
}
