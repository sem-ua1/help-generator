'use client';

import {createContext,useContext,useEffect,useRef,useState,type FormEvent,type ReactNode} from 'react';
import Image from 'next/image';
import {phone,validPhone} from '../../content/site';
import {acceptsQuizPower,formatPrice,quizChannels,quizLimits,quizLoads,quizNeeds,quizObjects,type QuizModel,type QuizSource} from '../../content/power-quiz';
import {PhoneField} from './phone-field';
import {PrivacyNotice} from './privacy-notice';

type Session={source:QuizSource;model?:QuizModel};
type Settings={band:string;models:readonly QuizModel[]};
const QuizContext=createContext<(session:Session)=>void>(()=>{});

function track(event:string,fields:Record<string,unknown>){
  const w=window as Window & {dataLayer?:Record<string,unknown>[]};
  (w.dataLayer??=[]).push({event,...fields});
}

function afterLead(fields:Record<string,unknown>,showResult:()=>void){
  let done=false;
  const finish=()=>{
    if(done)return;
    done=true;
    showResult();
  };
  setTimeout(finish,1600);
  track('generate_lead',{...fields,eventCallback:finish,eventTimeout:1500});
}

export function useOpenQuiz(){return useContext(QuizContext)}

export function QuizTrigger({source,model,children,className='lead-button'}:{source:QuizSource;model?:QuizModel;children:ReactNode;className?:string}){
  const open=useOpenQuiz();
  return <button type="button" className={className} aria-haspopup="dialog" onClick={()=>open({source,model})}>{children}</button>;
}

export function QuizProvider({children,band,models}:{children:ReactNode}&Settings){
  const [session,setSession]=useState<Session>();
  const modal=useRef<HTMLDialogElement>(null);
  const opener=useRef<HTMLElement|null>(null);
  const open=(next:Session)=>{
    if(modal.current?.open)return;
    opener.current=document.activeElement instanceof HTMLElement?document.activeElement:null;
    setSession(next);
  };
  useEffect(()=>{
    if(session&&!modal.current?.open)modal.current?.showModal();
  },[session]);
  useEffect(()=>{
    const openFromHeader=(event:MouseEvent)=>{
      if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      const link=event.target instanceof Element?event.target.closest('a[href="#zayavka"]'):null;
      if(!link||!link.closest('.reference'))return;
      event.preventDefault();
      open({source:'hero'});
    };
    document.addEventListener('click',openFromHeader);
    if(location.hash==='#zayavka')open({source:'hero'});
    return ()=>document.removeEventListener('click',openFromHeader);
  },[]);
  return <QuizContext.Provider value={open}>
    {children}
    <dialog id="zayavka" className="power-quiz-modal" ref={modal} aria-label="Підбір генератора"
      onClose={()=>{setSession(undefined);if(opener.current?.isConnected)opener.current.focus({preventScroll:true})}}
      onClick={event=>{if(event.target===event.currentTarget)modal.current?.close()}}>
      {session&&<div className="power-quiz-modal-body">
        <button type="button" className="power-quiz-close" aria-label="Закрити квіз" onClick={()=>modal.current?.close()}>×</button>
        <PowerQuiz band={band} models={models} {...session}/>
      </div>}
    </dialog>
  </QuizContext.Provider>;
}

export function QuizSticky(){
  const [visible,setVisible]=useState(false);
  useEffect(()=>{
    const hero=document.getElementById('power-hero');
    if(!hero)return;
    const observer=new IntersectionObserver(([entry])=>setVisible(!entry.isIntersecting&&entry.boundingClientRect.bottom<=0));
    observer.observe(hero);
    return ()=>observer.disconnect();
  },[]);
  return <div className="power-sticky" hidden={!visible} aria-label="Швидкий зв’язок">
    <QuizTrigger source="sticky">Підібрати за 2 хв</QuizTrigger>
    <a href={'tel:'+phone} aria-label="Подзвонити інженеру">
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2c-3-1-6-4-7-7l2-2Z"/></svg>
    </a>
    <a href={'viber://chat?number='+encodeURIComponent(phone)} aria-label="Viber"><Image src="/images/viber.svg" alt="" width={21} height={21} unoptimized/></a>
  </div>;
}

const questions=[
  'Що за об’єкт?',
  'Що має працювати від генератора?',
  'Яка потужність вам потрібна?',
  'Що потрібно?',
  'Куди надіслати варіанти?',
];

