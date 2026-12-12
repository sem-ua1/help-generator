'use client';

import {useId,useRef,useState} from 'react';
import type {FormEvent} from 'react';
import {leadFieldSets,leadObjects,leadPowers,leadPromise,type LeadFieldSet,type LeadPower} from '../content/lead-form';
import {validPhone} from '../content/site';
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

export function LeadForm({id='zayavka',defaultPower,fields='standard',title='Отримати розрахунок',compact=false,submitLabel='Отримати розрахунок'}:{
  id?:string;
  defaultPower?:LeadPower;
  fields?:LeadFieldSet;
  title?:string;
  compact?:boolean;
  submitLabel?:string;
}){
  const titleId=useId();
  const locked=useRef(false);
  const pageInput=useRef<HTMLInputElement>(null);
  const [phone,setPhone]=useState('+380');
  const [pending,setPending]=useState(false);
  const [error,setError]=useState('');
  const visibleFields:readonly string[]=leadFieldSets[fields];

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
      const source=location.pathname==='/servis'?'service':location.pathname==='/montazh'?'mounting':
        /^\/generatory\/(?:10-30|30-50|50-150|150-plus)-kvt$/.test(location.pathname)?'power-page':undefined;
      trackThenGo('generate_lead',{power:values.power??defaultPower??'Не знаю',...(source&&{source})},'/dyakuyemo');
    }catch{
      locked.current=false;
      setPending(false);
      setError('Не вдалося надіслати заявку. Спробуйте ще раз або подзвоніть інженеру.');
    }
  }

  return <section id={id} className={'lead-form-section'+(compact?' lead-form-compact':'')} aria-labelledby={titleId}>
    <h2 id={titleId}>{title}</h2>
    <form className="lead-form" onSubmit={submit} aria-busy={pending}>
      <div className="lead-form-fields">
        <label>Ім’я<input name="name" type="text" autoComplete="given-name" maxLength={100} required/></label>
        <PhoneField value={phone} onChange={setPhone}/>
        {visibleFields.includes('power')&&<label>Потужність
          <select name="power" required defaultValue={defaultPower??''}><option value="" disabled>Оберіть потужність</option>
            {leadPowers.map(power=><option key={power}>{power}</option>)}
          </select>
        </label>}
        {visibleFields.includes('object')&&<label>Тип об’єкта
          <select name="object" required defaultValue=""><option value="" disabled>Оберіть об’єкт</option>
            {leadObjects.map(object=><option key={object}>{object}</option>)}
          </select>
        </label>}
      </div>
      {visibleFields.includes('comment')&&<label>Коментар <small>(необов’язково)</small><textarea name="comment" rows={3} maxLength={700}/></label>}
      <input type="hidden" name="page" ref={pageInput} />
      <input className="trap" name="website" type="text" autoComplete="off" aria-hidden="true" tabIndex={-1}/>
      {error&&<p role="alert">{error}</p>}
      <button type="submit" className="lead-button" disabled={pending}>{pending?'Надсилаємо…':submitLabel}</button>
      <p className="lead-form-promise">{leadPromise}</p>
      {compact&&<div className="lead-form-desktop-note">
        <p>Зв’яжемось з вами та за 1 день дамо 2–3 варіанти з цінами</p>
        <strong>+ 1 рік ТО безкоштовно</strong>
      </div>}
      <PrivacyNotice/>
    </form>
  </section>;
}
