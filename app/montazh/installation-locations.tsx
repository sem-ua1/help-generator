const places=[
 ['Вулиця','M2 19h20M4 16l5-8 4 6 3-4 5 6M16 5h.01','Погоджуємо твердий майданчик, захист від опадів і доступ для обслуговування.'],
 ['Приміщення','M3 21V8l9-5 9 5v13H3zM8 21V11h8v10','Перевіряємо приплив повітря, відведення вихлопу й прохід до обладнання.'],
 ['Контейнер','M2 6h20v12H2zM6 9v6m4-6v6m4-6v6m4-6v6','Уточнюємо місце для контейнера, введення кабелю та простір для відкривання дверей.'],
];

export function InstallationLocations(){
 return <section className="work-section installation-locations">
  <h2>Де ставимо</h2>
  <div className="place-list installation-places">{places.map(([name,icon,copy])=>
   <details key={name}><summary><svg aria-hidden="true" viewBox="0 0 24 24"><path d={icon}/></svg>{name}</summary><p>{copy}</p></details>
  )}</div>
  <div className="installation-places-desktop">{places.map(([name,icon,copy])=>
   <article key={name}><svg aria-hidden="true" viewBox="0 0 24 24"><path d={icon}/></svg><h3>{name}</h3><p>{copy}</p></article>
  )}</div>
 </section>;
}
