import {notFound} from 'next/navigation';
import Catalog from '../catalog';
import Product from '../product';
import {bands,bandLabels,isInstallationBand,models} from '../../../content/models';
import {audiences} from '../../../content/power';
import {FAQ} from '../../info';
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return [...bands,...models.map(m=>m.slug)].map(slug=>({slug}))}
export async function generateMetadata({params}:Props){
 const {slug}=await params;
 const index=bands.findIndex(band=>band===slug);
 const alternates={canonical:'https://help-generator.com.ua/generatory/'+slug};
 if(index<0){
  const model=models.find(item=>item.slug===slug);
  return model?{title:'Дизельний генератор '+model.kw+' кВт | Help Generator',alternates}:{};
 }
 const power=bandLabels[index];
 if(isInstallationBand(slug))return {
  title:`Дизельні генератори ${power} для бізнесу — підбір і монтаж | Help Generator`,
  description:`Підбір і монтаж дизельних генераторів (ДГУ) ${power} під ключ. 2–3 варіанти з цінами за 1 день. 1 рік гарантії та ТО безкоштовно.`,
  alternates,
 };
 return {title:`Генератори ${power} для бізнесу | Help Generator`,description:audiences[index][0],alternates};
}
export default async function Page({params}:Props){const {slug}=await params,i=bands.findIndex(v=>v===slug);if(i<0){const model=models.find(m=>m.slug===slug);if(!model)notFound();return <Product model={model}/>}const [, ...items]=audiences[i];return <Catalog band={slug} title={'Генератори '+bandLabels[i]}><FAQ items={[
 ['Як зрозуміти, чи підійде '+bandLabels[i]+'?','Передайте інженеру перелік обладнання. Він уточнить, що працює одночасно та що потрібно запускати насамперед.'],
 ['Що варто підготувати для розрахунку?', 'Список приладів, фото їхніх табличок і місця для встановлення. Наприклад: '+items[0]+'.'],
 ['Чи можна живити лише частину об’єкта?','Так. Разом визначаємо потрібні лінії та погоджуємо їх підключення.'],
 ['Як отримати вартість під ключ?','Заповніть форму на цій сторінці. Інженер уточнить місце, кабель та автозапуск і підготує пропозицію.']
 ]}/></Catalog>}

