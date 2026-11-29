import {lightPointId,lightContext} from './sunrises.mjs?v=81';
import {SUNRISE_EVENTS} from './sunrise-events.mjs?v=81';
export const GUARD_VERSION='2026-11-28';
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const zoneFor=p=>p.country==='CN'?'Asia/Shanghai':p.country==='RU'?'Europe/Moscow':'Asia/Tokyo';
export const offsetFor=p=>p.country==='CN'?'+08:00':p.country==='RU'?'+03:00':'+09:00';
export const at=(date,time,country='JP')=>Date.parse(date+'T'+time+':00'+offsetFor({country}));
export const localDate=(now,zone)=>new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(now));
export const CLOCK_EVENTS=[
 {id:'svo-arrive',calendarPoint:true,date:'2026-11-28',time:'20:15',country:'RU',name:'Быть в SVO за 3 часа до CZ656',note:'Плановый запас; терминал, путь и окончание регистрации сверить по билету.'},
 {id:'cz656',calendarPoint:true,date:'2026-11-28',time:'23:15',country:'RU',name:'Вылет CZ656 · SVO → CAN',confirmed:true},
 {id:'can-return',calendarPoint:true,date:'2026-11-30',time:'06:40',country:'CN',name:'Быть в CAN T2 · получить оставленный багаж',note:'Целевое прибытие, не время первого метро. Если метро не обеспечивает запас — такси раньше.'},
 {id:'cz389',calendarPoint:true,date:'2026-11-30',time:'09:40',country:'CN',name:'Вылет CZ389 · CAN → KIX',confirmed:true},
 {id:'shuttle-meeting',calendarPoint:true,date:'2026-12-05',time:'11:35',name:'Сбор у статуи West Exit Odawara',note:'Крайний сбор, подтверждён отелем. Шаттл отправляется 11:45.',confirmed:true},
 {id:'shuttle',calendarPoint:true,date:'2026-12-05',time:'11:45',name:'Отправление Prince Hotels Shuttle → Ryuguden',confirmed:true},
 {id:'onsen',date:'2026-12-06',time:'06:00',name:'Начало онсэна Ryuguden · к рассвету',note:'Доступ в раннее время уточнить у отеля.'},
 {id:'sky',date:'2026-12-07',time:'15:00',name:'Shibuya Sky · вход 15:00–15:20',note:'Фиксированное окно из вашего плана. Сверить наличие билета.'},
 {id:'hotel-luggage',calendarPoint:true,date:'2026-12-10',time:'10:45',name:'Вернуться в Tourist за багажом',note:'Если задержались — прекратить менее приоритетные посещения и идти в отель.'},
 {id:'hotel-depart',calendarPoint:true,date:'2026-12-10',time:'11:00',name:'Выйти из Tourist → Akihabara → Hamamatsucho → Haneda T3',note:'Получить весь багаж. Цель аэропорт 12:00–12:15, Tax Free до сдачи багажа.'},
 {id:'haneda-arrive',calendarPoint:true,date:'2026-12-10',time:'12:00',name:'Haneda T3 · Tax Free до сдачи багажа',note:'План прибытия 12:00–12:15. Начать таможенное подтверждение, резерв минимум 45 минут.'},
 {id:'cz648',calendarPoint:true,date:'2026-12-10',time:'15:40',name:'Вылет CZ648 · HND T3 → PKX',note:'Прилёт PKX 18:50, местное время Китая.',confirmed:true},
 {id:'jingshan-ticket',date:'2026-12-10',time:'12:00',country:'CN',name:'Проверить билет Цзиншаня на 11 декабря',note:'Онлайн через Visiting Beijing Parks / 畅游公园. Альтернатива — касса с паспортом; +86-10-64038098. Не откладывать вопрос на раннее утро.'},
 {id:'beijing-wake',date:'2026-12-11',time:'05:00',country:'CN',name:'Подъём · Цзиншань и вылет в Москву',note:'Поставить также обычный будильник телефона.'},
 {id:'beijing-spa',calendarPoint:true,date:'2026-12-11',time:'06:00',country:'CN',name:'Выйти из SPA → Цзиншань',note:'Первое метро и станцию от выбранного SPA проверить заранее.'},
 {id:'beijing-depart',calendarPoint:true,date:'2026-12-11',time:'08:30',country:'CN',name:'Покинуть район Цзиншаня → PKX',note:'Цель 10:00–10:30; учесть получение багажа. Это время начала пути, не отправление поезда.'},
 {id:'pkx-arrive',calendarPoint:true,date:'2026-12-11',time:'10:00',country:'CN',name:'Быть в PKX · багаж и регистрация CZ341'},
 {id:'cz341',calendarPoint:true,date:'2026-12-11',time:'13:00',country:'CN',name:'Вылет CZ341 · PKX → SVO',note:'Прилёт SVO 16:40, местное время Москвы.',confirmed:true}
 ,...SUNRISE_EVENTS].map(e=>({...e,country:e.country||'JP',epoch:at(e.date,e.time,e.country||'JP')})).sort((a,b)=>a.epoch-b.epoch);
