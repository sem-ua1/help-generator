import Image from 'next/image';
import {Frame} from '../ref';

export const metadata={title:'Реалізовані об’єкти | Help Generator'};
const objects=[
 {image:'/images/about/generator-team.webp',title:'Промисловий генератор',alt:'Промисловий генератор і фахівець на майданчику'},
 {image:'/images/objects/outdoor-red.webp',title:'Монтаж на відкритому майданчику',alt:'Червоний генератор на підготовленому майданчику'},
 {image:'/images/objects/covered-white.webp',title:'Резервне живлення під навісом',alt:'Генератор у білому захисному корпусі під навісом'},
 {image:'/images/about/distribution-cabinet.webp',title:'Електророзподільна шафа',alt:'Внутрішнє обладнання змонтованої електророзподільної шафи'},
];

export default function Page(){
 return <Frame><section className="ref-extra objects-page">
  <h1>Реалізовані об’єкти</h1>
  <div className="objects-grid">{objects.map(({image,title,alt})=><figure key={image}>
   <Image src={image} alt={alt} fill sizes="(max-width: 700px) 90vw, 45vw"/>
   <figcaption>{title}</figcaption>
  </figure>)}</div>
 </section></Frame>;
}
