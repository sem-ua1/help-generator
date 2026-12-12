export function AlreadyHaveGenerator({installation}:{installation?:'mobile'|'desktop'}){
  const action=<a className={installation?'lead-button choice-secondary':'lead-button'} href={installation?'#zayavka':'#zayavka-existing'} aria-haspopup="dialog">Отримати розрахунок</a>;
  if(installation) return <section className={'work-section service-choice installation-existing installation-existing--'+installation}>
    <div>
      <h2>Вже є генератор?</h2>
      <p>Підключення, автоматика й запуск під навантаженням. Розрахунок за 1 день.</p>
      {action}
    </div>
  </section>;

  return <aside className="existing-generator">
    <div className="existing-generator-copy">
      <h2>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 8V3m6 5V3M7 8h10v3a5 5 0 0 1-10 0V8zm5 8v5"/></svg>
        Вже є генератор?
      </h2>
      <p className="existing-generator-desktop">Проведемо комплексний монтаж: підключення, автоматика та запуск під навантаженням. Зробимо розрахунок за 1 день.</p>
      <p className="existing-generator-mobile">Підключення, автоматика й запуск під навантаженням. Розрахунок за 1 день.</p>
    </div>
    {action}
  </aside>;
}
