import {useId} from 'react';

export function PhoneField({value,onChange,label='Номер телефону',autoFocus=false,hideLabel=false}:{value:string;onChange:(value:string)=>void;label?:string;autoFocus?:boolean;hideLabel?:boolean}){
 const id=useId();
 return <label className="phone-field" htmlFor={id}>{!hideLabel&&label}
  <input id={id} aria-label={hideLabel?label:undefined} type="tel" inputMode="tel" autoComplete="tel" required autoFocus={autoFocus} value={value}
   onChange={event=>{
    let digits=event.target.value.replace(/\D/g,'');
    if(digits.startsWith('380')) digits=digits.slice(3);
    else if(digits.startsWith('0')) digits=digits.slice(1);
    onChange('+380'+digits.slice(0,9));
   }}/>
 </label>;
}
