export const roadKey=leg=>JSON.stringify([leg.profile,leg.a,leg.b]);
const validPoint=p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&Math.abs(p[0])<=90&&Math.abs(p[1])<=180;
export function cleanRoadCache(json){const out=new Map();for(const r of json?.roads||[]){if(typeof r.key!=='string'||!Number.isFinite(r.distance)||r.distance<0||!Number.isFinite(r.duration)||r.duration<0||!Number.isFinite(r.checkedAt)||!Array.isArray(r.coordinates)||r.coordinates.length<2||!r.coordinates.every(validPoint)||!Number.isFinite(r.unroutedMeters)||r.unroutedMeters<0)continue;out.set(r.key,r);}return out;}
let roads=new Map(),promise;
export function savedRoad(leg){return roads.get(roadKey(leg))||null;}
export function setRoadCache(json){roads=cleanRoadCache(json);return roads.size;}
export async function loadRoadCache({fetcher=fetch}={}){if(!promise)promise=(async()=>{try{const r=await fetcher('./road-cache.json?v=82',{signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error();return setRoadCache(await r.json());}catch{return 0;}})();return promise;}
