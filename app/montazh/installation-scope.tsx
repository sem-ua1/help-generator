import {Points} from '../info';

export function InstallationScope(){
 return <>
 <div className="installation-mobile-scope"><Points title="Що входить у монтаж" items={['Виїзд інженера та огляд щита','Підготовка місця й майданчика','Силовий кабель і підключення','За потреби — шафа АВР для автоматичного перемикання','Вихлоп і вентиляція','Пусконалагодження під навантаженням']}/></div>
 <section className="work-section installation-desktop-scope">
  <div className="scope-copy"><h2>Що входить у монтаж</h2><ol>
   <li><div><h3>Готуємо місце</h3><p>Оглядаємо щит, погоджуємо майданчик і перевіряємо вентиляцію та вихлоп.</p></div></li>
   <li><div><h3>Збираємо схему підключення</h3><p>Прокладаємо силовий кабель, підключаємо щит і за потреби встановлюємо АВР.</p></div></li>
   <li><div><h3>Випробовуємо під навантаженням</h3><p>Перевіряємо перемикання та показуємо, як запускати й зупиняти обладнання.</p></div></li>
  </ol></div>
  <img src="/images/about/automation-panel.webp" alt="Компоненти в шафі автоматики" loading="lazy"/>
 </section>
 </>;
}
