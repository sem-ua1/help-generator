'use client';

import {useId,useRef,useState} from 'react';
import type {FormEvent} from 'react';
import {leadFieldSets,leadFormTitle,leadObjects,type CatalogLead,type LeadFieldSet,type LeadPower} from '../content/lead-form';
import {phone as engineerPhone,phoneLabel,telegramUrl,validPhone} from '../content/site';
import {PhoneField} from './generatory/phone-field';
import {PrivacyNotice} from './generatory/privacy-notice';

function trackThenGo(event:string, fields:Record<string,unknown>, url:string) {
  let done=false;
  const go=()=>{
    if(done) return;
    done=true;
    location.assign(url);
  };
  const w=window as Window & {dataLayer?:unknown[]};
  (w.dataLayer ||= []).push({event,...fields,eventCallback:go,eventTimeout:1500});
  setTimeout(go,1600);
}

export function LeadForm({id='zayavka',defaultPower,fields='project',compact=false,withComment=true,catalogLead,selectionAnswers,submitLabel='Запросити розрахунок'}:{
  id?:string;
  defaultPower?:LeadPower;
  fields?:LeadFieldSet;
  compact?:boolean;
  withComment?:boolean;
  catalogLead?:CatalogLead;
  selectionAnswers?:{object:string;load:string;power:string};
  submitLabel?:string;
}){
  const titleId=useId();
  const locked=useRef(false);
  const pageInput=useRef<HTMLInputElement>(null);
  const [phone,setPhone]=useState('+380');
  const [pending,setPending]=useState(false);
  const [error,setError]=useState('');
  const visibleFields:readonly string[]=leadFieldSets[fields];
  const asksForSelection=fields!=='service';

  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(locked.current) return;
    const form=event.currentTarget;
    if(!validPhone(phone)){
      setError('Введіть 9 цифр після +380.');
      form.querySelector<HTMLInputElement>('[type=tel]')?.focus();
      return;
    }

    const data=new FormData(form);
    const name=String(data.get('name')??'').trim();
    if(!name){
      setError('Вкажіть ім’я.');
      form.querySelector<HTMLInputElement>('[name=name]')?.focus();
      return;
    }
    const page=location.origin+location.pathname;
    if(pageInput.current) pageInput.current.value=page;
    data.set('page',page);
    data.set('name',name);
    if(asksForSelection) data.set('need_selection',data.has('need_selection')||catalogLead?.needsSelection?'yes':'no');
    const values=Object.fromEntries(data);
    locked.current=true;
    setPending(true);
    setError('');
    try{
      let attribution={};
      try{attribution=JSON.parse(localStorage.getItem('hg-first-visit')||'{}')}catch{}
      const response=await fetch('/api/lead',{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({...values,flow:'lead-form',attribution}),
      });
      if(!response.ok||!(await response.json()).ok) throw Error();
      const source=values.source||(location.pathname==='/servis'?'service':location.pathname==='/montazh'?'mounting':
        /^\/generatory\/(?:10-30|30-50|50-150|150-plus)-kvt$/.test(location.pathname)?'power-page':undefined);
      trackThenGo('generate_lead',{
        power:defaultPower??'Не знаю',
        ...(asksForSelection&&{need_selection:values.need_selection}),
        ...(source&&{source}),
        ...((source==='model_card'||source==='selection_help')&&{lead_source:source}),
        ...(values.model&&{model:values.model}),
      },'/dyakuyemo');
    }catch{
      locked.current=false;
      setPending(false);
      setError('Не вдалося надіслати заявку. Спробуйте ще раз або подзвоніть інженеру.');
    }
  }

  return <section id={id} className={'lead-form-section'+(compact?' lead-form-compact':'')} aria-labelledby={titleId}>
    <h2 id={titleId}>{selectionAnswers?'Передаємо ваші дані нашому інженеру':leadFormTitle}</h2>
    {selectionAnswers?<p>Залиште ім’я та номер телефону для зворотного зв’язку.</p>:<>
    <p className="lead-contact-intro">або зв’яжіться з нашим спеціалістом напряму</p>
    <div className="lead-contact-card">
      <p className="lead-contact-identity">
        <strong className="lead-contact-name">Віталій</strong>
        <span className="lead-contact-role">Головний інженер</span>
        <span className="lead-contact-experience"><strong>20+ років</strong> у сфері</span>
      </p>
      <div className="lead-contact-actions">
        <a className="lead-contact-phone" href={'tel:'+engineerPhone}>{phoneLabel}</a>
        <a className="lead-messenger" href={'viber://chat?number='+encodeURIComponent(engineerPhone)} aria-label="Viber">
          <img src="/images/viber.svg" alt="" width="17" height="17"/>
        </a>
        <a className="lead-messenger lead-messenger-telegram" href={telegramUrl} aria-label="Telegram">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M21 4 3 11l6 2 2 6 3-4 5 4z"/></svg>
        </a>
      </div>
    </div>
    </>}
    <form className={'lead-form'+(fields==='project'?' lead-form-project':'')} onSubmit={submit} aria-busy={pending}>
        <label className="lead-name">Ім’я<input name="name" type="text" autoComplete="given-name" maxLength={100} required/></label>
        <PhoneField value={phone} onChange={setPhone}/>
        {visibleFields.includes('object')&&<>
          <label className="lead-object">Тип об’єкта
            <select name="object" required defaultValue=""><option value="" disabled>Оберіть об’єкт</option>
              {leadObjects.map(object=><option key={object}>{object}</option>)}
            </select>
          </label>
          <label className="lead-selection"><input name="need_selection" type="checkbox" value="yes"/>Потрібен підбір генератора</label>
        </>}
      {withComment&&<label className="lead-comment">Коментар <small>(необов’язково)</small><textarea name="comment" rows={3} maxLength={700}/></label>}
      <input type="hidden" name="page" ref={pageInput} />
      {selectionAnswers&&Object.entries(selectionAnswers).map(([key,value])=><input key={key} type="hidden" name={key} value={value}/>)}
      {catalogLead?.model&&<input type="hidden" name="model" value={catalogLead.model}/>}
      {catalogLead?.source&&<input type="hidden" name="source" value={catalogLead.source}/>}
      <input className="trap" name="website" type="text" autoComplete="off" aria-hidden="true" tabIndex={-1}/>
      {error&&<p role="alert">{error}</p>}
      <button type="submit" className="lead-button" disabled={pending}>{pending?'Надсилаємо…':submitLabel}</button>
      <PrivacyNotice/>
    </form>
  </section>;
}
