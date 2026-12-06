'use client';
import {useEffect,useId,useRef,useState} from 'react';
import {rangeQuestions} from '../../content/range-questions';
import {validPhone,callbackPhoneHeading,callbackPhonePrompt} from '../../content/site';
import {track,trackThenGo} from './quiz';
import {PhoneField} from './phone-field';
import {PrivacyNotice} from './privacy-notice';

export function RangeQuiz({power,model,initialObject}:{power:string;model?:string;initialObject?:string}){
 const [step,move]=useState(initialObject?1:0);
 const [answers,setAnswers]=useState<Record<string,string>>(initialObject?{object:initialObject}:{});
 const [phone,setPhone]=useState('+380');
 const [error,setError]=useState('');
 const [pending,setPending]=useState(false);
 const heading=useRef<HTMLHeadingElement>(null);
 const phoneNoteId=useId();
 const busy=useRef(false);
 const question=rangeQuestions[step];
 const analytics={source:'power-page',power,model};

 useEffect(()=>{
  track('quiz_open',{source:'power-page',power,model});
  if(initialObject) track('quiz_step',{source:'power-page',power,model,step:1,answer:initialObject});
 },[power,model,initialObject]);
 useEffect(()=>{heading.current?.focus({preventScroll:true});},[step]);

 function answer(option:string){
  if(!question) return;
  setAnswers({...answers,[question.key]:option});
  track('quiz_step',{...analytics,step:step+1,answer:option});
  move(step+1);
 }

 async function send(event:React.FormEvent){
  event.preventDefault();
  if(busy.current) return;
  if(!validPhone(phone)){
   setError('Введіть 9 цифр після +380.');
   return;
  }
  busy.current=true;
  setPending(true);
  setError('');
  try{
   let attribution={};
   try{attribution=JSON.parse(localStorage.getItem('hg-first-visit')||'{}')}catch{}
   const res=await fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({flow:'power-page',power,model,...answers,phone,attribution})});
   if(!res.ok||!(await res.json()).ok) throw Error();
   trackThenGo('generate_lead',analytics,'/dyakuyemo');
  }catch{
   setError('Не вдалося надіслати заявку. Спробуйте ще раз.');
   busy.current=false;
   setPending(false);
  }
 }

 return <div className="range-modal-body">
  <small>Крок {step+1} з {rangeQuestions.length+1}</small>
  <progress value={step+1} max={rangeQuestions.length+1} aria-label="Перебіг підбору"/>
  <h2 ref={heading} tabIndex={-1} className={question?undefined:'quiz-phone-heading'} aria-describedby={question?undefined:phoneNoteId}>
   {question?.label??callbackPhoneHeading}
  </h2>
  {!question&&<p id={phoneNoteId} className="quiz-phone-note">{callbackPhonePrompt}</p>}
  {question?<div className="range-options">{question.options.map(option=><button type="button" key={option} aria-pressed={answers[question.key]===option} onClick={()=>answer(option)}>{option}</button>)}</div>:
  <form onSubmit={send}>
   <PhoneField hideLabel value={phone} onChange={value=>{setPhone(value);setError('');}}/>
   {error&&<p role="alert">{error}</p>}
   <button className="primary" disabled={pending}>{pending?'Надсилаємо…':'Отримати підбір'}</button>
   <PrivacyNotice/>
  </form>}
  {step>0&&<button type="button" className="quiz-prev" disabled={pending} onClick={()=>{setError('');move(step-1);}}>‹ Назад</button>}
 </div>;
}
