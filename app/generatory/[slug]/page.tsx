import {notFound} from 'next/navigation';
import Catalog from '../catalog';
import Product from '../product';
import {bands,bandLabels,models} from '../../../content/models';
import {audiences} from '../../../content/power';
import {adPower} from '../../../content/power-quiz';
import {FAQ} from '../../info';

type Props={params:Promise<{slug:string}>;searchParams:Promise<{p?:string|string[]}>};
export function generateStaticParams(){return [...bands,...models.map(model=>model.slug)].map(slug=>({slug}))}
export async function generateMetadata({params}:Props){
  const {slug}=await params;
  const index=bands.findIndex(band=>band===slug);
  const alternates={canonical:'https://help-generator.com.ua/generatory/'+slug};
  if(index<0){
    const model=models.find(item=>item.slug===slug);
    return model?{title:'Дизельний генератор '+model.kw+' кВт | Help Generator',alternates}:{};
  }
  const power=bandLabels[index];
  return {
    title:'Дизельні генератори '+power+' — ціни і підбір | Help Generator',
    description:'Порівняйте ціни на дизельні генератори '+power+'. Підберемо 2–3 варіанти під ваш об’єкт і прорахуємо монтаж з АВР.',
    alternates,
  };
}

export default async function Page({params,searchParams}:Props){
  const {slug}=await params;
  const index=bands.findIndex(value=>value===slug);
  if(index<0){
    const model=models.find(item=>item.slug===slug);
    if(!model)notFound();
    return <Product model={model}/>;
  }
  const {p}=await searchParams;
  const power=adPower(slug,typeof p==='string'?p:null);
  const [,example]=audiences[index];
  return <Catalog band={slug} power={power}><FAQ items={[
    ['Як зрозуміти, чи підійде '+bandLabels[index]+'?','Передайте інженеру перелік обладнання. Він уточнить, що працює одночасно та що потрібно запускати насамперед.'],
    ['Що варто підготувати для розрахунку?', 'Список приладів, фото їхніх табличок і місця для встановлення. Наприклад: '+example+'.'],
    ['Чи можна живити лише частину об’єкта?','Так. Разом визначаємо потрібні лінії та погоджуємо їх підключення.'],
    ['Як отримати вартість під ключ?','Дайте відповіді у квізі. Інженер уточнить місце, кабель та автозапуск і підготує пропозицію.'],
    ['Скільки коштує генератор з монтажем?','Вартість залежить від моделі, АВР, довжини кабелю та підготовки місця. Інженер надішле 2–3 варіанти з цінами.'],
    ['Чи працюєте з ПДВ?','Так, працюємо за договором і надаємо документи з ПДВ для компаній.'],
    ['Яка гарантія?','При монтажі надаємо 1 рік гарантії та ТО безкоштовно. Умови для конкретного обладнання зазначимо в пропозиції.'],
  ]}/></Catalog>;
}
