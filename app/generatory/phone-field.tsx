import {useId} from 'react';

export function PhoneField({value,onChange}:{value:string;onChange:(value:string)=>void}){
  const id=useId();
  return <label htmlFor={id}>Телефон <span aria-hidden="true">*</span>
    <input id={id} name="phone" type="tel" inputMode="tel" autoComplete="tel" required value={value}
      onChange={event=>{
        const input=event.currentTarget.value;
        if('+380'.startsWith(input)){
          onChange('+380');
          return;
        }
        let digits=input.replace(/\D/g,'');
        if(digits.startsWith('380')) digits=digits.slice(3);
        else if(digits.startsWith('0')) digits=digits.slice(1);
        onChange('+380'+digits.slice(0,9));
      }}/>
  </label>;
}
