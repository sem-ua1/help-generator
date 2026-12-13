import {Frame,Mark} from '../ref';
import {FAQ} from '../info';
import {AlreadyHaveGenerator} from '../existing-generator';
import {AboutHelpGenerator,WhyHelpGenerator} from '../company-blocks';
import {InstallationScope} from './installation-scope';
import {LeadForm} from '../lead-form';
import templates from '../../content/templates.json';

export const metadata={title:'Монтаж генераторів для бізнесу | Help Generator'};
const places=[
 ['Вулиця','M2 19h20M4 16l5-8 4 6 3-4 5 6M16 5h.01','Погоджуємо твердий майданчик, захист від опадів і доступ для обслуговування.'],
 ['Приміщення','M3 21V8l9-5 9 5v13H3zM8 21V11h8v10','Перевіряємо приплив повітря, відведення вихлопу й прохід до обладнання.'],
 ['Контейнер','M2 6h20v12H2zM6 9v6m4-6v6m4-6v6m4-6v6','Уточнюємо місце для контейнера, введення кабелю та простір для відкривання дверей.']
];
export default function Installation(){
 return <Frame mounting showCta={false}><div className="work-page">
 <section className="work-hero installation-hero"><div>
  <h1>Монтаж генераторів<br/>для бізнесу<br/>під ключ</h1>
  <p className="installation-hero-promise">Допомагаємо з підбором<br/><strong>1 рік гарантії та ТО безкоштовно</strong></p>
  <div className="work-actions"><a className="lead-button" href="#zayavka">Замовити монтаж</a><a className="lead-button work-action-secondary" href="#zayavka">Підібрати генератор</a></div>
 </div></section>
 <InstallationScope/>
 <AlreadyHaveGenerator installation/>
 <section className="work-section installation-locations"><h2>Де ставимо</h2><div className="place-list installation-places">{places.map(([name,icon,copy])=><details key={name}><summary><svg aria-hidden="true" viewBox="0 0 24 24"><path d={icon}/></svg>{name}</summary><p>{copy}</p></details>)}</div><div className="installation-places-desktop">{places.map(([name,icon,copy])=><article key={name}><svg aria-hidden="true" viewBox="0 0 24 24"><path d={icon}/></svg><h3>{name}</h3><p>{copy}</p></article>)}</div></section>
 <section className="work-section service-choice"><div className="existing-choice"><h2>Генератор уже є?</h2><p>Погодимо підключення вашого обладнання та перевіримо, чи потрібен АВР.</p><a className="lead-button" href="#zayavka">Замовити монтаж</a></div><div><h2>Потрібен генератор?</h2><p>Підберемо потужність і розрахуємо вартість генератора з монтажем під ваш об’єкт.</p><a className="lead-button generator-selection-action" href="#zayavka">Підібрати генератор</a></div></section>
 <div className="work-steps"><Mark html={templates.steps}/></div>
 <WhyHelpGenerator/>
 <div className="installation-lead"><LeadForm compact/></div>
 <AboutHelpGenerator/>
 <FAQ items={[['Чи підключаєте наявний генератор?','Так. Інженер перевірить стан і сумісність обладнання.'],['Де розмістити генератор?','Оглянемо місце та погодимо умови вентиляції й доступу.'],['Чи потрібен АВР?','Якщо важливе автоматичне перемикання, інженер підбере відповідну шафу.'],['Що входить у розрахунок?','Обладнання, потрібні матеріали, монтаж і запуск.'],['Як перевіряєте результат?','Випробовуємо систему під навантаженням і показуємо, як нею користуватися.']]}/>
 </div></Frame>
}
