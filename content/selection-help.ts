export const helpObjects=['Завод або виробництво','СТО','Агропідприємство','Магазин','Ресторан','Готель','Житловий комплекс','Інше'];
export const unsure='Не знаю — зорієнтуйте';
export const helpLoads=['Лише обране обладнання','Весь об’єкт',unsure];
export const validHelpPower=(value:unknown)=>typeof value==='string'&&(value===unsure||/^\d{1,6}(?:[.,]\d{1,2})? кВт$/.test(value)&&Number.parseFloat(value.replace(',','.'))>0);
