'use client';
import {useState} from 'react';
import Quiz from '../generatory/quiz';
export default function InstallationEnquiry(){
  const [open,setOpen]=useState(false);
  return <><button className="primary" onClick={()=>setOpen(true)}>Розрахувати під ключ</button>{open&&<Quiz preset="" close={()=>setOpen(false)}/>}</>
}
