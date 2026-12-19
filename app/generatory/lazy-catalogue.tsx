'use client';

import {useCallback,useEffect,useRef,useState} from 'react';
import type {CatalogueModel} from '../../content/catalogue-models';
import {GeneratorCard} from './generator-card';

export function LazyCatalogue(){
  const target=useRef<HTMLDivElement>(null);
  const busy=useRef(false);
  const [offset,setOffset]=useState<number|null>(0);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState(false);
  const [models,setModels]=useState<CatalogueModel[]>([]);
  const load=useCallback(async ()=>{
    if(busy.current||offset===null)return;
    busy.current=true;
    setLoading(true);
    setError(false);
    try{
      const response=await fetch('/api/generator-catalog?offset='+offset);
      if(!response.ok)throw new Error();
      const batch:{models:CatalogueModel[];next:number|null}=await response.json();
      setModels(previous=>[...previous,...batch.models]);
      setOffset(batch.next);
    }catch{
      setError(true);
    }finally{
      busy.current=false;
      setLoading(false);
    }
  },[offset]);
  useEffect(()=>{
    if(offset!==0||error||!target.current)return;
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){observer.disconnect();void load();}
    },{rootMargin:'240px'});
    observer.observe(target.current);
    return ()=>observer.disconnect();
  },[error,load,offset]);

  return <div ref={target} className="power-lazy-catalogue" aria-busy={loading}>
    <div className="pick-grid">{models.map(model=><GeneratorCard key={model.manufacturer+model.code} model={model}/>)}</div>
    {error&&<p role="status">Не вдалося завантажити моделі.</p>}
    {offset!==null&&<button type="button" className="lead-button power-outline" disabled={loading} onClick={load}>
      {loading?'Завантажуємо…':error?'Спробувати ще раз':offset===0?'Показати моделі':'Показати ще моделі'}
    </button>}
  </div>;
}
