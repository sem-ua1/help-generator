import Image from 'next/image';

const reasons=[
  ['Безкоштовна логістика для проєктів під ключ','M3 5h12v12H3zM15 9h4l3 4v4h-7M6 17a2 2 0 1 0 4 0M16 17a2 2 0 1 0 4 0'],
  ['1 рік сервісу та гарантії','M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6l-8-3zM8.5 12l2.5 2.5 4.5-5'],
  ['20+ років досвіду','M12 8v4l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z'],
  ['Комплексний підхід: від підбору до запуску й ТО','M7 3h10v4H7zM12 7v5M5 12h14M5 12v4m14-4v4M2 16h6v5H2zm14 0h6v5h-6z'],
] as const;

export function WhyHelpGenerator(){
  return <section className="company-band company-why" data-section="why">
    <h2>Чому Help Generator</h2>
    <Image className="company-photo" src="/images/about/generator-team.webp" alt="Інженер поруч із жовтим генератором CAT/Perkins" width={900} height={675} sizes="(max-width: 768px) 90vw, 42vw"/>
    <ul>{reasons.map(([label,icon])=><li key={label}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icon}/></svg>
      <span>{label}</span>
    </li>)}</ul>
  </section>;
}

export function AboutHelpGenerator({service=false}:{service?:boolean}){
  return <section className="company-band company-about" data-section="about" id="about">
    <div className="company-logo">
      <Image src="/images/help-generator-logo.png" alt="Help Generator" width={618} height={329} sizes="(max-width: 768px) 90vw, 38vw"/>
    </div>
    <div>
      <h2>Про нас</h2>
      <p>{service?'Вже понад 20 років працюємо у сфері резервного живлення. Власні інженери ведуть об’єкт від підбору й підключення до діагностики та планового ТО.':'Help Generator — інженерна компанія. Надаємо комплексний спектр робіт від підбору генератора до монтажу та техобслуговування.'}</p>
      <dl className="company-facts"><div><dt>500+</dt><dd>реалізованих об’єктів</dd></div><div><dt>20+</dt><dd>років на ринку</dd></div></dl>
      <a href="/pro-nas">Більше про нас →</a>
    </div>
  </section>;
}
