import {excludedPlaceIds} from './catalog-exclusions.mjs?v=85';
import {addSunrisePlaces,addSunriseOrders} from './sunrises.mjs?v=81';
export const REVISION='2026-11-28-final-1';
export const PRIORITY_LABELS={main:'Обязательно посетить',needed:'Нужно посетить',desirable:'Очень желательно',optional:'Если укладывается в маршрут',possible:'Возможно посетить',reserve:'Резерв (исходный статус)'};
export const FINAL_ORDERS={
 '2026-11-28':['svoDeparture28'],
 '2026-11-29':['can','canStorage29','airportNorth29','tianhe29','on','huacheng','haixinsha','ocean','spa9gz'],
 '2026-11-30':['canReturn30','kix','catalog-p22','kemariRun','fascinateAnnex','artSasabe','dotonbori','hozenji','maido'],
 '2026-12-01':['osakaRail1','omiRail1','collinaBus1','collina','naraRail1','nara','todaiji','kasuga','kofuku','nigatsudo'],
 '2026-12-02':['castle','kuromon','artSasabe','shinsaibashi','hashi','artKawachi','nakanoshimaMuseum','gate','umeda','watami','shinsekai'],
 '2026-12-03':['osakaRail3','kyotoRail3','kiyomizu','ninenzaka','starbucksKyoto','yasakaPagoda','yasaka','maruyama','gion','catalog-p52','daikichi','artGwasendo','pontocho'],
 '2026-12-04':['fushimi','tofuku','bamboo','tenryuji','bridge','saga','adashino','otagi','kinkaku','hama','flowerMountainKyoto','gardenFineArts'],
 '2026-12-07':['sunriseHotel7','hijiribashi','baggageCheck7','aoyama7','latte','catalog-p105','sunnyHills','omotesando','catalog-p89','seeen','syndicate','harajukuStation7','harakado','sky','artUematsu','ruru','shibuyaStation7'],
 '2026-12-08':['catalog-p96','catalog-p95','marunouchi8','catalog-p91','tokyoForum','catalog-p90','akasaka','artSekaido','catalog-p111','godzilla8','kabukicho8','omoide8','goldenGai'],
 '2026-12-09':['shibauraLoop','imperialMoat9','uenoPark','sensoji','tokyoSkytree','hermesEvening9'],
 '2026-12-10':['sumidaPark10','sumidaAzumabashi','catalog-p100','catalog-p101','sensoji','kuramaeBridge10','sumidaHokusai10','touristHotelReturn10','akihabaraDeparture10','hamamatsucho10','hanedaDeparture10','pkx','pkxStorage10','airportExpress10','caoqiao10','qianmenMetro10','qianmen','shuiku'],
 '2026-12-11':['spaExit11','jingshanMetro11','jingshan','airportExpress11','pkxReturn']
};
addSunriseOrders(FINAL_ORDERS);
const patch={
 latte:{date:'2026-12-07',routeDefault:true,note:'LATTE ART MANIA в Токио: совместить с Aoyama. Киотский филиал не подтверждён; не подменять его вымышленной точкой. Часы и очередь уточнить перед визитом.'},
 hijiribashi:{date:'2026-12-07',routeDefault:false,note:'Альтернатива рассвету в панорамной зоне nine hours. Выбирать один вариант по погоде; затем проверка багажа в Tourist.'},
 'catalog-p105':{date:'2026-12-07',routeDefault:true},'catalog-p89':{date:'2026-12-07',routeDefault:true,note:'GYRE.FOOD: осмотр интерьера и обед. uni 11:00–19:00, бар до 24:00; eatrip soil закрыт по понедельникам, в том числе 7 декабря. Не рассчитывать на работу всех заведений этажа.',officialSource:'https://en.gyre-omotesando.com/shopsandrestaurants/gyre-food/'},
 syndicate:{date:'2026-12-07',routeDefault:true},
 tokyoNodeBeyondEarth:{routeDefault:false,note:'Сохранено в каталоге. По итоговому заданию исключено из основного расписания.'},
 gcans:{priority:'optional',priorityLabel:'Если укладывается в маршрут',routeDefault:false,finalOptional:true,note:'По итоговому заданию исключено из основного расписания обоих вариантов; сохранено в каталоге как «Если укладывается в маршрут». Требуются отдельные проверка доступности и бронь.'},
 shibauraLoop:{routeDefault:false,conditionalWeather:true,note:'Только при благоприятной погоде и подтверждённом доступе. Не ехать ради рассвета при дожде, тумане, низкой видимости. Альтернатива — внешние рвы Императорского дворца; выбор вручную.'},
 'catalog-p96':{date:'2026-12-08',routeDefault:true,note:'Внешняя территория Императорского дворца и рвы. Это не бронирование внутренней экскурсии; доступ в East Gardens проверять отдельно.'},
 'catalog-p95':{date:'2026-12-08',routeDefault:true,name:'Tokyo Station Marunouchi · дневной осмотр'},
 'catalog-p91':{date:'2026-12-08',routeDefault:true},'catalog-p90':{date:'2026-12-08',routeDefault:true,name:'Maison Hermès Ginza · дневной осмотр',note:'Дневной осмотр архитектуры. Вечерний свет 9 декабря — отдельная карточка и отдельная отметка.'},
 'catalog-p111':{date:'2026-12-08',routeDefault:true,solarRole:'sunset',note:'Смотровая правительства Токио к закату. Выбрать работающую башню по официальному календарю, учесть очередь и досмотр; подтверждённого входа нет.',officialSource:'https://www.yokoso.metro.tokyo.lg.jp/tenbou/'},
 'catalog-p112':{date:'2026-12-07',routeDefault:false,note:'Carrot Tower — резерв панорамы. Не заменяет автоматически оплаченный/фиксированный Shibuya Sky. Часы и доступ перепроверить.'},
 tokyoSkytree:{routeDefault:true,solarRole:'sunset',note:'Высотная панорама на закат 9 декабря; билет и доступ не подтверждены. При плохой погоде не отменять вечерний архитектурный осмотр Hermès.'},
 uenoPark:{date:'2026-12-09',routeDefault:true},
 nakanoshimaMuseum:{routeDefault:true,note:'Короткий осмотр архитектуры снаружи 2 декабря по пути от Shinsaibashi к Gate Tower. Без выставки. Если запаздываем — пропустить этот менее приоритетный блок, сохранив HASHI LAB и закат Umeda Sky. Галереи 10:00–17:00, пн закрыто; свободный доступ во все внутренние зоны не предполагается.'},
 starbucksKyoto:{hours:'08:00–20:00; нерегулярные закрытия',officialSource:'https://store.starbucks.co.jp/detail-1476/'},
 jingshan:{time:'06:30–08:15',note:'План 11 декабря: подъём 05:00, выход из SPA около 06:00; зимнее открытие парка 06:30. Рассвет — астрономический расчёт, видимость не гарантируется. Билет проверить накануне. По FAQ Пекина от 23.01.2026 иностранцам доступны предварительная покупка и касса с паспортом; старые инструкции о звонке накануне могут быть устаревшими. Телефон парка +86-10-64038098. В 08:30 выезд в PKX, целевое прибытие 10:00–10:30.',officialSource:'https://japanese.beijing.gov.cn/specials/beijinginboundtour/faqs/202601/t20260123_4459287.html'},
 sumidaHokusai10:{note:'Осмотр снаружи по утреннему кругу. Музей обычно открывается в 09:30: внутренний визит допустим только при сохранении возврата в отель до 10:45 и выхода 11:00; иначе ограничиться архитектурой.',officialSource:'https://hokusai-museum.jp/modules/Page/pages/view/400?lang=en'},
 kemariRun:{routeDefault:true},artKawachi:{routeDefault:false},flowerMountainKyoto:{routeDefault:true},'catalog-p52':{routeDefault:true},
 spa9gz:{routeDefault:true},ocean:{routeDefault:false},
 tokyoArrival6:{name:'Tokyo Station · вечерний осмотр и пешком в nine hours',note:'После Камакуры осмотреть Marunouchi вечером и идти пешком в nine hours Suidobashi. Дневной осмотр 8 декабря отмечается отдельно. Без Гиндзы; ориентир возвращения 21:00–22:00, зависит от фактического прибытия.'},
 artSasabe:{routePlacement:{'2026-11-30':{before:'dotonbori'},'2026-12-02':{after:'kuromon'}}}
};
const base={country:'JP',city:'Токио',category:'Архитектура',priority:'optional',time:'',routeDefault:true,query:'',local:'',note:'Добавлено по итоговому заданию 28.11.2026. Время — плановый ориентир, не подтверждённое расписание.'};
const node=(id,date,name,query,extra={})=>({...base,id,date,name,query,category:'Транспорт',transportNode:true,...extra});
export const finalAdditions=[
 node('svoDeparture28','2026-11-28','Шереметьево · CZ656 → CAN','Sheremetyevo Airport',{country:'RU',city:'Москва',time:'23:15',priority:'main',coordinateId:'svo',note:'Вылет по маршрут-квитанции 23:15, прилёт CAN T2 29 ноября в 13:30. Терминал вылета и транспорт до SVO уточнить по билету. План прибытия в SVO к 20:15.'}),
 node('canStorage29','2026-11-29','CAN T2 · камера хранения / багаж','Guangzhou Baiyun Airport Terminal 2 luggage storage',{country:'CN',city:'Гуанчжоу',coordinateId:'can',note:'На карте — аэропорт, НЕ точный вход камеры хранения. Сначала выяснить сквозную регистрацию багажа и часы выдачи; точное помещение и график не подтверждены.'}),
 node('airportNorth29','2026-11-29','Airport North · CAN T2, линия 3','机场北站 广州',{country:'CN',city:'Гуанчжоу'}),
 node('tianhe29','2026-11-29','Tiyu Xilu · пересадка, Tianhe','体育西路站 广州',{country:'CN',city:'Гуанчжоу'}),
 node('canReturn30','2026-11-30','CAN T2 · возврат перед CZ389','Guangzhou Baiyun Airport Terminal 2',{country:'CN',city:'Гуанчжоу',coordinateId:'can',routeDefault:false,note:'Цель 06:40–07:00, вылет 09:40. Первое метро из конкретного SPA ещё НЕ подтверждено. Если прибытие позже безопасной цели — выезд раньше на такси. Не ждать рассвет в городе.'}),
 node('osakaRail1','2026-12-01','Osaka Station · к Omihachiman','Osaka Station'),
 node('omiRail1','2026-12-01','Ōmihachiman Station · пересадка на автобус','Omihachiman Station',{city:'Омихатиман'}),
 node('collinaBus1','2026-12-01','La Collina · автобусная остановка у комплекса','La Collina Omihachiman',{city:'Омихатиман',coordinateId:'collina',note:'На карте — комплекс La Collina. Точная остановка, номер рейса и расписание требуют проверки у оператора автобуса; точка не выдается за проверенную остановку.'}),
 node('naraRail1','2026-12-01','Nara Station · прибытие, ветку проверить','Nara Station',{city:'Нара'}),
 node('osakaRail3','2026-12-03','Osaka Station · переезд в Киото','Osaka Station',{city:'Осака'}),
 node('kyotoRail3','2026-12-03','Kyoto Station · прибытие из Осаки','Kyoto Station',{city:'Киото',coordinateId:'kyotoStation5'}),
 {...base,id:'sunriseHotel7',date:'2026-12-07',name:'nine hours Suidobashi · панорама на рассвете',query:'nine hours Suidobashi',coordinateId:'ninehours',category:'Панорамы',routeDefault:false,conditionalWeather:true,note:'Альтернатива Хидзирибаси без утреннего переезда; доступ в панорамную зону и обзор на восток уточнить у отеля.'},
 {...base,id:'baggageCheck7',date:'2026-12-07',name:'Tourist Akihabara · проверить доставку багажа',query:'The Tourist Hotel Cafe Akihabara',coordinateId:'tourist',category:'Отели',priority:'main',note:'Перед прогулкой проверить доставку Yamato и целостность багажа. Факт доставки не подтверждён приложением.'},
 {...base,id:'aoyama7',date:'2026-12-07',name:'Aoyama · архитектурная прогулка',query:'Aoyama Tokyo',coordinateId:'sunnyHills',note:'Ориентир района — существующая точка SunnyHills; не точные координаты всего района.'},
 {...base,id:'marunouchi8',date:'2026-12-08',name:'Marunouchi · дневная прогулка',query:'Marunouchi Tokyo',coordinateId:'catalog-p95',category:'Прогулки'},
 {...base,id:'godzilla8',date:'2026-12-08',name:'Godzilla Head · вечер',query:'Godzilla Head Shinjuku'},
 {...base,id:'kabukicho8',date:'2026-12-08',name:'Kabukicho · вечерняя прогулка',query:'Kabukicho Shinjuku',category:'Прогулки'},
 {...base,id:'omoide8',date:'2026-12-08',name:'Omoide Yokocho · ужин',query:'Omoide Yokocho Shinjuku',category:'Еда'},
 {...base,id:'imperialMoat9',date:'2026-12-09',name:'Внешние рвы Императорского дворца · резерв рассвета',query:'Tokyo Imperial Palace moat',coordinateId:'catalog-p96',routeDefault:false,conditionalWeather:true,note:'Альтернатива Shibaura при плохой погоде, без обещания хорошей видимости. Выбрать вручную; если погода опасная, остаться в отеле.'},
 {...base,id:'hermesEvening9',date:'2026-12-09',name:'Maison Hermès Ginza · вечерний свет',query:'Maison Hermes Ginza Tokyo',coordinateId:'catalog-p90',priority:'main',time:'18:00–19:00',note:'Отдельная обязательная отметка вечернего осмотра фасада. Дневная отметка 8 декабря её не закрывает. Внутреннее посещение зависит от часов и экспозиции.'},
 node('pkxStorage10','2026-12-10','PKX · камера хранения','Beijing Daxing airport luggage storage',{country:'CN',city:'Пекин',coordinateId:'pkx',note:'Маркер аэропорта, не подтверждённое положение стойки хранения. Проверить часы возврата утром и сохранить квитанцию.'}),
 node('airportExpress10','2026-12-10','Daxing Airport Express → Caoqiao','大兴机场站',{country:'CN',city:'Пекин',coordinateId:'pkx'}),
 node('caoqiao10','2026-12-10','Caoqiao · пересадка с Airport Express','草桥站 北京',{country:'CN',city:'Пекин'}),
 node('qianmenMetro10','2026-12-10','Qianmen Station · прогулка','前门站 北京',{country:'CN',city:'Пекин'}),
 {...base,id:'spaNo9Beijing',date:'2026-12-10',name:'No.9 Hot Spring Beijing · резерв, филиал уточнить',query:'九号温泉 北京',country:'CN',city:'Пекин',category:'SPA',priority:'reserve',routeDefault:false,note:'Не подставлять другой филиал. Адрес, координаты нужного No.9 и ночной вход с иностранным паспортом НЕ подтверждены.'},
 node('spaExit11','2026-12-11','Выход из Shuiku Tangquan','Shuiku Shuangjing Beijing',{country:'CN',city:'Пекин',coordinateId:'shuiku',time:'06:00',note:'Подъём 05:00, выход около 06:00. Ночёвка, ранний выход и маршрут первого метро требуют подтверждения.'}),
 node('jingshanMetro11','2026-12-11','Nanluoguxiang · метро к Цзиншаню','南锣鼓巷站 北京',{country:'CN',city:'Пекин',note:'Вариант станции, затем пешком к парку. Маршрут от выбранного SPA, первые поезда и время пешком проверить в AMap.'}),
 node('airportExpress11','2026-12-11','Caoqiao · Airport Express в PKX','草桥站 北京',{country:'CN',city:'Пекин',coordinateId:'caoqiao10',time:'08:30–10:00',note:'08:30 — план начала пути от парка, а не проверенное отправление поезда. Цель PKX 10:00–10:30 с получением багажа.'})
];
export function revisePlaces(input){return addSunrisePlaces([...input.map(p=>{const q={...p,...patch[p.id]};if(FINAL_ORDERS[q.date]&&!FINAL_ORDERS[q.date].includes(q.id)&&q.priority!=='main')q.routeDefault=false;return q;}),...finalAdditions]).map(p=>excludedPlaceIds.has(p.id)?{...p,reviewExcluded:true}:p); }
export const dayNotes={
 '2026-11-29':'Камера хранения → метро → город → резерв ON → ночной SPA. Рассвет в городе исключён. Первое метро обратно допускается только после проверки прибытия CAN к 06:40–07:00; резерв — такси.',
 '2026-11-30':'CZ389 прибывает KIX T1 14:10. Rapi:t → Nankai Namba (от 34 минут по оператору, конкретный рейс не выбран). Покупка ON приоритетна; Sasabe до 18:00 только если успеваем, иначе 2 декабря.',
 '2026-12-02':'HASHI LAB обязателен. Nakanoshima — только архитектура, короткий блок до Gate Tower и заката Umeda Sky. При задержке сокращать резерв, не HASHI.',
 '2026-12-04':'Плотный день: тории и Tofukuji → Арасияма → Kinkakuji → Flower MOUNTAIN до закрытия. Полный обход всех храмовых интерьеров может не поместиться. Необходимы ранний старт и сокращённые осмотры; Otagi в Б остаётся обязательным и повышает риск перегруза.',
 '2026-12-06':'06:00 онсэн → Камакура → Inamuragasaki к закату → Tokyo Station вечером → пешком в nine hours Suidobashi. Без отдельной Гиндзы. Длинный переход с сумками требует запаса.',
 '2026-12-07':'Один вариант рассвета → проверка багажа Tourist → Aoyama / Omotesando / Harajuku → Shibuya Sky 15:00–15:20, остаёмся до заката. При очередях сокращать кафе, не окно Sky. Carrot Tower только резерв.',
 '2026-12-08':'Императорский дворец снаружи → дневной Tokyo Station → Marunouchi / Ichigōkan → дневной Hermès → Akasaka → Синдзюку, смотровая правительства к закату → вечерние улицы и ужин. TOKYO NODE — вне основного расписания.',
 '2026-12-09':'Shibaura — только при благоприятной погоде, альтернатива — внешние рвы. Уэно / Асакуса → высотная панорама → обязательный вечерний Hermès. G-Cans только резерв в обоих вариантах, согласно итоговому решению.',
 '2026-12-10':'Утренний круг Sumida / Azumabashi / Asakusa / Hokusai сохранён. До 10:45 вернуться за багажом, 11:00 выйти, 12:00–12:15 быть в Haneda T3. CZ648 15:40–18:50. В Пекине хранение → Airport Express → Qianmen → SPA около полуночи.',
 '2026-12-11':'05:00 подъём; около 06:00 выход из SPA; Цзиншань открыт с 06:30; рассвет и панорама. 08:30 начать путь в PKX, 10:00–10:30 аэропорт, CZ341 в 13:00.'
};
export const auditNotes=[
 'Расписания: рейсы сверены с уже внесённой маршрут-квитанцией. Hikari 642 / 10:38 остаётся предварительным, билет синкансэна не найден. Шаттл 11:45 подтверждён по вашему письму; крайний сбор 11:35.',
 'Гуанчжоу: станция первого отправления зависит от выбранного SPA. Первый поезд и прибытие CAN к 06:40–07:00 не подтверждены; нельзя обещать безопасное возвращение первым метро.',
 'Киото 4 декабря: восемь исходных основных мест и Otagi в варианте Б создают перегруз. Сохраняем статусы; сокращаем длительность осмотров, альтернативы не должны вытеснять храмы и Flower. LATTE ART MANIA подтверждён в каталоге только как Токио.',
 'Хаконе: часы раннего доступа в онсэн, обратный транспорт 6 декабря и погода требуют отдельной проверки. Рассвет не гарантируется прогнозом.',
 '10 декабря Hokusai: интерьер после открытия 09:30 может не оставлять безопасного запаса. При задержке — только фасад и немедленно в отель; вылет важнее.',
 'Пекин: зимнее открытие Цзиншаня 06:30. По актуальному FAQ города доступны онлайн-билет или касса с паспортом; брони в приложении нет. Подтверждение SPA и первые поезда ещё нужны.',
 'Все транспортные узлы показываются как отдельные записи. Точные платформы, камеры хранения и автобусные остановки не выдаются за проверенные: для них явно указан ориентир или отсутствие координат.',
 'Фоновый Web Push пока не подключён: статический GitHub Pages не хранит push-подписки и не отправляет сообщения. Доступны календарь с VALARM и проверки при открытом приложении. Звук и доставка при закрытии требуют проверки на вашем iPhone; без неё приёмка уведомлений не завершена.'
];
