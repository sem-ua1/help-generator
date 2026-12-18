import Image from 'next/image';
import type {CSSProperties} from 'react';

export function ProductPhoto({model,photo,ratio,preserveFrame}:{model:string;photo:string;ratio:string;preserveFrame:boolean}){
  return <figure className="product-gallery-stage" data-preserve-frame={preserveFrame||undefined} style={{'--product-photo-ratio':ratio} as CSSProperties}>
    <Image src={photo} alt={model} fill quality={92} sizes="(max-width: 768px) 94vw, 560px"/>
  </figure>;
}
