import './turnkey.css';

const services=[
  ['Підбір потужності під ваш об’єкт','M3 17a9 9 0 0 1 18 0M12 16l5-6M3 19h18'],
  ['Доставка на об’єкт','M2 5h12v12H2zM14 9h4l4 4v4h-8M6 17a2 2 0 1 0 .1 0m12 0a2 2 0 1 0 .1 0'],
  ['Монтаж','M14 6a5 5 0 0 0-6 6l-5 5a2 2 0 0 0 3 3l5-5a5 5 0 0 0 6-7l-3 3-3-3z'],
  ['Підключення до щита та АВР','M5 3h14v18H5zM13 6l-4 6h6l-4 6'],
  ['Запуск під навантаженням','M12 2v9M7 5a8 8 0 1 0 10 0'],
  ['Навчання персоналу','M2 9l10-5 10 5-10 5zM6 12v5l6 3 6-3v-5'],
];

function Icon({path}:{path:string}){
  return <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg>;
}

export function Turnkey(){
  return <section className="turnkey-section" aria-labelledby="turnkey-title"><div className="turnkey-wrap">
    <h2 id="turnkey-title">Повністю беремо генератор на себе — під ключ</h2>
    <p>Вам не потрібно шукати окремо постачальника, електриків і сервіс — усе робить одна команда.</p>
    <ul>{services.map(([title,path])=><li key={title}><Icon path={path}/>{title}</li>)}</ul>
    <div className="turnkey-warranty"><Icon path="M12 2l8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5zM8 11l3 3 5-5"/><span>+ 1 рік гарантії та сервісного обслуговування — <strong>безкоштовно</strong></span></div>
  </div></section>;
}
