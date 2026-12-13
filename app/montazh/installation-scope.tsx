const installationSteps=[
 ['Готуємо місце','Оглядаємо щит, погоджуємо майданчик і перевіряємо вентиляцію та вихлоп.'],
 ['Проводимо підключення','Встановлюємо генератор, прокладаємо силовий кабель, підключаємо до щита й за потреби монтуємо АВР.'],
 ['Випробовуємо під навантаженням','Перевіряємо перемикання та показуємо, як запускати й зупиняти обладнання.'],
];

export function InstallationScope(){
 return <section className="work-section installation-desktop-scope">
  <div className="scope-copy"><h2>Що входить у монтаж</h2><ol>{installationSteps.map(([title,copy])=>
   <li key={title}><div><h3>{title}</h3><p>{copy}</p></div></li>
  )}</ol></div>
  <img src="/images/about/automation-panel.webp" alt="Компоненти в шафі автоматики" loading="lazy"/>
 </section>;
}
