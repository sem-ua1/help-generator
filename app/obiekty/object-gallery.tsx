import Image from 'next/image';

const objects=[
 {image:'/images/about/generator-team.webp',title:'Промисловий генератор',alt:'Промисловий генератор і фахівець на майданчику',generator:true},
 {image:'/images/objects/outdoor-red.webp',title:'Монтаж на відкритому майданчику',alt:'Червоний генератор на підготовленому майданчику',generator:true},
 {image:'/images/objects/covered-white.webp',title:'Генератор у захисному кожусі',alt:'Генератор у білому захисному корпусі під навісом',generator:true},
 {image:'/images/about/distribution-cabinet.webp',title:'Електророзподільна шафа',alt:'Внутрішнє обладнання змонтованої електророзподільної шафи',generator:false},
];

const installationObjects=[
 {...objects[0],title:'Резерв для агропідприємства · CAT ~400 кВт'},
 {image:'/images/objects/automation-cabinet.webp',title:'Шафа автоматики АВР для виробництва',alt:'Шафа автоматики АВР генератора на виробництві',generator:false},
 {...objects[2],title:'Резерв для торгового об’єкта · Matari 30 кВт'},
 {...objects[1],title:'Резерв для складу · HIMOINSA 24 кВт'},
];

export function ObjectGallery({variant='objects'}:{variant?:'objects'|'installations'|'large-installations'}){
 const gallery=variant==='objects'?objects:variant==='large-installations'?installationObjects.slice(0,2):installationObjects;
 return <div className="objects-grid">{gallery.map(({image,title,alt,generator})=><figure key={image}>
   {variant==='objects'?<Image className={generator?'generator-object-photo':undefined} src={image} alt={alt} fill sizes="(max-width: 700px) 90vw, 45vw"/>:
    <div className="object-photo"><Image className={generator?'generator-object-photo':undefined} src={image} alt={alt} fill sizes="(max-width: 768px) 45vw, 23vw"/></div>}
   <figcaption>{title}</figcaption>
  </figure>)}</div>;
}
