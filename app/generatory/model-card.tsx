'use client';
import {useId,useRef,useState} from 'react';
import {PowerDialog} from './power-dialog';

export function ModelCard({model,power,examples,manufacturer,country,kw,gas,detail,photo,children}:{model:string;power:string;examples?:string;manufacturer:string;country:string;kw:number;gas:boolean;detail:string;photo:React.ReactNode;children:React.ReactNode}){
 const dialog=useRef<HTMLDialogElement>(null);
 const [quiz,setQuiz]=useState(false);
 const titleId=useId();
 return <article className="pick-model">
  <button type="button" className="model-trigger" aria-haspopup="dialog" aria-label={'Детальніше про '+model} onClick={()=>dialog.current?.showModal()}>{children}</button>
  <dialog ref={dialog} className="model-dialog model-details-dialog" aria-labelledby={titleId} onClose={()=>setQuiz(false)}>
   <div className="model-dialog-head">
    <h2 id={titleId}>{model}</h2>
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
   <div className="model-quiz-launch"><button type="button" aria-haspopup="dialog" onClick={()=>setQuiz(true)}>Дізнатися, чи підійде ця модель<span aria-hidden="true">→</span></button></div>
   {quiz&&<PowerDialog power={power} model={model} close={()=>setQuiz(false)}/>}
  </dialog>
 </article>;
}
