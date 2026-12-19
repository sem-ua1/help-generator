import Image from 'next/image';
import {Frame} from '../ref';
import {bands,bandLabels,bandOf} from '../../content/models';
import {rangeCatalogModels,sortedSelection} from '../../content/range-catalog';
import {ranges} from '../../content/site';
import {catalogModelCount} from '../../content/catalog';
import {prepareCatalogueModel,quizModel} from '../../content/catalogue-models';
import {formatPrice} from '../../content/power-quiz';
import {GeneratorCard} from './generator-card';
import {LazyCatalogue} from './lazy-catalogue';
import {PowerQuiz,QuizProvider,QuizSticky,QuizTrigger} from './power-quiz';
import './range.css';
import './card-preview.css';
import './power-landing.css';

const coverModels=['HSY-20 T5','G45QS','HSF-110 T5','DE220E0'];
const comparison=[
  ['Підбір потужності під ваш об’єкт','✗','Інженер'],
  ['АВР і підключення до щита','Шукаєте самі','✓'],
  ['Документи з ПДВ на компанію','Не завжди','✓'],
  ['ТО першого року','✗','Безкоштовно при монтажі'],
  ['Хто відповідає, якщо не працює','Кожен за свою частину','Одна компанія'],
];
const processSteps=[
  'Відповідаєте на 4 питання',
  'Інженер надсилає 2–3 варіанти з цінами',
  'Проводимо монтаж з АВР',
  'Тест під навантаженням і 1 рік ТО',
];

export default function Catalog({band='',power,children}:{band?:string;power?:number;children?:React.ReactNode}){
  const index=bands.findIndex(value=>value===band);
  const isRange=index>=0;
  const models=rangeCatalogModels(isRange?index:2).map(prepareCatalogueModel);
  const recommended=models.map(quizModel);
  const featured=[recommended[0],recommended[2],recommended[4]];
  const quizRecommendations=isRange?recommended:[...recommended,...[0,1,3].flatMap(i=>rangeCatalogModels(i).map(prepareCatalogueModel).map(quizModel))];
  const powerLabel=power===undefined?bandLabels[index]:power+' кВт';

  return <Frame hideFooterCta hideSticky showCta={false}><div className="range-page power-landing">
    <QuizProvider band={band} models={quizRecommendations}>
      <section id="power-hero" className={'power-hero'+(isRange?'':' power-hero-index')}>
        <div className="power-container">
          <h1>{isRange?<>Дизельні генератори <span className="power-rating">{powerLabel}</span> — ціни і підбір під ваш об’єкт</>:'Дизельні генератори для бізнесу — ціни і підбір'}</h1>
          {isRange&&<>
            <p className="power-hero-facts">{catalogModelCount} моделей · ціни з ПДВ · монтаж з АВР · 1 рік ТО безкоштовно при монтажі</p>
            <ul className="power-featured" aria-label="Популярні моделі">{featured.map((item,position)=><li key={item.name}>
              <div className="power-featured-image"><Image src={item.photo} alt="" fill sizes="(max-width: 760px) 140px, 260px" loading={position===0?'eager':undefined} fetchPriority={position===0?'high':undefined}/></div>
              <strong>{item.name}</strong>
              <span>{item.kw.toLocaleString('uk-UA')} кВт<span className="power-featured-price">{formatPrice(item.price)}</span></span>
            </li>)}</ul>
          </>}
          <div className="power-hero-actions">
            <QuizTrigger source="hero">Підібрати генератор за 2 хв</QuizTrigger>
            {isRange&&<a className="power-hero-link" href="#modeli">Всі моделі і ціни ↓</a>}
          </div>
        </div>
      </section>
      {isRange?<>
        <section className="power-container power-section range-installation-catalog" id="modeli">
          <h2>Моделі та ціни</h2>
          <div className="pick-grid">{models.map(model=><GeneratorCard key={model.manufacturer+model.code} model={model}/>)}</div>
        </section>
        <section className="power-container power-section">
          <div className="power-inline-quiz">
            <h2>Підберемо генератор під ваш об’єкт</h2>
            <PowerQuiz band={band} models={recommended} source="inline"/>
          </div>
        </section>
        <section className="power-container power-section">
          <h2>Чому не просто купити на маркетплейсі</h2>
          <table className="power-compare">
            <thead><tr><th scope="col">Що входить</th><th scope="col">Маркетплейс</th><th scope="col">Help Generator</th></tr></thead>
            <tbody>{comparison.map(([label,market,help])=><tr key={label}>
              <th scope="row">{label}</th>
              <td><span className="power-compare-label" aria-hidden="true">Маркетплейс</span>{market}</td>
              <td><span className="power-compare-label" aria-hidden="true">Help Generator</span>{help}</td>
            </tr>)}</tbody>
          </table>
        </section>
        <section className="power-container power-section">
          <h2>Як ми працюємо</h2>
          <ol className="power-process">{processSteps.map((step,i)=><li key={step}><span aria-hidden="true">{i+1}</span>{step}</li>)}</ol>
        </section>
        <div className="power-faq">{children}</div>
        <section className="power-container power-section">
          <div className="power-final"><h2>Дізнайтеся, який генератор підійде вашому об’єкту</h2><QuizTrigger source="hero">Підібрати генератор за 2 хв</QuizTrigger></div>
        </section>
      </>:<>
        <section className="power-container power-section power-ranges">
          <h2>Оберіть потужність</h2>
          <div className="range-grid">{bands.map((slug,i)=>{
            const model=sortedSelection.find(item=>item.name===coverModels[i])!;
            const card=prepareCatalogueModel(model);
            const prices=sortedSelection.filter(item=>item.fuel!=='газ'&&bandOf(item.kw)===i)
              .map(item=>prepareCatalogueModel(item).card.price).filter((price):price is number=>price!==undefined);
            return <a className="range-card" key={slug} href={'/generatory/'+slug}>
              <div className="generator-photo"><Image src={card.card.photo} alt="" fill sizes="(max-width: 900px) 45vw, 22vw"/></div>
              <div className="range-card-details"><h3>{bandLabels[i]}</h3><strong>{formatPrice(Math.min(...prices))}</strong><p>{ranges[i].uses}</p></div>
            </a>;
          })}</div>
        </section>
        <section className="power-container power-section range-installation-catalog" id="modeli">
          <h2>Каталог підбору</h2>
          <p>Підбираємо з {catalogModelCount} моделей. Нижче можна переглянути моделі з відкритого каталогу.</p>
          <LazyCatalogue/>
        </section>
      </>}
      <QuizSticky/>
    </QuizProvider>
  </div></Frame>;
}
