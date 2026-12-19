'use client';

import {useEffect,useRef,useState} from 'react';
import {leadFormTitle,type CatalogLead,type LeadFieldSet,type LeadPower} from '../content/lead-form';
import {LeadForm} from './lead-form';

export function LeadPopup({fields,submitLabel,defaultPower,id='zayavka',catalog=false,withComment=true}:{
  fields:LeadFieldSet;
  submitLabel?:string;
  defaultPower?:LeadPower;
  id?:string;
  catalog?:boolean;
  withComment?:boolean;
}){
  const dialog=useRef<HTMLDialogElement>(null);
  const [catalogLead,setCatalogLead]=useState<CatalogLead>();

  useEffect(()=>{
    const modal=dialog.current;
    if(!modal) return;
    const target='#'+id;
    function open(event:MouseEvent){
      if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey) return;
      const link=event.target instanceof Element?event.target.closest<HTMLAnchorElement>('a[href]'):null;
      if(link?.getAttribute('href')!==target||!modal) return;
      event.preventDefault();
      if(modal.open) return;
      if(catalog)setCatalogLead({
        model:link.dataset.model,
        source:link.dataset.source==='banner'||link.dataset.source==='model_card'?link.dataset.source:undefined,
        needsSelection:link.dataset.selection==='yes',
      });
      modal.showModal();
      if(catalog)modal.querySelector<HTMLInputElement>('input[name="name"]')?.focus({preventScroll:true});
    }
    document.addEventListener('click',open);
    if(!catalog&&location.hash===target&&!modal.open) modal.showModal();
    return ()=>document.removeEventListener('click',open);
  },[catalog,id]);

  return <dialog id={id} ref={dialog} className={'lead-popup'+(catalog?' catalog-lead-popup':'')} aria-label={leadFormTitle}
    onClick={event=>{if(event.target===event.currentTarget) event.currentTarget.close()}}>
    <div className="lead-popup-panel">
      <button type="button" className="lead-popup-close" aria-label="Закрити форму" onClick={()=>dialog.current?.close()}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
      </button>
      <LeadForm id={catalog?id+"-form":"lead-popup-form"} fields={fields} defaultPower={defaultPower} submitLabel={submitLabel} withComment={withComment} catalogLead={catalogLead}/>
    </div>
  </dialog>;
}
