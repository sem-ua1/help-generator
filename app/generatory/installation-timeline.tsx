import {catalogModelCount} from '../../content/catalog';

const steps=[
  ['Заявка — 2 хвилини','Ім’я й телефон — інженер передзвонить і уточнить задачу.','M7 3h10v18H5V5h2m2-2h6v4H9zM8 11h6m-6 4h5'],
  ['Рахуємо навантаження','Що має працювати при відключенні, пускові струми, запас потужності.','m3 16 13-13 5 5L8 21zM12 7l3 3m-6 0 2 2m-5 1 3 3'],
  ['2–3 варіанти з цінами за 1 день',`Підбираємо з ${catalogModelCount} моделей і погоджуємо, чи потрібен АВР.`,'M12 8v4l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z'],
  ['Проводимо підключення','Встановлюємо генератор, підключаємо до щита, за потреби монтуємо АВР.','m12 2-7 11h6l-1 9 9-13h-7z'],
  ['Тест під навантаженням','Перевіряємо перемикання й показуємо, як керувати. Далі — 1 рік ТО безкоштовно.','M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6l-8-3zM8.5 12l2.5 2.5 4.5-5'],
] as const;

export function InstallationTimeline(){
  return <section className="range-body range-timeline" aria-labelledby="range-timeline-title">
    <h2 id="range-timeline-title">Від заявки до світла</h2>
    <ol>{steps.map(([title,copy,icon],index)=><li key={title}>
      <details>
        <summary>
          <span className="timeline-node"><span>{index+1}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon}/></svg></span>
          <span className="timeline-label">{title}</span>
        </summary>
        <p>{copy}</p>
      </details>
    </li>)}</ol>
  </section>;
}
