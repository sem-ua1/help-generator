'use client';
import {useId,useRef} from 'react';

export function ModelCard({model,examples,manufacturer,country,kw,gas,detail,photo,children,compact=false}:{model:string;examples?:string;manufacturer:string;country:string;kw:number;gas:boolean;detail:string;photo:React.ReactNode;children:React.ReactNode;compact?:boolean}){
 const dialog=useRef<HTMLDialogElement>(null);
 const titleId=useId();
 const Heading=compact?'h3':'h2';
 return <article className="pick-model">
  <button type="button" className="model-trigger" aria-haspopup="dialog" aria-label={'Детальніше про '+model} onClick={()=>dialog.current?.showModal()}>{children}</button>
  <dialog ref={dialog} className="model-dialog model-details-dialog" aria-labelledby={titleId}>
   <div className="model-dialog-head">
    <Heading id={titleId}>{model}</Heading>
    <button type="button" aria-label="Закрити картку" onClick={()=>dialog.current?.close()}>×</button>
   </div>
   <div className="model-dialog-photo">{photo}</div>
   <div className="model-description">
    <dl className="model-origin">
     <div><dt>Виробник</dt><dd>{manufacturer}</dd></div>
     <div><dt>Країна бренду</dt><dd>{country}</dd></div>
    </dl>
    <p>{gas?'Трифазний газовий':'Трифазний дизельний'} генератор із номінальною потужністю {kw.toLocaleString('uk-UA')} кВт. {detail}.</p>
    {examples&&<p>Приклади об’єктів — {examples}.</p>}
   </div>
   <div className="model-lead-link"><a className="lead-button" href="#zayavka" onClick={()=>dialog.current?.close()}>Дізнатися, чи підійде ця модель <span aria-hidden="true">→</span></a></div>
  </dialog>
 </article>;
}
