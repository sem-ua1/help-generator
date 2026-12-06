'use client';
import {useEffect,useId,useRef,useState} from 'react';
import type {FormEvent} from 'react';
import {channels,questions,validPhone,callbackPhoneHeading,callbackPhonePrompt} from '../../content/site';
import {PhoneField} from './phone-field';
import {PrivacyNotice} from './privacy-notice';
export function track(event:string, fields:Record<string,unknown>={}) {
  const w=window as Window & {dataLayer?:unknown[]};
  (w.dataLayer ||= []).push({event,...fields});
}
export function trackThenGo(event:string, fields:Record<string,unknown>, url:string) {
  let done=false;
  const go=()=>{
    if(done) return;
    done=true;
    location.assign(url);
  };
  track(event,{...fields,eventCallback:go,eventTimeout:1500});
  setTimeout(go,1600);
}

export default function Quiz({preset,close,intent}:{preset:string;intent?:string;close:()=>void}) {
  const dialog=useRef<HTMLDialogElement>(null), heading=useRef<HTMLHeadingElement>(null);
  const [step,setStep]=useState(0), [answers,setAnswers]=useState<Record<string,string>>({power:preset});
  const [contacts,setContacts]=useState({name:'',phone:'+380',region:'',channel:channels[0],website:''});
  const [error,setError]=useState(''), [pending,setPending]=useState(false);
  const lock=useRef(false);
  const phoneNoteId=useId();
  const isPhoneStep=step===questions.length;
  useEffect(()=>{const el=dialog.current!; const previous=document.activeElement as HTMLElement|null;
    el.showModal();track('quiz_open',{power:preset,source:location.pathname==='/'?'home':location.pathname==='/generatory'?'catalog':location.pathname.includes('/dyzelnyi-')?'product':location.pathname.startsWith('/generatory/')?'power-page':location.pathname.slice(1)});const before=document.body.style.overflow;document.body.style.overflow='hidden';
    return ()=>{el.close();document.body.style.overflow=before;previous?.focus()};
  },[preset]);
  useEffect(()=>{heading.current?.focus()},[step]);
  function answer(value:string) {
    const q=questions[step];setAnswers({...answers,[q.key]:value});track('quiz_step',{step:step+1,answer:value});
    setStep(step===0 && preset ? 2 : step+1);
  }
  async function submit(e:FormEvent) {
    e.preventDefault(); if(lock.current)return;
    if(!validPhone(contacts.phone)){setError('Введіть 9 цифр після +380.');dialog.current?.querySelector<HTMLInputElement>('[type=tel]')?.focus();return;}
    lock.current=true;setPending(true);setError('');
    try {
      let attribution={};try{attribution=JSON.parse(localStorage.getItem('hg-first-visit')||'{}')}catch{}
      const res=await fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...answers,...contacts,attribution,intent})});
      if(!res.ok || !(await res.json()).ok) throw Error();
      trackThenGo('generate_lead',{power:answers.power},'/dyakuyemo');
    } catch {lock.current=false;setPending(false);setError('Не вдалося надіслати заявку. Спробуйте ще раз або подзвоніть інженеру.');}
  }
  return <dialog className="quiz-modal" ref={dialog} aria-labelledby="quiz-title" onCancel={e=>{e.preventDefault();if(!pending)close()}}>
    <div className="quiz-top"><span>Крок {step+1} з 5</span><button type="button" disabled={pending} onClick={close} aria-label="Закрити">×</button></div>
    <progress value={step+1} max={5} aria-label="Перебіг підбору"/>
    <h2 tabIndex={-1} id="quiz-title" ref={heading} className={isPhoneStep?'quiz-phone-heading':undefined} aria-describedby={isPhoneStep?phoneNoteId:undefined}>
      {isPhoneStep?callbackPhoneHeading:questions[step].label}
    </h2>
    {isPhoneStep&&<p id={phoneNoteId} className="quiz-phone-note">{callbackPhonePrompt}</p>}
    {!isPhoneStep ? <div className="answers">{questions[step].options.map(o=><button key={o} type="button" aria-pressed={answers[questions[step].key]===o} onClick={()=>answer(o)}>{o}</button>)}</div> :
    <form onSubmit={submit}>
      <PhoneField hideLabel value={contacts.phone} onChange={phone=>{setContacts({...contacts,phone});setError('');}}/>
      <input className="trap" type="text" autoComplete="off" aria-hidden="true" tabIndex={-1} value={contacts.website} onChange={e=>setContacts({...contacts,website:e.target.value})}/>
      {error&&<p role="alert">{error}</p>}<button className="primary" disabled={pending}>{pending?'Надсилаємо…':'Отримати розрахунок'}</button>
      <PrivacyNotice/>
    </form>}
    {step>0&&<button className="back" disabled={pending} onClick={()=>{setError('');setStep(step===2&&preset?0:step-1)}}>Назад</button>}
  </dialog>
}


