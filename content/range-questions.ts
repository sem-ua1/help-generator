import {objectOptions,legacyObjectOptions,fuelOptions} from './site';

export const rangeQuestions=[
 {key:'object',label:'З яким об’єктом працюємо?',options:objectOptions},
 {key:'load',label:'Що має працювати під час відключення?',options:['Весь об’єкт','Лише обране обладнання','Допоможіть визначити']},
 {key:'avr',label:'Генератор має вмикатися автоматично під час відключення?',options:['Так','Ні','Порадьте']},
 {key:'fuel',label:'Якому паливу віддаєте перевагу?',options:fuelOptions},
];

export const previousObjectAnswers=legacyObjectOptions;
