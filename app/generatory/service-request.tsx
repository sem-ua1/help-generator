'use client';
import {useEffect,useRef,useState} from 'react';
import {validPhone} from '../../content/site';
import {PhoneField} from './phone-field';
import {PrivacyNotice} from './privacy-notice';
import {track,trackThenGo} from './quiz';

const fields=[
 {label:'Що потрібно перевірити або обслужити?',placeholder:'Наприклад, генератор не запускається або потрібне планове ТО'},
 {label:'Де знаходиться генератор?',placeholder:'Населений пункт, вулиця та номер будинку'},
 {label:'Ваш номер телефону',placeholder:'0XX XXX XX XX'},
];
export function ServiceRequest({close,mounting=false}:{close:()=>void;mounting?:boolean}){
 const dialog=useRef<HTMLDialogElement>(null);
 const [step,setStep]=useState(mounting?2:0);
 const flow=mounting?'mounting':'service';
 const [values,setValues]=useState(['','','+380']);
 const [error,setError]=useState('');
 const [pending,setPending]=useState(false);
 const locked=useRef(false);
 useEffect(()=>{
  const el=dialog.current;
  el?.showModal();
  track('quiz_open',{source:flow});
  return ()=>el?.close();
 },[flow]);
 async function next(e:React.FormEvent){
  e.preventDefault();
  if(locked.current) return;
  if(!values[step].trim()){
   setError('Заповніть це поле.');
   return;
  }
  setError('');
  if(step<2){
   track('quiz_step',{source:flow,step:step+1});
   setStep(step+1);
   return;
  }
  const phone=values[2];
  if(!validPhone(phone)){
   setError('Введіть 9 цифр після +380.');
   return;
  }
  locked.current=true;
  setPending(true);
  try{
   let attribution={};
   try{attribution=JSON.parse(localStorage.getItem('hg-first-visit')||'{}')}catch{}
   const response=await fetch('/api/lead',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(mounting?{flow,phone,attribution}:{flow,issue:values[0].trim(),address:values[1].trim(),phone,attribution})});
   if(!response.ok||!(await response.json()).ok) throw Error();
   trackThenGo('generate_lead',{source:flow},'/dyakuyemo');
  }catch{
   setError('Не вдалося надіслати заявку. Спробуйте ще раз.');
   locked.current=false;
   setPending(false);
  }
 }
 const field=fields[step];
 const change=(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>{
  setValues(values.map((value,i)=>i===step?e.target.value:value));
  setError('');
 };
 return <dialog className="service-request" ref={dialog} aria-labelledby="service-request-title" onCancel={e=>{e.preventDefault();if(!pending)close()}}>
  <div className="quiz-top"><span>{mounting?'Монтаж':'Крок '+(step+1)+' з 3'}</span><button type="button" aria-label="Закрити" onClick={close} disabled={pending}>×</button></div>
  <h2 id="service-request-title">{mounting?'Заявка на монтаж':'Заявка на сервіс'}</h2>
  <form onSubmit={next} key={step}>
   {step===2?<PhoneField value={values[2]} onChange={value=>{setValues([values[0],values[1],value]);setError('');}} label={field.label} autoFocus/>:<label>{field.label}
    {step===0?<textarea required autoFocus value={values[step]} placeholder={field.placeholder} onChange={change} maxLength={700} rows={4}/>:
    <input required autoFocus autoComplete='street-address' value={values[step]} placeholder={field.placeholder} onChange={change} maxLength={280}/>}
   </label>}
   {error&&<p role="alert">{error}</p>}
   <button className="primary" disabled={pending}>{pending?'Надсилаємо…':step===2?'Надіслати заявку':'Далі'}</button>
   {step===2&&<PrivacyNotice/>}
   {!mounting&&step>0&&<button type="button" className="back" disabled={pending} onClick={()=>{setError('');setStep(step-1)}}>Назад</button>}
  </form>
 </dialog>;
}