export const DEADLINE_BUDGETS={
 haneda:{deadline:at('2026-12-10','15:40'),items:[['Переход от отеля',15],['Ожидание транспорта',10],['Проезд',40],['Пересадка / переход T3',10],['Tax Free до багажа',45],['Регистрация и сдача багажа',30],['Паспортный контроль',30],['Досмотр',25],['К выходу / посадка',40],['Резерв',35]]},
 shuttle:{deadline:at('2026-12-05','11:35'),items:[['От платформы до West Exit',15],['Найти статую / терминал',10],['Резерв задержки поезда',30]]},
 beijing:{deadline:at('2026-12-11','13:00','CN'),items:[['Пешком / метро до Caoqiao',60],['Ожидание и Airport Express',40],['Получение багажа',20],['Регистрация',45],['Паспортный контроль / досмотр',45],['К выходу / посадка',40],['Резерв',20]]},
 guangzhou:{deadline:at('2026-11-30','09:40','CN'),items:[['Проезд из SPA (оценка, адрес ещё не выбран)',70],['Получение багажа',20],['Регистрация',45],['Паспортный контроль',30],['Досмотр',30],['К выходу / посадка',40],['Резерв',25]]}
};
export function reverseBudget(b){let cursor=b.deadline;const out=[];for(const [label,minutes]of [...b.items].reverse()){const end=cursor;cursor-=minutes*60000;out.unshift({label,minutes,start:cursor,end});}return {start:cursor,end:b.deadline,total:b.items.reduce((s,x)=>s+x[1],0),steps:out};}
const icsText=x=>String(x??'').replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
const utc=x=>new Date(x).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}Z/,'Z');
const calendarRevision='20261129T201100Z';
const calendarCountries=['RU','CN','JP'];
function calendarZone(country){
 const zone=zoneFor({country}),offset=offsetFor({country}).replace(':','');
 return ['BEGIN:VTIMEZONE','TZID:'+zone,'BEGIN:STANDARD','DTSTART:20260101T000000',
  'TZOFFSETFROM:'+offset,'TZOFFSETTO:'+offset,'END:STANDARD','END:VTIMEZONE'];
}
function calendarLocalTime(epoch,country){
 const offset=offsetFor({country});
 const minutes=Number(offset.slice(1,3))*60+Number(offset.slice(4));
 return utc(epoch+(offset[0]==='-'?-1:1)*minutes*60000).slice(0,-1);
}
export function calendarICS(events=CLOCK_EVENTS){
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//REMPEL TRAVEL//Trip 2026//RU',
  'CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:REMPEL TRAVEL · важные отправления','X-PUBLISHED-TTL:PT1H'];
 for(const country of calendarCountries){
  if(events.some(e=>e.country===country))lines.push(...calendarZone(country));
 }
 for(const e of events){
  const zone=e.country?zoneFor(e):null;
  const dateProperty=zone?';TZID='+zone+':':':';
  const formatTime=epoch=>zone?calendarLocalTime(epoch,e.country):utc(epoch);
  const localTime=zone?'Местное время события: '+e.date.split('-').reverse().join('.')+
   ', '+e.time+' (UTC'+offsetFor(e)+', '+zone+'). ':'';
  const status=e.confirmed?'По сохранённым билетам / подтверждению.':'Плановый ориентир, не подтверждённое расписание.';
  lines.push('BEGIN:VEVENT','UID:'+e.id+'@rempel-travel','DTSTAMP:'+calendarRevision,'SEQUENCE:3',
   'DTSTART'+dateProperty+formatTime(e.epoch));
  // A DATE-TIME event without DTEND is a single instant in iCalendar.
  if(!e.calendarPoint)lines.push('DTEND'+dateProperty+formatTime(e.epoch+15*60000));
  lines.push('SUMMARY:'+icsText(e.name),'DESCRIPTION:'+icsText(localTime+[e.note,status].filter(Boolean).join(' ')),
   'URL:https://rempel-blip.github.io/rempel-travel/');
  for(const trigger of ['-PT60M','PT0M']){
   lines.push('BEGIN:VALARM','TRIGGER:'+trigger,'ACTION:DISPLAY','DESCRIPTION:'+icsText(e.name),'END:VALARM');
  }
  lines.push('END:VEVENT');
 }
 lines.push('END:VCALENDAR');
 const encoder=new TextEncoder();
 return lines.flatMap(line=>{
  const chunks=[];
  let part='',bytes=0;
  for(const ch of line){
   const length=encoder.encode(ch).length;
   if(bytes+length>72){
    chunks.push(part);
    part=' ';
    bytes=1;
   }
   part+=ch;
   bytes+=length;
  }
  chunks.push(part);
  return chunks;
 }).join('\r\n')+'\r\n';
}
export function dueAlarms(events,now,seen={},lookback=120000){return events.flatMap(e=>[60,0].map(before=>({key:e.id+'|'+before,event:e,before,at:e.epoch-before*60000}))).filter(a=>!seen[a.key]&&a.at<=now&&now-a.at<=lookback);}
export function assessLight(hours){if(!hours?.length)return {status:'unknown',text:'Нет почасовых данных для оценки.'};const finite=(key,fn)=>{const xs=hours.map(x=>x[key]).filter(Number.isFinite);return xs.length?fn(...xs):null;};const cloud=finite('cloud',Math.max),rain=finite('rain',Math.max),visibility=finite('visibility',Math.min),fog=hours.some(x=>[45,48].includes(x.code));const bad=fog||(cloud!==null&&cloud>=80)||(rain!==null&&rain>=40)||(visibility!==null&&visibility<5000);return {status:bad?'poor':cloud===null||rain===null||visibility===null?'unknown':'reasonable',cloud,rain,visibility,text:(fog?'Туман. ':'')+'Облачность '+(cloud??'нет данных')+'%; вероятность осадков '+(rain??'нет данных')+'%; видимость '+(visibility===null?'нет данных':Math.round(visibility/1000)+' км')+'. Это модельный прогноз, не гарантия видимости.'};}
export function lightSlots(day,solar){const sunset=solar?.sunset;return [{key:day.date+'|evening',at:at(new Date(Date.parse(day.date+'T12:00Z')-86400000).toISOString().slice(0,10),'20:00',day.country),kind:'sunrise'},{key:day.date+'|morning',at:at(day.date,'05:00',day.country),kind:'sunrise'},...(Number.isFinite(sunset)?[{key:day.date+'|sunset',at:sunset-7200000,kind:'sunset'}]:[])];}
export function guardPanelHTML(){return `<section id="travelGuard" class="travel-guard"><details class="guard-panel"><summary>Отправления, погода и календарь</summary><p>Все часы указаны по месту поездки. Расчёты транспорта — запасы плана, а не расписание поездов.</p><div id="criticalStatus" role="status"></div><div class="guard-actions"><a class="guard-link" href="webcal://rempel-blip.github.io/rempel-travel/rempel-trip.ics">Календарь iPhone → Подписаться</a><a class="guard-link" href="./rempel-trip.ics" download>Скачать .ics с напоминаниями</a><button id="guardSound" type="button">Включить звук и проверить сигнал</button></div><p id="guardSoundStatus">Звук выключен. При закрытом приложении этот звуковой таймер не работает.</p><details><summary>Как подключить календарь на iPhone</summary><ol><li>Нажмите «Календарь iPhone → Подписаться», подтвердите подписку в системном календаре.</li><li>Если ссылка не открывается: Календарь → Календари → Добавить календарь → Добавить подписной календарь. Адрес: https://rempel-blip.github.io/rempel-travel/rempel-trip.ics</li><li>В описании каждого события указано местное время по маршруту. Сетка «Календаря» показывает события в часовом поясе iPhone или в поясе, выбранном в настройках «Календаря».</li><li>Если есть переключатель удаления уведомлений — выключите его. В настройках iPhone разрешите уведомления и звук для «Календаря».</li><li>Откройте событие и убедитесь, что напоминания за час и в момент события сохранились. Подписные календари могут игнорировать VALARM; тогда импортируйте .ics в личный календарь и проверьте напоминания там.</li><li>Для теста нажмите ниже «Тест календаря через 5 минут», импортируйте файл в личный календарь, закройте REMPEL TRAVEL и заблокируйте экран. Сообщите, пришло ли уведомление со звуком.</li></ol><button id="testCalendar" type="button">Тест календаря через 5 минут</button><p>Оповещения зависят от iOS, режима «Фокусирование», настроек звука и обновления подписки. Календарь не меняет системные будильники. На критические выезды дополнительно поставьте обычные будильники телефона.</p></details><details><summary>Обратный расчёт от дедлайнов</summary><div id="deadlineBudgets"></div><p>Hikari 642: время отправления из Киото не подтверждено, поэтому точный обратный расчёт от поезда не выдуман. Для шаттла расчёт ведётся от подтверждённого сбора 11:35.</p></details><h3>Оценка света по погоде</h3><button id="checkLight" type="button">Проверить условия выбранного дня</button><div id="lightAdvice" role="status">В 20:00 проверяем следующий рассвет, в 05:00 повторяем, за 2 часа до заката — вечерний свет, пока приложение открыто. При закрытии — отдельный фоновый мониторинг, не таймер этой страницы.</div><details><summary>Честный статус фоновых уведомлений</summary><p>Web Push пока не подключён: необходим сервер отправки и сохранение подписки iPhone. GitHub Pages сам push не отправляет. Календарь работает через iOS при закрытом REMPEL TRAVEL, но доставку и звук нужно подтвердить тестом на телефоне. Погодный мониторинг в Codex — отдельный канал: его уведомления требуют разрешения приложения Codex/ChatGPT на телефоне. Изменения маршрута всегда подтверждаются вручную.</p></details></details></section>`;}
export function mountTravelGuard({root,days,places,getPlaces=()=>places,coordinate,visited=()=>({}),solar,selectedDay,notify=()=>{}}){
 root.innerHTML=guardPanelHTML();root.querySelector(".guard-panel").open=!matchMedia("(max-width:800px)").matches;let enabled=false,ctx,lastTick=Date.now(),checking=false;let seen={};try{seen=JSON.parse(localStorage.getItem('rempel-guard-seen')||'{}');}catch{}const save=()=>{try{localStorage.setItem('rempel-guard-seen',JSON.stringify(seen));}catch{}};
 const format=(t,country)=>new Intl.DateTimeFormat('ru',{timeZone:zoneFor({country}),dateStyle:'short',timeStyle:'short'}).format(t);
 const beep=()=>{if(!enabled||!ctx)return;for(let i=0;i<3;i++){const osc=ctx.createOscillator(),gain=ctx.createGain();osc.connect(gain);gain.connect(ctx.destination);osc.frequency.value=880;gain.gain.value=.15;osc.start(ctx.currentTime+i*.35);osc.stop(ctx.currentTime+i*.35+.2);}};
 root.querySelector('#guardSound').onclick=async()=>{try{ctx=new (window.AudioContext||window.webkitAudioContext)();await ctx.resume();enabled=true;beep();root.querySelector('#guardSoundStatus').textContent='Звук включён для текущего открытого сеанса. Проверьте, слышен ли сигнал. При закрытии используйте календарь / будильник.';}catch{root.querySelector('#guardSoundStatus').textContent='Звук недоступен. Используйте календарь и будильник телефона.';}};
 root.querySelector('#deadlineBudgets').innerHTML=Object.entries(DEADLINE_BUDGETS).map(([id,b])=>{const r=reverseBudget(b),country=['beijing','guangzhou'].includes(id)?'CN':'JP';return '<h4>'+({haneda:'Haneda 10 декабря',shuttle:'Сбор Odawara 5 декабря',beijing:'PKX 11 декабря',guangzhou:'CAN 30 ноября'})[id]+'</h4><p>Начать не позднее '+format(r.start,country)+' · бюджет '+r.total+' мин (оценка)</p><ol>'+r.steps.map(s=>'<li>'+format(s.start,country)+' · '+s.label+' — '+s.minutes+' мин</li>').join('')+'</ol>';}).join('');
 const download=(text,name)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/calendar;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);};
 root.querySelector('#testCalendar').onclick=()=>download(calendarICS([{id:'test-'+Date.now(),name:'REMPEL TRAVEL · тест звука календаря',epoch:Date.now()+300000,note:'Приложение закрыто? Проверьте доставку и звук, затем удалите тестовое событие.'}]),'rempel-test-5-min.ics');
 const alternatives=(day,kind)=>{const ids=day.date==='2026-12-09'&&kind==='sunrise'?['imperialMoat9']:day.date==='2026-12-07'&&kind==='sunrise'?['sunriseHotel7','hijiribashi']:day.date==='2026-12-07'?['catalog-p89','catalog-p112']:day.city.includes('Хаконе')?['narukawa']:['artSekaido','catalog-p90','tokyoForum','nakanoshimaMuseum'];return ids.map(id=>getPlaces().find(p=>p.id===id)).filter(p=>p&&!p.networkInactive&&!p.shopSkipped&&!visited()[p.id]&&(p.date===day.date||p.visitDates?.includes(day.date))).map(p=>p.name);};
 async function check(day,kind='sunset'){if(!day||checking)return;checking=true;const box=root.querySelector('#lightAdvice');box.textContent='Проверяем почасовой модельный прогноз…';try{day=lightContext(day,kind);const id=lightPointId(day,kind),c=id&&coordinate(id);if(!c)throw Error('Нет подтверждённой точки');const times=solar(day,c),target=times[kind];if(!Number.isFinite(target))throw Error('Нет расчёта солнца');const u=new URL('https://api.open-meteo.com/v1/forecast');for(const[k,v]of Object.entries({latitude:c[0],longitude:c[1],hourly:'cloud_cover,precipitation_probability,visibility,weather_code',timezone:zoneFor(day),start_date:day.date,end_date:day.date}))u.searchParams.set(k,v);const r=await fetch(u,{signal:AbortSignal.timeout(15000)});if(!r.ok)throw Error('Прогноз недоступен');const j=await r.json(),h=j.hourly;if(j.hourly_units?.visibility!=='m'||j.hourly_units?.cloud_cover!=='%')throw Error('Неизвестные единицы');const samples=h.time.map((t,i)=>({epoch:Date.parse(t+offsetFor(day)),cloud:h.cloud_cover[i],rain:h.precipitation_probability[i],visibility:h.visibility[i],code:h.weather_code[i]})).filter(x=>Math.abs(x.epoch-target)<=3600000);const result=assessLight(samples),alts=alternatives(day,kind);box.textContent=(kind==='sunrise'?'Рассвет':'Закат')+' '+day.date+' · '+result.text+' '+(result.status==='poor'?'Условия неблагоприятные. '+(alts.length?'Альтернативы из каталога, ещё не отмеченные посещёнными: '+alts.join('; '):'Подходящая непосещённая альтернатива этого дня не подтверждена; переждите в отеле/кафе.'):result.status==='unknown'?'Недостаточно данных; не считать условия хорошими.':'Условия предварительно приемлемые; время на дорогу и доступ проверить отдельно.')+' Получено '+new Date().toLocaleString('ru')+'. Обязательные архитектурные посещения и билеты автоматически не отменяются.';if(result.status==='poor')notify('Погода: есть риск для '+(kind==='sunrise'?'рассвета':'заката')+' '+day.date+'. Откройте оценку света.');}catch(e){box.textContent='Оценка недоступна: '+e.message+'. Последний суточный прогноз остаётся в разделе «Свет и погода»; хорошая видимость не предполагается.';}finally{checking=false;}}
 root.querySelector('#checkLight').onclick=()=>check(selectedDay(),'sunset');
 function tick(){const now=Date.now(),next=CLOCK_EVENTS.find(e=>e.epoch>=now),recent=CLOCK_EVENTS.filter(e=>e.epoch<now&&now-e.epoch<3600000);root.querySelector('#criticalStatus').textContent=next?'Ближайшее действие: '+format(next.epoch,next.country)+' · '+next.name+' · осталось '+Math.max(0,Math.ceil((next.epoch-now)/60000))+' мин. '+(recent.length?'Если последнее отправление пропущено: риск опоздания; прекратите менее приоритетные посещения и проверьте транспорт.':''):'Будущих критических событий нет.';for(const alarm of dueAlarms(CLOCK_EVENTS,now,seen)){seen[alarm.key]=true;save();beep();notify((alarm.before?'Через 60 минут: ':'Сейчас: ')+alarm.event.name+' · '+format(alarm.event.epoch,alarm.event.country));root.querySelector('#criticalStatus').textContent=(alarm.before?'Через 60 минут: ':'Пора: ')+alarm.event.name+' · '+(alarm.event.note||'');}if(!document.hidden)for(const raw of days)for(const kind of ['sunrise','sunset']){const day=lightContext(raw,kind),id=lightPointId(day,kind),c=id&&coordinate(id);if(!c)continue;const s=solar(day,c);for(const slot of lightSlots(day,s).filter(x=>x.kind===kind))if(slot.at<=now&&slot.at>lastTick&&!seen[slot.key]){seen[slot.key]=true;save();check(day,slot.kind);}}lastTick=now;}
 tick();const timer=setInterval(tick,30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){lastTick=Date.now()-120000;tick();}});return {tick,check,stop:()=>clearInterval(timer)};
}
