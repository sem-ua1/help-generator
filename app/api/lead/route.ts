import {helpObjects,helpLoads,validHelpPower} from '../../../content/selection-help';
import {leadObjects,leadPowers} from '../../../content/lead-form';
import selection from '../../../content/selection.json';
import {rangeCatalogModels} from '../../../content/range-catalog';
import {rangeQuestions,previousObjectAnswers} from '../../../content/range-questions';
import {bandLabels,bandOf,bands} from '../../../content/models';
import { attributionKeys, channels, questions, legacyObjectOptions, legacyTimingOptions, regions, validPhone } from '../../../content/site';
import {models} from '../../../content/models';

const telegramRecipients = [
  {name:'primary', chatId:'7106136821'},
  {name:'secondary', chatId:'960989336'},
] as const;

const leadBackupKeys = [
  'flow', 'phone', 'name', 'channel', 'region', 'object', 'load', 'power',
  'avr', 'fuel', 'when', 'model', 'source', 'request', 'issue', 'address', 'intent', 'comment', 'need_selection',
];

const fieldLabels: Record<string, string> = {
  object: 'Об’єкт',
  load: 'Що має працювати під час відключення',
  power: 'Потужність',
  avr: 'Автозапуск (АВР)',
  fuel: 'Паливо',
};

function escapeText(value: string) {
  return value.replace(/[&<>]/g, character => {
    if (character === '&') return '&amp;';
    return character === '<' ? '&lt;' : '&gt;';
  });
}

function leadField(label: string, value: string) {
  return `<b>${label}:</b> ${escapeText(value.trim().replace(/\s+/g, ' '))}`;
}

function sourcePage(request: Request, fallback: string, submittedPage?: string) {
  const referrer = submittedPage ?? request.headers.get('referer');
  if (!referrer) return fallback;

  try {
    const url = new URL(referrer);
    const sameOrigin = url.origin === new URL(request.url).origin ||
      (url.host === request.headers.get('host') && url.origin === request.headers.get('origin'));
    if (sameOrigin && /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*\/?)?$/i.test(url.pathname) && url.pathname.length <= 180) {
      return submittedPage === undefined ? url.pathname : url.origin + url.pathname;
    }
  } catch {
    return fallback;
  }
  return fallback;
}

async function sendTelegramLead(chatId: string, token: string | undefined, message: string, signal: AbortSignal) {
  if (!token) return {ok:false, httpStatus:null, telegramCode:null, reason:'missing_token'};

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({chat_id:chatId,text:message,parse_mode:'HTML',link_preview_options:{is_disabled:true}}),
      signal,
    });
    const result = await response.json().catch(() => null);
    const ok = response.ok && result?.ok === true;
    return {
      ok,
      httpStatus:response.status,
      telegramCode:Number.isInteger(result?.error_code) ? result.error_code : null,
      reason:ok ? null : 'telegram_rejected',
    };
  } catch {
    return {ok:false, httpStatus:null, telegramCode:null, reason:signal.aborted ? 'timeout' : 'network_error'};
  }
}

