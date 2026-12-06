'use client';
import {useEffect,useState} from 'react';
import dynamic from 'next/dynamic';
import './generatory/range.css';
const Quiz=dynamic(()=>import('./generatory/quiz'),{ssr:false});

export default function HomeQuiz(){
 const [open,setOpen]=useState(false);
 useEffect(()=>{
  function click(event:MouseEvent){
   const link=(event.target as Element).closest<HTMLAnchorElement>('a[href*="/generatory?"]');
   if(!link||!new URL(link.href).searchParams.has('quiz'))return;
   if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
   event.preventDefault();
   setOpen(true);
  }
  document.addEventListener('click',click);
  return ()=>document.removeEventListener('click',click);
 },[]);
 return open?<Quiz preset="" close={()=>setOpen(false)}/>:null;
}
