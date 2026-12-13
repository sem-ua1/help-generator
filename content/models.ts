export const bands=['10-30-kvt','30-50-kvt','50-150-kvt','150-plus-kvt'] as const;
export const isInstallationBand=(slug:string)=>slug==='50-150-kvt'||slug==='150-plus-kvt';
export const bandLabels=['10–30 кВт','30–50 кВт','50–150 кВт','150+ кВт'];
export const bandOf=(kw:number)=>kw<30?0:kw<50?1:kw<150?2:3;
type Enclosure='кожух'|'відкрите'|'контейнер';
export const labels={кожух:'У кожусі',відкрите:'Відкрите виконання',контейнер:'Контейнер'};
export const models=[22,33,44,16,60,100,12,80,150,200,300,400].map(kw=>{
 const enclosure:Enclosure=kw===16?'відкрите':kw>=100?'контейнер':'кожух';
 return {id:kw,slug:'dyzelnyi-'+kw+'-kvt',kw,kwMax:kw===33?'36':'[X]',phases:3,fuel:'Дизель',enclosure,brandModel:'[Бренд · модель]',specs:{consumption:'[X] л/год',tank:'[X] л',noise:'[X] дБ',size:'[Д×Ш×В] мм / [X] кг'},images:['/images/generator.svg']};
});
export type Model=typeof models[number];

