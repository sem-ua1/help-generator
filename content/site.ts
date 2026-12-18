export const ranges = [
  {
    "range": "10–30 кВт",
    "uses": "Магазин, кафе, офіс, котедж"
  },
  {
    "range": "30–50 кВт",
    "uses": "СТО, супермаркет, невеликий цех"
  },
  {
    "range": "50–150 кВт",
    "uses": "Склад, готель, виробництво"
  },
  {
    "range": "150+ кВт",
    "uses": "Завод, ТЦ, медзаклад"
  }
];
export const privacyPolicyPath = '/polityka-konfidentsiinosti';
export const phone = '+380950218607';
export const phoneLabel = '+38 095 021 86 07';
export const telegramUrl = 'https://t.me/Vitala8620';
export const primaryObjectOptions=['Склад або виробництво','Магазин або кафе','Медзаклад або офіс'];
export const objectOptions=[...primaryObjectOptions,'Приватний будинок','Готель чи ресторан','Ферма або елеватор','Інший об’єкт'];
export const legacyObjectOptions=['Магазин','СТО','Склад','Виробництво','Кафе','Ресторан','Готель','Медзаклад','Офіс','Приватний будинок','Інше','Кафе чи ресторан','Магазин або офіс','Готель чи медзаклад','СТО, склад або виробництво','Ресторан або виробництво','Будинок або інший об’єкт'];
export const callbackPhoneHeading='Передали ваші відповіді спеціалісту.';
export const callbackPhonePrompt='Залиште номер для зворотного зв’язку.';
export const fuelOptions=['Дизель','Газ','Потрібна порада'];
export const legacyTimingOptions=['Терміново','Цього місяця','Планую'];
export const questions = [
  {key:'object', label:'З яким об’єктом працюємо?', options:objectOptions},
  {key:'power', label:'Яка потужність потрібна?', options:[...ranges.map(r=>r.range),'Не знаю, порахуйте']},
  {key:'avr', label:'Потрібен автозапуск (АВР)?', options:['Так','Ні','Не знаю']},
  {key:'fuel', label:'Якому паливу віддаєте перевагу?', options:fuelOptions}
];
export const regions = ['Закарпатська','Львівська','Івано-Франківська','Інша'];
export const channels = ['Дзвінок','Viber','Telegram'];
export const attributionKeys = ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','gclid'];
export function validPhone(value: string) { return /^\+380\d{9}$/.test(value); }
export const contacts={accounts:'+380954438982',accountsLabel:'+38 095 443 89 82',email:'elektro2019@ukr.net',address:'Ужгород, вул. Вілмоша Ковача, 15',hours:'Пн–Пт 9:00–18:00 · Сб 9:00–15:00'};


export const aboutCompanyText = 'Вже понад 20 років працюємо у сфері резервного живлення. Власні інженери ведуть об’єкт від підбору й підключення до діагностики та планового ТО.';
