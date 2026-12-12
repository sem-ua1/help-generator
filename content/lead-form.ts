export const leadPowers=['до 50 кВт','50–150 кВт','150+ кВт','Не знаю'] as const;
export type LeadPower=(typeof leadPowers)[number];
export const leadObjects=['Виробництво або склад','ТЦ або торгівля','Медзаклад','Готель або ресторан','ОСББ або житловий комплекс','Інше'] as const;
export const leadPromise='Інженер зв’яжеться та дасть 2–3 варіанти з цінами за 1 день · 1 рік ТО безкоштовно';
export const leadFieldSets={
 standard:['power','object','comment'],
 project:['object'],
 catalog:['power','object'],
 service:['power','comment'],
} as const;
export type LeadFieldSet=keyof typeof leadFieldSets;
