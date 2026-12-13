'use client';
import {useId,useRef} from 'react';
import {catalogPopupId} from '../../content/lead-form';

const calculationLabel='Провести персоналізований підбір та прорахувати монтаж';

export function ModelCard({code,manufacturer,country,kw,detail,photo,detailPhoto}:{
 code:string;manufacturer:string;country:string;kw:number;detail?:string;
 photo:React.ReactNode;detailPhoto:React.ReactNode;
}){
 const dialog=useRef<HTMLDialogElement>(null);
 const titleId=useId();
 const model=manufacturer+' '+code;
 const power=kw.toLocaleString('uk-UA')+' кВт';
 const openDetails=()=>dialog.current?.showModal();
 return <article className="pick-model model-card">
  <div className="model-preview-photo">{photo}</div>
  <div className="pick-details">
   <small>{manufacturer} · {country}</small>
   <h3><button type="button" className="model-title-trigger" aria-haspopup="dialog" onClick={openDetails}>{model}</button></h3>
   <p className="model-spec" data-kw={kw}>{power}</p>
   <ul className="model-features" role="list"><li>Дизельний</li><li>Трифазний</li></ul>
   <strong className="model-warranty">+ 1 рік ТО безкоштовно</strong>
   <span className="model-card-more" aria-hidden="true">Детальніше <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 12h15m-6-6 6 6-6 6"/></svg></span>
  </div>
  <dialog ref={dialog} className="model-dialog model-details-dialog" aria-labelledby={titleId}
   onClick={event=>{if(event.target===event.currentTarget)event.currentTarget.close()}}>
   <div className="model-dialog-panel">
   <div className="model-dialog-head">
    <div>
     <p className="model-dialog-brand">{manufacturer} · {country}</p>
     <p id={titleId} className="model-dialog-title">{model}</p>
    </div>
    <button type="button" aria-label="Закрити картку" onClick={()=>dialog.current?.close()}>
     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
    </button>
   </div>
   <div className="model-dialog-overview">
    <div className="model-dialog-photo">{detailPhoto}</div>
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
   </div>
   <div className="model-lead-link"><a className="lead-button model-calculation" aria-haspopup="dialog" href={'#'+catalogPopupId} data-model={model} onClick={()=>dialog.current?.close()}>{calculationLabel}</a></div>
   </div>
  </dialog>
 </article>;
}
