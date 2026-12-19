import './process.css';
const steps=[
  ['Прораховуємо навантаження','m3 16 13-13 5 5L8 21zM12 7l3 3m-6 0 2 2m-5 1 3 3'],
  ['Надаємо 2–3 варіанти з цінами','M7 3h10v4H7zM12 7v5M5 12h14M5 12v4m14-4v4M2 16h6v5H2zm14 0h6v5h-6z'],
  ['Монтуємо','m12 2-7 11h6l-1 9 9-13h-7z'],
  ['Проводимо тести під навантаженням','m3 12 5 5L21 5'],
  ['Навчаємо користуванню','M2 9l10-5 10 5-10 5zM6 12v5l6 3 6-3v-5'],
  ['Безкоштовний сервіс та ТО','M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6l-8-3zM8.5 12l2.5 2.5 4.5-5'],
] as const;

export function InstallationTimeline(){
  return <section className="range-body range-timeline" aria-labelledby="range-timeline-title">
    <h2 id="range-timeline-title">Від заявки до світла</h2>
    <p className="process-intro">Беремо на себе весь процес — від розрахунку навантаження до монтажу, сервісу та <strong>безкоштовного</strong> ТО.</p>
    <ol role="list">{steps.map(([title,icon],index)=><li key={title}>
      <span className="timeline-node" aria-hidden="true"><span>{index+1}</span><svg viewBox="0 0 24 24"><path d={icon}/></svg></span>
      <span className="timeline-label">{index===5?<><strong className="process-free">Безкоштовний</strong> сервіс та ТО</>:title}</span>
    </li>)}</ol>
  </section>;
}
