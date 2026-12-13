import Image from 'next/image';

const objects=[
 {image:'/images/about/generator-team.webp',title:'Промисловий генератор',alt:'Промисловий генератор і фахівець на майданчику',generator:true},
 {image:'/images/objects/outdoor-red.webp',title:'Монтаж на відкритому майданчику',alt:'Червоний генератор на підготовленому майданчику',generator:true},
 {image:'/images/objects/covered-white.webp',title:'Генератор у захисному кожусі',alt:'Генератор у білому захисному корпусі під навісом',generator:true},
 {image:'/images/about/distribution-cabinet.webp',title:'Електророзподільна шафа',alt:'Внутрішнє обладнання змонтованої електророзподільної шафи',generator:false},
];

export function ObjectGallery({compact=false}:{compact?:boolean}){
 return <div className="objects-grid">{objects.map(({image,title,alt,generator})=><figure key={image}>
   <Image className={generator?'generator-object-photo':undefined} src={image} alt={alt} fill sizes={compact?'(max-width: 768px) 45vw, 23vw':'(max-width: 700px) 90vw, 45vw'}/>
   <figcaption>{title}</figcaption>
  </figure>)}</div>;
}
