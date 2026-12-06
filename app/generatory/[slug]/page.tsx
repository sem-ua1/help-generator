import {notFound} from 'next/navigation';
import Catalog from '../catalog';
import Product from '../product';
import {bands,bandLabels,models} from '../../../content/models';
import {audiences} from '../../../content/power';
import {FAQ} from '../../info';
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return [...bands,...models.map(m=>m.slug)].map(slug=>({slug}))}
export async function generateMetadata({params}:Props){const {slug}=await params,i=bands.findIndex(v=>v===slug);if(i<0){const m=models.find(v=>v.slug===slug);return m?{title:'Дизельний генератор '+m.kw+' кВт | Help Generator',alternates:{canonical:'https://help-generator.com.ua/generatory/'+slug}}:{}}return {title:'Генератори '+bandLabels[i]+' для бізнесу | Help Generator',description:audiences[i][0],alternates:{canonical:'https://help-generator.com.ua/generatory/'+slug}}}
export default async function Page({params}:Props){const {slug}=await params,i=bands.findIndex(v=>v===slug);if(i<0){const model=models.find(m=>m.slug===slug);if(!model)notFound();return <Product model={model}/>}const [, ...items]=audiences[i];return <Catalog band={slug} title={'Генератори '+bandLabels[i]}><FAQ items={[
 ['Як зрозуміти, чи підійде '+bandLabels[i]+'?','Передайте інженеру перелік обладнання. Він уточнить, що працює одночасно та що потрібно запускати насамперед.'],
 ['Що варто підготувати для розрахунку?', 'Список приладів, фото їхніх табличок і місця для встановлення. Наприклад: '+items[0]+'.'],
 ['Чи можна живити лише частину об’єкта?','Так. Разом визначаємо потрібні лінії та погоджуємо їх підключення.'],
 ['Як отримати вартість під ключ?','Дайте відповіді на запитання цієї сторінки. Інженер уточнить місце, кабель та автозапуск і підготує пропозицію.']
 ]}/></Catalog>}

