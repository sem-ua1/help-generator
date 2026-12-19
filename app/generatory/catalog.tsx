import {SelectionHelp} from './selection-help';
import '../turnkey.css';
import {Fragment} from 'react';
import Image from 'next/image';
import {Frame} from '../ref';
import {ObjectGallery} from '../obiekty/object-gallery';
import {bands,bandLabels} from '../../content/models';
import {rangeCatalogModels,sortedSelection} from '../../content/range-catalog';
import selection from '../../content/selection.json';
import {generatorDetails,manufacturerCountries} from '../../content/generator-profiles';
import {ranges} from '../../content/site';
import {catalogModelCount} from '../../content/catalog';
import {catalogPopupId} from '../../content/lead-form';
import {getGeneratorCard} from '../../content/card-preview';
import {CatalogOffer} from './catalog-offer';
import {ModelCard} from './model-card';
import {InstallationTimeline} from './installation-timeline';
import {LeadForm} from '../lead-form';
import {LeadPopup} from '../lead-popup';
import './range.css';
import './card-preview.css';

const coverNames=['C17 D5','G45QS','HSF-110 T5','DE220E0'];
const covers=coverNames.map(name=>selection.find(model=>model.name===name)!);
const firstCatalogCover=selection.find(model=>model.brand==='HIMOINSA'&&model.name==='HSY-20 T5')!;
const largeRangeCover='/images/ranges/cat-150-plus-original.webp';

function GeneratorPhoto({model,cover=false,compact=false,image}:{model:(typeof selection)[number];cover?:boolean;compact?:boolean;image?:string}){
  const detailedPhoto=model.name==='HSY-50 T5'||model.name==='HFW-310 T5';
  return <div className={!cover&&model.studioPhoto?'generator-photo generator-photo--studio':'generator-photo'}>
    <Image className={detailedPhoto?'catalog-enhanced-photo':undefined} src={image||model.image} alt={model.brand+' '+model.name} fill quality={detailedPhoto||image?92:undefined} sizes={cover?'(max-width: 900px) 45vw, 22vw':compact?'(max-width: 1000px) 45vw, 30vw':'(max-width: 768px) 90vw, 500px'}/>
  </div>;
}

function GeneratorCard({model,listing=false}:{listing?:boolean;model:(typeof selection)[number]}){
  const card=getGeneratorCard(model);
  return <ModelCard listing={listing} code={model.name} manufacturer={model.brand}
    country={manufacturerCountries[model.brand]} kw={model.kw} detail={generatorDetails[model.name]} card={card}
    photo={<GeneratorPhoto model={model} image={card.photo} compact/>}/>;
}

export default function Catalog({band='',title='Підберемо ідеальний генератор під ваш об’єкт',children}:{band?:string;title?:string;children?:React.ReactNode}){
  const index=bands.findIndex(value=>value===band);
  const large=band==='150-plus-kvt';
  const installationRange=index>=0;
  const defaultPower=index<0?undefined:large?'150+ кВт':index===2?'50–150 кВт':'до 50 кВт';
  const examples=rangeCatalogModels(index);
  return <Frame hideFooterCta hideSticky={installationRange} showCta={false} popup={installationRange?undefined:{fields:'project',defaultPower}}><div className="range-page">
    <section className={'range-intro range-photo-intro'+(installationRange?' range-installation-hero':'')}>
      <Image className="range-hero-image" src={large?largeRangeCover:(covers[index]||covers[1]).image} alt="" fill sizes="(min-width: 1800px) 1800px, 100vw" quality={92} preload/>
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
    {installationRange&&<InstallationTimeline/>}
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
        <div className="pick-grid selection-model-grid">{sortedSelection.map(model=><GeneratorCard key={model.brand+model.name} model={model}/>)}</div>
      </details>
      <p className="selection-summary">У каталозі підбору {catalogModelCount} моделей провідних брендів. Проконсультуємо, підберемо генератор під ваш об’єкт і додатково прорахуємо монтаж.</p>
      <LeadPopup id={catalogPopupId} fields="contact" catalog/>
    </section>:<>
      <section className="range-body range-installation-catalog">
        <h2>Моделі з нашого каталогу</h2>
        <p className="range-catalog-intro">Тут показано кілька ходових варіантів. Наш основний каталог містить <strong>{catalogModelCount} моделей</strong> — з них ми підберемо генератор, який ідеально закриє потреби вашого об’єкта.</p>
        <div className="turnkey-list">{examples.map((m,position)=>{
          return <Fragment key={m.brand+m.name}>
          <GeneratorCard model={m} listing/>
          {position===2&&<CatalogOffer layout="desktop"/>}
          {position===2&&<CatalogOffer layout="mobile"/>}
        </Fragment>})}
        </div>
      </section>
      <div className="range-body installation-lead"><LeadForm fields="contact" defaultPower={defaultPower} compact/></div>
      <section className="ref-extra objects-page large-range-objects">
        <h2>Фото наших об’єктів</h2>
        <p className="objects-proof">500+ реалізованих об’єктів</p>
        <ObjectGallery variant="installations"/>
      </section>
      {children}
      <LeadPopup id={catalogPopupId} fields="contact" defaultPower={defaultPower} catalog/>
    </>}
    <SelectionHelp floating={installationRange}/>
  </div></Frame>;
}
