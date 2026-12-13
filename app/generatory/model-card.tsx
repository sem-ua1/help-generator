'use client';
import {useId,useRef} from 'react';

const calculationLabel='Проведемо персоналізований підбір та прорахуємо монтаж';

export function ModelCard({code,examples,manufacturer,country,kw,detail,photo,detailPhoto}:{
 code:string;examples?:string;manufacturer:string;country:string;kw:number;detail?:string;
 photo:React.ReactNode;detailPhoto:React.ReactNode;
}){
 const dialog=useRef<HTMLDialogElement>(null);
 const titleId=useId();
 const model=manufacturer+' '+code;
 const openDetails=()=>dialog.current?.showModal();
 function selectModel(){
  const field=document.querySelector<HTMLInputElement>('#zayavka input[name="model"]');
  if(field)field.value=model;
  dialog.current?.close();
 }
 return <article className="pick-model">
  <button type="button" className="model-trigger" aria-haspopup="dialog" aria-label={'Детальніше про '+model} onClick={openDetails}>{photo}</button>
  <div className="pick-details">
   <small>{manufacturer} · {country}</small>
   <h3><button type="button" className="model-title-trigger" aria-haspopup="dialog" onClick={openDetails}>{model}</button></h3>
   <span className="model-code">{code}</span>
   <p className="model-spec" data-kw={kw}>{kw.toLocaleString('uk-UA')} кВт</p>
   <p className="model-features">Трифазний · Дизельний</p>
   <strong className="model-warranty">+ 1 рік ТО безкоштовно</strong>
  </div>
  <a className="lead-button model-calculation" href="#zayavka" onClick={selectModel}>{calculationLabel}</a>
  <dialog ref={dialog} className="model-dialog model-details-dialog" aria-labelledby={titleId}>
   <div className="model-dialog-head">
    <p id={titleId} className="model-dialog-title">{model}</p>
    <button type="button" aria-label="Закрити картку" onClick={()=>dialog.current?.close()}>×</button>
   </div>
   <div className="model-dialog-photo">{detailPhoto}</div>
   <div className="model-description">
    <dl className="model-origin">
     <div><dt>Виробник</dt><dd>{manufacturer}</dd></div>
     <div><dt>Країна бренду</dt><dd>{country}</dd></div>
    </dl>
    <p>Трифазний дизельний генератор із номінальною потужністю {kw.toLocaleString('uk-UA')} кВт.{detail&&' '+detail+'.'}</p>
    {examples&&<p>Приклади об’єктів — {examples}.</p>}
   </div>
   <div className="model-lead-link"><a className="lead-button" href="#zayavka" onClick={selectModel}>{calculationLabel}</a></div>
  </dialog>
 </article>;
}