export async function POST(request: Request) {
  const fail = (status:number) => Response.json({ok:false,error:'invalid_request'},{status});
  if (!request.headers.get('content-type')?.includes('application/json')) return fail(415);
  const body = await request.text();
  if (body.length > 8000) return fail(413);
  let data;
  try { data = JSON.parse(body); } catch { return fail(400); }
  if (!data || typeof data !== 'object') return fail(400);
  if (data.website) return Response.json({ok:true});
  if(typeof data.phone!=='string'||!validPhone(data.phone))return fail(422);
  let title = 'Підбір генератора';
  let fallbackPage = '/';
  const fields: string[] = [];
  if(data.flow==='lead-form'){
    if(typeof data.page!=='string'||data.page.length>300)return fail(422);
    const page=sourcePage(request,'',data.page);
    if(!page)return fail(422);
    const pathname=new URL(page).pathname.replace(/\/$/,'')||'/';
    const service=pathname==='/servis';
    const range=bands.findIndex(band=>pathname==='/generatory/'+band);
    const catalogIndex=pathname==='/generatory';
    const requiresObject=!service&&range<0&&!(catalogIndex&&data.model!==undefined);
    if(data.model!==undefined){
      const availableModels=catalogIndex?selection:range>=0?rangeCatalogModels(range):[];
      if(!availableModels.some(model=>model.brand+' '+model.name===data.model))return fail(422);
    }
    const help=data.source==='selection_help';
    if(help){
      if((!catalogIndex&&range<0)||!helpObjects.includes(data.object)||!helpLoads.includes(data.load)||!validHelpPower(data.power))return fail(422);
    }else if(data.source!==undefined){
      const validSource=data.source==='banner'?!data.model:data.source==='model_card'&&Boolean(data.model);
      if(range<0||!validSource)return fail(422);
    }
    if(typeof data.name!=='string'||!data.name.trim()||data.name.length>100||
       (!help&&data.power!==undefined&&!leadPowers.includes(data.power))||
       (!help&&(requiresObject||data.object!==undefined)&&!leadObjects.includes(data.object))||
       (data.need_selection!==undefined&&(service||!['yes','no'].includes(data.need_selection)))||
       (data.comment!==undefined&&(typeof data.comment!=='string'||data.comment.length>700)))return fail(422);
    title = service?'Сервіс генератора':'Заявка на розрахунок';
    fallbackPage = page;
    fields.push(leadField('Ім’я',data.name));
    if(data.power)fields.push(leadField('Потужність',data.power));
    else if(range>=0)fields.push(leadField('Діапазон',bandLabels[range]));
    if(!service)fields.push(leadField('Потрібен підбір',data.need_selection==='yes'?'так':'ні'));
    if(data.object)fields.push(leadField('Тип об’єкта',data.object));
    if(data.model)fields.push(leadField('Модель',data.model));
    if(help)fields.push(leadField('Під час відключення',data.load),leadField('Джерело заявки','Допомога з підбором'));
    if(data.source==='banner')fields.push(leadField('Джерело заявки','Банер каталогу'));
    if(data.comment?.trim())fields.push(leadField('Коментар',data.comment));
  }else if(data.flow==='home-request'){
    if(typeof data.request!=='string'||!data.request.trim()||data.request.length>700)return fail(422);
    title = 'Заявка з головної';
    fields.push(leadField('Що потрібно', data.request));
  }else if(data.flow==='mounting'){
    title = 'Монтаж генератора';
    fallbackPage = '/montazh';
  }else if(data.flow==='service'){
    if(typeof data.issue!=='string'||!data.issue.trim()||data.issue.length>700||typeof data.address!=='string'||!data.address.trim()||data.address.length>280)return fail(422);
    title = 'Сервіс генератора';
    fallbackPage = '/servis';
    fields.push(leadField('Звернення', data.issue), leadField('Адреса', data.address));
  }else if(data.flow==='power-page'){
    if(!bandLabels.includes(data.power)||!rangeQuestions.every(q=>q.options.includes(data[q.key])||q.key==='object'&&previousObjectAnswers.includes(data.object)))return fail(422);
    fallbackPage = '/generatory/' + bands[bandLabels.indexOf(data.power)];
    fields.push(leadField('Діапазон', data.power));
    if(data.model){
      const model=selection.find(m=>m.use&&m.brand+' '+m.name===data.model&&bandLabels[bandOf(m.kw)]===data.power);
      if(!model)return fail(422);
      fields.push(leadField('Модель, яку розглядає клієнт', data.model));
    }
    fields.push(...rangeQuestions.map(q => leadField(fieldLabels[q.key], data[q.key])));
  }else{
    if(!questions.every(q=>q.options.includes(data[q.key])||q.key==='object'&&legacyObjectOptions.includes(data.object)||q.key==='fuel'&&data.fuel===undefined&&legacyTimingOptions.includes(data.when)||q.key==='power'&&models.some(m=>m.kw+' кВт'===data.power))||!channels.includes(data.channel)||(data.region&&!regions.includes(data.region))||typeof data.name!=='string'||data.name.length>100)return fail(422);
    if (['Монтаж наявного генератора','Сервіс генератора','Діагностика генератора'].includes(data.intent)) {
      title = data.intent;
    }
    if (data.name.trim()) fields.push(leadField('Ім’я', data.name));
    fields.push(...questions.map(q => q.key === 'fuel' && data.fuel === undefined
      ? leadField('Коли потрібно', data.when)
      : leadField(fieldLabels[q.key], data[q.key])));
    if (data.region) fields.push(leadField('Область', data.region));
    fields.push(leadField('Бажаний зв’язок', data.channel));
  }

  const context = process.env.LEAD_DEPLOY_CONTEXT;
  if (context === 'deploy-preview' || context === 'branch-deploy') {
    return Response.json({ok:true, mode:'dry-run'});
  }
  if (context !== 'production') return Response.json({ok:true, mode:'demo'});

  const page = data.flow==='lead-form' ? fallbackPage : sourcePage(request, fallbackPage);
  const attribution = Object.fromEntries(attributionKeys.flatMap(key => {
    const value = data.attribution?.[key];
    return typeof value === 'string' && value.trim() ? [[key, value]] : [];
  }));
  const source = [leadField('Сторінка', page)];
  const campaign = Object.entries(attribution).map(([key, value]) => `${key}: ${value.trim().slice(0, 120)}`);
  if (campaign.length) source.push(leadField('Реклама', campaign.join(' · ')));
  const message = [
    `<b>HELP GENERATOR | ${title}</b>`,
    leadField('Телефон', data.phone),
    ...(fields.length ? ['', ...fields] : []),
    '',
    ...source,
  ].join('\n');

  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const leadId = crypto.randomUUID();
  const signal = AbortSignal.timeout(9000);
  const deliveries = await Promise.all(telegramRecipients.map(async ({name, chatId}) => ({
    name,
    chat_id:chatId,
    ...await sendTelegramLead(chatId, token, message, signal),
  })));

  const delivered = deliveries.filter(result => result.ok).length;
  if (delivered < deliveries.length) {
    const submission = Object.fromEntries(leadBackupKeys.flatMap(key => {
      const value = data[key];
      return typeof value === 'string' ? [[key, value]] : [];
    }));
    console.error(JSON.stringify({event:'lead_delivery_fallback', leadId, title, page, submission, attribution, deliveries}));
  } else {
    console.info(JSON.stringify({event:'lead_telegram_delivered', leadId, deliveries}));
  }

  const mode = delivered === deliveries.length ? 'telegram' : delivered === 0 ? 'fallback' : 'partial';
  return Response.json({
    ok:true,
    mode,
    leadId,
    delivery:deliveries.map(({name, ok, httpStatus, telegramCode, reason}) => ({name, ok, httpStatus, telegramCode, reason})),
  });
}
