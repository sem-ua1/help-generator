export const helpObjects=['Завод або виробництво','СТО','Агропідприємство','Магазин','Ресторан','Готель','Житловий комплекс','Інше'];
export const unsure='Не знаю — зорієнтуйте';
export const helpLoads=['Лише обране обладнання','Весь об’єкт',unsure];
export const helpPowers=['10–30 кВт','30–50 кВт','50–150 кВт','150+ кВт',unsure];
export const validHelpPower=(value:unknown)=>typeof value==='string'&&helpPowers.includes(value);
