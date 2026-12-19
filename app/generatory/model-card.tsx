'use client';

import {useId,useRef} from 'react';
import Image from 'next/image';
import {aboutCompanyText,phone,phoneLabel,telegramUrl} from '../../content/site';
import {catalogPopupId} from '../../content/lead-form';
import type {GeneratorCard} from '../../content/card-preview';
import {ProductPhoto} from './product-photos';

const formatKw=(value:number)=>value.toLocaleString('uk-UA',{maximumFractionDigits:1});

export function ModelCard({code,manufacturer,country,kw,detail,photo,card,listing=false}:{
  code:string;manufacturer:string;country:string;kw:number;detail?:string;
  listing?:boolean;photo:React.ReactNode;card:GeneratorCard;
}){
  const dialog=useRef<HTMLDialogElement>(null);
  const titleId=useId();
  const model=manufacturer+' '+code;
  const equipment=card.fuel==='Газ'?'Газовий':'Дизельний';
  const power=formatKw(kw)+' кВт';
  const price=card.price?'від '+card.price.toLocaleString('uk-UA')+' грн':'Ціна за запитом';
  const priceLabel=card.usedQuote?'Орієнтир за вживане обладнання':'Орієнтовна ціна обладнання';
  const total=card.example.loads.reduce((sum,[,load])=>sum+load,0);
  const leadLink={
    href:'#'+catalogPopupId,
    'data-model':model,
    'aria-haspopup':'dialog' as const,
    onClick:()=>dialog.current?.close(),
  };

  return <article className={listing?'turnkey-model':'pick-model model-card model-card-preview'}>
    {listing?<>
      <div className="turnkey-photo">{photo}</div>
      <div className="turnkey-info">
        <small>{manufacturer} · {country}</small>
        <h3>{model}</h3>
        <b className="turnkey-kw">{power}</b>
        <ul><li>{equipment}</li><li>Трифазний</li></ul>
        <button type="button" aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}>Детальніше →</button>
      </div>
      <div className="turnkey-quote">
        <small>{priceLabel}</small><b className="turnkey-price">{price}</b>
        <span className="turnkey-badge">1 рік гарантії та ТО <strong>безкоштовно</strong></span>
        <a className="turnkey-button" href={'#'+catalogPopupId} aria-haspopup="dialog" data-source="model_card" data-model={model}>Розрахувати під ключ</a>
        <small>Зорієнтуємо по ціні та прорахуємо монтаж</small>
        <div className="turnkey-contacts">
          <a href={'viber://chat?number='+encodeURIComponent(phone)} aria-label="Viber"><Image src="/images/viber.svg" alt="" width={18} height={18} unoptimized/></a>
          <a href={'https://t.me/'+phone} aria-label="Telegram"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 3 18.5 21l-6-4.5-3 3 .6-5.1L19 6.5 7.6 13l-6-2z"/></svg></a>
          <a href={'tel:'+phone}>{phoneLabel}</a>
        </div>
      </div>
    </>:<>
    <div className="model-preview-photo">{photo}</div>
    <div className="pick-details">
      <small>{manufacturer} · {country}</small>
      <h3><button type="button" className="model-title-trigger" aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}>{model}</button></h3>
      <p className="model-spec" data-kw={kw}>{power}</p>
      <ul className="model-features" role="list"><li>{equipment}</li><li>Трифазний</li></ul>
      <p className="model-preview-price">{card.price&&<span>{priceLabel}</span>}<strong>{price}</strong></p>
      <strong className="model-warranty">+ 1 рік ТО безкоштовно при монтажі</strong>
      <span className="model-card-more" aria-hidden="true">Детальніше <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span>
    </div>
    </>}
    <dialog ref={dialog} className="model-dialog model-details-dialog" data-layout="product" aria-labelledby={titleId}
      onClick={event=>{if(event.target===event.currentTarget)event.currentTarget.close()}}>
      <div className="model-dialog-panel">
        <div className="model-dialog-head">
          <div>
            <p className="model-dialog-brand">{equipment} генератор · {country}</p>
            <p id={titleId} className="model-dialog-title">{model}</p>
          </div>
          <button type="button" aria-label="Закрити картку" onClick={()=>dialog.current?.close()}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
          </button>
        </div>
        <div className="model-dialog-overview">
          <ProductPhoto model={model} photo={card.photo} ratio={card.mobileRatio} preserveFrame={card.preserveFrame}/>
          <div className="model-dialog-information">
            <div className="model-description">
              <div className="model-spec-heading">
                <p className="model-spec-title">Характеристики</p>
                <div className="preview-quote-price">
                  {card.price&&<p>{priceLabel}</p>}
                  <a className="preview-price-value" {...leadLink}>{price}</a>
                </div>
              </div>
              <ul className="model-spec-list">
                <li><span>Номінальна потужність</span><strong>{power}</strong></li>
                <li><span>Паливо</span><strong>{card.fuel}</strong></li>
                <li><span>Підключення</span><strong>3 фази</strong></li>
                {detail&&<li className="model-technical-note">{detail}</li>}
              </ul>
            </div>
            <section className="preview-model-fit" aria-label="Кому підійде">
              <p className="model-spec-title">Кому підійде</p>
              <p>{card.example.site}.</p>
              <div className="preview-load">
                <p className="preview-load-heading"><strong>Одночасне робоче навантаження</strong><span>Приклад · {formatKw(total)} кВт</span></p>
                <ul className="preview-loads">{card.example.loads.map(([equipment,load])=><li key={equipment}>{equipment} — {formatKw(load)} кВт</li>)}</ul>
                <p className="preview-load-note">Для підбору перевіримо пускові кВА, розподіл навантаження по фазах і фактичне споживання.</p>
              </div>
            </section>
            <div className="preview-conversion">
              <p className="preview-service">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 22S4 18 4 11V5l8-3 8 3v6c0 7-8 11-8 11Z"/><path d="m8.5 11.5 2.5 2.5 4.5-5"/></svg>
                <span>При монтажі надаємо <strong>1 рік гарантії та ТО безкоштовно</strong></span>
              </p>
              <div className="preview-quote-actions">
                <a className="lead-button model-calculation" {...leadLink}>Прорахувати цю модель з монтажем <span aria-hidden="true">→</span></a>

              </div>
            </div>
          </div>
          <aside className="model-company" aria-label="Контакти Help Generator">
            <div className="model-company-intro">
              <Image src="/images/help-generator-logo.png" width={618} height={329} unoptimized alt=""/>
              <p><strong>Help Generator — команда інженерів</strong><span>{aboutCompanyText}</span><span className="model-company-fact"><b>500+</b> реалізованих об’єктів</span></p>
            </div>
            <div className="model-company-contacts">
              <a className="model-company-viber" href={'viber://chat?number='+encodeURIComponent(phone)} aria-label="Viber">
                <Image src="/images/viber.svg" alt="" width={19} height={19} unoptimized/>
              </a>
              <a className="model-company-telegram" href={telegramUrl} aria-label="Telegram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m21.8 3.8-3.1 16.4c-.2 1-1 1.2-1.8.7l-4.8-3.6-2.3 2.2c-.3.3-.5.5-1 .5l.4-5 9.1-8.2c.4-.3-.1-.5-.6-.2L6.5 13.7 1.7 12c-1-.3-1.1-1 .2-1.5l18.7-7.2c.9-.3 1.5.2 1.2.5Z"/></svg>
              </a>
              <a className="model-company-phone" href={'tel:'+phone}>{phoneLabel}</a>
            </div>
          </aside>
        </div>
        <div className="selection-dock"><button type="button" className="lead-button" data-help-model={model}>Допоможіть з підбором генератора</button></div>
      </div>
    </dialog>
  </article>;
}
