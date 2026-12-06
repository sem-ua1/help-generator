'use client';
import {useEffect,useState} from 'react';
import dynamic from 'next/dynamic';
const Quiz=dynamic(()=>import('./generatory/quiz'),{ssr:false});
import t from '../content/templates.json';
import {labels,type Model} from '../content/models';
import './ref.css';
import {ServiceRequest} from './generatory/service-request';
import {contacts,phone} from '../content/site';
export function Mark({html}:{html:string}){return <div className="piece" dangerouslySetInnerHTML={{__html:html}}/>}
export function Card({model:m}:{model:Model}){return <article data-model={m.kw}><Mark html={t.card.replaceAll('MODEL',m.slug).replaceAll('22 кВт',m.kw+' кВт').replace('У кожусі',labels[m.enclosure]).replace('/images/generator.svg',m.images[0]).replace('[Бренд · модель]',m.brandModel)}/></article>}
export function Frame({children,power='',showCta=true,inlineQuiz=false,service=false,mounting=false,hideFooterCta=false}:{children:React.ReactNode;power?:string;showCta?:boolean;inlineQuiz?:boolean;service?:boolean;mounting?:boolean;hideFooterCta?:boolean}){
 const header=service?t.header.replace('Залишити заявку','Замовити сервіс'):mounting?t.header.replace('data-quiz=', 'data-intent="Монтаж наявного генератора" data-quiz='):t.header;
 const footer=hideFooterCta?t.footer.replace(/<a[^>]*data-quiz[^>]*>[^<]*<\/a>/,''):service?t.footer.replace('Підібрати генератор','Замовити сервіс'):t.footer;
 const [intent,setIntent]=useState('');
 const [preset,set]=useState<string|null>(null);
 useEffect(()=>{const q=new URLSearchParams(location.search);if(inlineQuiz)return;if(q.has('quiz'))set(q.get('power')||power)},[power,inlineQuiz]);
 return <><main className="reference" onClick={e=>{const el=(e.target as Element).closest<HTMLElement>('[data-quiz]');if(el){e.preventDefault();if(inlineQuiz){document.getElementById('range-quiz')?.focus();return}setIntent(el.dataset.intent||'');const kw=el.closest<HTMLElement>('[data-model]')?.dataset.model;set(kw?kw+' кВт':power)}}}>
 <div className="ref-head" data-section="header"><Mark html={header}/><details><summary aria-label="Меню">☰</summary><nav>{[['Генератори','generatory'],['Монтаж і АВР','montazh'],['Сервіс','servis'],['Об’єкти','obiekty'],['Про нас','pro-nas'],['Контакти','kontakty']].map(([n,u])=><a key={u} href={'/'+u}>{n}</a>)}</nav></details></div>{children}{showCta&&<div data-section="cta"><Mark html={t.cta}/></div>}<div data-section="footer"><Mark html={footer.replace('[ТЕЛЕФОН БУХГАЛТЕРІЇ]',contacts.accountsLabel).replaceAll('[EMAIL]',contacts.email).replace('[БУХГАЛТЕРІЯ_TEL]',contacts.accounts)}/></div>
 <div className="ref-bar"><button data-quiz data-intent={mounting?'Монтаж наявного генератора':undefined}>{service?'Замовити сервіс':mounting?'Залишити заявку':inlineQuiz?'Дізнатись, який генератор підійде мені':'Підібрати генератор'}</button>{!service&&!mounting&&<a href={'tel:'+phone} aria-label="Подзвонити інженеру">☎</a>}</div></main>{preset!==null&&(service||intent==='Монтаж наявного генератора'?<ServiceRequest mounting={!service} close={()=>set(null)}/>:<Quiz intent={intent} preset={preset} close={()=>set(null)}/>)}</>
}



