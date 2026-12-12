import Image from 'next/image';

const objects=[
 {image:'/images/about/generator-team.webp',title:'Промисловий генератор',alt:'Промисловий генератор і фахівець на майданчику'},
 {image:'/images/objects/outdoor-red.webp',title:'Монтаж на відкритому майданчику',alt:'Червоний генератор на підготовленому майданчику'},
 {image:'/images/objects/covered-white.webp',title:'Генератор у захисному кожусі',alt:'Генератор у білому захисному корпусі під навісом'},
 {image:'/images/about/distribution-cabinet.webp',title:'Електророзподільна шафа',alt:'Внутрішнє обладнання змонтованої електророзподільної шафи'},
];

export function ObjectGallery({compact=false}:{compact?:boolean}){
 return <div className="objects-grid">{objects.map(({image,title,alt})=><figure key={image}>
   <Image src={image} alt={alt} fill sizes={compact?'(max-width: 768px) 45vw, 23vw':'(max-width: 700px) 90vw, 45vw'}/>
   <figcaption>{title}</figcaption>
  </figure>)}</div>;
}
