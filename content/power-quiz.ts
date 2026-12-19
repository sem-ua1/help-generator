import {bands} from './models';

export const quizObjects=[
  {label:'Виробництво / цех',icon:'M3 20V9l6 3V7l6 4V4h5v16ZM7 16h1m4 0h1m4 0h1'},
  {label:'Склад',icon:'m3 9 9-5 9 5v11H3Zm5 11v-7h8v7m-8-4h8'},
  {label:'Магазин / супермаркет',icon:'M4 10v10h16V10M3 10l2-6h14l2 6M3 10h18m-12 10v-6h6v6'},
  {label:'СТО',icon:'m4 16 2-6h12l2 6v3H4Zm2 0h12m-12 3v2m12-2v2'},
  {label:'Готель / ресторан',icon:'M4 20V4h16v16M3 20h18M8 8h1m6 0h1m-8 4h1m6 0h1m-5 8v-4h2v4'},
  {label:'Медзаклад',icon:'M4 5h16v15H4Zm8 3v9m-4-4h8'},
  {label:'ОСББ / ЖК',icon:'M3 20V9l9-5 9 5v11ZM8 12h1m6 0h1m-6 8v-5h4v5'},
  {label:'Інше',icon:'M4 12h2m5 0h2m5 0h2'},
] as const;
export const quizLoads=['Весь об’єкт','Світло й каси','Холодильне обладнання','Компресори / верстати / насоси','Котельня / опалення','Сервери / IT'] as const;
export const quizNeeds=[
  {id:'повний',label:'Генератор + монтаж з АВР'},
  {id:'тільки генератор',label:'Тільки генератор'},
  {id:'монтаж',label:'Генератор уже є, потрібен монтаж'},
] as const;
export const quizChannels=['Viber','Telegram','Дзвінок'] as const;
export const quizSources=['hero','card','inline','sticky'] as const;
export type QuizSource=typeof quizSources[number];
export type QuizModel={name:string;kw:number;photo:string;price?:number};
export const formatPrice=(price?:number)=>price?'від '+price.toLocaleString('uk-UA')+' грн':'Ціна за запитом';
const allowedAdPowers=['10','12','15','16','20','25','30','40','50','60','80','100','120','150','200','250','300','400','500'];
const dedicatedRanges=[[10,30,5],[30,50,5],[50,150,10],[150,730,10]] as const;

export function quizLimits(band:string){
  const index=bands.findIndex(value=>value===band);
  return dedicatedRanges[index]??[10,730,10] as const;
}

export function acceptsQuizPower(band:string,power:number){
  const [min,max,step]=quizLimits(band);
  return Number.isInteger(power)&&power>=min&&power<=max&&(power-min)%step===0;
}

export function adPower(band:string,raw:string|null){
  if(!raw||!allowedAdPowers.includes(raw))return undefined;
  const power=Number(raw);
  const [min,max]=quizLimits(band);
  return power>=min&&power<=max?power:undefined;
}
