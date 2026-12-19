import Image from 'next/image';
import type {CatalogueModel} from '../../content/catalogue-models';
import {ModelCard} from './model-card';

export function GeneratorCard({model}:{model:CatalogueModel}){
  const photo=<div className={'generator-photo'+(model.studio?' generator-photo--studio':'')}>
    <Image src={model.card.photo} alt={model.manufacturer+' '+model.code} fill sizes="(max-width: 768px) 45vw, 30vw"/>
  </div>;
  return <ModelCard {...model} photo={photo}/>;
}
