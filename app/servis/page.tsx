import Image from 'next/image';
import {Frame} from '../ref';
import {FAQ} from '../info';

export const metadata={title:'Сервіс і ТО генераторів | Help Generator'};
const maintenance=[
 ['Механіка й витратні матеріали','Оглядаємо вузли на витоки. Перевіряємо мастило, охолоджувальну рідину та фільтри.'],
 ['Електрика й автоматика','Перевіряємо акумулятор, підключення й автозапуск, якщо він передбачений.'],
 ['Контрольний запуск','Запускаємо генератор, перевіряємо роботу та фіксуємо, що зроблено.'],
];

export default function Service(){
 return <Frame showCta={false} service><div className="work-page service-page">
  <section className="work-hero inspection-hero"><div>
   <h1>Сервіс і ТО генераторів</h1>
   <p className="work-hero-summary">Проводимо планове обслуговування та діагностику. Після огляду пояснюємо стан генератора й погоджуємо потрібні роботи.</p>
   <div className="work-actions"><button data-quiz>Замовити сервіс</button></div>
  </div></section>
  <section className="work-section maintenance-section">
   <div><h2>Що входить у ТО</h2>
    <p>Графік складаємо за мотогодинами та вимогами виробника.</p>
    <div className="maintenance-items">{maintenance.map(([title,text])=><article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
   </div>
   <Image src="/images/service-meter.webp" alt="Перевірка параметрів електрообладнання" width={650} height={975} unoptimized/>
  </section>
  <section className="work-section service-diagnosis">
   <Image src="/images/service-generator-diagnostics.webp" alt="Відкритий дизельний генератор у технічному приміщенні" width={1600} height={1200} unoptimized/>
   <div><h2>Генератор працює з перебоями?</h2><p>Опишіть симптоми й вкажіть адресу. Інженер зв’яжеться з вами, щоб уточнити деталі та погодити діагностику.</p><button data-quiz>Замовити діагностику</button></div>
  </section>
  <FAQ items={[
   ['Що підготувати до звернення?','Буде корисно мати фото таблички, показання лічильника мотогодин та опис проблеми.'],
   ['Як обрати графік ТО?','Звіряємо умови роботи з вимогами виробника.'],
   ['Чи обслуговуєте генератори від іншого підрядника?','Так. Починаємо з огляду й погоджуємо потрібні роботи.'],
  ]}/>
 </div></Frame>;
}
