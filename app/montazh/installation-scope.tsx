import {Points} from '../info';

const installationSteps=[
 ['Готуємо місце','Оглядаємо щит, погоджуємо майданчик і перевіряємо вентиляцію та вихлоп.'],
 ['Збираємо схему підключення','Прокладаємо силовий кабель, підключаємо щит і за потреби встановлюємо АВР.'],
 ['Випробовуємо під навантаженням','Перевіряємо перемикання та показуємо, як запускати й зупиняти обладнання.'],
];

export function InstallationScope({unified=false}:{unified?:boolean}){
 return <>
 {!unified&&<div className="installation-mobile-scope"><Points title="Що входить у монтаж" items={['Виїзд інженера та огляд щита','Підготовка місця й майданчика','Силовий кабель і підключення','За потреби — шафа АВР для автоматичного перемикання','Вихлоп і вентиляція','Пусконалагодження під навантаженням']}/></div>}
 <section className={unified?'range-body range-installation-scope':'work-section installation-desktop-scope'}>
  <div className="scope-copy"><h2>Що входить у монтаж</h2><ol>{installationSteps.map(([title,copy])=>
   <li key={title}><div><h3>{title}</h3><p>{copy}</p></div></li>
  )}</ol></div>
  {!unified&&<img src="/images/about/automation-panel.webp" alt="Компоненти в шафі автоматики" loading="lazy"/>}
 </section>
 </>;
}
