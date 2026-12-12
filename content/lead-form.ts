export const leadPowers=['до 50 кВт','50–150 кВт','150+ кВт','Не знаю'] as const;
export type LeadPower=(typeof leadPowers)[number];
export const leadObjects=['Виробництво або склад','ТЦ або торгівля','Медзаклад','Готель або ресторан','ОСББ або житловий комплекс','Інше'] as const;
export const leadFormTitle='Розрахуємо монтаж під ваш об’єкт';
export const leadFieldSets={
 project:['object'],
 catalog:['power','object'],
 service:['power','comment'],
} as const;
export type LeadFieldSet=keyof typeof leadFieldSets;
