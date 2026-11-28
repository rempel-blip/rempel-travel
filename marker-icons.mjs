const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function placeIcon(p){
 const n=(p.name||'')+' '+(p.query||'');
 if(p.hotel||p.category==='Отели')return '🏨';
 if(/рассвет|закат/i.test(n))return '🌅';
 if(/airport|аэропорт|haneda|baiyun|шереметьево/i.test(n)&&p.category==='Транспорт')return '✈️';
 if(p.category==='Транспорт')return '🚉';
 if(/museum|музей/i.test(n))return '🖼️';
 if(p.category?.includes('Художественные'))return '🎨';
 if(p.category?.startsWith('Магазины'))return '🛍️';
 return ({'Храмы':'⛩️','Музеи':'🖼️','Искусство':'🖼️','Еда':'🍽️','SPA':'♨️','Природа':'🌳','Прогулки':'🚶','Панорамы':'🔭','Архитектура':'🏛️','Обмен валюты':'💱','Город':'🏙️'})[p.category]||'📍';
}
export function markerContent(p,label){return '<span class="pin-symbol" aria-hidden="true">'+placeIcon(p)+'</span><span class="pin-number">'+escape(label)+'</span>';}
export function markerSize(label){return [Math.max(54,34+String(label).length*9),36];}
