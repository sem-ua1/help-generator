import selection from '../../../content/selection.json';
import {rangeQuestions,previousObjectAnswers} from '../../../content/range-questions';
import {bandLabels,bandOf,bands} from '../../../content/models';
import { attributionKeys, channels, questions, legacyObjectOptions, legacyTimingOptions, regions, validPhone } from '../../../content/site';
import {models} from '../../../content/models';

const secondaryChatId = '960989336';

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

function sourcePage(request: Request, fallback: string) {
  const referrer = request.headers.get('referer');
  if (!referrer) return fallback;

  try {
    const url = new URL(referrer);
    if (url.origin === new URL(request.url).origin && /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*\/?)?$/i.test(url.pathname) && url.pathname.length <= 180) {
      return url.pathname;
    }
  } catch {
    return fallback;
  }
  return fallback;
}

export async function POST(request: Request) {
  const fail = (status:number) => Response.json({ok:false},{status});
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
  if(data.flow==='home-request'){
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
    if (data.channel !== 'Дзвінок') fields.push(leadField('Бажаний зв’язок', data.channel));
  }

  const source = [leadField('Сторінка', sourcePage(request, fallbackPage))];
  const campaign = attributionKeys.flatMap(key => {
    const value = data.attribution?.[key];
    return typeof value === 'string' && value.trim() ? [`${key}: ${value.trim().slice(0, 120)}`] : [];
  });
  if (campaign.length) source.push(leadField('Реклама', campaign.join(' · ')));
  const message = [
    `<b>HELP GENERATOR | ${title}</b>`,
    leadField('Телефон', data.phone),
    ...(fields.length ? ['', ...fields] : []),
    '',
    ...source,
  ].join('\n');

  if (process.env.LEAD_DELIVERY_MODE === 'dry-run') {
    return Response.json({ok:true, mode:'dry-run'});
  }

  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const primaryChatId = process.env.TELEGRAM_CHAT_ID?.trim();
  const configuredChatIds = process.env.TELEGRAM_CHAT_IDS?.trim();
  if (!token && !primaryChatId && !configuredChatIds && process.env.LEAD_REQUIRE_TELEGRAM !== '1' && !process.env.NETLIFY) {
    return Response.json({ok:true, mode:'demo'});
  }
  const recipients = primaryChatId
    ? [primaryChatId, secondaryChatId]
    : configuredChatIds?.split(',').map(chatId => chatId.trim());
  if (!token || !recipients?.length || !recipients.every(chatId => /^(?:-?\d+|@[a-z0-9_]{5,})$/i.test(chatId))) return fail(503);
  const chatIds = [...new Set(recipients)];

  const signal = AbortSignal.timeout(9000);
  const deliveries = await Promise.allSettled(chatIds.map(async chatId => {
    const telegram = await fetch('https://api.telegram.org/bot'+token+'/sendMessage',{
      method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({chat_id:chatId,text:message,parse_mode:'HTML',link_preview_options:{is_disabled:true}}),
      signal,
    });
    return telegram.ok && (await telegram.json()).ok === true;
  }));
  const delivered = deliveries.filter(result => result.status === 'fulfilled' && result.value).length;
  if (delivered === 0) return fail(502);
  if (delivered < chatIds.length) {
    console.warn('Telegram lead partially delivered', { delivered, total: chatIds.length });
    return Response.json({ok:true, mode:'partial'});
  }
  return Response.json({ok:true});
}



