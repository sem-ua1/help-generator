import {Frame,Mark} from '../ref';
import {Points,FAQ} from '../info';
import templates from '../../content/templates.json';

export const metadata={title:'Монтаж генераторів для бізнесу | Help Generator'};
const places=[
 ['Вулиця','M2 19h20M4 16l5-8 4 6 3-4 5 6M16 5h.01','Погоджуємо твердий майданчик, захист від опадів і доступ для обслуговування.'],
 ['Приміщення','M3 21V8l9-5 9 5v13H3zM8 21V11h8v10','Перевіряємо приплив повітря, відведення вихлопу й прохід до обладнання.'],
 ['Контейнер','M2 6h20v12H2zM6 9v6m4-6v6m4-6v6m4-6v6','Уточнюємо місце для контейнера, введення кабелю та простір для відкривання дверей.']
];
export default function Installation(){
 return <Frame showCta={false} mounting><div className="work-page">
 <section className="work-hero installation-hero"><div><h1>Монтаж генераторів для бізнесу під ключ</h1><p className="work-hero-summary">Підключимо резервне живлення до вашого щита й перевіримо систему під навантаженням. АВР встановимо за потреби.</p><div className="work-actions"><button data-quiz data-intent="Монтаж наявного генератора">Замовити монтаж</button><button className="work-action-secondary" data-quiz>Підібрати генератор</button></div><small>Розрахунок за 1 день · Гарантія 1 рік</small></div></section>
 <div className="installation-mobile-scope"><Points title="Що входить у монтаж" items={['Виїзд інженера та огляд щита','Підготовка місця й майданчика','Силовий кабель і підключення','За потреби — шафа АВР для автоматичного перемикання','Вихлоп і вентиляція','Пусконалагодження під навантаженням']}/></div>
 <section className="work-section installation-desktop-scope">
  <div className="scope-copy"><h2>Що входить у монтаж</h2><ol>
   <li><div><h3>Готуємо місце</h3><p>Оглядаємо щит, погоджуємо майданчик і перевіряємо вентиляцію та вихлоп.</p></div></li>
   <li><div><h3>Збираємо схему підключення</h3><p>Прокладаємо силовий кабель, підключаємо щит і за потреби встановлюємо АВР.</p></div></li>
   <li><div><h3>Випробовуємо під навантаженням</h3><p>Перевіряємо перемикання та показуємо, як запускати й зупиняти обладнання.</p></div></li>
  </ol></div>
  <img src="/images/about/automation-panel.webp" alt="Компоненти в шафі автоматики" loading="lazy"/>
 </section>
 <section className="work-section installation-locations"><h2>Де ставимо</h2><div className="place-list installation-places">{places.map(([name,icon,copy])=><details key={name}><summary><svg aria-hidden="true" viewBox="0 0 24 24"><path d={icon}/></svg>{name}</summary><p>{copy}</p></details>)}</div><div className="installation-places-desktop">{places.map(([name,icon,copy])=><article key={name}><svg aria-hidden="true" viewBox="0 0 24 24"><path d={icon}/></svg><h3>{name}</h3><p>{copy}</p></article>)}</div></section>
 <section className="work-section service-choice"><div><h2>Генератор уже є?</h2><p>Погодимо підключення вашого обладнання та перевіримо, чи потрібен АВР.</p><button data-quiz data-intent="Монтаж наявного генератора">Замовити монтаж</button></div><div><h2>Потрібен генератор?</h2><p>Підберемо потужність і розрахуємо вартість генератора з монтажем під ваш об’єкт.</p><button className="choice-secondary" data-quiz>Підібрати генератор</button></div></section>
 <div className="work-steps"><Mark html={templates.steps}/></div>
 <section className="work-section avr"><div><h2>Що таке АВР простими словами</h2><p>Це автоматика, яка перемикає живлення між мережею і генератором.</p><ol><li>Зникає світло.</li><li>Генератор запускається сам.</li><li>АВР перемикає обладнання на генератор.</li></ol><p>Коли напруга в мережі стабілізується, АВР повертає живлення від мережі.</p></div><img className="installation-avr-image" src="/images/about/generator-team.webp" alt="Промисловий генератор на об’єкті" loading="lazy"/></section>
 <FAQ items={[['Чи підключаєте наявний генератор?','Так. Інженер перевірить стан і сумісність обладнання.'],['Де розмістити генератор?','Оглянемо місце та погодимо умови вентиляції й доступу.'],['Чи потрібен АВР?','Якщо важливе автоматичне перемикання, інженер підбере відповідну шафу.'],['Що входить у розрахунок?','Обладнання, потрібні матеріали, монтаж і запуск.'],['Як перевіряєте результат?','Випробовуємо систему під навантаженням і показуємо, як нею користуватися.']]}/>
 <section className="work-section about-team"><h2>Про нас</h2><div><p>Help Generator — команда електромонтажників. Наша ціль — зробити вас енергонезалежними. Підібрати правильний генератор та грамотно підключити.</p><a href="/obiekty">Дивитись наші об’єкти →</a></div></section></div></Frame>
}
