import Image from 'next/image';
import {Frame} from '../ref';
import {FAQ} from '../info';
import {AboutHelpGenerator} from '../company-blocks';

export const metadata={title:'Сервіс і ТО генераторів | Help Generator'};
const packages=[
 ['Разове ТО',['Регламентні роботи','Заміна оливи й фільтрів','Тест під навантаженням','Перевірка АВР і автозапуску']],
 ['Річний договір',['ТО за графіком','Пріоритетний аварійний виїзд','Один підрядник на весь рік']],
] as const;

export default function Service(){
 return <Frame service popup={{fields:'service',submitLabel:'Отримати розрахунок на сервіс'}}><div className="work-page service-page">
  <section className="work-hero inspection-hero"><div>
   <h1>Сервіс і ТО генераторів</h1>
   <p className="work-hero-summary">Проводимо планове обслуговування та діагностику. Після огляду пояснюємо стан генератора й погоджуємо потрібні роботи.</p>
   <div className="work-actions"><a className="lead-button" href="#zayavka">Замовити сервіс</a></div>
  </div></section>
  <section className="work-section maintenance-section">
   <div><h2>Що входить у ТО</h2>
    <p>Графік складаємо за мотогодинами та вимогами виробника.</p>
    <div className="maintenance-items service-packages">{packages.map(([title,items])=><article key={title}><h3>{title}</h3><ul>{items.map(item=><li key={item}>{item}</li>)}</ul></article>)}</div>
   </div>
   <Image src="/images/service-generator-diagnostics.webp" alt="Відкритий дизельний генератор у технічному приміщенні" width={1600} height={1200} unoptimized/>
  </section>
  <aside className="service-calculation"><h2>Працюємо з усіма брендами та потужностями</h2><a className="lead-button" href="#zayavka" aria-haspopup="dialog">Отримати розрахунок на сервіс</a></aside>
  <section className="work-section service-diagnosis">
   <Image src="/images/service-panel.webp" alt="Апаратура всередині електричної шафи" width={680} height={453} unoptimized/>
   <div><h2>Генератор працює з перебоями?</h2><p>Опишіть симптоми й вкажіть адресу. Інженер зв’яжеться з вами, щоб уточнити деталі та погодити діагностику.</p><a className="lead-button" href="#zayavka">Замовити діагностику</a></div>
  </section>
  <AboutHelpGenerator service/>
  <FAQ items={[
   ['Що підготувати до звернення?','Буде корисно мати фото таблички, показання лічильника мотогодин та опис проблеми.'],
   ['Як обрати графік ТО?','Звіряємо умови роботи з вимогами виробника.'],
   ['Чи обслуговуєте генератори від іншого підрядника?','Так. Починаємо з огляду й погоджуємо потрібні роботи.'],
  ]}/>
 </div></Frame>;
}
