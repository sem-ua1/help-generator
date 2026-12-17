'use client';
import {useId,useRef} from 'react';
import {catalogPopupId} from '../../content/lead-form';
import type {CardPreview} from '../../content/card-preview';

const calculationLabel='Провести підбір та прорахувати монтаж';

export function ModelCard({code,manufacturer,country,kw,detail,photo,detailPhoto,preview,use}:{
 code:string;manufacturer:string;country:string;kw:number;detail?:string;
 photo:React.ReactNode;detailPhoto:React.ReactNode;
 preview?:CardPreview;use?:string;
}){
 const dialog=useRef<HTMLDialogElement>(null);
 const titleId=useId();
 const model=manufacturer+' '+code;
 const power=kw.toLocaleString('uk-UA')+' кВт';
 const price=preview?`від ${preview.price.toLocaleString('uk-UA')} грн`:undefined;
 const openDetails=()=>dialog.current?.showModal();
 const closeDetails=()=>dialog.current?.close();
 return <article className={'pick-model model-card'+(preview?' model-card-preview':'')}>
  <div className="model-preview-photo">{photo}</div>
  <div className="pick-details">
   <small>{manufacturer} · {country}</small>
   <h3><button type="button" className="model-title-trigger" aria-haspopup="dialog" onClick={openDetails}>{model}</button></h3>
   <p className="model-spec" data-kw={kw}>{power}</p>
   <ul className="model-features" role="list"><li>Дизельний</li><li>Трифазний</li></ul>
   {price&&<p className="model-preview-price"><span>Вартість від</span><strong>{preview?.price.toLocaleString('uk-UA')} грн</strong></p>}
   <strong className="model-warranty">+ 1 рік ТО безкоштовно</strong>
   <span className="model-card-more" aria-hidden="true">Детальніше <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span>
  </div>
  <dialog ref={dialog} className="model-dialog model-details-dialog" data-layout={preview?.layout} aria-labelledby={titleId}
   onClick={event=>{if(event.target===event.currentTarget)event.currentTarget.close()}}>
   <div className="model-dialog-panel">
   <div className="model-dialog-head">
    <div>
     <p className="model-dialog-brand">{preview?'Дизельний генератор · '+country:manufacturer+' · '+country}</p>
     <p id={titleId} className="model-dialog-title">{model}</p>
    </div>
    <button type="button" aria-label="Закрити картку" onClick={()=>dialog.current?.close()}>
     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
    </button>
   </div>
   <div className="model-dialog-overview">
    <div className="model-dialog-photo">{detailPhoto}{preview&&<span className="preview-photo-power"><strong>{power}</strong><span>Номінальна потужність</span></span>}</div>
    <div className="model-description">
     <p className="model-spec-title">Характеристики</p>
     <ul className="model-spec-list">
      <li>Номінальна потужність <strong>{power}</strong></li>
      <li>Дизельний двигун</li>
      <li>Трифазне підключення</li>
      {detail&&<li className="model-technical-note">{detail}</li>}
     </ul>
     <strong className="model-warranty">+ 1 рік ТО безкоштовно</strong>
    </div>
    {preview&&<div className="preview-model-fit">
     <p className="model-spec-title">Кому підійде</p>
     <p>{use}</p>
     <p className="preview-installation">Перевіримо пускові навантаження, підключення до щита та потребу в АВР. Підготуємо кошторис за обладнання й монтаж.</p>
    </div>}
   </div>
   {preview?<div className="preview-quote">
    <div className="preview-quote-price">
     <p className="preview-price-value">{price}</p>
     <p>Орієнтир за обладнання · монтаж окремо</p>
     <a className="preview-price-source" href={preview.source} target="_blank" rel="noreferrer">Джерело ціни</a>
    </div>
    <div className="preview-quote-actions">
     <a className="lead-button model-calculation" aria-haspopup="dialog" href={'#'+catalogPopupId} data-model={model} onClick={closeDetails}>Прорахувати цю модель з монтажем</a>
     <a className="lead-button preview-quote-secondary" aria-haspopup="dialog" href={'#'+catalogPopupId} data-model={model} data-selection="yes" onClick={closeDetails}>Допоможіть підібрати генератор</a>
    </div>
   </div>:<div className="model-lead-link"><a className="lead-button model-calculation" aria-haspopup="dialog" href={'#'+catalogPopupId} data-model={model} onClick={closeDetails}>{calculationLabel}</a></div>}
   </div>
  </dialog>
 </article>;
}
