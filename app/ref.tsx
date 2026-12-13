import t from '../content/templates.json';
import {labels,type Model} from '../content/models';
import {contacts,phone} from '../content/site';
import {LeadForm} from './lead-form';
import {LeadPopup} from './lead-popup';
import type {LeadFieldSet,LeadPower} from '../content/lead-form';
import './ref.css';

export function Mark({html}:{html:string}){
  return <div className="piece" dangerouslySetInnerHTML={{__html:html}}/>;
}

export function Card({model:m}:{model:Model}){
  return <article data-model={m.kw}><Mark html={t.card.replaceAll('MODEL',m.slug).replaceAll('22 кВт',m.kw+' кВт').replace('У кожусі',labels[m.enclosure]).replace('/images/generator.svg',m.images[0]).replace('[Бренд · модель]',m.brandModel)}/></article>;
}

export function Frame({children,showCta=true,service=false,mounting=false,hideFooterCta=false,hideSticky=false,popup}:{
  children:React.ReactNode;
  showCta?:boolean;
  service?:boolean;
  mounting?:boolean;
  hideFooterCta?:boolean;
  hideSticky?:boolean;
  popup?:{fields:LeadFieldSet;submitLabel?:string;defaultPower?:LeadPower};
}){
  const header=service?t.header.replace('Залишити заявку','Замовити сервіс'):t.header;
  const footer=hideFooterCta?t.footer.replace(/<a[^>]*data-lead-link[^>]*>[^<]*<\/a>/,''):t.footer;
  return <main className={service||hideSticky?'reference reference-no-sticky':'reference'}>
    <div className="ref-head" data-section="header">
      <Mark html={header}/>
      <details><summary aria-label="Меню">☰</summary><nav>{[['Генератори','generatory'],['Монтаж і АВР','montazh'],['Сервіс','servis'],['Об’єкти','obiekty'],['Про нас','pro-nas'],['Контакти','kontakty']].map(([label,url])=><a key={url} href={'/'+url}>{label}</a>)}</nav></details>
    </div>
    {children}
    {popup?<LeadPopup {...popup}/>:showCta&&<div data-section="cta"><LeadForm/></div>}
    <div data-section="footer"><Mark html={footer.replace('[ТЕЛЕФОН БУХГАЛТЕРІЇ]',contacts.accountsLabel).replace('[БУХГАЛТЕРІЯ_TEL]',contacts.accounts)}/></div>
    {!service&&!hideSticky&&<div className={'ref-bar'+(mounting?' ref-bar-single':'')}>
      <a className="lead-button" href="#zayavka">Отримати розрахунок</a>
      {!mounting&&<a href={'tel:'+phone} aria-label="Подзвонити інженеру">☎</a>}
    </div>}
  </main>;
}
