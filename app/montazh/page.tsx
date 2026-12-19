import {Frame,Mark} from '../ref';
import {FAQ} from '../info';
import {AlreadyHaveGenerator} from '../existing-generator';
import {AboutHelpGenerator,WhyHelpGenerator} from '../company-blocks';
import {InstallationScope} from './installation-scope';
import {InstallationLocations} from './installation-locations';
import {LeadForm} from '../lead-form';
import templates from '../../content/templates.json';

export const metadata={title:'Монтаж генераторів для бізнесу | Help Generator'};
export default function Installation(){
 return <Frame mounting showCta={false}><div className="work-page">
 <section className="work-hero installation-hero"><div>
  <h1>Монтаж генераторів <br/>для бізнесу <br/>під ключ</h1>
  <p className="installation-hero-promise">Допоможемо з підбором<br/>При монтажі надаємо 1 рік гарантії та ТО <strong>безкоштовно</strong></p>
  <div className="work-actions"><a className="lead-button" href="#zayavka">Замовити монтаж</a><a className="lead-button work-action-secondary" href="#zayavka">Підібрати генератор</a></div>
 </div></section>
 <InstallationScope/>
 <AlreadyHaveGenerator installation/>
 <InstallationLocations/>
 <section className="work-section service-choice"><div className="existing-choice"><h2>Генератор уже є?</h2><p>Погодимо підключення вашого обладнання та перевіримо, чи потрібен АВР.</p><a className="lead-button" href="#zayavka">Замовити монтаж</a></div><div><h2>Потрібен генератор?</h2><p>Підберемо потужність і розрахуємо вартість генератора з монтажем під ваш об’єкт.</p><a className="lead-button generator-selection-action" href="#zayavka">Підібрати генератор</a></div></section>
 <div className="work-steps"><Mark html={templates.steps}/></div>
 <WhyHelpGenerator/>
 <div className="installation-lead"><LeadForm compact withComment={false}/></div>
 <AboutHelpGenerator/>
 <FAQ items={[['Чи підключаєте наявний генератор?','Так. Інженер перевірить стан і сумісність обладнання.'],['Де розмістити генератор?','Оглянемо місце та погодимо умови вентиляції й доступу.'],['Чи потрібен АВР?','Якщо важливе автоматичне перемикання, інженер підбере відповідну шафу.'],['Що входить у розрахунок?','Обладнання, потрібні матеріали, монтаж і запуск.'],['Як перевіряєте результат?','Випробовуємо систему під навантаженням і показуємо, як нею користуватися.']]}/>
 </div></Frame>
}
