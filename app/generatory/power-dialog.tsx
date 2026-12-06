'use client';
import {useEffect,useRef} from 'react';
import {RangeQuiz} from './range-quiz';

export function PowerDialog({power,model,initialObject,close}:{power:string;model?:string;initialObject?:string;close:()=>void}){
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{
  const el=dialog.current;
  const trigger=document.activeElement as HTMLElement|null;
  el?.showModal();
  return ()=>{el?.close();trigger?.focus({preventScroll:true});};
 },[]);
 return <dialog ref={dialog} className="power-dialog quiz-modal" aria-label={'Розрахувати під ключ · '+power} onCancel={event=>{event.preventDefault();close()}}>
  <div className="quiz-top"><span>Підбір генератора · {power}</span><button type="button" onClick={close} aria-label="Закрити">×</button></div>
  <RangeQuiz power={power} model={model} initialObject={initialObject}/>
 </dialog>;
}
