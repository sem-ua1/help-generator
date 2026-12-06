'use client';
import {useState} from 'react';
import {objectOptions,primaryObjectOptions} from '../../content/site';
import {PowerDialog} from './power-dialog';

const extraObjects=objectOptions.filter(option=>!primaryObjectOptions.includes(option));

export function CatalogOffer({power}:{power:string}){
 const [chosen,setChosen]=useState<string>();
 return <section className="pick-model catalog-offer" id="range-quiz" tabIndex={-1}>
  <div className="pick-count">
   <div className="offer-count-line"><strong>43+</strong><span>моделей в каталозі підбору</span></div>
   <h3>Підберемо ідеальний генератор під ваш об’єкт</h3>
  </div>
  <div className="pick-details">
   <p className="offer-object-label">Оберіть тип об’єкта</p>
   <div className="range-options">{primaryObjectOptions.map(option=><button type="button" key={option} onClick={()=>setChosen(option)}>{option}</button>)}</div>
   <details className="offer-extra">
    <summary>Усі варіанти<span aria-hidden="true"></span></summary>
    <div className="range-options">{extraObjects.map(option=><button type="button" key={option} onClick={()=>setChosen(option)}>{option}</button>)}</div>
   </details>
  </div>
  {chosen&&<PowerDialog power={power} initialObject={chosen} close={()=>setChosen(undefined)}/>}
 </section>;
}
