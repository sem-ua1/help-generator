export const leadPowers=['до 50 кВт','50–150 кВт','150+ кВт','Не знаю'] as const;
export type LeadPower=(typeof leadPowers)[number];
export const leadObjects=['Виробництво або склад','ТЦ або торгівля','Медзаклад','Готель або ресторан','ОСББ або житловий комплекс','Інше'] as const;
export const leadFormTitle='Залиште заявку';
export const catalogPopupId='catalog-calculation';
export type CatalogLead={model?:string;source?:'banner'|'model_card'|'selection_help';needsSelection?:boolean};
export const leadFieldSets={
 project:['object'],
 contact:[],
 service:[],
} as const;
export type LeadFieldSet=keyof typeof leadFieldSets;