export function PowerQuiz({band,models,source,model}:Settings&Session){
  const [step,setStep]=useState(1);
  const [object,setObject]=useState('');
  const [loads,setLoads]=useState<string[]>([]);
  const [power,setPower]=useState<number|null>(null);
  const [min,max,increment]=quizLimits(band);
  const [slider,setSlider]=useState<number>(min);
  const [need,setNeed]=useState('');
  const [contact,setContact]=useState('');
  const [phoneNumber,setPhoneNumber]=useState('+380');
  const [result,setResult]=useState(false);
  const [pending,setPending]=useState(false);
  const [error,setError]=useState('');
  const active=useRef(false);
  const sending=useRef(false);
  const title=useRef<HTMLHeadingElement>(null);
  const clickName=model?.name;

  useEffect(()=>{
    if(active.current||result)title.current?.focus({preventScroll:true});
  },[step,result]);

  function go(next:number){
    setError('');
    if(!active.current){
      active.current=true;
      track('quiz_start',{quiz_source:source});
      track('quiz_step',{quiz_source:source,step:1});
    }
    track('quiz_step',{quiz_source:source,step:next});
    setStep(next);
  }

  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(sending.current)return;
    const data=new FormData(event.currentTarget);
    const name=String(data.get('name')??'').trim();
    if(!name||!validPhone(phoneNumber)||!contact){
      setError('Вкажіть ім’я, номер телефону та зручний канал зв’язку.');
      return;
    }
    sending.current=true;
    setPending(true);
    setError('');
    let attribution={};
    try{attribution=JSON.parse(localStorage.getItem('hg-first-visit')||'{}')}catch{}
    try{
      const response=await fetch('/api/lead',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({flow:'catalog-quiz',name,phone:phoneNumber,object,loads,power:model?null:power,need,channel:contact,
          model:clickName,quiz_source:source,website:data.get('website'),page:location.origin+location.pathname,attribution}),
      });
      if(!response.ok||!(await response.json()).ok)throw new Error();
      afterLead({lead_source:'quiz',quiz_source:source,need,power:model?.kw??power??'не знає',object_type:object,...(clickName&&{model:clickName})},()=>setResult(true));
    }catch{
      setError('Не вдалося надіслати заявку. Спробуйте ще раз.');
      sending.current=false;
      setPending(false);
    }
  }

  if(result){
    const target=model?.kw??power;
    const candidates=model&&!models.some(item=>item.name===model.name)?[model,...models]:models;
    const suggestions=target===null?models.slice(0,3):[...candidates]
      .sort((a,b)=>Number(b.name===clickName)-Number(a.name===clickName)||Math.abs(a.kw-target)-Math.abs(b.kw-target))
      .slice(0,3);
    const powers=suggestions.map(item=>item.kw);
    const format=(value:number)=>value.toLocaleString('uk-UA',{maximumFractionDigits:1});
    const low=Math.min(...powers),high=Math.max(...powers);
    return <div className="power-quiz power-quiz-result" aria-live="polite">
      <h3 ref={title} tabIndex={-1}>Попередньо вам підходять генератори ~{format(low)}{low!==high&&'–'+format(high)} кВт</h3>
      <ul className="quiz-recommendations">{suggestions.map(item=><li key={item.name}>
        <div><Image src={item.photo} alt="" fill sizes="(max-width: 600px) 25vw, 180px"/></div>
        <strong>{item.name}</strong><span>{format(item.kw)} кВт · {formatPrice(item.price)}</span>
      </li>)}</ul>
      <p>Інженер уточнить деталі й надішле ціни під ключ протягом робочого дня.</p>
    </div>;
  }

  const total=model?4:5;
  const position=model&&step>3?step-1:step;
  return <div className="power-quiz">
    <div className="quiz-progress"><span>Крок {position} із {total}</span><progress aria-label="Прогрес квізу" max={total} value={position}/></div>
    <h3 ref={title} tabIndex={-1}>{questions[step-1]}</h3>
    {clickName&&<p className="quiz-selected-model">Модель: <strong>{clickName}</strong></p>}
    {step===1&&<div className="quiz-options quiz-objects">{quizObjects.map(({label,icon})=>
      <button key={label} type="button" aria-pressed={object===label} onClick={()=>{setObject(label);go(2)}}>
        <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" fill="none" aria-hidden="true"><path d={icon}/></svg>{label}
      </button>)}</div>}
    {step===2&&<>
      <div className="quiz-options">{quizLoads.map(label=><label key={label}><input type="checkbox" checked={loads.includes(label)}
        onChange={event=>{
          const checked=event.currentTarget.checked;
          setLoads(previous=>!checked?previous.filter(item=>item!==label):
            label===quizLoads[0]?[label]:[...previous.filter(item=>item!==quizLoads[0]),label]);
        }}/>{label}</label>)}</div>
      <button className="lead-button" type="button" disabled={!loads.length} onClick={()=>go(model?4:3)}>Далі</button>
    </>}
    {step===3&&<div className="quiz-power-picker">
      <label>Орієнтовна потужність <output>{slider} кВт</output>
        <input type="range" min={min} max={max} step={increment} value={slider} onChange={event=>setSlider(event.currentTarget.valueAsNumber)}/>
      </label>
      <div className="quiz-options">
        <button type="button" disabled={!acceptsQuizPower(band,slider)} onClick={()=>{setPower(slider);go(4)}}>Знаю: ~{slider} кВт</button>
        <button type="button" onClick={()=>{setPower(null);go(4)}}>Не знаю — підберіть</button>
      </div>
    </div>}
    {step===4&&<div className="quiz-options">{quizNeeds.map(option=>
      <button key={option.id} type="button" aria-pressed={need===option.id} onClick={()=>{setNeed(option.id);go(5)}}>{option.label}</button>)}</div>}
    {step===5&&<form className="quiz-contact" onSubmit={submit} aria-busy={pending}>
      <div className="quiz-contact-fields">
        <label>Ім’я<input name="name" autoComplete="given-name" maxLength={100} required/></label>
        <PhoneField value={phoneNumber} onChange={setPhoneNumber}/>
      </div>
      <fieldset><legend>Канал зв’язку</legend><div className="quiz-options">{quizChannels.map(channel=>
        <label key={channel}><input type="radio" name="channel" value={channel} checked={contact===channel} onChange={()=>setContact(channel)} required/>{channel}</label>)}</div></fieldset>
      <input className="trap" name="website" type="text" autoComplete="off" tabIndex={-1} aria-hidden="true"/>
      <button type="submit" className="lead-button" disabled={pending}>{pending?'Надсилаємо…':'Отримати варіанти'}</button>
      <PrivacyNotice/>
    </form>}
    {error&&<p role="alert" className="quiz-error">{error}</p>}
    {step>1&&<button className="quiz-back" type="button" disabled={pending} onClick={()=>go(model&&step===4?2:step-1)}>← Назад</button>}
  </div>;
}
