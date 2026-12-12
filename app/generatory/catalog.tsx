import {Fragment} from 'react';
import Image from 'next/image';
import {Frame} from '../ref';
import {LeadForm} from '../lead-form';
import {InstallationScope} from '../montazh/installation-scope';
import {ObjectGallery} from '../obiekty/object-gallery';
import {bands,bandLabels,bandOf} from '../../content/models';
import selection from '../../content/selection.json';
import {generatorDetails,manufacturerCountries} from '../../content/generator-profiles';
import {ranges} from '../../content/site';
import {CatalogOffer} from './catalog-offer';
import {ModelCard} from './model-card';
import './range.css';

const coverNames=['P22-6','G45QS','HSF-110 T5','C220 D5e'];
const sortedSelection=[...selection].sort((a,b)=>a.kw-b.kw);
const covers=coverNames.map(name=>selection.find(model=>model.name===name)!);

function GeneratorPhoto({model,cover=false}:{model:(typeof selection)[number];cover?:boolean}){
  return <div className={cover&&model.name==='P22-6'?'generator-photo generator-photo--full-frame':model.studioPhoto?'generator-photo generator-photo--studio':'generator-photo'}>
    <Image src={model.image} alt={model.brand+' '+model.name} fill sizes={cover?'(max-width: 900px) 45vw, 22vw':'(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 30vw'}/>
  </div>;
}

export default function Catalog({band='',title='Генератори під різні задачі',children}:{band?:string;title?:string;children?:React.ReactNode}){
  const index=bands.findIndex(value=>value===band);
  const large=band==='150-plus-kvt';
  const examples=sortedSelection.filter(model=>model.use&&bandOf(model.kw)===index);
  return <Frame hideFooterCta showCta={!large}><div className="range-page">
    <section className={'range-intro range-photo-intro'+(large?' large-range-intro':'')}>
      <Image className="range-hero-image" src={(covers[index]||covers[1]).image} alt="" fill sizes="100vw" preload/>
      <div className="range-hero-copy">
        <nav aria-label="Хлібні крихти"><a href="/">Головна</a> / <a href="/generatory">Генератори</a>{band&&' / '+bandLabels[index]}</nav>
        <h1>{large?'Монтаж ДГУ 150+ кВт під ключ':title}</h1>
        {large?<p>Монтуємо ДГУ для підприємств, ТЦ та медзакладів. Підключаємо до ГРЩ, встановлюємо АВР і запускаємо під навантаженням.</p>:index<0?
          <p>Оберіть потужність, щоб переглянути приклади обладнання. Підберемо генератор і розрахуємо монтаж під ваш об’єкт.</p>:
          <a className="range-action" href="#zayavka">Отримати розрахунок ↓</a>}
      </div>
      {large&&<LeadForm defaultPower="150+ кВт"/>}
    </section>
    {large&&<>
      <div className="work-page"><InstallationScope/></div>
      <section className="ref-extra objects-page large-range-objects">
        <h2>Фото наших об’єктів</h2><ObjectGallery/>
      </section>
    </>}
    {index<0?<section className="range-body"><h2>Оберіть потужність</h2>
      <div className="range-grid">{bands.map((slug,i)=>{
        const cover=covers[i];
        return <a className="range-card" key={slug} href={'/generatory/'+slug}>
          <GeneratorPhoto model={cover} cover/>
          <div className="range-card-details"><h3>{bandLabels[i]}</h3><p>{ranges[i].uses}</p>
            <small className="range-cover-caption">{cover.brand} {cover.name} · {manufacturerCountries[cover.brand]}</small>
            <span>Переглянути →</span>
          </div>
        </a>;
      })}</div>
      <details className="selection-index"><summary>Каталог підбору · {selection.length} моделей</summary>
        <ul>{sortedSelection.map(m=><li key={m.brand+m.name}>{m.brand} {m.name} · {manufacturerCountries[m.brand]} · {m.kw.toLocaleString('uk-UA')} кВт</li>)}</ul>
      </details>
    </section>:<>
      <section className="range-body">
        {large&&<h2>Приклади моделей</h2>}
        <div className="range-value">
          <h2>Підберемо обладнання під <em>ваші</em> потреби</h2>
          <ul><li>Потужність за роботою вашого обладнання</li><li>Запас для запуску двигунів і компресорів</li><li>Комплектація під ваш щит і місце монтажу</li></ul>
        </div>
        <div className="pick-grid">{examples.map((m,i)=><Fragment key={m.brand+m.name}>
          {i===3&&<CatalogOffer/>}
          <ModelCard model={m.brand+' '+m.name} examples={m.examples} manufacturer={m.brand} country={manufacturerCountries[m.brand]} kw={m.kw} gas={m.fuel==='газ'} detail={generatorDetails[m.name]} photo={<GeneratorPhoto model={m}/>}>
            <GeneratorPhoto model={m}/>
            <div className="pick-details">
              <small>{m.brand} · {manufacturerCountries[m.brand]}</small><h3>{m.name}</h3>
              <p className="model-spec" data-kw={m.kw}>Номінальна потужність — {m.kw.toLocaleString('uk-UA')} кВт.<br/>{m.fuel==='газ'?'Трифазний газовий генератор.':'Трифазний дизельний генератор.'}</p>
              <span className="model-more">Детальніше <span aria-hidden="true">→</span></span>
            </div>
          </ModelCard>
        </Fragment>)}</div>
      </section>
      <section className="range-body range-process">
        <h2>Як проходить підбір генератора</h2>
        <ol>
          <li><h3>З’ясовуємо задачі</h3><p>Питаємо, які процеси мають працювати під час відключення та які прилади потрібні для них.</p></li>
          <li><h3>Рахуємо навантаження</h3><p>Звіряємо споживання, одночасну роботу й пускові струми, щоб не закладати зайві кіловати.</p></li>
          <li><h3>Пропонуємо комплектацію</h3><p>Підбираємо модель, пояснюємо вартість обладнання й монтажу та погоджуємо, чи потрібен АВР.</p></li>
        </ol>
      </section>
      {children}
      {large&&<LeadForm id="zayavka-pislya-faq" defaultPower="150+ кВт"/>}
    </>}
  </div></Frame>;
}
