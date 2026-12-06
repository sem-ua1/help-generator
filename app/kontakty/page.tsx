import {Frame} from '../ref';
import {phone,phoneLabel,contacts} from '../../content/site';

export const metadata={title:'Контакти | Help Generator'};
export default function Page(){
 return <Frame><section className="ref-extra contact-page">
  <h1>Контакти</h1>
  <div className="service-cards">
   <article><h2>Головний інженер</h2><p><strong>Віталій</strong> · 20+ років у сфері</p><a href={'tel:'+phone}>{phoneLabel}</a></article>
   <article><h2>Бухгалтерія</h2><a href={'tel:'+contacts.accounts}>{contacts.accountsLabel}</a><p><a href={'mailto:'+contacts.email}>{contacts.email}</a></p></article>
   <article><h2>Офіс</h2><p>{contacts.address}</p><p>{contacts.hours}</p></article>
  </div>
 </section></Frame>;
}
