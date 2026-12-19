'use client';

import {useEffect,useRef,useState} from 'react';
import {LeadForm} from '../lead-form';
import {helpObjects,helpLoads,helpPowers} from '../../content/selection-help';

const icons=[
  'M3 21V10l6 3V8l7 4V3h4v18z',
  'M4 13l2-6h12l2 6v6H4zM4 13h16M7 16h2m6 0h2',
  'M4 20C3 9 10 4 21 3c0 11-5 17-14 15M3 22 15 10',
  'M3 10l2-6h14l2 6M4 10v10h16V10M8 20v-6h5v6',
  'M5 3v6m3-6v6m3-6v6c0 4-6 4-6 0m3 3v9m11 0V3c-4 3-5 10 0 10',
  'M3 20V4m0 12h18v4M3 10h5v4H3m6-4h9c2 0 3 2 3 5H9z',
  'M3 21V8h7v13m0-18h10v18H2m12-14h2m-2 4h2m-2 4h2',
  'M4 5h16v12H9l-5 4zM8 11h1m3 0h1m3 0h1',
];
const titles=['Дайте відповідь на 4 питання — ми передамо ваші дані інженеру, і він з вами зв’яжеться','Що має працювати під час відключення?','Яка орієнтовна потужність вам потрібна?'];

export function SelectionHelp(){
  const dialog=useRef<HTMLDialogElement>(null);
  const title=useRef<HTMLHeadingElement>(null);
  const [step,setStep]=useState(0);
  const [object,setObject]=useState('');
  const [load,setLoad]=useState('');
  const [power,setPower]=useState('');
  function open(){
    setObject('');setLoad('');setPower('');setStep(0);
    dialog.current?.showModal();
    requestAnimationFrame(()=>title.current?.focus());
  }
  useEffect(()=>{
    if(!dialog.current?.open)return;
    if(step===3)dialog.current.querySelector<HTMLInputElement>('[name=name]')?.focus();
    else title.current?.focus();
  },[step]);
  function finishPower(value:string){setPower(value);setStep(3)}
  return <>
    <div className="selection-float" role="region" aria-label="Допомога з підбором генератора"><p><strong>Виникають складнощі з вибором генератора?</strong> <span>Проконсультуємо, визначимо потреби та допоможемо з підбором.</span></p><button type="button" className="lead-button" aria-haspopup="dialog" onClick={open}>Допоможіть з підбором генератора</button></div>
    <dialog ref={dialog} className="selection-help" aria-label="Допомога з підбором генератора" onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}>
      <div className="selection-inner">
        <header><span>Підбір генератора · {step+1} / 4</span><button aria-label="Закрити підбір" onClick={()=>dialog.current?.close()}>×</button></header>
        {step<3&&<h2 ref={title} tabIndex={-1} className={step===0?'selection-intro':undefined}>{titles[step]}</h2>}
        {step===0&&<p className="selection-question">Для якого об’єкта потрібен генератор?</p>}
        {step===0&&<div className="selection-sites">{helpObjects.map((name,i)=><button key={name} onClick={()=>{setObject(name);setStep(1)}}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[i]}/></svg>{name.replace('Агропідприємство','Агро\u00ADпідприємство')}</button>)}</div>}
        {step===1&&<div className="selection-options">{helpLoads.map(answer=><button key={answer} onClick={()=>{setLoad(answer);setStep(2)}}>{answer}</button>)}</div>}
        {step===2&&<div className="selection-options selection-powers">{helpPowers.map(answer=><button key={answer} onClick={()=>finishPower(answer)}>{answer}</button>)}</div>}
        {step===3&&<LeadForm id="selection-contacts" fields="contact" withComment={false} submitLabel="Надіслати заявку" catalogLead={{source:'selection_help',needsSelection:true}} selectionAnswers={{object,load,power}}/>}
        {step>0&&<button className="selection-back" onClick={()=>setStep(step-1)}>← Назад</button>}
      </div>
    </dialog>
  </>;
}
