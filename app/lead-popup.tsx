'use client';

import {useEffect,useRef} from 'react';
import {leadFormTitle,type LeadFieldSet,type LeadPower} from '../content/lead-form';
import {LeadForm} from './lead-form';

export function LeadPopup({fields,submitLabel,defaultPower,id='zayavka'}:{
  fields:LeadFieldSet;
  submitLabel?:string;
  defaultPower?:LeadPower;
  id?:string;
}){
  const dialog=useRef<HTMLDialogElement>(null);

  useEffect(()=>{
    const modal=dialog.current;
    if(!modal) return;
    const target='#'+id;
    function open(event:MouseEvent){
      if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return;
      const link=event.target instanceof Element?event.target.closest('a[href]'):null;
      if(link?.getAttribute('href')!==target||!modal) return;
      event.preventDefault();
      if(!modal.open) modal.showModal();
    }
    document.addEventListener('click',open);
    if(location.hash===target&&!modal.open) modal.showModal();
    return ()=>document.removeEventListener('click',open);
  },[id]);

  return <dialog id={id} ref={dialog} className="lead-popup" aria-label={leadFormTitle}
    onClick={event=>{if(event.target===event.currentTarget) event.currentTarget.close()}}>
    <div className="lead-popup-panel">
      <button type="button" className="lead-popup-close" aria-label="Закрити форму" onClick={()=>dialog.current?.close()}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
      </button>
      <LeadForm id="lead-popup-form" fields={fields} defaultPower={defaultPower} submitLabel={submitLabel}/>
    </div>
  </dialog>;
}
